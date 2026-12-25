// Database: tables are created on first use, so no manual setup is needed.
import { env } from './env';

let ready: Promise<void> | null = null;
const SCHEMA = [
  `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS login_tokens (token_hash TEXT PRIMARY KEY, email TEXT NOT NULL, next TEXT, expires_at INTEGER NOT NULL, used_at INTEGER)`,
  `CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL)`,
  `CREATE TABLE IF NOT EXISTS purchases (id TEXT PRIMARY KEY, email TEXT NOT NULL, product TEXT NOT NULL, amount INTEGER, currency TEXT, payment_intent TEXT, created_at INTEGER NOT NULL, refunded_at INTEGER)`,
  `CREATE INDEX IF NOT EXISTS purchases_email ON purchases(email)`,
  `CREATE TABLE IF NOT EXISTS progress (user_id TEXT NOT NULL, course TEXT NOT NULL, lesson TEXT NOT NULL, steps TEXT, done_at INTEGER, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course, lesson))`,
  `CREATE TABLE IF NOT EXISTS quiz_results (user_id TEXT NOT NULL, course TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, passed_at INTEGER, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course))`,
  `CREATE TABLE IF NOT EXISTS rate_limits (key TEXT NOT NULL, at INTEGER NOT NULL)`,
  `CREATE INDEX IF NOT EXISTS rate_limits_key ON rate_limits(key, at)`,
];

export function db() {
  return env.DB;
}
export async function ensureSchema() {
  if (!ready) ready = env.DB.batch(SCHEMA.map((s) => env.DB.prepare(s))).then(() => undefined).catch((e) => { ready = null; throw e; });
  return ready;
}
export const now = () => Date.now();

// Allow at most `max` actions per key within `windowMs`.
export async function rateLimit(key: string, max: number, windowMs: number) {
  await ensureSchema();
  const since = now() - windowMs;
  const row = await db().prepare('SELECT COUNT(*) AS n FROM rate_limits WHERE key = ? AND at > ?').bind(key, since).first<{ n: number }>();
  if ((row?.n ?? 0) >= max) return false;
  await db().batch([
    db().prepare('INSERT INTO rate_limits (key, at) VALUES (?, ?)').bind(key, now()),
    db().prepare('DELETE FROM rate_limits WHERE at < ?').bind(now() - 86_400_000),
  ]);
  return true;
}
