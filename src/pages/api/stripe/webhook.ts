// Stripe calls this after payments, refunds and disputes. It grants or removes course access.
// Stripe webhook URL:  https://learnbylunch.com/api/stripe/webhook/   (keep the final slash)
// Events to send:      checkout.session.completed, checkout.session.async_payment_succeeded,
//                      checkout.session.async_payment_failed, charge.refunded,
//                      charge.dispute.created, charge.dispute.closed
//
// Access policy:
//   - Paid in full            → access.
//   - Fully refunded          → access removed.
//   - Partly refunded         → access kept (a goodwill or price-difference refund); the amount is recorded.
//                               To remove one add-on from an order, refund the whole order and sell the rest again.
//   - Dispute opened          → access paused.  Dispute won → access back.  Dispute lost → stays removed.
export const prerender = false;
import type { APIRoute } from 'astro';
import { env } from '../../../lib/server/env';
import { db, ensureSchema, now } from '../../../lib/server/db';
import { hmacHex, safeEqual } from '../../../lib/server/crypto';
import { createLoginLink, normEmail } from '../../../lib/server/auth';
import { sendEmail, purchaseEmail } from '../../../lib/server/email';
import { grants, isKnownProduct, productTitle, expectedPrice } from '../../../data/products';
import { PAYMENT_LINK_PRODUCTS } from '../../../data/site';
import { json } from '../../../lib/server/http';

async function verify(body: string, header: string | null, secret: string) {
  if (!header) return false;
  const parts = header.split(',').map((p) => p.trim());
  const t = parts.find((p) => p.startsWith('t='))?.slice(2);
  const sigs = parts.filter((p) => p.startsWith('v1=')).map((p) => p.slice(3));
  if (!t || !/^\d+$/.test(t) || !sigs.length) return false;
  if (Math.abs(Date.now() / 1000 - Number(t)) > 300) return false; // older than 5 minutes
  const expected = await hmacHex(secret, `${t}.${body}`);
  return sigs.some((s) => safeEqual(s, expected));
}

const log = (data: Record<string, unknown>) => console.log(JSON.stringify({ source: 'stripe-webhook', ...data }));

type Outcome = { status: string; detail?: string };

type Line = { product: string; amount: number | null };

// The products in a paid Checkout Session. With STRIPE_SECRET_KEY set (a restricted key that can
// read Checkout Sessions is enough), every line item counts: main product, optional items and
// cross-sells. Each Stripe product needs metadata  product = <id>. Without the key, only the
// Payment Link's own product counts (metadata on the link, or PAYMENT_LINK_PRODUCTS).
async function orderLines(o: any): Promise<Line[]> {
  const main = String(o.metadata?.product || PAYMENT_LINK_PRODUCTS[o.payment_link] || '').trim();
  const out: Line[] = [];
  if (env.STRIPE_SECRET_KEY && typeof o.id === 'string') {
    const r = await fetch(`https://api.stripe.com/v1/checkout/sessions/${encodeURIComponent(o.id)}/line_items?limit=20&expand[]=data.price.product`, {
      headers: { Authorization: `Bearer ${env.STRIPE_SECRET_KEY}` },
    });
    if (!r.ok) throw new Error(`stripe line_items ${r.status}`); // 500, so Stripe retries
    const body: any = await r.json();
    for (const li of body?.data ?? []) {
      const id = String(li?.price?.product?.metadata?.product || li?.price?.metadata?.product || '').trim();
      if (isKnownProduct(id) && !out.some((x) => x.product === id)) out.push({ product: id, amount: li.amount_total ?? null });
      else if (!isKnownProduct(id)) log({ warning: 'line item without a known product id', session: o.id, price: li?.price?.id });
    }
  }
  // The main product goes first, so its row keeps the session id.
  if (isKnownProduct(main)) {
    const at = out.findIndex((x) => x.product === main);
    const line = at >= 0 ? out.splice(at, 1)[0] : { product: main, amount: out.length ? null : (o.amount_total ?? null) };
    out.unshift(line);
  }
  return out;
}

