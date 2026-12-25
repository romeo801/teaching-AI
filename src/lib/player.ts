// Lesson page behaviour: checklists, templates, quick checks, copy buttons and "mark as done".
import { wireCopy } from './copy';

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode */ } },
};

async function save(course: string, lesson: string, body: Record<string, unknown>) {
  const r = await fetch('/api/progress/', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ course, lesson, ...body }) });
  if (r.status === 401) { location.href = `/login/?next=${encodeURIComponent(location.pathname)}`; throw new Error('signin'); }
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

export function wirePlayer() {
  const root = document.querySelector<HTMLElement>('.player');
  if (!root) return;
  const { course = '', lesson = '' } = root.dataset;
  const owner = root.dataset.owner === '1';
  const status = root.querySelector<HTMLElement>('.save-state');
  const say = (t: string) => { if (status) status.textContent = t; };
  wireCopy(root);

  // Checklists: saved to the account (or this device for the free preview).
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[data-step]')];
  const localKey = `lbl:steps:${course}:${lesson}`;
  if (!owner) {
    const saved = JSON.parse(store.get(localKey) ?? '[]') as string[];
    boxes.forEach((b) => (b.checked = saved.includes(b.dataset.step!)));
  }
  let timer: number | undefined;
  boxes.forEach((b) => b.addEventListener('change', () => {
    const steps = boxes.filter((x) => x.checked).map((x) => x.dataset.step!);
    if (!owner) { store.set(localKey, JSON.stringify(steps)); return; }
    clearTimeout(timer);
    say('Saving…');
    timer = window.setTimeout(() => save(course, lesson, { steps }).then(() => say('Progress saved')).catch(() => say('Could not save. Check your connection; your ticks will save next time.')), 400);
  }));

  // Fill-in templates: live result, kept on this device.
  root.querySelectorAll<HTMLElement>('[data-tpl]').forEach((tpl) => {
    const key = `lbl:tpl:${tpl.dataset.tpl}`;
    const out = tpl.dataset.output ?? '';
    const fields = [...tpl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-key]')];
    const textEl = tpl.querySelector<HTMLElement>('.tpl-text')!;
    const btn = tpl.querySelector<HTMLButtonElement>('.tpl-out button[data-copy]')!;
    const saved = JSON.parse(store.get(key) ?? '{}') as Record<string, string>;
    fields.forEach((f) => { if (saved[f.dataset.key!]) f.value = saved[f.dataset.key!]; });
    const labelOf = (k: string) => tpl.querySelector(`[data-key="${k}"]`)?.closest('label')?.querySelector('span')?.textContent ?? k;
    const render = () => {
      const vals: Record<string, string> = {};
      fields.forEach((f) => (vals[f.dataset.key!] = f.value.trim()));
      textEl.innerHTML = '';
      out.split(/(\{\w+\})/g).forEach((part) => {
        const m = part.match(/^\{(\w+)\}$/);
        if (!m) { textEl.append(part); return; }
        const mark = document.createElement('mark');
        mark.textContent = vals[m[1]] || `[${labelOf(m[1])}]`;
        if (vals[m[1]]) mark.className = 'filled';
        textEl.append(mark);
      });
      btn.dataset.copy = out.replace(/\{(\w+)\}/g, (_x, k) => vals[k] || `[${labelOf(k)}]`);
      store.set(key, JSON.stringify(vals));
    };
    fields.forEach((f) => f.addEventListener('input', render));
    render();
  });

  // Quick checks: instant feedback, try again allowed.
  root.querySelectorAll<HTMLElement>('[data-check]').forEach((c) => {
    const answer = Number(c.dataset.answer);
    const why = c.querySelector<HTMLElement>('.why')!;
    c.querySelectorAll<HTMLButtonElement>('.opt').forEach((o) => o.addEventListener('click', () => {
      const ok = Number(o.dataset.i) === answer;
      c.querySelectorAll('.opt').forEach((x) => x.classList.remove('right', 'wrong'));
      o.classList.add(ok ? 'right' : 'wrong');
      if (!ok) c.querySelector(`.opt[data-i="${answer}"]`)?.classList.add('right');
      why.hidden = false;
      why.querySelector('.res')!.textContent = ok ? 'Correct.' : 'Not quite.';
    }));
  });

  // Mark as done, then go to the next lesson.
  const done = root.querySelector<HTMLButtonElement>('#complete');
  done?.addEventListener('click', async () => {
    done.disabled = true;
    say('Saving…');
    try {
      await save(course, lesson, { done: true });
      location.href = done.dataset.next!;
    } catch {
      done.disabled = false;
      say('Could not save. Check your connection and try again.');
    }
  });
}
