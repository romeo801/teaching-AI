// Home page hero: a dotted Earth wrapped in a glowing AI network, with AI tools orbiting like satellites.
// Hover a star to make it shine; click a satellite to open the workshop or course for that tool.
(() => {
  const hero = document.getElementById('hero'), cv = document.getElementById('cv');
  if (!hero || !cv) return;
  const g = cv.getContext('2d');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const LW = 720, LH = 360;
  let bits = new Uint8Array(LW * LH / 8);
  const isLand = (lat, lon) => { const x = Math.floor((lon + 180) / 360 * LW) % LW, y = Math.min(LH - 1, Math.floor((90 - lat) / 180 * LH)), i = y * LW + x; return (bits[i >> 3] >> (7 - (i & 7))) & 1; };
  const GA = Math.PI * (3 - Math.sqrt(5));
  const sphere = (N) => { const a = []; for (let i = 0; i < N; i++) { const y = 1 - 2 * (i + .5) / N, r = Math.sqrt(1 - y * y), t = GA * i; a.push({ x: Math.cos(t) * r, y, z: Math.sin(t) * r }); } return a; };
  const PTS = sphere(9000), NODE_ALL = sphere(1400);
  let LAND = [], SEA = [], NODES = [], LINKS = [];
  function build() {
    const L = (p) => isLand(Math.asin(p.y) * 180 / Math.PI, Math.atan2(p.z, p.x) * 180 / Math.PI);
    LAND = PTS.filter(L); SEA = PTS.filter((p, i) => !L(p) && i % 3 === 0);
    NODES = NODE_ALL.filter(L); LINKS = [];
    NODES.forEach((a, i) => {
      NODES.map((b, j) => [j, (a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2]).filter((e) => e[0] !== i).sort((p, q) => p[1] - q[1]).slice(0, 2)
        .forEach(([j, d]) => { if (d < .04 && j > i) LINKS.push([i, j]); });
    });
  }
  // Satellites: each AI tool links to the workshop or course that teaches it.
  const SATS = [
    ['Claude', '/learn/delegate-to-ai-assistants/'], ['ChatGPT', '/learn/delegate-to-ai-assistants/'], ['Gemini', '/learn/first-ai-project/'],
    ['Nano Banana', '/learn/edit-images-by-describing/'], ['Lovable', '/courses/first-app-without-code/'],
    ['Zapier', '/courses/first-ai-agent/'], ['Higgsfield', '/learn/still-images-to-video-ads/'], ['Veo', '/courses/ai-video-ads/'],
    ['Midjourney', '/learn/make-ai-images-look-real/'], ['CapCut', '/learn/social-videos-without-filming/'],
  ];
  const RINGS = [{ rx: 1.75, ry: .42, tilt: -.28, sp: .1, sats: SATS.slice(0, 5) }, { rx: 1.45, ry: .3, tilt: .42, sp: -.075, sats: SATS.slice(5) }];

  let W, H, R, CX, CY, mob, stars = [], vis = false, rot = 0, hot = null, hits = [], ringT = 0, last = performance.now();
  const start = performance.now(), P = { x: -999, y: -999, on: false };
  function resize() {
    const D = Math.min(2, devicePixelRatio || 1); W = hero.clientWidth; H = hero.clientHeight;
    cv.width = W * D; cv.height = H * D; g.setTransform(D, 0, 0, D, 0, 0); mob = W < 700;
    R = mob ? Math.min(W * .3, H * .18) : Math.min(H * .3, W * .22); CX = mob ? W * .5 : W * .6; CY = mob ? H * .42 : H * .5;
    stars = []; const n = Math.round(W * H / (mob ? 900 : 700));
    for (let i = 0; i < n; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, s: Math.random() ** 3 * 1.6 + .3, t: Math.random() * 6.28, d: Math.random() * .6 + .2, pop: 0 });
  }
  new ResizeObserver(resize).observe(hero); resize();

  const loc = (e) => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
  const hitAt = (x, y) => hits.find((h) => x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h);
  cv.addEventListener('pointermove', (e) => { [P.x, P.y] = loc(e); P.on = true; hot = hitAt(P.x, P.y) || null; cv.style.cursor = hot ? 'pointer' : 'default'; });
  cv.addEventListener('pointerleave', () => { P.on = false; hot = null; });
  cv.addEventListener('click', (e) => { const [x, y] = loc(e); const h = hitAt(x, y); if (h) location.href = h.href; });
  new IntersectionObserver((e) => { const was = vis; vis = e[0].isIntersecting; if (vis && !was) requestAnimationFrame(frame); }).observe(hero);

  const tiltG = .35;
  function proj(x, y, z) { const c = Math.cos(rot), s = Math.sin(rot); const X = x * c - z * s; let Z = x * s + z * c; const ct = Math.cos(tiltG), st = Math.sin(tiltG); const Y = y * ct - Z * st; Z = y * st + Z * ct; return [CX + X * R, CY - Y * R, Z]; }
  const ll = (a, b) => { const la = a * Math.PI / 180, lo = b * Math.PI / 180; return [Math.cos(la) * Math.cos(lo), Math.sin(la), Math.cos(la) * Math.sin(lo)]; };

  function ring(t, rg, half) {
    const rx = R * rg.rx * (mob ? .86 : 1), ry = R * rg.ry * (mob ? .9 : 1);
    g.save(); g.translate(CX, CY); g.rotate(rg.tilt);
    g.strokeStyle = 'rgba(143,211,255,.2)'; g.lineWidth = 1; g.beginPath();
    g.ellipse(0, 0, rx, ry, 0, half === 'back' ? Math.PI : 0, half === 'back' ? Math.PI * 2 : Math.PI); g.stroke();
    g.restore();
    const n = rg.sats.length, ct = Math.cos(rg.tilt), st = Math.sin(rg.tilt);
    g.font = `500 ${mob ? 11 : 13}px Geist, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    for (let i = 0; i < n; i++) {
      const a = ((reduce ? 0 : t * rg.sp) + i / n * Math.PI * 2) % (Math.PI * 2), front = Math.sin(a) > 0;
      if ((half === 'back') === front) continue;
      const lx = Math.cos(a) * rx, ly = Math.sin(a) * ry;
      const sx = CX + lx * ct - ly * st, sy = CY + lx * st + ly * ct;
      const [name, href] = rg.sats[i];
      const isHot = hot && hot.name === name && front;
      const w = g.measureText(name).width + 20, h = mob ? 24 : 28, x = sx - w / 2, y = sy - h / 2;
      g.globalAlpha = front ? 1 : .35;
      g.fillStyle = isHot ? '#8fd3ff' : 'rgba(12,26,46,.88)'; g.strokeStyle = isHot ? '#8fd3ff' : 'rgba(143,211,255,.5)'; g.lineWidth = 1;
      if (isHot) { g.shadowColor = '#8fd3ff'; g.shadowBlur = 18; }
      g.beginPath(); g.roundRect(x, y, w, h, h / 2); g.fill(); g.stroke(); g.shadowBlur = 0;
      g.fillStyle = isHot ? '#0c1a2e' : '#dff2ff'; g.fillText(name, sx, sy + 1);
      g.globalAlpha = 1;
      if (front) hits.push({ name, href, x: x - 6, y: y - 6, w: w + 12, h: h + 12 });
    }
  }

  function frame(now) {
    if (!vis) return;
    const t = (now - start) / 1000, dt = Math.min(.1, (now - last) / 1000); last = now;
    if (!reduce) rot += .0014;
    if (!hot) ringT += dt; // satellites stop while one is hovered, so it is easy to click
    hits = [];
    g.fillStyle = '#060d19'; g.fillRect(0, 0, W, H);
    // stars: hover makes them grow and shine
    const px = P.on ? (P.x - CX) / W * -12 : 0, py = P.on ? (P.y - CY) / H * -12 : 0, reach = mob ? 50 : 70;
    for (const s of stars) {
      const x = s.x + px * s.d, y = s.y + py * s.d;
      const near = P.on ? Math.max(0, 1 - Math.hypot(P.x - x, P.y - y) / reach) : 0;
      s.pop += (near - s.pop) * .12;
      const a = .3 + .6 * Math.abs(Math.sin(t * s.d * .7 + s.t));
      if (s.pop > .05) {
        const r = s.s * (1 + s.pop * 2.6);
        g.fillStyle = `rgba(230,245,255,${Math.min(1, a + s.pop)})`; g.shadowColor = '#8fd3ff'; g.shadowBlur = 10 * s.pop;
        g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.shadowBlur = 0;
      } else { g.fillStyle = `rgba(220,230,255,${a * .8})`; g.fillRect(x, y, s.s, s.s); }
    }
    // glow and globe
    let gr = g.createRadialGradient(CX, CY, R * .9, CX, CY, R * 1.6);
    gr.addColorStop(0, 'rgba(90,170,255,.28)'); gr.addColorStop(.35, 'rgba(60,140,255,.08)'); gr.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = gr; g.beginPath(); g.arc(CX, CY, R * 1.6, 0, 7); g.fill();
    RINGS.forEach((rg) => ring(ringT, rg, 'back'));
    gr = g.createRadialGradient(CX - R * .35, CY - R * .4, R * .1, CX, CY, R);
    gr.addColorStop(0, '#0e2140'); gr.addColorStop(1, '#02060d');
    g.fillStyle = gr; g.beginPath(); g.arc(CX, CY, R, 0, 7); g.fill();
    g.save(); g.beginPath(); g.arc(CX, CY, R, 0, 7); g.clip();
    // holographic grid where the pointer is over the globe
    if (P.on && Math.hypot(P.x - CX, P.y - CY) < R) {
      g.save(); g.beginPath(); g.arc(P.x, P.y, mob ? 90 : 130, 0, 7); g.clip();
      g.strokeStyle = 'rgba(150,215,255,.4)'; g.lineWidth = .7;
      for (let la = -75; la <= 75; la += 15) { g.beginPath(); let f = 1; for (let lo = -180; lo <= 180; lo += 6) { const [x, y, z] = proj(...ll(la, lo)); if (z < 0) { f = 1; continue; } f ? g.moveTo(x, y) : g.lineTo(x, y); f = 0; } g.stroke(); }
      for (let lo = -180; lo < 180; lo += 15) { g.beginPath(); let f = 1; for (let la = -90; la <= 90; la += 6) { const [x, y, z] = proj(...ll(la, lo)); if (z < 0) { f = 1; continue; } f ? g.moveTo(x, y) : g.lineTo(x, y); f = 0; } g.stroke(); }
      g.restore();
    }
    for (const p of SEA) { const [x, y, z] = proj(p.x, p.y, p.z); if (z < 0) continue; g.fillStyle = `rgba(120,160,220,${.08 + z * .15})`; g.fillRect(x, y, 1, 1); }
    for (const p of LAND) { const [x, y, z] = proj(p.x, p.y, p.z); if (z < 0) continue; const sz = (mob ? 1.1 : 1.5) * (.6 + z * .6); g.fillStyle = `rgba(225,235,250,${.2 + z * .6})`; g.fillRect(x - sz / 2, y - sz / 2, sz, sz); }
    // AI network: links, travelling pulses, glowing nodes
    const NP = NODES.map((n) => proj(n.x, n.y, n.z));
    g.lineWidth = .8;
    for (const [i, j] of LINKS) { const a = NP[i], b = NP[j]; if (a[2] < 0 || b[2] < 0) continue; g.strokeStyle = `rgba(130,205,255,${.22 + a[2] * .5})`; g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); }
    for (let k = 0; k < LINKS.length; k += 7) { const [i, j] = LINKS[k], a = NP[i], b = NP[j]; if (a[2] < .1 || b[2] < .1) continue; const u = reduce ? .5 : (t * .5 + k * .13) % 1; g.fillStyle = '#bfe9ff'; g.shadowColor = '#8fd3ff'; g.shadowBlur = 8; g.beginPath(); g.arc(a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u, 1.6, 0, 7); g.fill(); g.shadowBlur = 0; }
    for (let i = 0; i < NP.length; i += 3) { const p = NP[i]; if (p[2] < .05) continue; const pul = .5 + .5 * Math.sin(t * 2 + i); g.fillStyle = `rgba(190,235,255,${.4 + pul * .5 * p[2]})`; g.beginPath(); g.arc(p[0], p[1], 1.3 + pul * 1.2 * p[2], 0, 7); g.fill(); }
    // scan line
    if (!reduce) { const sy = CY - R + ((t * .18) % 1) * 2 * R; gr = g.createLinearGradient(0, sy - 30, 0, sy + 2); gr.addColorStop(0, 'rgba(143,211,255,0)'); gr.addColorStop(1, 'rgba(143,211,255,.22)'); g.fillStyle = gr; g.fillRect(CX - R, sy - 30, 2 * R, 32); g.fillStyle = 'rgba(190,235,255,.6)'; g.fillRect(CX - R, sy, 2 * R, 1); }
    gr = g.createLinearGradient(CX - R, CY - R, CX + R, CY + R); gr.addColorStop(0, 'rgba(0,0,0,0)'); gr.addColorStop(.6, 'rgba(0,0,0,.1)'); gr.addColorStop(1, 'rgba(0,0,0,.6)');
    g.fillStyle = gr; g.fillRect(CX - R, CY - R, 2 * R, 2 * R);
    g.restore();
    g.strokeStyle = 'rgba(150,200,255,.4)'; g.lineWidth = 1; g.beginPath(); g.arc(CX, CY, R, 0, 7); g.stroke();
    RINGS.forEach((rg) => ring(ringT, rg, 'front'));
    hot = P.on ? hitAt(P.x, P.y) || null : null; cv.style.cursor = hot ? 'pointer' : 'default';
    requestAnimationFrame(frame);
  }
  fetch('/earth-land.bin').then((r) => r.arrayBuffer()).then((b) => { bits = new Uint8Array(b); build(); }).catch(() => {});
  requestAnimationFrame(frame);
  if (location.search.includes('test')) window.__set = (x, y) => { P.x = x; P.y = y; P.on = true; hot = hitAt(x, y) || null; };
})();
