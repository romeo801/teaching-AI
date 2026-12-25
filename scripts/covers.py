"""Draws every workshop illustration and the hero image.
Run: python3 scripts/covers.py   (needs: pip install cairocffi pillow)
Each workshop slug has its own scene below. A new workshop needs a new scene."""
import cairocffi as cairo, json, math, os
from PIL import Image

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 1600, 1000
GREEN = '#05804A'
# Poster style: everything in greys, the one green is only the big circle.
LIGHT = dict(PAPER='#EEF0E8', INK='#141815', FOREST='#2C322E', ORANGE='#454B46', BUTTER='#DADDD4', SKY='#AEB3AB', CLAY='#6E746E', SAND='#C9CDC4', WHITE='#F7F8F3', SAGE='#8A908A')
DARK = dict(LIGHT, INK='#30362F', FOREST='#3A403B')
PAPER, INK, FOREST, ORANGE, BUTTER, SKY, CLAY, SAND, WHITE, SAGE = (LIGHT[k] for k in ['PAPER','INK','FOREST','ORANGE','BUTTER','SKY','CLAY','SAND','WHITE','SAGE'])
DARK_SLUGS = {'still-images-to-video-ads', 'music-and-voiceovers', 'edit-images-by-describing', 'green-claims-and-eu-rules', 'brief-to-deck-or-prototype'}
SUNS = {'first-ai-project': (820, 420, 300), 'delegate-to-ai-assistants': (1180, 500, 300), 'publish-ai-work-safely': (1080, 470, 300),
  'product-photos-from-your-phone': (290, 470, 270), 'edit-images-by-describing': (1330, 150, 210), 'make-ai-images-look-real': (1080, 470, 270),
  'consistent-characters-and-products': (800, 430, 390), 'photos-of-you-from-one-selfie': (300, 480, 270), 'still-images-to-video-ads': (1130, 450, 340),
  'social-videos-without-filming': (780, 500, 390), 'music-and-voiceovers': (420, 500, 300), 'brief-to-deck-or-prototype': (940, 400, 300),
  'show-spaces-before-built': (380, 490, 310), 'first-ad-campaign': (740, 500, 400), 'selling-when-ai-shops': (1160, 450, 340),
  'ai-in-beauty-brands': (800, 440, 330), 'green-claims-and-eu-rules': (520, 500, 340)}

