"""Draws the cover image for each course (public/img/c/<slug>.webp) in the site's poster style."""
import pathlib, io
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
F = ROOT / 'node_modules/@fontsource'
ICONS = {
  'ai-video-ads': '<rect x="20" y="40" width="160" height="120" rx="18" fill="none" stroke="#efe9e1" stroke-width="10"/><path d="M85 72 L130 100 L85 128 Z" fill="#6ee28f"/>',
  'claude-code-for-non-coders': '<path d="M70 55 L25 100 L70 145" fill="none" stroke="#efe9e1" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 55 L175 100 L130 145" fill="none" stroke="#efe9e1" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 40 L88 160" stroke="#6ee28f" stroke-width="12" stroke-linecap="round"/>',
  'first-ai-agent': '<circle cx="40" cy="100" r="22" fill="#6ee28f"/><circle cx="160" cy="45" r="16" fill="#efe9e1"/><circle cx="160" cy="100" r="16" fill="#efe9e1"/><circle cx="160" cy="155" r="16" fill="#efe9e1"/><path d="M62 100 L144 45 M62 100 L144 100 M62 100 L144 155" stroke="#efe9e1" stroke-width="7"/>',
  'website-ai-chatbot': '<path d="M25 40 h120 a18 18 0 0 1 18 18 v60 a18 18 0 0 1 -18 18 h-70 l-35 30 v-30 h-15 a18 18 0 0 1 -18 -18 v-60 a18 18 0 0 1 18 -18z" fill="none" stroke="#efe9e1" stroke-width="10" stroke-linejoin="round"/><circle cx="60" cy="88" r="9" fill="#6ee28f"/><circle cx="90" cy="88" r="9" fill="#6ee28f"/><circle cx="120" cy="88" r="9" fill="#6ee28f"/>',
}
ICONS['grow-on-social-media'] = '<path d="M30 160 L80 110 L110 135 L170 60" fill="none" stroke="#6ee28f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M135 55 H172 V92" fill="none" stroke="#6ee28f" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="55" r="20" fill="none" stroke="#efe9e1" stroke-width="9"/><path d="M22 100 a28 22 0 0 1 56 0" fill="none" stroke="#efe9e1" stroke-width="9" stroke-linecap="round"/>'
ICONS['claude-for-beginners'] = '<rect x="25" y="40" width="150" height="105" rx="16" fill="none" stroke="#efe9e1" stroke-width="10"/><path d="M55 80 L80 95 L55 110" fill="none" stroke="#6ee28f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 112 H140" stroke="#6ee28f" stroke-width="10" stroke-linecap="round"/><path d="M70 170 H130" stroke="#efe9e1" stroke-width="10" stroke-linecap="round"/>'
ICONS['chatgpt-for-beginners'] = '<path d="M40 45 H160 a14 14 0 0 1 14 14 V120 a14 14 0 0 1 -14 14 H95 L65 160 V134 H40 a14 14 0 0 1 -14 -14 V59 a14 14 0 0 1 14 -14 Z" fill="none" stroke="#efe9e1" stroke-width="10" stroke-linejoin="round"/><path d="M62 80 H138 M62 104 H115" stroke="#6ee28f" stroke-width="10" stroke-linecap="round"/>'
ICONS['first-app-without-code'] = '<rect x="60" y="25" width="80" height="150" rx="14" fill="none" stroke="#efe9e1" stroke-width="10"/><rect x="78" y="55" width="18" height="18" rx="4" fill="#6ee28f"/><rect x="104" y="55" width="18" height="18" rx="4" fill="#6ee28f"/><rect x="78" y="82" width="18" height="18" rx="4" fill="#6ee28f"/><rect x="104" y="82" width="18" height="18" rx="4" fill="#efe9e1"/><path d="M88 150 H112" stroke="#efe9e1" stroke-width="8" stroke-linecap="round"/>'
ICONS['use-ai-safely'] = '<path d="M100 22 L165 48 V100 C165 140 136 168 100 180 C64 168 35 140 35 100 V48 Z" fill="none" stroke="#efe9e1" stroke-width="10" stroke-linejoin="round"/><path d="M72 102 L92 122 L130 82" fill="none" stroke="#6ee28f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['ai-for-spreadsheets'] = '<rect x="30" y="35" width="140" height="130" rx="12" fill="none" stroke="#efe9e1" stroke-width="10"/><path d="M30 78 H170 M30 121 H170 M77 35 V165" stroke="#efe9e1" stroke-width="8"/><path d="M95 150 L118 125 L136 138 L158 100" fill="none" stroke="#6ee28f" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['connect-ai-to-your-tools'] = '<circle cx="60" cy="100" r="28" fill="none" stroke="#efe9e1" stroke-width="10"/><circle cx="145" cy="55" r="22" fill="none" stroke="#efe9e1" stroke-width="10"/><circle cx="145" cy="145" r="22" fill="none" stroke="#efe9e1" stroke-width="10"/><path d="M86 88 L124 66 M86 112 L124 134" stroke="#6ee28f" stroke-width="10" stroke-linecap="round"/>'
NAMES = {'ai-video-ads': 'AI video ads', 'claude-code-for-non-coders': 'Claude Code for non-coders', 'first-ai-agent': 'Your first AI agent', 'website-ai-chatbot': 'AI chatbot for your website', 'grow-on-social-media': 'Grow on social media', 'claude-for-beginners': 'Claude for beginners', 'chatgpt-for-beginners': 'ChatGPT for beginners', 'first-app-without-code': 'First app without code', 'use-ai-safely': 'Use AI safely', 'ai-for-spreadsheets': 'Spreadsheets with AI', 'connect-ai-to-your-tools': 'Connect AI to your tools'}
TPL = """<html><head><style>
@font-face{{font-family:IT;font-weight:800;src:url('file://{F}/inter-tight/files/inter-tight-latin-800-normal.woff2')}}
@font-face{{font-family:MR;font-weight:700;src:url('file://{F}/manrope/files/manrope-latin-700-normal.woff2')}}
body{{margin:0;width:1280px;height:800px;background:#221c17;position:relative;overflow:hidden;font-family:MR}}
.grid{{position:absolute;inset:0;background-image:linear-gradient(rgba(239,233,225,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(239,233,225,.05) 1px,transparent 1px);background-size:64px 64px}}
.sun{{position:absolute;right:-120px;top:-140px;width:620px;height:620px;border-radius:50%;background:#05804a}}
.ring{{position:absolute;right:-190px;top:-210px;width:760px;height:760px;border-radius:50%;border:6px dotted rgba(110,226,143,.55)}}
.glow{{position:absolute;left:-200px;bottom:-260px;width:700px;height:700px;border-radius:50%;background:radial-gradient(circle,rgba(110,226,143,.22),transparent 65%)}}
.icon{{position:absolute;right:150px;top:110px;width:300px;height:300px}}
.k{{position:absolute;left:90px;top:430px;color:#6ee28f;letter-spacing:.16em;font-size:24px;text-transform:uppercase}}
h1{{position:absolute;left:90px;top:470px;margin:0;color:#efe9e1;font:800 88px/1.02 IT;max-width:1000px;letter-spacing:-.02em}}
.b{{position:absolute;left:90px;top:80px;color:#efe9e1;font:800 30px IT}}
.n{{position:absolute;left:90px;bottom:60px;color:#b9afa3;font-size:22px}}
</style></head><body><div class="grid"></div><div class="glow"></div><div class="ring"></div><div class="sun"></div>
<svg class="icon" viewBox="0 0 200 200">{icon}</svg><div class="b">Learn by Lunch</div><div class="k">Hands-on course</div><h1>{name}</h1><div class="n">No. {num:02d} · interactive lessons · read online</div></body></html>"""
out = ROOT / 'public/img/c'; out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(); pg = b.new_page(viewport={'width': 1280, 'height': 800})
    for i, (slug, name) in enumerate(NAMES.items(), 1):
        f = pathlib.Path(f'/tmp/cov/{slug}.html'); f.write_text(TPL.format(F=F, icon=ICONS[slug], name=name, num=20 + i))
        pg.goto(f'file://{f}'); pg.wait_for_timeout(200)
        Image.open(io.BytesIO(pg.screenshot())).convert('RGB').save(out / f'{slug}.webp', quality=82)
        print(slug)
    b.close()
