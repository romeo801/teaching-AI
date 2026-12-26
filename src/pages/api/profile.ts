// Saves the name printed on certificates.
export const prerender = false;
import type { APIRoute } from 'astro';
import { currentUser, sameOrigin, safeNext } from '../../lib/server/auth';
import { db } from '../../lib/server/db';
export const POST: APIRoute = async ({ request, cookies, redirect }) => {
  if (!sameOrigin(request)) return new Response('Forbidden', { status: 403 });
  const user = await currentUser(cookies);
  if (!user) return redirect('/login/', 303);
  const form = await request.formData();
  const name = String(form.get('name') ?? '').replace(/\s+/g, ' ').trim().slice(0, 80);
  if (name) await db().prepare('UPDATE users SET name = ? WHERE id = ?').bind(name, user.id).run();
  return redirect(safeNext(String(form.get('back') ?? '')), 303);
};
