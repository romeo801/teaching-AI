// Access to Cloudflare bindings and secrets.
import { env as cfEnv } from 'cloudflare:workers';

export type Env = {
  DB: D1Database;
  SITE_URL: string;
  EMAIL_FROM: string;
  RESEND_API_KEY?: string; // secret: sends sign-in emails
  STRIPE_WEBHOOK_SECRET?: string; // secret: proves webhook calls come from Stripe
  STRIPE_SECRET_KEY?: string; // optional secret: a restricted key that reads Checkout Sessions, so add-ons in one order all get access
  DEV_SHOW_LINK?: string; // local testing only: show the sign-in link on screen
};
export const env = cfEnv as unknown as Env;
