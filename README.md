# Learn by Lunch (learnbylunch.com)

An [Astro](https://astro.build) site deployed to **Cloudflare Workers**:

- **Public pages** (home, workshops, courses, bundles, prompts, guides, help, legal) are prerendered to static files and served from Cloudflare's static assets.
- **Server pages** (sign-in, account, courses, certificates, API) run in the Worker via `@astrojs/cloudflare` and use a **D1** database.
- **Payments**: Stripe Payment Links. A Stripe webhook records purchases, refunds and disputes.
- **Email**: Resend sends sign-in links and order emails.

## Change things
- Name, email, company details, payment links: `src/data/site.ts`
- Workshops and bundles: `src/data/catalog.json`
- Hands-on courses: `src/data/courses/` (`meta.ts` for sales info, one file per course for lessons)
- What each Stripe product unlocks: `src/data/products.ts`
- Security headers: `src/lib/security-headers.ts` (written to `public/_headers` on build, applied to server pages by `src/middleware.ts`)
- Images: `public/img/` (workshop covers: `scripts/covers.py`; course covers: `scripts/course_covers.py`)

## Run and test locally
```
npm install
npm run build && npx astro preview     # builds and runs the Worker locally (workerd + local D1)
npm test                                # in another terminal: crawls every public page at 4 widths
```
`npm test` needs `pip install playwright && playwright install chromium`. It checks links, images, sideways scrolling,
headings, titles, descriptions, structured data, accessibility (axe-core), the phone menu, FAQs and the 404 page.

## Deploy
Cloudflare Workers Builds is connected to GitHub: build command `npm run build`, deploy command `npx wrangler deploy`.
Every push to `main` goes live. The build writes `.wrangler/deploy/config.json`, so `wrangler deploy` uses the generated
Worker config (`dist/server`) and static assets (`dist/client`).

## Before launch
- Company name, address and VAT number in `src/data/site.ts`
- Terms and Privacy reviewed by a lawyer; VAT (OSS) checked with an accountant
- The one-time setup below, then a full test in Stripe test mode

## Accounts, courses and payments

Server pages (Cloudflare Worker + D1 database):

| Path | What it does |
| --- | --- |
| `/login/` | Sign in or create an account: we email a one-time link (no passwords) |
| `/auth/verify/` | The emailed link lands here; one button press finishes sign-in |
| `/account/` | "My learning": everything bought with the signed-in email |
| `/course/<slug>/…` | Course home, lessons, final check, certificate (buyers only; lesson 1 is a free preview) |
| `/api/stripe/webhook/` | Stripe tells us about payments, refunds and disputes here |
| `/verify/<id>/` | Public page to check a certificate is genuine |
| `/account/delete/` | Delete an account (purchase records are kept for tax law) |

Access is based on email: a purchase made with `name@example.com` appears for whoever signs in with that email.
Logged-in buyers get their email prefilled at Stripe checkout so purchases land in the right account.

### One-time setup (do these yourself; never paste keys into a chat)

1. **Database.** Wrangler creates the D1 database automatically on the first deploy when `wrangler.jsonc` lists the binding
   without a `database_id` (automatic resource provisioning, on by default since Wrangler 4.45). Tables are created by the
   numbered migrations in `src/lib/server/db.ts` the first time the Worker uses the database.
   If the deploy log says it has no permission to create a D1 database: Cloudflare → Storage & databases → D1 → Create
   database named `learnbylunch`, then Worker → Settings → Bindings → add D1 binding, variable name `DB`.
2. **Sign-in emails (Resend, free tier).** Create an account at resend.com → Domains → add `learnbylunch.com` and add the
   DNS records it shows in Cloudflare DNS → API Keys → create a key → Cloudflare → Workers → teaching-ai → Settings →
   Variables and Secrets → Add → type *Secret*, name `RESEND_API_KEY`, value = the key.
3. **Stripe products.** Create a Payment Link for each product. For each link:
   - Metadata (Advanced options): `product` = the product id below. (Or put the link's `plink_…` id in `PAYMENT_LINK_PRODUCTS` in `src/data/site.ts`.)
   - After payment: redirect to `https://learnbylunch.com/thanks/`
   - Add the consent checkbox: "I agree that access starts immediately and that I lose my 14-day right of withdrawal once I open the content."
   - Paste the link URL into `PAYMENT_LINKS` in `src/data/site.ts` under the same product id.

   | Product | id | Price |
   | --- | --- | --- |
   | AI video ads | `course-ai-video-ads` | €39 |
   | Claude Code for non-coders | `course-claude-code-for-non-coders` | €49 |
   | Your first AI agent | `course-first-ai-agent` | €49 |
   | AI chatbot for your website | `course-website-ai-chatbot` | €49 |
   | AI Builder Pack (all 4) | `pack-ai-builder-pack` | €139 |
   | Any workshop | its slug, e.g. `first-ai-project` | see catalog |
   | Any bundle | `bundle-<slug>`, e.g. `bundle-get-started` | see catalog |
4. **Stripe webhook.** Stripe → Developers → Webhooks → Add endpoint `https://learnbylunch.com/api/stripe/webhook/`
   (with the final slash), events `checkout.session.completed`, `checkout.session.async_payment_succeeded`,
   `checkout.session.async_payment_failed`, `charge.refunded`, `charge.dispute.created`, `charge.dispute.closed`. Copy its signing secret (`whsec_…`) into a Cloudflare secret named `STRIPE_WEBHOOK_SECRET`.
5. **Test with Stripe test mode** before going live: buy each product with a test card, check the email arrives, the
   course appears under My learning, and a test refund removes it.

### Access rules
- Paid → access. Fully refunded → access removed. Partly refunded → access kept, amount recorded.
- Dispute opened → access paused; won → restored; lost → stays removed.
- Every Stripe event is stored in `stripe_events`, so retries are processed once. A database failure answers 500 so Stripe retries.
- Certificates need every lesson marked done and the final check passed. Each has a random ID and a public check page.

### Security notes
- Sign-in links: random 32-byte tokens, only their SHA-256 hash is stored, 20-minute expiry (7 days in the order email), single use.
- Sessions: random, stored hashed, `HttpOnly`, `Secure`, `SameSite=Lax`, 30 days. "Sign out on all devices" deletes every session.
- Form posts and API calls must come from this site (exact `Origin` match or `Sec-Fetch-Site: same-origin`).
- Rate limits: 5 sign-in links per email and 30 per IP per hour, recorded atomically.
- Expired links, sessions and rate-limit rows are cleaned up automatically.

### Changing course content

Lessons live in `src/data/courses/<slug>.ts` (blocks are typed in `types.ts`). Courses are read online only: there is no download, and printing a lesson prints a notice instead of the content.

### Local testing

Create `.dev.vars` (not committed) with `SITE_URL=http://localhost:4321`, `DEV_SHOW_LINK=1` and
`STRIPE_WEBHOOK_SECRET=whsec_localtest123`, then `npm run build && npx astro preview`. With `DEV_SHOW_LINK=1` the
sign-in link is shown on screen on localhost only.
