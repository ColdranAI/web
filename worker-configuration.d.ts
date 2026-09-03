// Minimal env typing. Run `npm run cf-typegen` to regenerate from wrangler.jsonc.
interface Env {
  ASSETS: Fetcher;
  CONTACT_WEBHOOK_URL?: string;
  DISCORD_FEEDBACK_WEBHOOK_URL?: string;
  DISCORD_FEATURE_WEBHOOK_URL?: string;
  DISCORD_ENTERPRISE_WEBHOOK_URL?: string;
}
