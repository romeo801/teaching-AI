"""Builds the PDF workbook for each course and embeds them in src/lib/server/workbooks.ts.

Run after changing course content:
    node --experimental-strip-types scripts/export-courses.mts > /tmp/courses.json
    python3 scripts/workbooks.py /tmp/courses.json
"""
import base64, html, json, re, sys, pathlib
from playwright.sync_api import sync_playwright

ROOT = pathlib.Path(__file__).resolve().parent.parent
FONTS = ROOT / 'node_modules/@fontsource'
OUT_DIR = ROOT / 'scripts/workbooks'
OUT_DIR.mkdir(exist_ok=True)

def font(face, family, weight):
    return f"@font-face{{font-family:'{family}';font-weight:{weight};src:url('file://{FONTS}/{face}/files/{face}-latin-{weight}-normal.woff2') format('woff2')}}"

CSS = ''.join([font('inter-tight', 'Inter Tight', 700), font('inter-tight', 'Inter Tight', 800),
               font('manrope', 'Manrope', 400), font('manrope', 'Manrope', 500), font('manrope', 'Manrope', 700)]) + """
@page { size: A4; margin: 18mm 16mm 20mm; }
* { box-sizing: border-box; }
body { font: 400 10.8pt/1.55 Manrope, sans-serif; color: #1f1a16; margin: 0; }
h1, h2, h3 { font-family: 'Inter Tight', sans-serif; line-height: 1.15; margin: 0; }
.cover { height: 257mm; background: #221c17; color: #efe9e1; border-radius: 6mm; padding: 22mm 18mm; display: flex; flex-direction: column; justify-content: space-between; page-break-after: always; position: relative; overflow: hidden; }
.cover .sun { position: absolute; right: -35mm; top: -35mm; width: 120mm; height: 120mm; border-radius: 50%; background: #05804a; opacity: .9; }
.cover .ring { position: absolute; right: -50mm; top: -50mm; width: 150mm; height: 150mm; border-radius: 50%; border: 1.2mm dotted #6ee28f; opacity: .5; }
.cover .brand { font: 800 15pt 'Inter Tight'; position: relative; }
.cover h1 { font-size: 30pt; font-weight: 800; max-width: 135mm; position: relative; }
.cover .k { color: #6ee28f; font-weight: 700; letter-spacing: .12em; text-transform: uppercase; font-size: 9pt; margin-bottom: 6mm; position: relative; }
.cover .meta { position: relative; color: #b9afa3; font-size: 10pt; }
.cover .name { border-bottom: .3mm solid #b9afa3; width: 90mm; height: 10mm; margin-top: 3mm; }
.intro { page-break-after: always; }
.intro h2 { font-size: 18pt; margin-bottom: 4mm; }
.lesson { page-break-before: always; }
.lesson-k { color: #046a3d; font-weight: 700; letter-spacing: .1em; text-transform: uppercase; font-size: 8.5pt; }
.lesson h2 { font-size: 19pt; font-weight: 800; margin: 1.5mm 0 3mm; }
.goal { background: #ece8e0; border-radius: 2.5mm; padding: 3mm 4mm; margin-bottom: 4mm; }
h3 { font-size: 12.5pt; margin: 5mm 0 2mm; page-break-after: avoid; }
p { margin: 0 0 2.5mm; }
.box { border: .3mm solid #dcd6cc; border-radius: 3mm; padding: 3.5mm 4.5mm; margin: 3mm 0; page-break-inside: avoid; }
.steps ol { list-style: none; margin: 0; padding: 0; }
.steps li { display: flex; gap: 3mm; margin: 1.6mm 0; }
.cb { flex: none; width: 4.2mm; height: 4.2mm; border: .4mm solid #5e5751; border-radius: 1mm; margin-top: .9mm; }
.detail { color: #5e5751; font-size: 9.5pt; display: block; }
.prompt { background: #221c17; color: #efe9e1; border-radius: 3mm; padding: 3.5mm 4.5mm; margin: 3mm 0; page-break-inside: avoid; }
.prompt .t { color: #6ee28f; font-weight: 700; font-size: 8.5pt; letter-spacing: .08em; text-transform: uppercase; margin-bottom: 1.5mm; }
.prompt pre { white-space: pre-wrap; font: 400 10pt/1.55 Manrope; margin: 0; }
.prompt mark { background: rgba(110,226,143,.2); color: #efe9e1; border-radius: 1mm; padding: 0 .8mm; }
.prompt .note { color: #b9afa3; font-size: 9pt; margin-top: 2mm; }
.field { margin: 2.5mm 0; }
.field .l { font-weight: 700; font-size: 9.5pt; }
.field .ex { color: #5e5751; font-size: 8.8pt; }
.line { border-bottom: .3mm solid #b9afa3; height: 7.5mm; }
.tip { border-left: 1.2mm solid #05804a; background: #e8f4ec; border-radius: 0 2.5mm 2.5mm 0; padding: 2.5mm 4mm; margin: 3mm 0; page-break-inside: avoid; }
.tip.warn { border-color: #b4550f; background: #fbeee2; }
.tip.win { border-color: #221c17; background: #ece8e0; }
.tip b { display: block; }
table { border-collapse: collapse; width: 100%; margin: 3mm 0; font-size: 9.3pt; page-break-inside: avoid; }
th, td { border: .3mm solid #dcd6cc; padding: 1.8mm 2.5mm; text-align: left; vertical-align: top; }
th { background: #ece8e0; }
.cmp { display: flex; gap: 3mm; margin: 3mm 0; page-break-inside: avoid; }
.cmp > div { flex: 1; border-radius: 2.5mm; padding: 2.5mm 3.5mm; font-size: 9.8pt; }
.cmp .bad { background: #ece8e0; } .cmp .good { background: #e3f4e9; }
.cmp .lbl { font-weight: 800; font-size: 8pt; text-transform: uppercase; letter-spacing: .06em; display: block; margin-bottom: 1mm; }
.path span { background: #221c17; color: #efe9e1; padding: .8mm 2.5mm; border-radius: 1.5mm; font-weight: 700; font-size: 9pt; }
.path i { font-style: normal; margin: 0 1.5mm; color: #5e5751; }
.task { border: .6mm solid #05804a; border-radius: 3mm; padding: 3.5mm 4.5mm; margin: 4mm 0; page-break-inside: avoid; }
.task .k { color: #046a3d; font-weight: 700; font-size: 8.5pt; letter-spacing: .1em; text-transform: uppercase; }
.task .done { border-top: .3mm dashed #dcd6cc; padding-top: 2mm; margin-top: 2mm; display: flex; gap: 3mm; }
.fix dt { font-weight: 700; margin-top: 2mm; } .fix dd { margin: .5mm 0 0; }
ul.list, ol.list { margin: 0 0 2.5mm; padding-left: 6mm; }
code { background: #ece8e0; padding: 0 1mm; border-radius: 1mm; font-size: 9.5pt; }
a { color: #046a3d; }
.notes .line { height: 8.5mm; }
"""

