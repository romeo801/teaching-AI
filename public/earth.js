// Home page hero: a dotted Earth in space; stars gather around the pointer, a tap sends them into the globe.
(()=>{
const LW=720,LH=360;let bits=new Uint8Array(LW*LH/8);
const isLand=(lat,lon)=>{let x=Math.floor((lon+180)/360*LW)%LW,y=Math.min(LH-1,Math.floor((90-lat)/180*LH));const i=y*LW+x;return (bits[i>>3]>>(7-(i&7)))&1};
const hero=document.getElementById('hero'),cv=document.getElementById('cv');if(!hero||!cv)return;const g=cv.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
let W,H,DPR,R,CX,CY,mob;
const pts=[],N=9000,GA=Math.PI*(3-Math.sqrt(5));
for(let i=0;i<N;i++){const y=1-2*(i+.5)/N,r=Math.sqrt(1-y*y),t=GA*i,x=Math.cos(t)*r,z=Math.sin(t)*r;pts.push({x,y,z,land:0})}
let land=[],sea=[];const build=()=>{for(const p of pts)p.land=isLand(Math.asin(p.y)*180/Math.PI,Math.atan2(p.z,p.x)*180/Math.PI);land=pts.filter(p=>p.land);sea=pts.filter((p,i)=>!p.land&&i%3==0);for(const s of sw)s.li=Math.floor(Math.random()*Math.max(1,land.length))};
const city=[[51.5,-.1],[40.7,-74],[37.8,-122.4],[35.7,139.7],[1.35,103.8],[-33.9,151.2],[19.4,-99.1],[-23.5,-46.6],[25.2,55.3],[52.5,13.4],[13.75,100.5],[28.6,77.2],[6.5,3.4],[-1.3,36.8],[59.3,18.1],[41.3,19.8]];
const ll=(a,b)=>{const la=a*Math.PI/180,lo=b*Math.PI/180;return [Math.cos(la)*Math.cos(lo),Math.sin(la),Math.cos(la)*Math.sin(lo)]};
const arcs=[[0,1],[1,2],[2,3],[3,4],[4,5],[0,9],[9,14],[0,8],[8,11],[11,10],[10,4],[1,7],[7,6],[12,13],[13,8],[15,9],[15,0],[3,10]].map(([a,b],k)=>({a:ll(...city[a]),b:ll(...city[b]),o:k*.37}));
let bg=[],sw=[];
function resize(){DPR=Math.min(2,devicePixelRatio||1);W=hero.clientWidth;H=hero.clientHeight;cv.width=W*DPR;cv.height=H*DPR;g.setTransform(DPR,0,0,DPR,0,0);
  mob=W<700;R=mob?Math.min(W*.38,H*.2):Math.min(H*.34,W*.25);CX=mob?W*.5:W*.6;CY=mob?H*.42:H*.52;
  bg=[];const nb=Math.round(W*H/1400);for(let i=0;i<nb;i++)bg.push({x:Math.random()*W,y:Math.random()*H,s:Math.random()**3*1.4+.2,t:Math.random()*6.28,d:Math.random()*.6+.2});
  const ns=mob?900:1800;const home=s=>{do{s.hx=Math.random()*W;s.hy=Math.random()*H}while(Math.hypot(s.hx-CX,s.hy-CY)<R*1.15)};
  if(sw.length!==ns){sw=[];for(let i=0;i<ns;i++){const s={vx:0,vy:0,a:Math.random()*6.28,ring:Math.random(),s:Math.random()*1.5+.7,li:Math.floor(Math.random()*9000),tw:Math.random()*6.28};home(s);s.x=s.hx;s.y=s.hy;sw.push(s)}}
  else sw.forEach(home);
}
addEventListener('resize',resize);resize();
// pointer, with velocity so stars can be dragged along
const P={x:-999,y:-999,on:false,last:-1e9,vx:0,vy:0},M={x:-999,y:-999,vx:0,vy:0};let gather=0,gT=0;
const loc=(cx,cy)=>{const b=cv.getBoundingClientRect();return [cx-b.left,cy-b.top]};
const mv=(cx,cy)=>{const [x,y]=loc(cx,cy);P.x=x;P.y=y;P.on=true;P.last=performance.now()};
cv.addEventListener('pointermove',e=>{if(e.pointerType!='touch')mv(e.clientX,e.clientY)});
cv.addEventListener('pointerleave',e=>{if(e.pointerType!='touch')P.on=false});
cv.addEventListener('touchstart',e=>{const t=e.touches[0];mv(t.clientX,t.clientY);M.x=P.x;M.y=P.y},{passive:true});
cv.addEventListener('touchmove',e=>{const t=e.touches[0];mv(t.clientX,t.clientY)},{passive:true});
cv.addEventListener('touchend',()=>{P.last=performance.now()-1500},{passive:true});
let down=null;
cv.addEventListener('pointerdown',e=>{down=[e.clientX,e.clientY,performance.now()]});
cv.addEventListener('pointerup',e=>{if(!down)return;const moved=Math.hypot(e.clientX-down[0],e.clientY-down[1]);if(moved<10&&performance.now()-down[2]<400){const [x,y]=loc(e.clientX,e.clientY);if(Math.hypot(x-CX,y-CY)<R*1.2||gT){gT=gT?0:1;document.getElementById('hint').style.opacity=0}}down=null});
let rot=0,tilt=.35,start=performance.now(),vis=true,prev=start;
new IntersectionObserver(e=>{vis=e[0].isIntersecting;if(vis)requestAnimationFrame(frame)}).observe(hero);
function proj(x,y,z){const c=Math.cos(rot),s=Math.sin(rot);let X=x*c-z*s,Z=x*s+z*c;const ct=Math.cos(tilt),st=Math.sin(tilt);let Y=y*ct-Z*st;Z=y*st+Z*ct;return [CX+X*R,CY-Y*R,Z]}
function frame(now){
  if(!vis&&!window.__force)return;
  const t=(now-start)/1000;prev=now;
  if(!reduce)rot+=.0014;
  const idle=now-P.last>4000;let tx=P.x,ty=P.y,act=P.on&&!idle;
  if(!reduce&&idle&&!gT){const k=t*.22;tx=CX+Math.cos(k)*R*1.2;ty=CY+Math.sin(k*1.6)*R*.65;act=true}
  if(act){if(M.x<-900){M.x=tx;M.y=ty}const ox=M.x,oy=M.y;M.x+=(tx-M.x)*.2;M.y+=(ty-M.y)*.2;M.vx=M.vx*.8+(M.x-ox)*.2;M.vy=M.vy*.8+(M.y-oy)*.2}
  else{M.vx*=.9;M.vy*=.9}
  gather+=(gT-gather)*.035;
  g.fillStyle='#060d19';g.fillRect(0,0,W,H);
  const px=(M.x>-900?(M.x-CX)/W:0)*-14,py=(M.y>-900?(M.y-CY)/H:0)*-14;
  for(const s of bg){const a=.35+.65*Math.abs(Math.sin(t*s.d*.7+s.t));g.fillStyle=`rgba(220,230,255,${a*.8})`;g.fillRect(s.x+px*s.d,s.y+py*s.d,s.s,s.s)}
  let gr=g.createRadialGradient(CX,CY,R*.9,CX,CY,R*1.5);gr.addColorStop(0,'rgba(90,170,255,.22)');gr.addColorStop(.35,'rgba(60,140,255,.07)');gr.addColorStop(1,'rgba(0,0,0,0)');
  g.fillStyle=gr;g.beginPath();g.arc(CX,CY,R*1.5,0,7);g.fill();
  gr=g.createRadialGradient(CX-R*.35,CY-R*.4,R*.1,CX,CY,R);gr.addColorStop(0,'#0c1a2e');gr.addColorStop(1,'#02050b');
  g.fillStyle=gr;g.beginPath();g.arc(CX,CY,R,0,7);g.fill();
  const lensR=act||gather>.02?(mob?95:150):0;
  const inLens=(x,y)=>lensR&&((x-M.x)**2+(y-M.y)**2)<lensR*lensR;
  g.save();g.beginPath();g.arc(CX,CY,R,0,7);g.clip();
  if(lensR){g.save();g.beginPath();g.arc(M.x,M.y,lensR*(1-gather)+R*2*gather,0,7);g.clip();
    g.strokeStyle='rgba(150,215,255,.4)';g.lineWidth=.7;
    for(let la=-75;la<=75;la+=15){g.beginPath();let f=1;for(let lo=-180;lo<=180;lo+=6){const [x,y,z]=proj(...ll(la,lo));if(z<0){f=1;continue}f?g.moveTo(x,y):g.lineTo(x,y);f=0}g.stroke()}
    for(let lo=-180;lo<180;lo+=15){g.beginPath();let f=1;for(let la=-90;la<=90;la+=6){const [x,y,z]=proj(...ll(la,lo));if(z<0){f=1;continue}f?g.moveTo(x,y):g.lineTo(x,y);f=0}g.stroke()}
    g.restore()}
  for(const p of sea){const [x,y,z]=proj(p.x,p.y,p.z);if(z<0)continue;g.fillStyle=`rgba(120,160,220,${.08+z*.15})`;g.fillRect(x,y,1,1)}
  for(const p of land){const [x,y,z]=proj(p.x,p.y,p.z);if(z<0)continue;const L=inLens(x,y)||gather>.5;const sz=(mob?1.1:1.5)*(.6+z*.6);
    g.fillStyle=L?`rgba(170,225,255,${.6+z*.4})`:`rgba(225,235,250,${.35+z*.65})`;g.fillRect(x-sz/2,y-sz/2,sz,sz)}
  for(const A of arcs){const [ax,ay,az]=A.a,[bx,by,bz]=A.b,seg=[];
    for(let i=0;i<=40;i++){const u=i/40;let x=ax+(bx-ax)*u,y=ay+(by-ay)*u,z=az+(bz-az)*u;const l=Math.hypot(x,y,z),h=1+.18*Math.sin(Math.PI*u);seg.push(proj(x/l*h,y/l*h,z/l*h))}
    if(seg[0][2]<0&&seg[40][2]<0)continue;
    g.strokeStyle='rgba(140,200,255,.22)';g.lineWidth=.8;g.beginPath();seg.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke();
    const u=(((t*.2+A.o)%1)+1)%1,q=seg[Math.floor(u*40)];if(q[2]>-.1){g.fillStyle='#8fd3ff';g.shadowColor='#8fd3ff';g.shadowBlur=8;g.beginPath();g.arc(q[0],q[1],1.8,0,7);g.fill();g.shadowBlur=0}}
  gr=g.createLinearGradient(CX-R,CY-R,CX+R,CY+R);gr.addColorStop(0,'rgba(0,0,0,0)');gr.addColorStop(.6,'rgba(0,0,0,.1)');gr.addColorStop(1,'rgba(0,0,0,.65)');g.fillStyle=gr;g.fillRect(CX-R,CY-R,2*R,2*R);
  g.restore();
  g.strokeStyle='rgba(150,200,255,.35)';g.lineWidth=1;g.beginPath();g.arc(CX,CY,R,0,7);g.stroke();
  // swarm: calmer springs, drag along with the finger, capped speed
  const intro=reduce?1:Math.min(1,t/1.6),reach=mob?220:340,near2=(mob?150:210)**2;
  for(const s of sw){let txs,tys,k=.0035,dmp=.88;
    if(gather>.02){const p=land[s.li]||pts[s.li%pts.length],[x,y,z]=proj(p.x,p.y,p.z);
      if(z>0){txs=x;tys=y}else{const a=s.a+t*.15;txs=CX+Math.cos(a)*R*(1.25+s.ring*.35);tys=CY+Math.sin(a)*R*(1.25+s.ring*.35)*.32-Math.cos(a)*R*.1}
      k=.012*gather}
    else{txs=s.hx;tys=s.hy;
      if(act){const dx=M.x-s.x,dy=M.y-s.y,d=Math.hypot(dx,dy);
        if(d<reach){const f=1-d/reach,a=s.a+t*(.18+s.ring*.25),rr=(mob?34:50)+s.ring*(mob?70:110);txs=M.x+Math.cos(a)*rr;tys=M.y+Math.sin(a)*rr;k=.004+.012*f;
          s.vx+=M.vx*.05*f;s.vy+=M.vy*.05*f}}}
    s.vx=(s.vx+(txs-s.x)*k)*dmp;s.vy=(s.vy+(tys-s.y)*k)*dmp;
    const sp=Math.hypot(s.vx,s.vy);if(sp>3.2){s.vx*=3.2/sp;s.vy*=3.2/sp}
    s.x+=s.vx;s.y+=s.vy;
    const tw=.5+.5*Math.sin(t*1.4+s.tw),near=act&&((M.x-s.x)**2+(M.y-s.y)**2)<near2;
    g.fillStyle=near||gather>.5?`rgba(200,235,255,${(.6+.4*tw)*intro})`:`rgba(235,240,255,${(.35+.55*tw)*intro})`;
    const sz=s.s*(near?1.6:1);g.fillRect(s.x-sz/2,s.y-sz/2,sz,sz)}
  if(act&&gather<.5){g.strokeStyle='rgba(170,225,255,.2)';g.lineWidth=1;g.beginPath();g.arc(M.x,M.y,lensR,0,7);g.stroke()}
  if(!window.__stop)requestAnimationFrame(frame);
}
fetch('/earth-land.bin').then(r=>r.arrayBuffer()).then(b=>{bits=new Uint8Array(b);build()}).catch(()=>{});
requestAnimationFrame(frame);
if(location.search.includes('test'))window.__set=(x,y,gt)=>{P.x=x;P.y=y;P.on=true;P.last=performance.now()+1e9;if(gt!=null)gT=gt};
})();
