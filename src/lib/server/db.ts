// Database setup with numbered migrations. Each migration runs once, in order, the first time
// the Worker touches the database after a deploy. Never edit a migration that has shipped:
// add a new one at the end instead.
import { env } from './env';

const MIGRATIONS: string[][] = [
  // 1: accounts, sign-in, purchases, progress
  [
    `CREATE TABLE IF NOT EXISTS users (id TEXT PRIMARY KEY, email TEXT UNIQUE NOT NULL, name TEXT, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS login_tokens (token_hash TEXT PRIMARY KEY, email TEXT NOT NULL, next TEXT, expires_at INTEGER NOT NULL, used_at INTEGER)`,
    `CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, user_id TEXT NOT NULL, expires_at INTEGER NOT NULL, created_at INTEGER NOT NULL)`,
    `CREATE TABLE IF NOT EXISTS purchases (id TEXT PRIMARY KEY, email TEXT NOT NULL, product TEXT NOT NULL, amount INTEGER, currency TEXT, payment_intent TEXT, created_at INTEGER NOT NULL, refunded_at INTEGER)`,
    `CREATE INDEX IF NOT EXISTS purchases_email ON purchases(email)`,
    `CREATE TABLE IF NOT EXISTS progress (user_id TEXT NOT NULL, course TEXT NOT NULL, lesson TEXT NOT NULL, steps TEXT, done_at INTEGER, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course, lesson))`,
    `CREATE TABLE IF NOT EXISTS quiz_results (user_id TEXT NOT NULL, course TEXT NOT NULL, score INTEGER NOT NULL, total INTEGER NOT NULL, passed_at INTEGER, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course))`,
    `CREATE TABLE IF NOT EXISTS rate_limits (key TEXT NOT NULL, at INTEGER NOT NULL)`,
    `CREATE INDEX IF NOT EXISTS rate_limits_key ON rate_limits(key, at)`,
  ],
  // 2: refunds, disputes, Stripe event log, worksheets, certificates
  [
    `ALTER TABLE purchases ADD COLUMN refunded_amount INTEGER NOT NULL DEFAULT 0`,
    `ALTER TABLE purchases ADD COLUMN disputed_at INTEGER`,
    `CREATE INDEX IF NOT EXISTS purchases_pi ON purchases(payment_intent)`,
    `CREATE TABLE IF NOT EXISTS stripe_events (id TEXT PRIMARY KEY, type TEXT NOT NULL, status TEXT NOT NULL, detail TEXT, received_at INTEGER NOT NULL, processed_at INTEGER)`,
    `CREATE TABLE IF NOT EXISTS worksheets (user_id TEXT NOT NULL, course TEXT NOT NULL, tpl TEXT NOT NULL, data TEXT NOT NULL, updated_at INTEGER NOT NULL, PRIMARY KEY (user_id, course, tpl))`,
    `CREATE TABLE IF NOT EXISTS certificates (id TEXT PRIMARY KEY, user_id TEXT NOT NULL, course TEXT NOT NULL, name TEXT NOT NULL, issued_at INTEGER NOT NULL, UNIQUE (user_id, course))`,
    `CREATE INDEX IF NOT EXISTS sessions_user ON sessions(user_id)`,
  ],
  // 3: team training enquiries from /teams/
  [
    `CREATE TABLE IF NOT EXISTS team_enquiries (id TEXT PRIMARY KEY, name TEXT NOT NULL, email TEXT NOT NULL, company TEXT, size TEXT, format TEXT, message TEXT, created_at INTEGER NOT NULL)`,
  ],
];

let ready: Promise<void> | null = null;

async function migrate() {
  const DB = env.DB;
  await DB.prepare('CREATE TABLE IF NOT EXISTS schema_version (version INTEGER NOT NULL)').run();
  const row = await DB.prepare('SELECT MAX(version) AS v FROM schema_version').first<{ v: number | null }>();
  let v = row?.v ?? 0;
  for (; v < MIGRATIONS.length; v++) {
    // A batch runs as one transaction: a migration lands whole or not at all.
    await DB.batch([...MIGRATIONS[v].map((s) => DB.prepare(s)), DB.prepare('INSERT INTO schema_version (version) VALUES (?)').bind(v + 1)]);
  }
}

export function db() {
  return env.DB;
}
export async function ensureSchema() {
  if (!ready) ready = migrate().catch((e) => { ready = null; throw e; });
  return ready;
}
export const now = () => Date.now();

// Allow at most `max` actions per key within `windowMs`. The attempt is recorded first and then
// counted in the same transaction, so simultaneous requests can't slip past the limit.
export async function rateLimit(key: string, max: number, windowMs: number) {
  await ensureSchema();
  const t = now();
  const [, counted] = await db().batch([
    db().prepare('INSERT INTO rate_limits (key, at) VALUES (?, ?)').bind(key, t),
    db().prepare('SELECT COUNT(*) AS n FROM rate_limits WHERE key = ? AND at > ?').bind(key, t - windowMs),
  ]);
  const n = (counted.results[0] as { n: number } | undefined)?.n ?? 0;
  return n <= max;
}

// Removes expired sign-in links, sessions and old rate-limit rows. Called now and then from normal requests.
export async function cleanup() {
  const t = now();
  await db().batch([
    db().prepare('DELETE FROM login_tokens WHERE expires_at < ?').bind(t - 86_400_000),
    db().prepare('DELETE FROM sessions WHERE expires_at < ?').bind(t),
    db().prepare('DELETE FROM rate_limits WHERE at < ?').bind(t - 86_400_000),
  ]);
}
