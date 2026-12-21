"""Draws every workshop cover and the hero image. Run: python3 scripts/covers.py"""
import cairocffi as cairo, json, math, random, os
from PIL import Image
ROOT=os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
C=json.load(open(f'{ROOT}/src/data/catalog.json'))
def hx(h): h=h.lstrip('#'); return tuple(int(h[i:i+2],16)/255 for i in (0,2,4))
PAPER,INK,FOREST,ORANGE,BUTTER,SKY,CLAY,SAND='#F6F3EC','#141512','#1E3A2F','#E2552D','#F2C14E','#A9CCDA','#C98B6B','#E7DFD0'
SCHEMES=[(FOREST,ORANGE,BUTTER,PAPER),(SAND,FOREST,ORANGE,INK),(ORANGE,INK,BUTTER,PAPER),(SKY,FOREST,ORANGE,PAPER),(INK,BUTTER,ORANGE,PAPER),(BUTTER,FOREST,ORANGE,INK),(CLAY,PAPER,FOREST,INK)]
def col(cr,h,a=1): r,g,b=hx(h); cr.set_source_rgba(r,g,b,a)
def rect(cr,x,y,w,h,c): col(cr,c); cr.rectangle(x,y,w,h); cr.fill()
def circ(cr,x,y,r,c,a=1): col(cr,c,a); cr.arc(x,y,r,0,2*math.pi); cr.fill()
def half_sun(cr,x,y,r,c): col(cr,c); cr.move_to(x-r,y); cr.arc(x,y,r,math.pi,2*math.pi); cr.close_path(); cr.fill()

def motif(cr,goal,W,H,rnd,s):
    bg,a,b,c=s
    rect(cr,0,0,W,H,bg)
    if goal=='start':  # stairs up to a sun
        n=rnd.randint(4,6); sw=W*0.62/n; base=H*0.86
        circ(cr,W*0.74,H*0.3,H*rnd.uniform(.14,.2),b)
        for i in range(n): rect(cr,W*0.08+i*sw,base-(i+1)*H*0.11,sw+1,(i+1)*H*0.11+H,a)
    elif goal=='images':  # stacked frames
        circ(cr,W*rnd.uniform(.62,.8),H*0.34,H*0.2,b)
        for i in range(3):
            x=W*(0.1+i*0.12); y=H*(0.22+i*0.1); w=W*0.42; h=H*0.56
            rect(cr,x,y,w,h,[a,c,a][i]); col(cr,bg); cr.set_line_width(10); cr.rectangle(x,y,w,h); cr.stroke()
        half_sun(cr,W*0.1+W*0.24+W*0.21,H*0.42+H*0.56-30,H*0.13,b)
    elif goal=='video':  # film frames with motion streaks
        y=H*0.3; fh=H*0.4
        for i in range(rnd.randint(9,13)):
            col(cr,a,0.25+0.06*i); cr.rectangle(W*0.04+i*W*0.04,y+math.sin(i*.7)*12,W*0.04-8,fh); cr.fill()
        rect(cr,W*0.48,y,W*0.4,fh,a)
        col(cr,b); cx,cy=W*0.68,y+fh/2; r=fh*0.22
        cr.move_to(cx-r*0.6,cy-r); cr.line_to(cx+r,cy); cr.line_to(cx-r*0.6,cy+r); cr.close_path(); cr.fill()
        for k in range(3): rect(cr,W*0.48,y+fh+24+k*22,W*rnd.uniform(.1,.4),8,c)
    elif goal=='build':  # arch, grid
        col(cr,a,0.35); cr.set_line_width(2)
        for gx in range(0,W,80): cr.move_to(gx,0); cr.line_to(gx,H)
        for gy in range(0,H,80): cr.move_to(0,gy); cr.line_to(W,gy)
        cr.stroke()
        aw=W*0.28; ax=W*rnd.uniform(.12,.2); ay=H*0.3
        col(cr,a); cr.move_to(ax,H); cr.line_to(ax,ay+aw/2); cr.arc(ax+aw/2,ay+aw/2,aw/2,math.pi,0); cr.line_to(ax+aw,H); cr.close_path(); cr.fill()
        rect(cr,W*0.55,H*0.45,W*0.3,H*0.55,b); circ(cr,W*0.7,H*0.28,H*0.12,c)
    else:  # business: bars rising + sun
        n=6; bw=W*0.08
        for i in range(n):
            h=H*(0.16+0.1*i+rnd.uniform(-.03,.03)); rect(cr,W*0.1+i*(bw+18),H*0.9-h,bw,h,a if i<n-1 else b)
        circ(cr,W*0.8,H*0.26,H*0.14,c if c!=PAPER else ORANGE)
    # horizon line
    rect(cr,0,H*0.9,W,H*0.1,a)

def draw(path,goal,seed,W=1600,H=1000):
    rnd=random.Random(seed); s=SCHEMES[seed%len(SCHEMES)]
    flip=goal in ('images','build') and rnd.random()<0.5
    surf=cairo.ImageSurface(cairo.FORMAT_RGB24,W,H); cr=cairo.Context(surf); cr.set_antialias(cairo.ANTIALIAS_BEST)
    if flip: cr.translate(W,0); cr.scale(-1,1)
    motif(cr,goal,W,H,rnd,s)
    tmp='/tmp/_c.png'; surf.write_to_png(tmp); Image.open(tmp).convert('RGB').save(path,'WEBP',quality=86)

os.makedirs(f'{ROOT}/public/img/w',exist_ok=True)
for i,w in enumerate(C['workshops']): draw(f"{ROOT}/public/img/w/{w['slug']}.webp",w['goal'],i)

# Hero: an afternoon sun over layered hills, with small "work" shapes
W,H=1400,1600
surf=cairo.ImageSurface(cairo.FORMAT_RGB24,W,H); cr=cairo.Context(surf)
rect(cr,0,0,W,H,BUTTER)
circ(cr,W*0.5,H*0.52,W*0.36,ORANGE)
for k,(c,y) in enumerate([(CLAY,0.6),(FOREST,0.7),(INK,0.82)]):
    col(cr,c); cr.move_to(0,H*y)
    for x in range(0,W+20,20): cr.line_to(x,H*y+math.sin(x/170+k*1.3)*36+k*10)
    cr.line_to(W,H); cr.line_to(0,H); cr.close_path(); cr.fill()
rect(cr,W*0.12,H*0.14,W*0.26,W*0.18,PAPER); rect(cr,W*0.12+16,H*0.14+16,W*0.26-32,W*0.18-60,SKY); circ(cr,W*0.12+W*0.19,H*0.14+W*0.07,26,ORANGE)
rect(cr,W*0.66,H*0.18,W*0.22,W*0.13,INK); col(cr,BUTTER); cx,cy=W*0.77,H*0.18+W*0.065; cr.move_to(cx-22,cy-30); cr.line_to(cx+30,cy); cr.line_to(cx-22,cy+30); cr.close_path(); cr.fill()
surf.write_to_png('/tmp/_h.png'); Image.open('/tmp/_h.png').convert('RGB').save(f'{ROOT}/public/img/hero.webp','WEBP',quality=88)
Image.open('/tmp/_h.png').convert('RGB').crop((0,250,1400,985)).resize((1200,630)).save(f'{ROOT}/public/img/og.jpg',quality=85)
print('done')
