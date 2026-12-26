// Grades the final quiz on the server and stores the best result.
export const prerender = false;
import type { APIRoute } from 'astro';
import { currentUser, sameOrigin } from '../../lib/server/auth';
import { ownsCourse } from '../../lib/server/access';
import { CONTENT, PASS } from '../../lib/server/courses';
import { db, now, rateLimit } from '../../lib/server/db';
import { json } from '../../lib/server/http';

export const POST: APIRoute = async ({ request, cookies }) => {
  if (!sameOrigin(request)) return json({ error: 'forbidden' }, 403);
  const user = await currentUser(cookies);
  if (!user) return json({ error: 'signin' }, 401);
  let b: { course?: string; answers?: unknown };
  try { b = await request.json(); } catch { return json({ error: 'bad json' }, 400); }
  const c = CONTENT[String(b.course)];
  if (!c) return json({ error: 'not found' }, 404);
  if (!(await ownsCourse(user.email, c.slug))) return json({ error: 'not owned' }, 403);
  if (!(await rateLimit(`quiz:${user.id}:${c.slug}`, 10, 3_600_000))) return json({ error: 'too many attempts' }, 429);
  const answers = Array.isArray(b.answers) ? b.answers : [];
  const results = c.quiz.map((q, i) => ({ correct: Number(answers[i]) === q.answer, answer: q.answer, why: q.why }));
  const score = results.filter((r) => r.correct).length;
  const passed = score / c.quiz.length >= PASS;
  const prev = await db().prepare('SELECT score, passed_at FROM quiz_results WHERE user_id = ? AND course = ?').bind(user.id, c.slug).first<{ score: number; passed_at: number | null }>();
  if (!prev || score > prev.score || (passed && !prev.passed_at)) {
    await db().prepare(`INSERT INTO quiz_results (user_id, course, score, total, passed_at, updated_at) VALUES (?, ?, ?, ?, ?, ?)
      ON CONFLICT(user_id, course) DO UPDATE SET score = MAX(score, excluded.score), total = excluded.total, passed_at = COALESCE(passed_at, excluded.passed_at), updated_at = excluded.updated_at`)
      .bind(user.id, c.slug, score, c.quiz.length, passed ? now() : null, now()).run();
  }
  // The full answer key is only shown once the quiz is passed. Before that, learners see which
  // questions were right and the explanation for those, so the key can't be read off one attempt.
  const shown = results.map((r) => (passed || r.correct ? r : { correct: false, answer: null, why: null }));
  return json({ score, total: c.quiz.length, passed, results: shown });
};