async function handle(event: any): Promise<Outcome> {
  const o = event.data?.object ?? {};
  switch (event.type) {
    case 'checkout.session.completed':
    case 'checkout.session.async_payment_succeeded': {
      if (o.mode && o.mode !== 'payment') return { status: 'ignored', detail: `mode ${o.mode}` };
      if (o.payment_status !== 'paid' && o.payment_status !== 'no_payment_required') return { status: 'pending', detail: o.payment_status };
      const email = normEmail(o.customer_details?.email ?? o.customer_email ?? '');
      if (!email) return { status: 'error', detail: 'no email on session' };
      if (o.currency && o.currency !== 'eur') log({ warning: 'unexpected currency', session: o.id, currency: o.currency });
      const lines = await orderLines(o);
      if (!lines.length) {
        await db().prepare('INSERT OR IGNORE INTO purchases (id, email, product, amount, currency, payment_intent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .bind(o.id, email, 'unknown', o.amount_total ?? null, o.currency ?? null, o.payment_intent ?? null, now()).run();
        return { status: 'unknown_product', detail: 'Set metadata product=<id> on the Payment Link and on each Stripe product.' };
      }
      // One purchases row per item. The first keeps the session id (as before); add-ons get "<session>:<product>".
      const fresh: string[] = [];
      for (const [i, l] of lines.entries()) {
        const expect = expectedPrice(l.product);
        if (expect !== null && typeof l.amount === 'number' && l.amount > expect * 100) log({ warning: 'amount above list price', session: o.id, amount: l.amount, product: l.product });
        const ins = await db().prepare('INSERT OR IGNORE INTO purchases (id, email, product, amount, currency, payment_intent, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)')
          .bind(i === 0 ? o.id : `${o.id}:${l.product}`, email, l.product, l.amount, o.currency ?? null, o.payment_intent ?? null, now()).run();
        if (ins.meta.changes) fresh.push(l.product);
      }
      if (fresh.length) {
        const g = fresh.flatMap((p) => grants(p));
        const next = g.length === 1 && g[0].startsWith('course:') ? `/course/${g[0].slice(7)}/` : '/account/';
        const link = await createLoginLink(email, next, 7 * 24 * 60);
        const m = purchaseEmail(link, fresh.map((p) => productTitle(p)).join(' + '));
        const sent = await sendEmail(email, m.subject, m.html, m.text);
        if (!sent.ok) log({ warning: 'welcome email not sent', session: o.id });
      }
      return { status: 'granted', detail: lines.map((l) => l.product).join(',') };
    }
    case 'checkout.session.async_payment_failed':
      return { status: 'payment_failed', detail: o.id };
    case 'charge.refunded': {
      if (!o.payment_intent) return { status: 'ignored', detail: 'no payment_intent' };
      const full = o.refunded === true || (typeof o.amount === 'number' && o.amount_refunded >= o.amount);
      await db().prepare('UPDATE purchases SET refunded_amount = ?, refunded_at = CASE WHEN ? THEN COALESCE(refunded_at, ?) ELSE refunded_at END WHERE payment_intent = ?')
        .bind(o.amount_refunded ?? 0, full ? 1 : 0, now(), o.payment_intent).run();
      return { status: full ? 'refunded_full' : 'refunded_partial', detail: String(o.amount_refunded ?? 0) };
    }
    case 'charge.dispute.created': {
      if (!o.payment_intent) return { status: 'ignored', detail: 'no payment_intent' };
      await db().prepare('UPDATE purchases SET disputed_at = COALESCE(disputed_at, ?) WHERE payment_intent = ?').bind(now(), o.payment_intent).run();
      return { status: 'access_paused', detail: o.reason };
    }
    case 'charge.dispute.closed': {
      if (!o.payment_intent) return { status: 'ignored', detail: 'no payment_intent' };
      if (o.status === 'won') {
        await db().prepare('UPDATE purchases SET disputed_at = NULL WHERE payment_intent = ?').bind(o.payment_intent).run();
        return { status: 'access_restored' };
      }
      return { status: 'dispute_closed', detail: o.status };
    }
    default:
      return { status: 'ignored', detail: event.type };
  }
}

export const POST: APIRoute = async ({ request }) => {
  if (!env.STRIPE_WEBHOOK_SECRET) return json({ error: 'not configured' }, 500);
  const body = await request.text();
  if (!(await verify(body, request.headers.get('stripe-signature'), env.STRIPE_WEBHOOK_SECRET))) return json({ error: 'bad signature' }, 400);
  let event: any;
  try { event = JSON.parse(body); } catch { return json({ error: 'bad json' }, 400); }
  if (typeof event?.id !== 'string' || typeof event?.type !== 'string') return json({ error: 'bad event' }, 400);
  try {
    await ensureSchema();
    const seen = await db().prepare('SELECT status, received_at FROM stripe_events WHERE id = ?').bind(event.id).first<{ status: string; received_at: number }>();
    const stuck = seen?.status === 'processing' && seen.received_at < now() - 300_000;
    if (seen && seen.status !== 'failed' && !stuck) return json({ received: true, duplicate: true });
    await db().prepare('INSERT OR REPLACE INTO stripe_events (id, type, status, received_at) VALUES (?, ?, ?, ?)').bind(event.id, event.type, 'processing', now()).run();
    const out = await handle(event);
    await db().prepare('UPDATE stripe_events SET status = ?, detail = ?, processed_at = ? WHERE id = ?').bind(out.status, out.detail ?? null, now(), event.id).run();
    log({ event: event.id, type: event.type, session: event.data?.object?.id, outcome: out.status, detail: out.detail });
    return json({ received: true, outcome: out.status });
  } catch (e) {
    // A database or email failure: mark it failed and answer 500 so Stripe retries later.
    log({ event: event.id, type: event.type, outcome: 'failed', error: String(e) });
    try { await db().prepare('UPDATE stripe_events SET status = ?, detail = ? WHERE id = ?').bind('failed', String(e).slice(0, 300), event.id).run(); } catch { /* ignore */ }
    return json({ error: 'temporary failure' }, 500);
  }
};
