// Public outline of each course (titles, goals, minutes): safe to show on sales pages.
import { course as a } from '../data/courses/ai-video-ads';
import { course as b } from '../data/courses/claude-code-for-non-coders';
import { course as c } from '../data/courses/first-ai-agent';
import { course as d } from '../data/courses/website-ai-chatbot';
import { course as e } from '../data/courses/grow-on-social-media';
import { course as f } from '../data/courses/claude-for-beginners';
import { course as g } from '../data/courses/chatgpt-for-beginners';
import { course as h } from '../data/courses/first-app-without-code';
import { course as i } from '../data/courses/use-ai-safely';
import { course as j } from '../data/courses/ai-for-spreadsheets';
import { course as k } from '../data/courses/connect-ai-to-your-tools';
import { course as local_seo } from '../data/courses/local-seo-with-ai';
import { course as email_mkt } from '../data/courses/ai-email-marketing';
import { course as research } from '../data/courses/customer-research-and-offers';
import { course as leads } from '../data/courses/ai-lead-generation-crm';
import { course as cash } from '../data/courses/ai-cash-flow-invoices';
import { course as starter } from '../data/courses/first-hour-with-ai';
import { course as freeGbp } from '../data/courses/google-profile-free-check';
export const OUTLINE = Object.fromEntries([a, b, c, d, e, f, g, h, i, j, k, local_seo, email_mkt, research, leads, cash, starter, freeGbp].map((x) => [x.slug, {
  before: x.before,
  lessons: x.lessons.map((l) => ({ slug: l.slug, title: l.title, minutes: l.minutes, goal: l.goal, free: !!l.free })),
  quiz: x.quiz.length,
}]));
