// "Copy prompt" buttons: copies data-copy text and confirms for 2 seconds.
export function wireCopy(root: ParentNode = document) {
  root.querySelectorAll<HTMLButtonElement>('button[data-copy]').forEach((b) => {
    const label = b.textContent;
    b.addEventListener('click', async () => {
      const text = b.dataset.copy || '';
      let ok = false;
      try { await navigator.clipboard.writeText(text); ok = true; }
      catch {
        // Older browsers and some in-app browsers: copy through a hidden text box.
        const t = document.createElement('textarea');
        t.value = text; t.setAttribute('readonly', ''); t.style.position = 'fixed'; t.style.opacity = '0';
        document.body.appendChild(t); t.select();
        try { ok = document.execCommand('copy'); } catch { ok = false; }
        t.remove();
      }
      b.textContent = ok ? 'Copied ✓' : 'Select and copy';
      b.classList.add('done');
      setTimeout(() => { b.textContent = label; b.classList.remove('done'); }, 2000);
    });
  });
}