def rgb(h, a=1): h = h.lstrip('#'); return tuple(int(h[i:i+2], 16) / 255 for i in (0, 2, 4)) + (a,)
class P:
    def __init__(s, cr, dark=False, sunspec=None): s.c = cr; s.dark = dark; s.sunspec = sunspec
    def fill(s, col, a=1): s.c.set_source_rgba(*rgb(col, a)); s.c.fill()
    def stroke(s, col, w=8, a=1): s.c.set_source_rgba(*rgb(col, a)); s.c.set_line_width(w); s.c.set_line_cap(cairo.LINE_CAP_ROUND); s.c.set_line_join(cairo.LINE_JOIN_ROUND); s.c.stroke()
    def rect(s, x, y, w, h, col, r=0, a=1, line=None, lw=6):
        c = s.c; r = min(r, w / 2, h / 2)
        c.new_path(); c.arc(x + w - r, y + r, r, -math.pi / 2, 0); c.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
        c.arc(x + r, y + h - r, r, math.pi / 2, math.pi); c.arc(x + r, y + r, r, math.pi, 1.5 * math.pi); c.close_path()
        if col: s.c.set_source_rgba(*rgb(col, a)); c.fill_preserve() if line else c.fill()
        if line: s.stroke(line, lw)
    def circle(s, x, y, r, col, a=1, line=None, lw=6):
        s.c.new_path(); s.c.arc(x, y, r, 0, 2 * math.pi)
        if col: s.c.set_source_rgba(*rgb(col, a)); s.c.fill_preserve() if line else s.c.fill()
        if line: s.stroke(line, lw)
    def poly(s, pts, col, a=1, line=None, lw=6, close=True):
        s.c.new_path(); s.c.move_to(*pts[0]); [s.c.line_to(*p) for p in pts[1:]]
        if close: s.c.close_path()
        if col: s.c.set_source_rgba(*rgb(col, a)); s.c.fill_preserve() if line else s.c.fill()
        if line: s.stroke(line, lw)
    def line(s, pts, col, w=8, a=1, dash=None):
        s.c.new_path(); s.c.move_to(*pts[0]); [s.c.line_to(*p) for p in pts[1:]]
        s.c.set_dash(dash or []); s.stroke(col, w, a); s.c.set_dash([])
    def shadow(s, x, y, w, h, r=24): s.rect(x + 14, y + 18, w, h, INK, r, a=.12)
    def card(s, x, y, w, h, col=WHITE, r=24): s.shadow(x, y, w, h, r); s.rect(x, y, w, h, col, r)
    def bg(s, col=None, floor=None):
        c = s.c
        if s.dark: s.rect(0, 0, W, H, '#0E1410')
        else:
            g = cairo.RadialGradient(W / 2, H * .45, 120, W / 2, H * .5, W * .75)
            g.add_color_stop_rgb(0, *rgb('#F4F6EF')[:3]); g.add_color_stop_rgb(1, *rgb('#D9DCD3')[:3])
            c.rectangle(0, 0, W, H); c.set_source(g); c.fill()
        if s.sunspec:
            x, y, r = s.sunspec
            c.new_path(); c.arc(x, y, r + 46, 0, 2 * math.pi); c.set_dash([1, 16]); s.stroke('#6E746E' if not s.dark else '#5b625c', 5); c.set_dash([])
            s.circle(x, y, r, GREEN)
    def sun(s, x, y, r, col=None): pass
    def tick(s, x, y, sz, col): s.line([(x - sz, y), (x - sz * .3, y + sz * .7), (x + sz, y - sz * .8)], col, sz * .35)
    def person(s, x, y, sc, skin, top, hair=INK):  # simple bust
        s.c.save(); s.c.translate(x, y); s.c.scale(sc, sc)
        s.rect(-70, 60, 140, 120, top, 60); s.circle(0, 0, 52, skin); s.c.new_path()
        s.c.arc(0, -6, 54, math.pi * 1.05, math.pi * 1.95); s.c.close_path(); s.fill(hair)
        s.c.restore()
    def bottle(s, x, y, sc, body, cap):
        s.c.save(); s.c.translate(x, y); s.c.scale(sc, sc)
        s.rect(-22, -150, 44, 50, cap, 8); s.rect(-60, -105, 120, 200, body, 26); s.rect(-38, -40, 76, 70, WHITE, 8, a=.85)
        s.c.restore()
    def play(s, x, y, r, col):
        s.poly([(x - r * .55, y - r), (x + r, y), (x - r * .55, y + r)], col)

