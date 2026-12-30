// Building blocks of a lesson. Text fields accept light formatting: **bold**, *italic*, `code`, [link](https://…).
export type Block =
  | { t: 'p'; text: string }
  | { t: 'h'; text: string }
  | { t: 'list'; items: string[]; ordered?: boolean }
  | { t: 'steps'; id: string; title?: string; items: { id: string; text: string; detail?: string }[] } // checklist, saved per learner
  | { t: 'path'; items: string[] } // where to click, e.g. Settings › Billing
  | { t: 'prompt'; title: string; text: string; note?: string } // copy block, [blanks] highlighted
  | { t: 'template'; id: string; title: string; fields: { key: string; label: string; placeholder: string; long?: boolean }[]; output: string } // fill in, then copy
  | { t: 'tip'; text: string; kind?: 'tip' | 'warn' | 'win' }
  | { t: 'next'; items: string[] } // optional extras after the main task
  | { t: 'compare'; bad: string; good: string; badLabel?: string; goodLabel?: string }
  | { t: 'table'; head: string[]; rows: string[][] }
  | { t: 'check'; q: string; options: string[]; answer: number; why: string } // quick question, instant feedback
  | { t: 'fix'; items: { problem: string; fix: string }[] } // "Stuck?" troubleshooting toggles
  | { t: 'task'; title: string; text: string; done: string } // "Your turn" exercise with a clear finish line
  | { t: 'story'; who: string; text: string } // the running example: what the example business did
  | { t: 'flow'; items: { title: string; text: string }[] } // a process drawn as connected steps
  | { t: 'img'; id: string; alt: string; caption?: string }; // example image; shown only once the file exists (see course-images.ts)

export type Lesson = {
  slug: string;
  title: string;
  minutes: number;
  goal: string; // "By the end of this lesson you will…"
  free?: boolean; // open preview for everyone
  blocks: Block[];
};

export type QuizQ = { q: string; options: string[]; answer: number; why: string };

export type Course = {
  slug: string;
  checked: string; // when the tool steps were last checked, e.g. "December 2026"
  example: string; // the running example used in every lesson
  welcome: string; // intro on the course home page
  before: string[]; // what to have ready
  lessons: Lesson[];
  quiz: QuizQ[]; // final check, pass mark 75%
};
