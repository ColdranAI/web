const BODY = `# Coldran

> Coldran builds AI features for businesses: AI chatbots, AI WhatsApp bots, and
> AI-powered support pages, backed by a knowledge base. A product of Gray Cup.

## Pages
- https://coldran.com/
- https://coldran.com/pricing
- https://coldran.com/about
- https://coldran.com/team
- https://coldran.com/blog
- https://coldran.com/case-studies
- https://coldran.com/feature-requests
- https://coldran.com/enterprise-contact
`;

export function loader() {
  return new Response(BODY, {
    headers: { "content-type": "text/plain; charset=utf-8" },
  });
}
