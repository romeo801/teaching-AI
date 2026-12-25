// Saves worksheet answers to the buyer's account, so they appear on every device.
export const prerender = false;
import type { APIRoute } from 'astro';
import { currentUser, sameOrigin } from '../../lib/server/auth';
import { ownsCourse } from '../../lib/server/access';
import { CONTENT } from '../../lib/server/courses';
import { db, now } from '../../lib/server/db';
import { json } from '../../lib/server/http';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const user = await currentUser(cookies);
  if (!user) return json({ error: 'signin' }, 401);
  let b: { course?: string; lesson?: string; id?: string; data?: unknown };
  try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const c = CONTENT[String(b.course)];
  const lesson = c?.lessons.find((l) => l.slug === b.lesson);
  const tpl = lesson?.blocks.find((x) => x.t === 'template' && x.id === b.id);
  if (!c || !lesson || !tpl || tpl.t !== 'template') return json({ error: 'not found' }, 404);
  if (!(await ownsCourse(user.email, c.slug))) return json({ error: 'not owned' }, 403);
  const keys = new Set(tpl.fields.map((f) => f.key));
  const data: Record<string, string> = {};
  if (b.data && typeof b.data === 'object') for (const [k, v] of Object.entries(b.data as Record<string, unknown>)) if (keys.has(k)) data[k] = String(v ?? '').slice(0, 2000);
  await db().prepare(`INSERT INTO worksheets (user_id, course, tpl, data, updated_at) VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, course, tpl) DO UPDATE SET data = excluded.data, updated_at = excluded.updated_at`)
    .bind(user.id, c.slug, `${lesson.slug}.${tpl.id}`, JSON.stringify(data), now()).run();
  return json({ ok: true });
};
