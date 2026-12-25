import { wireCopy } from './copy';

// Drag-to-compare sliders inside `root`.
export function wireCompare(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.cmp').forEach((c) => {
    const r = c.querySelector<HTMLInputElement>('.cmp-range');
    if (!r || r.dataset.wired) return;
    r.dataset.wired = '1';
    r.addEventListener('input', () => c.style.setProperty('--pos', r.value + '%'));
  });
}

// "Fill in the blanks": typing in a box updates the template and what Copy copies.
export function wireFill(root: ParentNode = document) {
  root.querySelectorAll<HTMLElement>('.pd').forEach((pd) => {
    const box = pd.querySelector<HTMLElement>('.pd-box[data-template]');
    const btn = box?.querySelector<HTMLButtonElement>('button[data-copy]');
    const inputs = pd.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('[data-fill]');
    if (!box || !btn || !inputs.length || box.dataset.wired) return;
    box.dataset.wired = '1';
    const update = () => {
      let text = box.dataset.template!;
      inputs.forEach((i) => {
        const k = i.dataset.fill!, v = i.value.trim();
        if (v) text = text.split(`[${k}]`).join(v);
        box.querySelectorAll<HTMLElement>(`mark[data-b="${CSS.escape(k)}"]`).forEach((m) => {
          m.textContent = v || `[${k}]`; m.classList.toggle('filled', !!v);
        });
      });
      btn.dataset.copy = text;
    };
    inputs.forEach((i) => i.addEventListener('input', update));
  });
}

// Library page: open a prompt in a popup instead of leaving the page.
// The prompt's own page still exists (for search engines, sharing and no-JS).
export function wirePromptModal() {
  const dlg = document.querySelector<HTMLDialogElement>('#prompt-dialog');
  if (!dlg) return;
  const body = dlg.querySelector<HTMLElement>('.dlg-body')!;
  const full = dlg.querySelector<HTMLAnchorElement>('.dlg-full')!;
  const listUrl = location.pathname;

  function open(slug: string, push = true) {
    const tpl = document.querySelector<HTMLTemplateElement>(`template[data-prompt="${slug}"]`);
    if (!tpl) return false;
    body.replaceChildren(tpl.content.cloneNode(true));
    full.href = `/prompts/${slug}/`;
    wireCompare(body); wireCopy(body); wireFill(body);
    if (!dlg.open) dlg.showModal();
    body.scrollTop = 0;
    if (push) history.pushState({ prompt: slug }, '', `?p=${slug}`);
    return true;
  }
  function close(push = true) {
    if (dlg.open) dlg.close();
    if (push && location.search) history.pushState({}, '', listUrl);
  }

  document.querySelectorAll<HTMLAnchorElement>('a[data-open-prompt]').forEach((a) =>
    a.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return; // let new-tab clicks through
      if (open(a.dataset.openPrompt!)) e.preventDefault();
    }),
  );
  dlg.querySelector('.dlg-close')!.addEventListener('click', () => close());
  dlg.addEventListener('click', (e) => { if (e.target === dlg) close(); }); // click outside
  dlg.addEventListener('cancel', (e) => { e.preventDefault(); close(); }); // Escape
  addEventListener('popstate', () => {
    const slug = new URLSearchParams(location.search).get('p');
    slug ? open(slug, false) : close(false);
  });
  const start = new URLSearchParams(location.search).get('p');
  if (start) open(start, false);
}