def scene(slug, p):
    if slug == 'first-ai-project':  # idea -> website -> image -> deck, climbing
        p.bg(BUTTER, FOREST); p.sun(1380, 190, 110)
        p.line([(220, 640), (560, 520), (900, 410), (1240, 300)], INK, 6, dash=[2, 22])
        p.circle(220, 640, 90, WHITE); p.circle(220, 620, 42, ORANGE); p.rect(200, 668, 40, 26, INK, 6)
        p.card(450, 400, 230, 170); p.rect(470, 420, 190, 26, SKY, 8); [p.rect(470, 462 + i * 26, 190 - i * 40, 12, SAND, 6) for i in range(3)]
        p.card(800, 300, 200, 200); p.rect(818, 318, 164, 164, SKY, 14); p.poly([(818, 482), (880, 400), (930, 450), (982, 380), (982, 482)], FOREST); p.circle(940, 350, 18, ORANGE)
        p.card(1130, 210, 230, 160); p.rect(1150, 230, 90, 12, INK, 6); [p.rect(1150 + i * 44, 330 - h, 30, h, ORANGE if i == 3 else FOREST, 4) for i, h in enumerate([40, 60, 75, 100])]
    elif slug == 'delegate-to-ai-assistants':  # chat window + finished checklist
        p.bg(SKY, FOREST)
        p.card(200, 150, 640, 620); p.rect(200, 150, 640, 70, FOREST, 24); p.rect(200, 190, 640, 30, FOREST)
        p.rect(560, 260, 240, 64, SAND, 26); p.rect(240, 350, 420, 140, ORANGE, 26); [p.rect(270, 380 + i * 30, 360 - i * 60, 14, WHITE, 7, a=.9) for i in range(3)]
        p.rect(240, 520, 320, 64, ORANGE, 26); p.rect(240, 690, 560, 50, SAND, 25)
        p.card(960, 240, 440, 520); p.rect(1000, 280, 200, 20, INK, 10)
        for i in range(5):
            y = 360 + i * 76; p.rect(1000, y, 44, 44, FOREST, 10); p.tick(1022, y + 22, 12, WHITE); p.rect(1070, y + 14, 260 - (i % 2) * 70, 16, SAND, 8)
    elif slug == 'publish-ai-work-safely':  # document with image, shield with tick
        p.bg(SAND, FOREST)
        p.card(330, 140, 560, 680); p.rect(380, 190, 460, 280, SKY, 16); p.poly([(380, 470), (520, 330), (640, 430), (740, 350), (840, 470)], FOREST); p.circle(760, 260, 36, ORANGE)
        [p.rect(380, 510 + i * 44, 460 - (i % 3) * 90, 18, SAND, 9) for i in range(6)]
        p.c.save(); p.c.translate(1080, 470)
        p.poly([(0, -260), (230, -180), (210, 80), (0, 250), (-210, 80), (-230, -180)], FOREST); p.poly([(0, -210), (180, -146), (164, 66), (0, 200), (-164, 66), (-180, -146)], BUTTER)
        p.tick(0, 0, 70, FOREST); p.c.restore()
    elif slug == 'product-photos-from-your-phone':  # phone with product -> three styled shots
        p.bg(PAPER, CLAY)
        p.card(140, 180, 300, 600, INK, 44); p.rect(162, 220, 256, 520, SAND, 24); p.bottle(290, 520, 1.1, FOREST, INK)
        p.line([(480, 480), (600, 480)], INK, 10); p.poly([(600, 450), (650, 480), (600, 510)], INK)
        for i, (bgc, deco) in enumerate([(BUTTER, 'sun'), (SKY, 'plant'), (SAGE, 'table')]):
            x = 700 + i * 290; y = 230 + (i % 2) * 70
            p.card(x, y, 260, 380); p.rect(x + 16, y + 16, 228, 348, bgc, 14)
            if deco == 'sun': p.circle(x + 180, y + 90, 46, ORANGE)
            if deco == 'plant': [p.poly([(x + 60, y + 330), (x + 30 + k * 30, y + 200 - k * 10), (x + 80, y + 330)], FOREST) for k in range(3)]
            if deco == 'table': p.rect(x + 16, y + 300, 228, 64, CLAY)
            p.bottle(x + 140, y + 250, .8, FOREST, INK)
    elif slug == 'edit-images-by-describing':  # before/after photo + a typed instruction
        p.bg(FOREST)
        p.card(260, 120, 1080, 560); p.rect(290, 150, 510, 500, '#cfcac0', 14); p.rect(800, 150, 510, 500, SKY, 0); p.rect(1290, 150, 20, 500, SKY)
        p.person(545, 400, 1.6, '#B9BDB6', '#9EA39C', '#8A908A'); p.circle(1160, 260, 60, ORANGE); p.poly([(800, 650), (980, 470), (1100, 580), (1310, 420), (1310, 650)], SAGE)
        p.person(1055, 400, 1.6, CLAY, ORANGE); p.line([(800, 150), (800, 650)], WHITE, 10)
        p.card(330, 760, 940, 110, WHITE, 55); [p.rect(390 + i * 120, 806, 90, 18, SAND, 9) for i in range(5)]; p.circle(1210, 815, 34, ORANGE); p.poly([(1196, 800), (1228, 815), (1196, 830)], WHITE)
    elif slug == 'make-ai-images-look-real':  # portrait, magnifier showing texture
        p.bg(CLAY, INK)
        p.card(420, 120, 560, 700); p.rect(450, 150, 500, 640, SAND, 14); p.person(700, 430, 2.6, '#A3A8A1', FOREST)
        p.circle(1080, 470, 190, WHITE); p.circle(1080, 470, 165, '#A3A8A1')
        for i in range(60):
            a = i * 2.39996; r = 150 * math.sqrt(i / 60); p.circle(1080 + r * math.cos(a), 470 + r * math.sin(a), 5, '#6E746E')
        p.circle(1080, 470, 190, None, line=INK, lw=22); p.line([(1215, 605), (1360, 750)], INK, 46)
    elif slug == 'consistent-characters-and-products':  # same person in three settings
        p.bg(PAPER, FOREST)
        for i, (bgc, top) in enumerate([(SKY, ORANGE), (BUTTER, ORANGE), (SAGE, ORANGE)]):
            x = 190 + i * 420; p.card(x, 180, 380, 520); p.rect(x + 20, 200, 340, 480, bgc, 14)
            if i == 0: p.circle(x + 280, 290, 40, WHITE)
            if i == 1: p.rect(x + 20, 560, 340, 120, CLAY)
            if i == 2: [p.poly([(x + 40 + k * 90, 680), (x + 85 + k * 90, 520), (x + 130 + k * 90, 680)], FOREST) for k in range(3)]
            p.person(x + 190, 450, 1.5, '#A3A8A1', top)
        p.line([(400, 760), (1210, 760)], INK, 5, dash=[2, 18])
    elif slug == 'photos-of-you-from-one-selfie':  # selfie phone -> grid of looks
        p.bg(BUTTER, FOREST)
        p.card(150, 200, 300, 580, INK, 44); p.rect(172, 240, 256, 500, SKY, 24); p.person(300, 470, 1.4, '#A3A8A1', SAND)
        cols = [ORANGE, FOREST, CLAY, SKY, INK, SAGE]; bgs = [SAND, PAPER, SKY, BUTTER, SAGE, SAND]
        for i in range(6):
            x = 600 + (i % 3) * 300; y = 160 + (i // 3) * 330
            p.card(x, y, 260, 290); p.rect(x + 14, y + 14, 232, 262, bgs[i], 12); p.person(x + 130, y + 150, 1.05, '#A3A8A1', cols[i])
    elif slug == 'still-images-to-video-ads':  # photo -> moving video
        p.bg(INK, FOREST)
        p.card(140, 300, 360, 400); p.rect(160, 320, 320, 360, SAND, 12); p.bottle(320, 560, .95, ORANGE, INK)
        for i in range(4): p.line([(560 + i * 40, 420 + i * 30), (640 + i * 40, 420 + i * 30)], BUTTER, 10, a=.4 + i * .15)
        p.card(800, 180, 660, 540, WHITE); p.rect(820, 200, 620, 400, SKY, 12); p.bottle(1000, 470, 1.1, ORANGE, INK)
        for k in range(3): p.c.new_path(); p.c.arc(1000, 400, 150 + k * 40, -0.6, 0.6); p.stroke(WHITE, 8, .7)
        p.circle(1250, 400, 60, ORANGE); p.play(1258, 400, 26, WHITE); p.rect(820, 630, 620, 16, SAND, 8); p.rect(820, 630, 260, 16, ORANGE, 8)
    elif slug == 'social-videos-without-filming':  # vertical video, likes, no camera
        p.bg(SAGE, FOREST)
        p.card(560, 90, 440, 820, INK, 56); p.rect(586, 140, 388, 720, BUTTER, 30); p.bottle(780, 560, 1.25, FOREST, INK)
        p.circle(780, 300, 52, WHITE, a=.9); p.play(788, 300, 24, INK)
        for i, (x, y, s) in enumerate([(1120, 600, 1), (1200, 450, .8), (1110, 330, .6)]):
            p.c.save(); p.c.translate(x, y); p.c.scale(s * 2.2, s * 2.2); p.c.new_path(); p.c.move_to(0, 12); p.c.curve_to(-30, -10, -12, -32, 0, -16); p.c.curve_to(12, -32, 30, -10, 0, 12); p.fill(ORANGE); p.c.restore()
        p.c.save(); p.c.translate(330, 420); p.rect(-110, -60, 220, 140, WHITE, 20); p.circle(0, 10, 44, SAND, line=INK, lw=10); p.rect(-60, -86, 70, 30, WHITE, 8)
        p.line([(-140, 120), (140, -100)], ORANGE, 18); p.c.restore()
    elif slug == 'music-and-voiceovers':  # headphones, waveform, microphone
        p.bg(FOREST)
        p.c.new_path(); p.c.arc(420, 520, 220, math.pi, 2 * math.pi); p.stroke(BUTTER, 40); p.rect(170, 480, 90, 200, ORANGE, 40); p.rect(580, 480, 90, 200, ORANGE, 40)
        for i in range(22):
            h = 40 + 220 * abs(math.sin(i * .55) * math.cos(i * .21)); p.rect(760 + i * 26, 500 - h / 2, 16, h, SKY if i % 5 else BUTTER, 8)
        p.rect(1360, 300, 120, 220, WHITE, 60); [p.line([(1375, 350 + k * 36), (1465, 350 + k * 36)], SAND, 6) for k in range(4)]
        p.c.new_path(); p.c.arc(1420, 470, 100, 0, math.pi); p.stroke(WHITE, 14); p.line([(1420, 570), (1420, 660)], WHITE, 14); p.line([(1360, 660), (1480, 660)], WHITE, 14)
    elif slug == 'brief-to-deck-or-prototype':  # sticky-note brief -> slide + phone prototype
        p.bg(SKY, FOREST)
        p.c.save(); p.c.translate(270, 430); p.c.rotate(-.08); p.card(-150, -160, 300, 300, BUTTER, 8); [p.rect(-110, -110 + i * 44, 220 - i * 30, 16, INK, 8, a=.7) for i in range(5)]; p.c.restore()
        p.line([(470, 440), (560, 440)], INK, 10); p.poly([(560, 412), (606, 440), (560, 468)], INK)
        p.card(660, 220, 560, 360); p.rect(700, 260, 240, 30, INK, 10); p.rect(700, 310, 180, 16, SAND, 8)
        [p.rect(720 + i * 70, 540 - h, 46, h, ORANGE if i == 4 else FOREST, 6) for i, h in enumerate([70, 110, 90, 150, 200])]; p.circle(1100, 420, 70, ORANGE); p.c.new_path(); p.c.move_to(1100, 420); p.c.arc(1100, 420, 70, -math.pi / 2, .6); p.c.close_path(); p.fill(FOREST)
        p.card(1280, 300, 210, 420, INK, 34); p.rect(1296, 330, 178, 360, WHITE, 18); p.rect(1312, 350, 146, 90, SAND, 10); [p.rect(1312, 460 + i * 46, 146, 30, SKY if i else ORANGE, 10) for i in range(4)]
    elif slug == 'show-spaces-before-built':  # floor plan -> furnished room
        p.bg(SAND)
        p.card(120, 230, 520, 520, '#f3efe6', 16)
        for x0, y0, x1, y1 in [(170, 280, 590, 280), (590, 280, 590, 700), (170, 700, 590, 700), (170, 280, 170, 700), (380, 280, 380, 520), (170, 520, 300, 520)]: p.line([(x0, y0), (x1, y1)], FOREST, 10)
        p.line([(450, 700), (530, 700)], SAND, 12); p.c.new_path(); p.c.arc(450, 700, 80, -math.pi / 2, 0); p.stroke(FOREST, 4)
        p.line([(690, 490), (790, 490)], INK, 10); p.poly([(790, 462), (836, 490), (790, 518)], INK)
        p.poly([(880, 120), (1500, 120), (1500, 880), (880, 880)], PAPER); p.poly([(880, 650), (1500, 650), (1500, 880), (880, 880)], CLAY)
        p.rect(1180, 190, 240, 300, SKY, 6, line=WHITE, lw=14); p.circle(1340, 270, 40, ORANGE); p.line([(1300, 190), (1300, 490)], WHITE, 10)
        p.rect(940, 560, 320, 120, FOREST, 30); p.rect(960, 500, 280, 90, FOREST, 30); p.rect(1300, 600, 140, 20, INK, 6); p.line([(1320, 620), (1320, 700)], INK, 8); p.line([(1420, 620), (1420, 700)], INK, 8)
        p.line([(1000, 330), (1000, 560)], INK, 6); p.poly([(950, 330), (1050, 330), (1030, 260), (970, 260)], BUTTER)
    elif slug == 'first-ad-campaign':  # ad on a phone, megaphone, rising results
        p.bg(ORANGE, FOREST)
        p.card(540, 110, 400, 780, INK, 52); p.rect(564, 160, 352, 680, WHITE, 28); p.circle(610, 210, 24, CLAY); p.rect(650, 198, 140, 22, SAND, 11)
        p.rect(580, 250, 320, 320, BUTTER, 14); p.bottle(740, 450, 1.0, FOREST, INK); p.rect(580, 600, 260, 20, INK, 10); p.rect(580, 640, 200, 16, SAND, 8); p.rect(580, 700, 320, 70, ORANGE, 35)
        p.c.save(); p.c.translate(300, 420); p.c.rotate(-.25); p.poly([(-120, -50), (60, -140), (60, 140), (-120, 50)], WHITE); p.rect(-170, -55, 60, 110, BUTTER, 14); p.c.restore()
        [p.rect(1060 + i * 90, 760 - h, 60, h, WHITE if i < 3 else BUTTER, 8) for i, h in enumerate([120, 200, 290, 420])]
        p.line([(1070, 560), (1170, 470), (1260, 390), (1350, 230)], WHITE, 10); p.poly([(1320, 240), (1370, 200), (1366, 266)], WHITE)
    elif slug == 'selling-when-ai-shops':  # storefront + AI chat with a cart
        p.bg(PAPER, FOREST)
        p.rect(140, 260, 600, 560, WHITE, 0); [p.rect(140 + i * 100, 200, 100, 120, ORANGE if i % 2 == 0 else WHITE, 0) for i in range(6)]
        [p.circle(190 + i * 100, 320, 50, ORANGE if i % 2 == 0 else WHITE) for i in range(6)]
        p.rect(200, 420, 220, 400, SKY, 0); p.rect(470, 420, 210, 200, SKY, 0); p.bottle(575, 590, .6, FOREST, INK)
        p.card(860, 180, 600, 540); p.rect(900, 220, 300, 70, SAND, 30); p.rect(1060, 320, 360, 160, FOREST, 30)
        p.c.save(); p.c.translate(1240, 400); p.poly([(-90, -40), (90, -40), (70, 40), (-70, 40)], BUTTER); p.circle(-50, 62, 14, BUTTER); p.circle(50, 62, 14, BUTTER); p.c.restore()
        p.rect(900, 520, 380, 70, SAND, 30); p.rect(900, 620, 200, 60, ORANGE, 30); p.tick(1000, 650, 16, WHITE)
    elif slug == 'ai-in-beauty-brands':  # products on a shelf, sparkles
        p.bg(SAGE, CLAY)
        p.rect(160, 640, 1280, 36, FOREST, 8)
        p.rect(300, 360, 160, 280, WHITE, 30); p.rect(340, 300, 80, 70, INK, 10); p.rect(350, 230, 60, 80, CLAY, 30)
        p.rect(540, 480, 260, 160, BUTTER, 40); p.rect(530, 440, 280, 60, INK, 20)
        p.c.save(); p.c.translate(980, 640); p.poly([(-70, 0), (70, 0), (50, -330), (-50, -330)], ORANGE); p.rect(-56, -380, 112, 60, INK, 10); p.c.restore()
        p.rect(1140, 420, 180, 220, WHITE, 90); p.rect(1190, 380, 80, 50, FOREST, 10)
        for x, y, s in [(560, 260, 40), (1300, 240, 54), (850, 200, 30)]:
            p.poly([(x, y - s), (x + s * .25, y - s * .25), (x + s, y), (x + s * .25, y + s * .25), (x, y + s), (x - s * .25, y + s * .25), (x - s, y), (x - s * .25, y - s * .25)], WHITE)
    elif slug == 'green-claims-and-eu-rules':  # garment tag with leaf, product-passport code, loop arrows
        p.bg(FOREST)
        p.c.save(); p.c.translate(520, 500); p.c.rotate(-.12)
        p.poly([(-200, -220), (120, -220), (220, -120), (220, 300), (-200, 300)], SAND); p.circle(140, -140, 28, FOREST)
        p.c.new_path(); p.c.move_to(-60, 160); p.c.curve_to(-160, 40, -60, -110, 80, -120); p.c.curve_to(90, 20, 20, 140, -60, 160); p.fill(SAGE)
        p.line([(-60, 160), (40, -50)], FOREST, 8); p.c.restore()
        p.card(900, 240, 320, 320); import random; r = random.Random(4)
        for gx in range(8):
            for gy in range(8):
                if r.random() < .5 or (gx < 2 and gy < 2) or (gx > 5 and gy < 2) or (gx < 2 and gy > 5): p.rect(930 + gx * 33, 270 + gy * 33, 30, 30, INK, 4)
        for k in range(3):
            a0 = k * 2.09; p.c.new_path(); p.c.arc(1300, 720, 120, a0 + .25, a0 + 1.75); p.stroke(BUTTER, 22)
            ex, ey = 1300 + 120 * math.cos(a0 + 1.75), 720 + 120 * math.sin(a0 + 1.75); ang = a0 + 1.75 + math.pi / 2
            p.poly([(ex + 34 * math.cos(ang), ey + 34 * math.sin(ang)), (ex + 26 * math.cos(ang + 2.3), ey + 26 * math.sin(ang + 2.3)), (ex + 26 * math.cos(ang - 2.3), ey + 26 * math.sin(ang - 2.3))], BUTTER)
    else:
        raise SystemExit(f'No scene for {slug}: add one in scripts/covers.py')

def theme(dark):
    g = globals(); g.update(DARK if dark else LIGHT)

def dressing(p, n, dark):
    """Small print at the edges, like a poster: a label, a number, a barcode."""
    c = p.c; ink = '#C9CDC4' if dark else '#2C322E'
    c.select_font_face('DejaVu Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD); c.set_font_size(22)
    c.set_source_rgba(*rgb(ink)); c.move_to(56, 66); c.show_text('LEARN BY LUNCH')
    c.select_font_face('DejaVu Sans', cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_NORMAL); c.set_font_size(18)
    c.move_to(56, 94); c.show_text('recorded workshop')
    t = f'No. {n:02d}'; c.set_font_size(26); ext = c.text_extents(t); c.move_to(W - 56 - ext[2], 70); c.show_text(t)
    import random; r = random.Random(n); x = W - 300
    while x < W - 60:
        bw = r.choice([2, 2, 3, 5, 7]); p.rect(x, H - 110, bw, 56, ink); x += bw + r.choice([3, 4, 6])
    c.set_font_size(14); c.move_to(W - 300, H - 36); c.show_text(f'4 {r.randint(100000, 999999)} {r.randint(100000, 999999)}')

def render(path, slug, n=1, w=W, h=H):
    dark = slug in DARK_SLUGS; theme(dark)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, w, h); cr = cairo.Context(surf); cr.set_antialias(cairo.ANTIALIAS_BEST)
    p = P(cr, dark, SUNS.get(slug)); scene(slug, p); dressing(p, n, dark); surf.write_to_png('/tmp/_c.png'); Image.open('/tmp/_c.png').convert('RGB').save(path, 'WEBP', quality=86)

if __name__ == '__main__':
    C = json.load(open(f'{ROOT}/src/data/catalog.json'))
    os.makedirs(f'{ROOT}/public/img/w', exist_ok=True)
    for i, wk in enumerate(C['workshops'], 1): render(f"{ROOT}/public/img/w/{wk['slug']}.webp", wk['slug'], i)
    print('drew', len(C['workshops']))

def hero(path, w=1400, h=1600):
    """Desk at midday: sun through the window, laptop with a chat, finished work pinned up."""
    theme(False)
    surf = cairo.ImageSurface(cairo.FORMAT_RGB24, w, h); cr = cairo.Context(surf); p = P(cr)
    g = cairo.RadialGradient(w / 2, h * .4, 150, w / 2, h * .5, w * .9); g.add_color_stop_rgb(0, *rgb('#F4F6EF')[:3]); g.add_color_stop_rgb(1, *rgb('#D3D7CD')[:3]); cr.rectangle(0, 0, w, h); cr.set_source(g); cr.fill()
    p.rect(140, 120, 1120, 820, WHITE, 20); p.rect(170, 150, 1060, 760, '#E4E7DF', 8)
    cr.new_path(); cr.arc(700, 640, 320, 0, 2 * math.pi); cr.set_dash([1, 16]); p.stroke('#8A908A', 5); cr.set_dash([])
    p.circle(700, 640, 260, GREEN)
    for k, (col, y) in enumerate([(CLAY, 700), (SAGE, 770), (FOREST, 840)]):
        cr.new_path(); cr.move_to(170, y)
        for x in range(170, 1240, 20): cr.line_to(x, y + math.sin(x / 150 + k * 1.4) * 30)
        cr.line_to(1230, 910); cr.line_to(170, 910); cr.close_path(); p.fill(col)
    p.rect(685, 150, 30, 760, WHITE); p.rect(170, 515, 1060, 26, WHITE)
    p.rect(0, 1120, w, 480, '#2C322E'); p.rect(0, 1120, w, 30, '#454B46')
    p.shadow(300, 760, 800, 470, 26); p.rect(300, 760, 800, 470, INK, 26); p.rect(330, 790, 740, 410, WHITE, 12)
    p.rect(800, 830, 230, 54, SAND, 24); p.rect(370, 910, 470, 120, ORANGE, 26)
    for i in range(3): p.rect(400, 940 + i * 28, 400 - i * 90, 12, WHITE, 6)
    p.rect(370, 1060, 300, 54, ORANGE, 26); p.rect(370, 1140, 660, 40, SAND, 20)
    p.poly([(230, 1230), (1170, 1230), (1250, 1290), (150, 1290)], '#141815')
    p.c.save(); p.c.translate(1150, 380); p.c.rotate(.08); p.card(-110, -130, 220, 260); p.rect(-94, -114, 188, 228, SKY, 10); p.bottle(0, 50, .9, FOREST, INK); p.c.restore()
    p.c.save(); p.c.translate(250, 330); p.c.rotate(-.07); p.card(-120, -80, 240, 160, INK); p.rect(-104, -64, 208, 128, FOREST, 8); p.play(6, 0, 30, BUTTER); p.c.restore()
    p.rect(1150, 1000, 110, 130, WHITE, 18); p.c.new_path(); p.c.arc(1262, 1060, 34, -1.4, 1.4); p.stroke(WHITE, 14); p.rect(1150, 1000, 110, 20, FOREST, 6)
    surf.write_to_png('/tmp/_h.png'); im = Image.open('/tmp/_h.png').convert('RGB'); im.save(path, 'WEBP', quality=88)
    im.crop((0, 300, 1400, 1035)).resize((1200, 630)).save(path.replace('hero.webp', 'og.jpg'), quality=85)

if __name__ == '__main__':
    hero(f'{ROOT}/public/img/hero.webp')
    print('hero done')
