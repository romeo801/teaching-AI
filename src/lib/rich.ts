// Turns light formatting into safe HTML: **bold**, *italic*, `code`, [text](https://…) and [blanks] (as marks when asked).
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
export function rich(text: string) {
  let h = esc(text);
  h = h.replace(/`([^`]+)`/g, '<code>$1</code>');
  h = h.replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+|\/[^\s)]*)\)/g, (_m, t, u) => {
    const ext = u.startsWith('http');
    return `<a href="${u}"${ext ? ' target="_blank" rel="noopener"' : ''}>${t}${ext ? '<span class="sr"> (opens in a new tab)</span>' : ''}</a>`;
  });
  h = h.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>').replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  return h;
}
export function promptHtml(text: string) {
  return esc(text).replace(/\[([^\]]+)\]/g, '<mark>[$1]</mark>');
}
export { esc };
