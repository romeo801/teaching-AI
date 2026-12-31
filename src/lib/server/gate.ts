// Shared checks for course pages: who is signed in, do they own the course.
import type { AstroGlobal } from 'astro';
import { currentUser } from './auth';
import { ownsCourse } from './access';
import { CONTENT } from './courses';
import { COURSE_BY_SLUG } from '../../data/courses/meta';

export async function courseGate(Astro: AstroGlobal) {
  const slug = String(Astro.params.course);
  const course = CONTENT[slug];
  const meta = COURSE_BY_SLUG[slug];
  if (!course || !meta) return { notFound: true as const };
  const user = await currentUser(Astro.cookies);
  // Free courses (price 0) open to anyone signed in.
  const owns = user ? (meta.price === 0 || await ownsCourse(user.email, slug)) : false;
  Astro.response.headers.set('Cache-Control', 'private, no-store');
  return { course, meta, user, owns, slug };
}
