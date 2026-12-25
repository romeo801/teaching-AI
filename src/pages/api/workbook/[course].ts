// Sends the PDF workbook to buyers only.
export const prerender = false;
import type { APIRoute } from 'astro';
import { currentUser } from '../../../lib/server/auth';
import { ownsCourse } from '../../../lib/server/access';
import { WORKBOOKS } from '../../../lib/server/workbooks';

export const GET: APIRoute = async ({ params, cookies, redirect }) => {
  const slug = String(params.course);
  const b64 = WORKBOOKS[slug];
  if (!b64) return new Response('Not found', { status: 404 });
  const user = await currentUser(cookies);
  if (!user) return redirect(`/login/?next=${encodeURIComponent(`/course/${slug}/`)}`);
  if (!(await ownsCourse(user.email, slug))) return redirect(`/course/${slug}/`);
  const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
  return new Response(bin, { headers: { 'Content-Type': 'application/pdf', 'Content-Disposition': `attachment; filename="Learn-by-Lunch-${slug}-workbook.pdf"`, 'Cache-Control': 'private, no-store' } });
};