def rich(t):
    h = html.escape(t)
    h = re.sub(r'`([^`]+)`', r'<code>\1</code>', h)
    h = re.sub(r'\[([^\]]+)\]\((https?://[^\s)]+|/[^\s)]*)\)', lambda m: f'<a href="{m.group(2) if m.group(2).startswith("http") else "https://learnbylunch.com" + m.group(2)}">{m.group(1)}</a>', h)
    h = re.sub(r'\*\*([^*]+)\*\*', r'<b>\1</b>', h)
    h = re.sub(r'(^|[^*])\*([^*\s][^*]*)\*', r'\1<i>\2</i>', h)
    return h

def prompt_html(t):
    return re.sub(r'\[([^\]]+)\]', r'<mark>[\1]</mark>', html.escape(t))

def block(b):
    t = b['t']
    if t == 'p': return f"<p>{rich(b['text'])}</p>"
    if t == 'h': return f"<h3>{html.escape(b['text'])}</h3>"
    if t == 'list':
        tag = 'ol' if b.get('ordered') else 'ul'
        return f"<{tag} class='list'>" + ''.join(f"<li>{rich(x)}</li>" for x in b['items']) + f"</{tag}>"
    if t == 'steps':
        title = f"<h3 style='margin-top:0'>{html.escape(b['title'])}</h3>" if b.get('title') else ''
        items = ''.join(f"<li><span class='cb'></span><span>{rich(s['text'])}" + (f"<span class='detail'>{rich(s['detail'])}</span>" if s.get('detail') else '') + "</span></li>" for s in b['items'])
        return f"<div class='box steps'>{title}<ol>{items}</ol></div>"
    if t == 'path': return "<p class='path'>" + '<i>›</i>'.join(f"<span>{html.escape(x)}</span>" for x in b['items']) + "</p>"
    if t == 'prompt':
        note = f"<div class='note'>{rich(b['note'])}</div>" if b.get('note') else ''
        return f"<div class='prompt'><div class='t'>{html.escape(b['title'])}</div><pre>{prompt_html(b['text'])}</pre>{note}</div>"
    if t == 'template':
        fields = ''.join(f"<div class='field'><div class='l'>{html.escape(f['label'])}</div><div class='ex'>{html.escape(f['placeholder'])}</div><div class='line'></div>" + ("<div class='line'></div>" if f.get('long') else '') + "</div>" for f in b['fields'])
        return f"<div class='box'><h3 style='margin-top:0'>Worksheet: {html.escape(b['title'])}</h3>{fields}</div>"
    if t == 'tip':
        k = b.get('kind', 'tip'); lbl = {'warn': 'Watch out', 'win': 'Quick win'}.get(k, 'Tip')
        return f"<div class='tip {k}'><b>{lbl}</b>{rich(b['text'])}</div>"
    if t == 'compare':
        return f"<div class='cmp'><div class='bad'><span class='lbl'>{html.escape(b.get('badLabel', 'Weak'))}</span>{rich(b['bad'])}</div><div class='good'><span class='lbl'>{html.escape(b.get('goodLabel', 'Strong'))}</span>{rich(b['good'])}</div></div>"
    if t == 'table':
        head = ''.join(f"<th>{html.escape(h)}</th>" for h in b['head'])
        rows = ''.join('<tr>' + ''.join(f"<td>{rich(c)}</td>" for c in r) + '</tr>' for r in b['rows'])
        return f"<table><thead><tr>{head}</tr></thead><tbody>{rows}</tbody></table>"
    if t == 'check': return ''  # quick checks are interactive only
    if t == 'fix':
        return "<div class='box fix'><h3 style='margin-top:0'>Stuck? Quick fixes</h3><dl>" + ''.join(f"<dt>{html.escape(x['problem'])}</dt><dd>{rich(x['fix'])}</dd>" for x in b['items']) + "</dl></div>"
    if t == 'task':
        return f"<div class='task'><div class='k'>Your turn</div><h3 style='margin:1mm 0 1.5mm'>{html.escape(b['title'])}</h3><p>{rich(b['text'])}</p><div class='done'><span class='cb'></span><span><b>Done when:</b> {rich(b['done'])}</span></div></div>"
    raise ValueError(t)

