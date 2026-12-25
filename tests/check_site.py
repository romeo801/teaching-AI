"""Site check: crawls every page, checks links, images, layout, headings, metadata,
accessibility (axe-core) and key interactions. Run against `npm run preview` on :4321."""
import asyncio, json, sys, re
from urllib.parse import urljoin, urlparse
from playwright.async_api import async_playwright
BASE = 'http://localhost:4321'
AXE = open('node_modules/axe-core/axe.min.js').read()
WIDTHS = [320, 390, 768, 1440]
problems = []
def bad(page, msg): problems.append(f'{page}: {msg}')

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        ctx = await b.new_context(viewport={'width': 1440, 'height': 900}, reduced_motion='reduce')
        pg = await ctx.new_page()
        errors = []
        pg.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
        pg.on('pageerror', lambda e: errors.append(str(e)))
        seen, queue, external = set(), ["/", "/thanks/"], set()
        while queue:
            path = queue.pop(0)
            if path in seen: continue
            seen.add(path); errors.clear()
            r = await pg.goto(BASE + path)
            if not r or r.status != 200: bad(path, f'status {r.status if r else "none"}'); continue
            # links
            hrefs = await pg.eval_on_selector_all('a[href]', 'els => els.map(e => [e.getAttribute("href"), (e.textContent||e.getAttribute("aria-label")||"").trim()])')
            for h, txt in hrefs:
                if not txt and not h.startswith('mailto'): bad(path, f'link without text: {h}')
                if h.startswith('mailto:') or h.startswith('#'): continue
                u = urlparse(urljoin(BASE + path, h))
                if u.netloc == 'localhost:4321':
                    q = u.path if u.path.endswith('/') or '.' in u.path.split('/')[-1] else u.path + '/'
                    if q not in seen and q not in queue: queue.append(q)
                    if u.fragment:
                        anchor_pages = getattr(main, 'anchors', set()); anchor_pages.add((q, u.fragment)); main.anchors = anchor_pages
                else: external.add(h)
            # head
            title = await pg.title(); desc = await pg.get_attribute('meta[name=description]', 'content')
            if not title or len(title) > 70: bad(path, f'title missing or long ({len(title)}): {title}')
            if not desc: bad(path, 'no meta description')
            canon = await pg.get_attribute('link[rel=canonical]', 'href')
            if not canon or not canon.startswith('https://learnbylunch.com'): bad(path, f'canonical missing or wrong: {canon}')
            if not await pg.get_attribute('meta[property="og:image"]', 'content'): bad(path, 'no og:image')
            for raw in await pg.eval_on_selector_all('script[type="application/ld+json"]', 'els => els.map(e => e.textContent)'):
                try:
                    j = json.loads(raw)
                    if '@type' not in j: bad(path, 'structured data without @type')
                except Exception as e: bad(path, f'invalid JSON-LD: {e}')
            if desc and not (50 <= len(desc) <= 165): bad(path, f'description length {len(desc)}')
            h1 = await pg.locator('h1').count()
            if h1 != 1: bad(path, f'{h1} h1 elements')
            # images: force-load and check
            await pg.eval_on_selector_all('img', 'els => els.forEach(e => e.loading = "eager")')
            await pg.wait_for_timeout(300)
            broken = await pg.eval_on_selector_all('img', 'els => els.filter(e => !e.complete || e.naturalWidth === 0).map(e => e.src)')
            for s in broken: bad(path, f'broken image {s}')
            noalt = await pg.eval_on_selector_all('img', 'els => els.filter(e => !e.hasAttribute("alt")).map(e => e.src)')
            for s in noalt: bad(path, f'image without alt attribute {s}')
            # accessibility
            await pg.add_script_tag(content=AXE)
            res = await pg.evaluate('async () => (await axe.run(document, {resultTypes:["violations"]})).violations.map(v => [v.id, v.impact, v.nodes.length, v.nodes[0].target.join(" ")])')
            for vid, imp, n, tgt in res:
                if imp in ('serious', 'critical'): bad(path, f'a11y {imp}: {vid} x{n} e.g. {tgt}')
            if errors: bad(path, f'console errors: {errors[:2]}')
        # layout at each width
        for wdt in WIDTHS:
            await pg.set_viewport_size({'width': wdt, 'height': 860})
            for path in sorted(seen):
                await pg.goto(BASE + path)
                ov = await pg.evaluate('() => document.documentElement.scrollWidth - innerWidth')
                if ov > 1:
                    culprit = await pg.evaluate('() => { const w = innerWidth; const el = [...document.querySelectorAll("body *")].find(e => e.getBoundingClientRect().right > w + 1); return el ? el.tagName + "." + el.className : "?" }')
                    bad(path, f'horizontal scroll at {wdt}px ({ov}px, {culprit})')
                small = await pg.evaluate('''() => [...document.querySelectorAll("a.btn, button, .nav a, .chips a")].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.height < 40 }).length''')
                if wdt <= 390 and small: bad(path, f'{small} tap targets under 40px tall at {wdt}px')
        # anchors exist
        for q, frag in getattr(main, 'anchors', set()):
            await pg.goto(BASE + q)
            if await pg.locator(f'#{frag}').count() == 0: bad(q, f'missing anchor #{frag}')
        # interactions
        await pg.set_viewport_size({'width': 390, 'height': 844})
        await pg.goto(BASE + '/')
        await pg.click('.menu-btn')
        if not await pg.is_visible('#nav'): bad('/', 'mobile menu does not open')
        await pg.goto(BASE + '/learn/first-ai-project/')
        await pg.click('.faq summary >> nth=0')
        if not await pg.evaluate('() => document.querySelector(".faq details").open'): bad('/learn/first-ai-project/', 'FAQ does not open')
        await pg.evaluate('() => window.scrollTo(0, 1600)'); await pg.wait_for_timeout(500)
        if not await pg.evaluate('() => document.querySelector(".sticky-buy").classList.contains("show")'): bad('/learn/first-ai-project/', 'sticky buy bar does not appear on scroll')
        await pg.goto(BASE + '/'); await pg.keyboard.press('Tab')
        if await pg.evaluate('() => document.activeElement.className') != 'skip': bad('/', 'skip link is not the first Tab stop')
        r = await pg.goto(BASE + '/does-not-exist/')
        if r.status != 404: bad('404', f'unknown page returns {r.status}')
        await b.close()
        print(f'Checked {len(seen)} pages at {len(WIDTHS)} widths. External links: {sorted(external)}')
        print('PROBLEMS:' if problems else 'No problems found.')
        for x in problems: print(' -', x)
asyncio.run(main())
