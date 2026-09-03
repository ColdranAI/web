import { getBlogPosts, getCaseStudies } from "@/lib/mdx";

const SITE = "https://coldran.com";

const STATIC_PATHS = [
  "/",
  "/pricing",
  "/about",
  "/team",
  "/blog",
  "/case-studies",
  "/feature-requests",
  "/enterprise-contact",
  "/play-with-us",
  "/why-coldran",
  "/privacy",
  "/terms",
  "/demo",
];

export function loader() {
  const paths = [
    ...STATIC_PATHS,
    ...getBlogPosts().map((p) => `/blog/${p.slug}`),
    ...getCaseStudies().map((c) => `/case-studies/${c.slug}`),
  ];

  const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((p) => `  <url><loc>${SITE}${p}</loc></url>`).join("\n")}
</urlset>`;

  return new Response(body, {
    headers: { "content-type": "application/xml" },
  });
}
