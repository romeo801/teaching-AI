// Stripe calls this after a payment. It records the purchase and emails the buyer a sign-in link.
// Stripe webhook URL:  https://learnbylunch.com/api/stripe/webhook/
// Events to send:      checkout.session.completed, checkout.session.async_payment_succeeded, charge.refunded
export const prerender = false;
import type { APIRoute } from 'astro';
import { env } from '../../../lib/server/env';
import { db, ensureSchema, now } from '../../../lib/server/db';
import { hmacHex, safeEqual } from '../../../lib/server/crypto';
import { createLoginLink, normEmail } from '../../../lib/server/auth';
import { sendEmail, purchaseEmail } from '../../../lib/server/email';
import { grants, isKnownProduct, productTitle } from '../../../data/products';
import { json } from '../../../lib/server/http';
import { PAYMENT_LINK_PRODUCTS } from '../../../data/site';

async function verify(body: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = Object.fromEntries(header.split(',').map((p) => p.split('=') as [string, string]).filter((p) => p[0] === 't'));
  const t = parts.t;
  const sigs = header.split(',').filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // older than 5 minutes
  const expected = await hmacHex(secret, `${t}.${body}`);
  return sigs.some((s) => safeEqual(s, expected));
}

export const POST: APIRoute = async ({ request }) => {
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ error: 'not configured' }, 500);
  const body = await request.text();
  if (!(await verify(body, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET))) return json({ error: 'bad signature' }, 400);
  const event = JSON.parse(body);
  await ensureSchema();
  const o = event.data?.object ?? {};

  if (event.type === 'checkout.session.completed' || event.type === 'checkout.session.async_payment_succeeded') {
    if (o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return json({ received: true, pending: true });
    const email = normEmail(o.customer_details?.email ?? o.customer_email ?? '');
    const product = String(o.metadata?.product ?? PAYMENT_LINK_PRODUCTS[o.payment_link] ?? '').trim();
    if (!email) return json({ error: 'no email' }, 400);
    if (!isKnownProduct(product)) {
      console.error(`Unknown product "${product}" on checkout session ${o.id}. Set metadata product=<id> on the Payment Link.`);
      await db().prepare('INSERT OR IGNORE INTO purchases (id, email, product, amount, currency, payment_intent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
        .bind(o.id, email, product || 'unknown', o.amount_total ?? null, o.currency ?? null, o.payment_intent ?? null, now()).run();
      return json({ received: true, warning: 'unknown product' });
    }
    const ins = await db().prepare('INSERT OR IGNORE INTO purchases (id, email, product, amount, currency, payment_intent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
      .bind(o.id, email, product, o.amount_total ?? null, o.currency ?? null, o.payment_intent ?? null, now()).run();
    if (ins.meta.changes) {
      // First time we see this payment: send the welcome email with a 7-day sign-in link.
      const first = grants(product)[0];
      const next = first?.startsWith('course:') && grants(product).length === 1 ? `/course/${first.slice(7)}/` : '/account/';
      const link = await createLoginLink(email, next, 7 * 24 * 60);
      const m = purchaseEmail(link, productTitle(product));
      await sendEmail(email, m.subject, m.html, m.text);
    }
    return json({ received: true });
  }

  if (event.type === 'charge.refunded' && o.refunded && o.payment_intent) {
    await db().prepare('UPDATE purchases SET refunded_at = ? WHERE payment_intent = ? AND refunded_at IS NULL').bind(now(), o.payment_intent).run();
    return json({ received: true });
  }
  return json({ received: true, ignored: event.type });
};
