// Course content (server only). Never import this from a prerendered page.
import type { Course } from '../../data/courses/types';
import { course as videoAds } from '../../data/courses/ai-video-ads';
import { course as claudeCode } from '../../data/courses/claude-code-for-non-coders';
import { course as agent } from '../../data/courses/first-ai-agent';
import { course as chatbot } from '../../data/courses/website-ai-chatbot';
import { course as social } from '../../data/courses/grow-on-social-media';
import { course as beginners } from '../../data/courses/claude-for-beginners';
import { course as chatgpt } from '../../data/courses/chatgpt-for-beginners';
import { course as firstApp } from '../../data/courses/first-app-without-code';
import { course as useSafely } from '../../data/courses/use-ai-safely';
import { course as sheets } from '../../data/courses/ai-for-spreadsheets';
import { course as connect } from '../../data/courses/connect-ai-to-your-tools';
import { course as local_seo } from '../../data/courses/local-seo-with-ai';
import { course as email_mkt } from '../../data/courses/ai-email-marketing';
import { course as research } from '../../data/courses/customer-research-and-offers';
import { course as leads } from '../../data/courses/ai-lead-generation-crm';
import { course as cash } from '../../data/courses/ai-cash-flow-invoices';
import { course as starter } from '../../data/courses/first-hour-with-ai';
import { course as freeGbp } from '../../data/courses/google-profile-free-check';
import { db, ensureSchema } from './db';

export const CONTENT: Record<string, Course> = Object.fromEntries([videoAds, claudeCode, agent, chatbot, social, beginners, chatgpt, firstApp, useSafely, sheets, connect, local_seo, email_mkt, research, leads, cash, starter, freeGbp].map((c) => [c.slug, c]));
export const PASS = 0.75;

export async function progressFor(userId: string, course: string) {
  await ensureSchema();
  const { results } = await db().prepare('SELECT lesson, steps, done_at FROM progress WHERE user_id = ? AND course = ?').bind(userId, course).all<{ lesson: string; steps: string | null; done_at: number | null }>();
  const done = new Set(results.filter((r) => r.done_at).map((r) => r.lesson));
  const steps: Record<string, string[]> = {};
  for (const r of results) { try { steps[r.lesson] = r.steps ? JSON.parse(r.steps) : []; } catch { steps[r.lesson] = []; } }
  const quiz = await db().prepare('SELECT score, total, passed_at FROM quiz_results WHERE user_id = ? AND course = ?').bind(userId, course).first<{ score: number; total: number; passed_at: number | null }>();
  const ws = await db().prepare('SELECT tpl, data FROM worksheets WHERE user_id = ? AND course = ?').bind(userId, course).all<{ tpl: string; data: string }>();
  const worksheets: Record<string, Record<string, string>> = {};
  for (const r of ws.results) { try { worksheets[r.tpl] = JSON.parse(r.data); } catch { /* skip */ } }
  const c = CONTENT[course];
  const pct = c ? Math.round((c.lessons.filter((l) => done.has(l.slug)).length / c.lessons.length) * 100) : 0;
  return { done, steps, quiz, pct, worksheets };
}
