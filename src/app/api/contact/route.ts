import type { Route } from "./+types/route";

const RATE_LIMIT_WINDOW = 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 5;

// ponytail: per-isolate in-memory limiter. Best-effort only on Workers (state
// is not shared across isolates). Move to a Durable Object / KV if abuse matters.
const RATE_LIMIT_STORAGE = new Map<
  string,
  { count: number; resetTime: number }
>();

function checkRateLimit(ip: string): { allowed: boolean; resetTime: number } {
  const now = Date.now();
  const clientData = RATE_LIMIT_STORAGE.get(ip);

  if (!clientData || now > clientData.resetTime) {
    const resetTime = now + RATE_LIMIT_WINDOW;
    RATE_LIMIT_STORAGE.set(ip, { count: 1, resetTime });
    return { allowed: true, resetTime };
  }

  if (clientData.count >= MAX_REQUESTS_PER_WINDOW) {
    return { allowed: false, resetTime: clientData.resetTime };
  }

  clientData.count++;
  return { allowed: true, resetTime: clientData.resetTime };
}

function getClientIP(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-real-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0].trim() ||
    "unknown"
  );
}

function validateContactData(data: any): { isValid: boolean; errors: string[] } {
  const errors: string[] = [];

  if (!data.name || typeof data.name !== "string" || !data.name.trim()) {
    errors.push("Name is required");
  } else if (data.name.trim().length > 100) {
    errors.push("Name must be less than 100 characters");
  }

  if (!data.email || typeof data.email !== "string") {
    errors.push("Email is required");
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.push("Invalid email format");
  } else if (data.email.length > 254) {
    errors.push("Email must be less than 254 characters");
  }

  if (
    !data.company ||
    typeof data.company !== "string" ||
    !data.company.trim()
  ) {
    errors.push("Company name is required");
  } else if (data.company.trim().length > 100) {
    errors.push("Company name must be less than 100 characters");
  }

  if (
    !data.message ||
    typeof data.message !== "string" ||
    !data.message.trim()
  ) {
    errors.push("Message is required");
  } else if (data.message.trim().length < 10) {
    errors.push("Message must be at least 10 characters");
  } else if (data.message.trim().length > 2000) {
    errors.push("Message must be less than 2000 characters");
  }

  return { isValid: errors.length === 0, errors };
}

export async function action({ request, context }: Route.ActionArgs) {
  if (request.method !== "POST") {
    return Response.json({ error: "Method not allowed" }, { status: 405 });
  }

  const clientIP = getClientIP(request);
  const rateLimit = checkRateLimit(clientIP);
  if (!rateLimit.allowed) {
    const retryAfter = Math.ceil((rateLimit.resetTime - Date.now()) / 1000);
    return Response.json(
      { error: "Too many requests. Please try again later.", retryAfter },
      { status: 429, headers: { "Retry-After": retryAfter.toString() } },
    );
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return Response.json(
      { error: "Invalid JSON in request body" },
      { status: 400 },
    );
  }

  const validation = validateContactData(body);
  if (!validation.isValid) {
    return Response.json(
      { error: "Validation failed", details: validation.errors },
      { status: 400 },
    );
  }

  const contactData = {
    name: body.name.trim(),
    email: body.email.trim().toLowerCase(),
    company: body.company.trim(),
    message: body.message.trim(),
  };

  const metadata = {
    ip: clientIP,
    userAgent: request.headers.get("user-agent") || "unknown",
    timestamp: new Date().toISOString(),
  };

  const webhookUrl = context.cloudflare.env.CONTACT_WEBHOOK_URL;
  if (webhookUrl) {
    try {
      const res = await fetch(webhookUrl, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "User-Agent": "Coldran-Contact-Form/1.0",
        },
        body: JSON.stringify({
          type: "contact_form_submission",
          data: contactData,
          metadata,
        }),
      });
      if (!res.ok) console.error("Webhook failed:", res.status, res.statusText);
    } catch (error) {
      console.error("Webhook error:", error);
    }
  } else {
    console.log("No webhook URL configured, contact form submission:", {
      ...contactData,
      metadata,
    });
  }

  return Response.json({
    success: true,
    message: "Contact form submitted successfully",
  });
}
