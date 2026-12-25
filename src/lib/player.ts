// Lesson page behaviour: checklists, worksheets, quick checks, copy buttons and "mark as done".
// Buyers' ticks and worksheet answers are saved to their account; free-preview readers' stay on this device.
import { wireCopy } from './copy';

const store = {
  get(k: string) { try { return localStorage.getItem(k); } catch { return null; } },
  set(k: string, v: string) { try { localStorage.setItem(k, v); } catch { /* private mode or full */ } },
};
function parse<T>(text: string | null | undefined, fallback: T): T {
  if (!text) return fallback;
  try { const v = JSON.parse(text); return v ?? fallback; } catch { return fallback; }
}

async function post(url: string, body: unknown, keepalive = false) {
  const r = await fetch(url, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body), keepalive });
  if (r.status === 401) { location.href = `/login/?next=${encodeURIComponent(location.pathname)}`; throw new Error('signin'); }
  if (!r.ok) throw new Error(String(r.status));
  return r.json();
}

// Runs a save after a short pause; flush() sends anything still waiting right away.
function debounced(fn: (keepalive: boolean) => Promise<unknown>, wait = 500) {
  let timer: number | undefined;
  let pending = false;
  return {
    schedule() { pending = true; clearTimeout(timer); timer = window.setTimeout(() => { pending = false; fn(false).catch(() => {}); }, wait); },
    async flush(keepalive = false) { if (!pending) return; pending = false; clearTimeout(timer); await fn(keepalive); },
  };
}

export function wirePlayer() {
  const root = document.querySelector<HTMLElement>('.player');
  if (!root) return;
  const { course = '', lesson = '' } = root.dataset;
  const owner = root.dataset.owner === '1';
  const status = root.querySelector<HTMLElement>('.save-state');
  const say = (t: string) => { if (status) status.textContent = t; };
  const fail = () => say('Could not save. Check your connection; we\'ll try again on your next change.');
  wireCopy(root);
  const flushers: ((keepalive: boolean) => Promise<void>)[] = [];

  // Checklists.
  const boxes = [...root.querySelectorAll<HTMLInputElement>('input[data-step]')];
  const localKey = `lbl:steps:${course}:${lesson}`;
  if (!owner) {
    const saved = parse<string[]>(store.get(localKey), []);
    if (Array.isArray(saved)) boxes.forEach((b) => (b.checked = saved.includes(b.dataset.step!)));
  }
  const ticked = () => boxes.filter((x) => x.checked).map((x) => x.dataset.step!);
  const stepSaver = debounced((keepalive) => { say('Saving…'); return post('/api/progress/', { course, lesson, steps: ticked() }, keepalive).then(() => say('Progress saved'), (e) => { fail(); throw e; }); });
  flushers.push((k) => stepSaver.flush(k));
  boxes.forEach((b) => b.addEventListener('change', () => {
    if (!owner) store.set(localKey, JSON.stringify(ticked()));
    else stepSaver.schedule();
  }));

  // Worksheets: live result, saved as you type.
  root.querySelectorAll<HTMLElement>('[data-tpl]').forEach((tpl) => {
    const key = `lbl:tpl:${tpl.dataset.tpl}`;
    const out = tpl.dataset.output ?? '';
    const fields = [...tpl.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-key]')];
    const textEl = tpl.querySelector<HTMLElement>('.tpl-text')!;
    const btn = tpl.querySelector<HTMLButtonElement>('.tpl-out button[data-copy]')!;
    const note = tpl.querySelector<HTMLElement>('.tpl-note');
    if (note) note.textContent = owner ? 'Saved to your account as you type, on every device.' : 'Saved on this device as you type.';
    const saved = owner ? parse<Record<string, string>>(tpl.dataset.saved, {}) : parse<Record<string, string>>(store.get(key), {});
    fields.forEach((f) => { const v = saved[f.dataset.key!]; if (typeof v === 'string') f.value = v; });
    const labelOf = (k: string) => tpl.querySelector(`[data-key="${k}"]`)?.closest('label')?.querySelector('span')?.textContent ?? k;
    const values = () => Object.fromEntries(fields.map((f) => [f.dataset.key!, f.value.trim()]));
    const saver = debounced((keepalive) => post('/api/worksheet/', { course, lesson, id: tpl.dataset.tplId, data: Object.fromEntries(fields.map((f) => [f.dataset.key!, f.value])) }, keepalive).catch((e) => { fail(); throw e; }), 800);
    flushers.push((k) => saver.flush(k));
    const render = () => {
      const vals = values();
      textEl.replaceChildren();
      out.split(/(\{\w+\})/g).forEach((part) => {
        const m = part.match(/^\{(\w+)\}$/);
        if (!m) { textEl.append(part); return; }
        const mark = document.createElement('mark');
        mark.textContent = vals[m[1]] || `[${labelOf(m[1])}]`;
        if (vals[m[1]]) mark.className = 'filled';
        textEl.append(mark);
      });
      btn.dataset.copy = out.replace(/\{(\w+)\}/g, (_x, k) => vals[k] || `[${labelOf(k)}]`);
    };
    fields.forEach((f) => f.addEventListener('input', () => {
      render();
      if (owner) saver.schedule();
      else store.set(key, JSON.stringify(Object.fromEntries(fields.map((x) => [x.dataset.key!, x.value]))));
    }));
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

  const flushAll = (keepalive = false) => Promise.all(flushers.map((f) => f(keepalive).catch(() => {})));
  // Save anything still waiting when the reader leaves or switches apps.
  window.addEventListener('pagehide', () => { flushAll(true); });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushAll(true); });
  root.querySelectorAll<HTMLAnchorElement>('a[href^="/course/"]').forEach((a) => a.addEventListener('click', () => { flushAll(true); }));

  // Mark as done, then go to the next lesson. A lesson that's already done just moves on.
  const done = root.querySelector<HTMLButtonElement>('#complete');
  done?.addEventListener('click', async () => {
    done.disabled = true;
    try {
      await flushAll();
      if (done.getAttribute('aria-pressed') !== 'true') { say('Saving…'); await post('/api/progress/', { course, lesson, done: true }); }
      location.href = done.dataset.next!;
    } catch {
      done.disabled = false;
      say('Could not save. Check your connection and try again.');
    }
  });
}
