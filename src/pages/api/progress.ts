// Saves checklist ticks and finished lessons for the signed-in buyer.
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
  let b: { course?: string; lesson?: string; steps?: unknown; done?: unknown };
  try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const c = CONTENT[String(b.course)];
  const lesson = c?.lessons.find((l) => l.slug === b.lesson);
  if (!c || !lesson) return json({ error: 'not found' }, 404);
  if (!(await ownsCourse(user.email, c.slug))) return json({ error: 'not owned' }, 403);
  const valid = new Set(lesson.blocks.flatMap((x) => (x.t === 'steps' ? x.items.map((s) => `${x.id}.${s.id}`) : [])));
  const prev = await db().prepare('SELECT steps, done_at FROM progress WHERE user_id = ? AND course = ? AND lesson = ?').bind(user.id, c.slug, lesson.slug).first<{ steps: string | null; done_at: number | null }>();
  const steps = Array.isArray(b.steps) ? b.steps.map(String).filter((s) => valid.has(s)) : prev?.steps ? JSON.parse(prev.steps) : [];
  const done = typeof b.done === 'boolean' ? (b.done ? prev?.done_at ?? now() : null) : prev?.done_at ?? null;
  await db().prepare(`INSERT INTO progress (user_id, course, lesson, steps, done_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)
    ON CONFLICT(user_id, course, lesson) DO UPDATE SET steps = excluded.steps, done_at = excluded.done_at, updated_at = excluded.updated_at`)
    .bind(user.id, c.slug, lesson.slug, JSON.stringify(steps), done, now()).run();
  return json({ ok: true, steps, done: !!done });
};
