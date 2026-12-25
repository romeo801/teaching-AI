// Sign-in with emailed links (no passwords) and cookie sessions.
import type { AstroCookies } from 'astro';
import { db, ensureSchema, now } from './db';
import { randomToken, sha256 } from './crypto';
import { env } from './env';

export const COOKIE = 'lbl_session';
const SESSION_DAYS = 30;
export const LINK_MINUTES = 20;

export type User = { id: string; email: string; name: string | null };

export const normEmail = (e: string) => e.trim().toLowerCase();
export const validEmail = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e) && e.length <= 254;

// Only allow redirects to our own pages.
export function safeNext(next: string | null | undefined, fallback = '/account/') {
  if (!next || !next.startsWith('/') || next.startsWith('//') || next.includes('\\')) return fallback;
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
  const hash = await sha256(token);
  const row = await db().prepare('SELECT email, next, expires_at, used_at FROM login_tokens WHERE token_hash = ?').bind(hash).first<{ email: string; next: string; expires_at: number; used_at: number | null }>();
  if (!row) return { error: 'invalid' as const };
  if (row.used_at) return { error: 'used' as const };
  if (row.expires_at < now()) return { error: 'expired' as const };
  const upd = await db().prepare('UPDATE login_tokens SET used_at = ? WHERE token_hash = ? AND used_at IS NULL').bind(now(), hash).run();
  if (!upd.meta.changes) return { error: 'used' as const };
  let user = await db().prepare('SELECT id, email, name FROM users WHERE email = ?').bind(row.email).first<User>();
  if (!user) {
    user = { id: crypto.randomUUID(), email: row.email, name: null };
    await db().prepare('INSERT INTO users (id, email, created_at) VALUES (?, ?, ?)').bind(user.id, user.email, now()).run();
  }
  return { user, next: safeNext(row.next) };
}

export async function startSession(cookies: AstroCookies, userId: string) {
  const id = randomToken();
  const expires = now() + SESSION_DAYS * 86_400_000;
  await db().prepare('INSERT INTO sessions (id_hash, user_id, expires_at, created_at) VALUES (?, ?, ?, ?)').bind(await sha256(id), userId, expires, now()).run();
  cookies.set(COOKIE, id, { path: '/', httpOnly: true, secure: env.SITE_URL.startsWith('https'), sameSite: 'lax', expires: new Date(expires) });
}

export async function currentUser(cookies: AstroCookies): Promise<User | null> {
  const id = cookies.get(COOKIE)?.value;
  if (!id) return null;
  await ensureSchema();
  const row = await db().prepare('SELECT u.id, u.email, u.name FROM sessions s JOIN users u ON u.id = s.user_id WHERE s.id_hash = ? AND s.expires_at > ?').bind(await sha256(id), now()).first<User>();
  return row ?? null;
}

export async function endSession(cookies: AstroCookies) {
  const id = cookies.get(COOKIE)?.value;
  if (id) await db().prepare('DELETE FROM sessions WHERE id_hash = ?').bind(await sha256(id)).run();
  cookies.delete(COOKIE, { path: '/' });
}

// Blocks form posts from other websites.
export function sameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return true; // same-origin form posts from older browsers
  try { return new URL(origin).host === new URL(request.url).host; } catch { return false; }
}