def build(meta, course):
    lessons = ''.join(
        f"<section class='lesson'><div class='lesson-k'>Lesson {i + 1} · {l['minutes']} min</div><h2>{html.escape(l['title'])}</h2>"
        f"<div class='goal'><b>By the end:</b> you'll {html.escape(l['goal'])}.</div>" + ''.join(block(b) for b in l['blocks']) + "</section>"
        for i, l in enumerate(course['lessons']))
    toc = ''.join(f"<tr><td>{i + 1}</td><td>{html.escape(l['title'])}</td><td>{l['minutes']} min</td><td><span class='cb' style='display:inline-block'></span></td></tr>" for i, l in enumerate(course['lessons']))
    before = ''.join(f"<li>{rich(x)}</li>" for x in course['before'])
    notes = "<section class='lesson notes'><h2>Notes</h2>" + "<div class='line'></div>" * 26 + "</section>"
    return f"""<!doctype html><html><head><meta charset='utf-8'><title>{html.escape(meta['short'])} workbook</title><style>{CSS}</style></head><body>
<section class='cover'><div class='sun'></div><div class='ring'></div><div class='brand'>Learn by Lunch</div>
<div><div class='k'>Course workbook</div><h1>{html.escape(meta['title'])}</h1></div>
<div class='meta'>{len(course['lessons'])} lessons · finish with: {html.escape(meta['outcome'].lower())}<br><br>This workbook belongs to<div class='name'></div></div></section>
<section class='intro'><h2>How to use this workbook</h2>
<p>This workbook has every checklist, prompt and worksheet from the online course, so you can work on paper or keep it next to your screen. The online lessons have the same content plus quick checks, live templates that fill in as you type, and your progress.</p>
<p><b>Online course:</b> <a href='https://learnbylunch.com/course/{meta['slug']}/'>learnbylunch.com/course/{meta['slug']}/</a> (sign in with the email you used to buy).</p>
<h3>Before you start</h3><ul class='list'>{before}</ul>
<h3>Your progress</h3><table><thead><tr><th>#</th><th>Lesson</th><th>Time</th><th>Done</th></tr></thead><tbody>{toc}</tbody></table>
<p style='color:#5e5751;font-size:9pt;margin-top:6mm'>AI tools change their menus and prices often. If a screen looks different from what is described, look for the closest option, or email hello@learnbylunch.com. © Learn by Lunch. For your personal use only; please don't share or resell this workbook.</p></section>
{lessons}{notes}</body></html>"""

def main(path):
    data = json.load(open(path))
    meta = {m['slug']: m for m in data['meta']}
    out = {}
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page()
        for c in data['courses']:
            m = meta[c['slug']]
            html_path = OUT_DIR / f"{c['slug']}.html"
            html_path.write_text(build(m, c))
            pg.goto(f'file://{html_path}')
            pg.wait_for_timeout(300)
            pdf = pg.pdf(format='A4', print_background=True, display_header_footer=True,
                         header_template='<span></span>',
                         footer_template=f"<div style='font:8px Manrope,sans-serif;color:#5e5751;width:100%;padding:0 16mm;display:flex;justify-content:space-between'><span>Learn by Lunch · {html.escape(m['short'])}</span><span><span class='pageNumber'></span> / <span class='totalPages'></span></span></div>",
                         margin={'top': '18mm', 'bottom': '20mm', 'left': '16mm', 'right': '16mm'})
            (OUT_DIR / f"{c['slug']}.pdf").write_bytes(pdf)
            out[c['slug']] = base64.b64encode(pdf).decode()
            print(c['slug'], f'{len(pdf) // 1024} KB')
        b.close()
    ts = '// Generated by scripts/workbooks.py: PDF workbooks as base64. Do not edit by hand.\nexport const WORKBOOKS: Record<string, string> = {\n' + ''.join(f"  '{k}': '{v}',\n" for k, v in out.items()) + '};\n'
    (ROOT / 'src/lib/server/workbooks.ts').write_text(ts)

if __name__ == '__main__':
    main(sys.argv[1])
