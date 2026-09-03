import type { Route } from "./+types/route";

export async function action({ request, context }: Route.ActionArgs) {
  try {
    const { message, email, twitter } = await request.json<{
      message?: string;
      email?: string;
      twitter?: string;
    }>();

    if (!message || !email) {
      return Response.json(
        { error: "Message and email are required" },
        { status: 400 },
      );
    }

    const webhookUrl = context.cloudflare.env.DISCORD_FEATURE_WEBHOOK_URL;
    if (!webhookUrl) {
      console.error("Discord webhook URL is not configured");
      return Response.json({ error: "Webhook not configured" }, { status: 500 });
    }

    const discordMessage = {
      embeds: [
        {
          title: "🚀 New Feature Request",
          color: 3447003,
          fields: [
            { name: "Feature Request", value: message },
            {
              name: "Contact",
              value: `Email: ${email}\nTwitter: ${twitter || "Not provided"}`,
            },
          ],
          timestamp: new Date().toISOString(),
        },
      ],
    };

    const response = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(discordMessage),
    });

    if (!response.ok) {
      throw new Error(`Discord webhook error: ${response.statusText}`);
    }

    return Response.json({ success: true });
  } catch (error) {
    console.error("Error sending to Discord webhook:", error);
    return Response.json({ error: "Failed to send to Discord" }, { status: 500 });
  }
}
