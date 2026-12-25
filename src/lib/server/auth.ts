// Sign-in with emailed links (no passwords) and cookie sessions.
import type { AstroCookies } from 'astro';
import { cleanup, db, ensureSchema, now } from './db';
import { randomToken, sha256 } from './crypto';
import { env } from './env';

export const COOKIE = 'lbl_session';
const SESSION_DAYS = 30;
export const LINK_MINUTES = 20;

export type User = { id: string; email: string; name: string | null };

export const normEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;
const isLocal = (url: string) => { try { return ['localhost', '127.0.0.1'].includes(new URL(url).hostname); } catch { return false; } };

// Only allow redirects to our own pages.
export function safeNext(next: string | null | undefined, fallback = '/account/') {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\') || /[\r\n]/.test(next)) return fallback;
  return next;
}

export async function createLoginLink(email: string, next: string, minutes = LINK_MINUTES) {
  await ensureSchema();
  const token = randomToken();
  await db().prepare('INSERT INTO login_tokens (token_hash, email, next, expires_at) VALUES (?, ?, ?, ?)')
    .bind(await sha256(token), normEmail(email), safeNext(next), now() + minutes * 60_000).run();
  return `${env.SITE_URL}/auth/verify/?token=${encodeURIComponent(token)}`;
}

// Uses a sign-in token once; returns the user (created on first sign-in) and where to go next.
export async function consumeToken(token: string) {
  await ensureSchema();
  if (!token || token.length > 200) return { error: 'invalid' as const };
  const hash = await sha256(token);
  const row = await db().prepare('SELECT email, next, expires_at, used_at FROM login_tokens WHERE token_hash = ?').bind(hash).first<{ email: string; next: string; expires_at: number; used_at: number | null }>();
  if (!row) return { error: 'invalid' as const };
  if (row.used_at) return { error: 'used' as const };
  if (row.expires_at < now()) return { error: 'expired' as const };
  // Only one request can mark the token used; any parallel attempt gets "used".
  const upd = await db().prepare('UPDATE login_tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL AND expires_at >= ?').bind(now(), hash, now()).run();
  if (!upd.meta.changes) return { error: 'used' as const };
  // Create the account if needed in one atomic step, then read it back.
  await db().prepare('INSERT OR IGNORE INTO users (id, email, created_at) VALUES (?, ?, ?)').bind(crypto.randomUUID(), row.email, now()).run();
  const user = await db().prepare('SELECT id, email, name FROM users WHERE email = ?').bind(row.email).first<User>();
  if (!user) return { error: 'invalid' as const };
  return { user, next: safeNext(row.next) };
}

export async function startSession(cookies: AstroCookies, userId: string) {
  const id = randomToken();
  const expires = now() + SESSION_DAYS * 86_400_000;
  await db().prepare('INSERT INTO sessions (id_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)').bind(await sha256(id), userId, expires, now()).run();
  // Secure everywhere except plain-http local testing.
  cookies.set(COOKIE, id, { path: '/', httpOnly: true, secure: !isLocal(env.SITE_URL), sameSite: 'lax', expires: new Date(expires) });
  if (Math.random() < 0.05) await cleanup(); // tidy expired rows now and then
}

export async function currentUser(cookies: AstroCookies): Promise<User | null> {
  const id = cookies.get(COOKIE)?.value;
  if (!id || id.length > 200) return null;
  await ensureSchema();
  const row = await db().prepare('SELECT u.id, u.email, u.name FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id_hash = ? AND s.expires_at > ?').bind(await sha256(id), now()).first<User>();
  return row ?? null;
}

export async function endSession(cookies: AstroCookies, everywhere = false) {
  const id = cookies.get(COOKIE)?.value;
  if (id) {
    await ensureSchema();
    const hash = await sha256(id);
    if (everywhere) {
      const s = await db().prepare('SELECT user_id FROM sessions WHERE id_hash = ?').bind(hash).first<{ user_id: string }>();
      if (s) await db().prepare('DELETE FROM sessions WHERE user_id = ?').bind(s.user_id).run();
    } else {
      await db().prepare('DELETE FROM sessions WHERE id_hash = ?').bind(hash).run();
    }
  }
  cookies.delete(COOKIE, { path: '/' });
}

// Blocks form posts and API calls from other websites. The browser must say the request came
// from this site: either an exact Origin match (scheme, host and port), or Sec-Fetch-Site: same-origin.
export function sameOrigin(request: Request) {
  const expected = new URL(request.url).origin;
  const origin = request.headers.get('origin');
  const site = request.headers.get('sec-fetch-site');
  if (site && site !== 'same-origin' && site !== 'none') return false;
  if (origin) return origin === expected;
  return site === 'same-origin';
}

// Deletes an account and everything tied to it except purchase records, which tax law requires us to keep.
export async function deleteAccount(userId: string) {
  await ensureSchema();
  await db().batch([
    db().prepare('DELETE FROM sessions WHERE user_id = ?').bind(userId),
    db().prepare('DELETE FROM progress WHERE user_id = ?').bind(userId),
    db().prepare('DELETE FROM quiz_results WHERE user_id = ?').bind(userId),
    db().prepare('DELETE FROM worksheets WHERE user_id = ?').bind(userId),
    db().prepare('DELETE FROM certificates WHERE user_id = ?').bind(userId),
    db().prepare('DELETE FROM users WHERE id = ?').bind(userId),
  ]);
}
