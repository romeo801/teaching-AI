"""Draws the cover image for each course (public/img/c/<slug>.webp) in the site's navy space style."""
import pathlib, io, sys
from playwright.sync_api import sync_playwright
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
F = ROOT / 'node_modules/@fontsource'
ICONS = {
  'ai-video-ads': '<rect x="20" y="40" width="160" height="120" rx="18" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M85 72 L130 100 L85 128 Z" fill="#8fd3ff"/>',
  'claude-code-for-non-coders': '<path d="M70 55 L25 100 L70 145" fill="none" stroke="#eef3fa" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M130 55 L175 100 L130 145" fill="none" stroke="#eef3fa" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M112 40 L88 160" stroke="#8fd3ff" stroke-width="12" stroke-linecap="round"/>',
  'first-ai-agent': '<circle cx="40" cy="100" r="22" fill="#8fd3ff"/><circle cx="160" cy="45" r="16" fill="#eef3fa"/><circle cx="160" cy="100" r="16" fill="#eef3fa"/><circle cx="160" cy="155" r="16" fill="#eef3fa"/><path d="M62 100 L144 45 M62 100 L144 100 M62 100 L144 155" stroke="#eef3fa" stroke-width="7"/>',
  'website-ai-chatbot': '<path d="M25 40 h120 a18 18 0 0 1 18 18 v60 a18 18 0 0 1 -18 18 h-70 l-35 30 v-30 h-15 a18 18 0 0 1 -18 -18 v-60 a18 18 0 0 1 18 -18z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><circle cx="60" cy="88" r="9" fill="#8fd3ff"/><circle cx="90" cy="88" r="9" fill="#8fd3ff"/><circle cx="120" cy="88" r="9" fill="#8fd3ff"/>',
}
ICONS['grow-on-social-media'] = '<path d="M30 160 L80 110 L110 135 L170 60" fill="none" stroke="#8fd3ff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="M135 55 H172 V92" fill="none" stroke="#8fd3ff" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><circle cx="50" cy="55" r="20" fill="none" stroke="#eef3fa" stroke-width="9"/><path d="M22 100 a28 22 0 0 1 56 0" fill="none" stroke="#eef3fa" stroke-width="9" stroke-linecap="round"/>'
ICONS['claude-for-beginners'] = '<rect x="25" y="40" width="150" height="105" rx="16" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M55 80 L80 95 L55 110" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M95 112 H140" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round"/><path d="M70 170 H130" stroke="#eef3fa" stroke-width="10" stroke-linecap="round"/>'
ICONS['chatgpt-for-beginners'] = '<path d="M40 45 H160 a14 14 0 0 1 14 14 V120 a14 14 0 0 1 -14 14 H95 L65 160 V134 H40 a14 14 0 0 1 -14 -14 V59 a14 14 0 0 1 14 -14 Z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><path d="M62 80 H138 M62 104 H115" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round"/>'
ICONS['first-app-without-code'] = '<rect x="60" y="25" width="80" height="150" rx="14" fill="none" stroke="#eef3fa" stroke-width="10"/><rect x="78" y="55" width="18" height="18" rx="4" fill="#8fd3ff"/><rect x="104" y="55" width="18" height="18" rx="4" fill="#8fd3ff"/><rect x="78" y="82" width="18" height="18" rx="4" fill="#8fd3ff"/><rect x="104" y="82" width="18" height="18" rx="4" fill="#eef3fa"/><path d="M88 150 H112" stroke="#eef3fa" stroke-width="8" stroke-linecap="round"/>'
ICONS['use-ai-safely'] = '<path d="M100 22 L165 48 V100 C165 140 136 168 100 180 C64 168 35 140 35 100 V48 Z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><path d="M72 102 L92 122 L130 82" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['ai-for-spreadsheets'] = '<rect x="30" y="35" width="140" height="130" rx="12" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M30 78 H170 M30 121 H170 M77 35 V165" stroke="#eef3fa" stroke-width="8"/><path d="M95 150 L118 125 L136 138 L158 100" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['connect-ai-to-your-tools'] = '<circle cx="60" cy="100" r="28" fill="none" stroke="#eef3fa" stroke-width="10"/><circle cx="145" cy="55" r="22" fill="none" stroke="#eef3fa" stroke-width="10"/><circle cx="145" cy="145" r="22" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M86 88 L124 66 M86 112 L124 134" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round"/>'
NAMES = {'ai-video-ads': 'AI video ads', 'claude-code-for-non-coders': 'Claude Code for non-coders', 'first-ai-agent': 'Your first AI agent', 'website-ai-chatbot': 'AI chatbot for your website', 'grow-on-social-media': 'Grow on social media', 'claude-for-beginners': 'Claude for beginners', 'chatgpt-for-beginners': 'ChatGPT for beginners', 'first-app-without-code': 'First app without code', 'use-ai-safely': 'Use AI safely', 'ai-for-spreadsheets': 'Spreadsheets with AI', 'connect-ai-to-your-tools': 'Connect AI to your tools'}
ICONS['local-seo-with-ai'] = '<path d="M100 22 C66 22 42 47 42 80 C42 122 100 178 100 178 C100 178 158 122 158 80 C158 47 134 22 100 22 Z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><circle cx="100" cy="80" r="22" fill="#8fd3ff"/>'
ICONS['ai-email-marketing'] = '<rect x="25" y="50" width="150" height="105" rx="12" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M30 58 L100 112 L170 58" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linejoin="round" stroke-linecap="round"/>'
ICONS['customer-research-and-offers'] = '<circle cx="88" cy="88" r="48" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M123 123 L165 165" stroke="#eef3fa" stroke-width="12" stroke-linecap="round"/><path d="M66 92 L82 106 L112 74" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['ai-lead-generation-crm'] = '<path d="M25 40 H175 L120 100 V160 L80 175 V100 Z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><circle cx="60" cy="40" r="0" fill="none"/><path d="M60 62 H140" stroke="#8fd3ff" stroke-width="9" stroke-linecap="round"/>'
ICONS['ai-cash-flow-invoices'] = '<rect x="40" y="25" width="120" height="150" rx="12" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M68 62 H132 M68 90 H132 M68 118 H105" stroke="#eef3fa" stroke-width="8" stroke-linecap="round"/><circle cx="135" cy="140" r="26" fill="#0c1a2e" stroke="#8fd3ff" stroke-width="9"/><text x="135" y="151" text-anchor="middle" font-family="G" font-weight="600" font-size="32" fill="#8fd3ff">€</text>'
NAMES.update({'local-seo-with-ai': 'Local SEO with AI', 'ai-email-marketing': 'Email marketing with AI', 'customer-research-and-offers': 'Customer research and offers', 'ai-lead-generation-crm': 'Lead generation and CRM', 'ai-cash-flow-invoices': 'Cash flow and invoices'})
ICONS['first-hour-with-ai'] = '<circle cx="100" cy="100" r="70" fill="none" stroke="#eef3fa" stroke-width="10"/><path d="M100 55 V100 L130 118" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
ICONS['google-profile-free-check'] = '<path d="M100 30 C66 30 44 56 44 86 C44 126 100 172 100 172 C100 172 156 126 156 86 C156 56 134 30 100 30 Z" fill="none" stroke="#eef3fa" stroke-width="10" stroke-linejoin="round"/><path d="M78 88 L94 104 L124 72" fill="none" stroke="#8fd3ff" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>'
NAMES.update({'first-hour-with-ai': 'Your first hour with AI', 'google-profile-free-check': 'Free Google profile check'})
TPL = """<html><head><style>
@font-face{{font-family:G;font-weight:500;src:url('file://{F}/geist/files/geist-latin-500-normal.woff2')}}
@font-face{{font-family:G;font-weight:600;src:url('file://{F}/geist/files/geist-latin-600-normal.woff2')}}
body{{margin:0;width:1280px;height:800px;background:radial-gradient(900px 600px at 85% 10%,#1b3a66,transparent),linear-gradient(160deg,#0c1a2e,#071120);position:relative;overflow:hidden;font-family:G}}
.stars{{position:absolute;inset:0;background-image:radial-gradient(1.5px 1.5px at 40px 60px,rgba(255,255,255,.55),transparent),radial-gradient(1px 1px at 200px 150px,rgba(255,255,255,.4),transparent),radial-gradient(2px 2px at 330px 40px,rgba(200,225,255,.6),transparent),radial-gradient(1px 1px at 120px 260px,rgba(255,255,255,.35),transparent);background-size:400px 300px}}
.planet{{position:absolute;right:-110px;top:-150px;width:640px;height:640px;border-radius:50%;background:radial-gradient(circle at 40% 35%,#2f6fd6,#163a7a 70%);box-shadow:0 0 120px rgba(90,170,255,.35)}}
.ring{{position:absolute;right:-190px;top:-230px;width:800px;height:800px;border-radius:50%;border:2px solid rgba(143,211,255,.25)}}
.icon{{position:absolute;right:150px;top:110px;width:300px;height:300px}}
h1{{position:absolute;left:90px;bottom:110px;margin:0;color:#eef3fa;font:500 92px/1.02 G;max-width:1000px;letter-spacing:-.045em}}
.b{{position:absolute;left:90px;top:80px;color:#eef3fa;font:600 30px G;letter-spacing:-.01em}}
</style></head><body><div class="stars"></div><div class="ring"></div><div class="planet"></div>
<svg class="icon" viewBox="0 0 200 200">{icon}</svg><div class="b">Learn by Lunch</div><h1>{name}</h1></body></html>"""
out = ROOT / 'public/img/c'; out.mkdir(parents=True, exist_ok=True)
with sync_playwright() as p:
    b = p.chromium.launch(executable_path='/usr/bin/google-chrome'); pg = b.new_page(viewport={'width': 1280, 'height': 800})
    for i, (slug, name) in enumerate(NAMES.items(), 1):
        if len(sys.argv) > 1 and slug not in sys.argv[1:]: continue
        f = pathlib.Path(f'/tmp/cov/{slug}.html'); f.write_text(TPL.format(F=F, icon=ICONS[slug], name=name))
        pg.goto(f'file://{f}'); pg.wait_for_timeout(200)
        Image.open(io.BytesIO(pg.screenshot())).convert('RGB').save(out / f'{slug}.webp', quality=82)
        print(slug)
    b.close()
