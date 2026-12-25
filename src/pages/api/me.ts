// Tells the page whether someone is signed in (used to show "My courses" and prefill checkout email).
export const prerender = false;
import type { APIRoute } from 'astro';
import { currentUser } from '../../lib/server/auth';
import { json } from '../../lib/server/http';
export const GET: APIRoute = async ({ cookies }) => {
  const u = await currentUser(cookies);
  return json(u ? { signedIn: true, email: u.email } : { signedIn: false });
};
