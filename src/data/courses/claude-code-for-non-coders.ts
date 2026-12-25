import type { Course } from './types';
export const course: Course = {
  slug: 'claude-code-for-non-coders',
  welcome: 'Draft.',
  before: ['A laptop'],
  lessons: [
    { slug: 'start', title: 'Start here', minutes: 8, goal: 'know the plan', free: true, blocks: [
      { t: 'p', text: 'Hello **world**. See [Claude](https://claude.ai).' },
      { t: 'steps', id: 's1', title: 'Do these', items: [{ id: 'a', text: 'First thing', detail: 'More detail' }, { id: 'b', text: 'Second thing' }] },
      { t: 'path', items: ['Open the app', 'Settings', 'Billing'] },
      { t: 'prompt', title: 'Prompt', text: 'Write a [thing] for [audience].' },
      { t: 'template', id: 'brief', title: 'Your brief', fields: [{ key: 'name', label: 'Business name', placeholder: 'e.g. Sunny Bakery' }, { key: 'aud', label: 'Customers', placeholder: 'e.g. families', long: true }], output: 'My business {name} sells to {aud}.' },
      { t: 'tip', text: 'A tip.' }, { t: 'tip', kind: 'warn', text: 'Careful.' },
      { t: 'compare', bad: 'bad one', good: 'good one' },
      { t: 'table', head: ['A', 'B'], rows: [['1', '2']] },
      { t: 'check', q: 'Which?', options: ['One', 'Two'], answer: 1, why: 'Because two.' },
      { t: 'fix', items: [{ problem: 'It broke', fix: 'Fix it.' }] },
      { t: 'task', title: 'Do it', text: 'Make a thing.', done: 'you have the thing.' },
    ] },
    { slug: 'second', title: 'Second lesson', minutes: 10, goal: 'do more', blocks: [{ t: 'p', text: 'Paid content here.' }] },
  ],
  quiz: [
    { q: 'Q1?', options: ['a', 'b'], answer: 0, why: 'a.' },
    { q: 'Q2?', options: ['a', 'b'], answer: 1, why: 'b.' },
  ],
};
