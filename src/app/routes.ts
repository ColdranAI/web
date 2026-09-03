import {
  type RouteConfig,
  index,
  route,
  layout,
} from "@react-router/dev/routes";

export default [
  layout("(marketing)/layout.tsx", [
    index("(marketing)/page.tsx"),
    route("demo", "(marketing)/demo/page.tsx"),
    route("why-coldran", "(marketing)/why-coldran/page.tsx"),
    route("privacy", "(marketing)/privacy/page.tsx"),
    route("terms", "(marketing)/terms/page.tsx"),
    route("about", "(marketing)/about/page.tsx"),
    route("team", "(marketing)/team/page.tsx"),
    route("pricing", "(marketing)/pricing/page.tsx"),
    route("feature-requests", "(marketing)/feature-requests/page.tsx"),
    route("enterprise-contact", "(marketing)/enterprise-contact/page.tsx"),
    route("play-with-us", "(marketing)/play-with-us/page.tsx"),
    route("blog", "(marketing)/blog/page.tsx"),
    route("blog/:slug", "(marketing)/blog/[slug]/page.tsx"),
    route("case-studies", "(marketing)/case-studies/page.tsx"),
    route("case-studies/:slug", "(marketing)/case-studies/[slug]/page.tsx"),
  ]),
  route("api/contact", "api/contact/route.ts"),
  route("api/webhooks/feedback", "api/webhooks/feedback/route.ts"),
  route("api/webhooks/feature", "api/webhooks/feature/route.ts"),
  route("api/webhooks/enterprise", "api/webhooks/enterprise/route.ts"),
  route("llms.txt", "llms.txt/route.ts"),
  route("sitemap.xml", "sitemap.xml/route.ts"),
  route("*", "not-found.tsx"),
] satisfies RouteConfig;
