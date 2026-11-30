/* ============ THEME: white / black (cyberpunk neon palette) ============ */
let THEME = (() => { try { const t = localStorage.getItem('jt-mode'); return t === 'light' || t === 'dark' ? t : 'dark'; } catch (e) { return 'dark'; } })();
document.documentElement.dataset.theme = THEME;
function toggleTheme(ev) {
  const k = THEME === 'dark' ? 'light' : 'dark';
  const apply = () => { THEME = k; document.documentElement.dataset.theme = k; try { localStorage.setItem('jt-mode', k); } catch (e) {} if (window.onThemeChange) window.onThemeChange(); };
  const x = ev ? ev.clientX : innerWidth - 40, y = ev ? ev.clientY : 30;
  document.documentElement.style.setProperty('--vt-x', x + 'px'); document.documentElement.style.setProperty('--vt-y', y + 'px');
  if (document.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) document.startViewTransition(apply); else apply();
}
const SUN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/></svg>';
const themeButton = () => `<button class="ttoggle" data-act="toggletheme" aria-label="Switch to ${THEME === 'dark' ? 'white' : 'black'} theme" title="White / black theme"><span class="lbl">${MOON}${SUN}</span><i>${THEME === 'dark' ? MOON : SUN}</i></button>`;
const GLASS_FILTER = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><filter id="container-glass" x="0%" y="0%" width="100%" height="100%" color-interpolation-filters="sRGB"><feTurbulence type="fractalNoise" baseFrequency="0.05 0.05" numOctaves="1" seed="1" result="turbulence"/><feGaussianBlur in="turbulence" stdDeviation="2" result="blurredNoise"/><feDisplacementMap in="SourceGraphic" in2="blurredNoise" scale="70" xChannelSelector="R" yChannelSelector="B" result="displaced"/><feGaussianBlur in="displaced" stdDeviation="4" result="finalBlur"/><feComposite in="finalBlur" in2="finalBlur" operator="over"/></filter></defs></svg>`;

/* ============ PANE TRANSITION (square panes sweep) ============ */
function panes(mode, cb, colsN = 8) {
  const rows = Math.ceil(colsN * innerHeight / innerWidth) + 1;
  const wrap = document.createElement('div'); wrap.className = 'panes ' + mode;
  wrap.style.gridTemplateColumns = `repeat(${colsN},1fr)`; wrap.style.gridTemplateRows = `repeat(${rows},1fr)`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < colsN; c++) { const p = document.createElement('i'); p.style.animationDelay = ((r + c) * 32) + 'ms'; wrap.appendChild(p); }
  document.body.appendChild(wrap);
  return wrap;
}
function paneWipe(go) {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) { go(); return; }
  const w = panes('in');
  setTimeout(() => { go(); const o = panes('out'); w.remove(); setTimeout(() => o.remove(), 900); }, 620);
}

/* ============ PRELOADER (counter + panes) ============ */
function preloader() {
  try { if (sessionStorage.getItem('jt-pre')) return; sessionStorage.setItem('jt-pre', 1); } catch (e) {}
  const el = document.createElement('div'); el.className = 'pre';
  el.innerHTML = `<div class="pre-in"><div class="pre-name">${APP.name.split('').map((c, i) => `<span class="ch" style="animation-delay:${.15 + i * .06}s">${c}</span>`).join('')}</div><div class="pre-count mono"><span id="precount">000</span></div><div class="pre-bar"><i id="prebar"></i></div><div class="pre-sub">Clean water you can check</div></div>`;
  document.body.appendChild(el);
  const t0 = performance.now(), D = 1700;
  const step = (t) => {
    const k = Math.min(1, (t - t0) / D), e = 1 - Math.pow(1 - k, 2.4), n = Math.round(e * 100);
    const c = $('#precount'); if (c) c.textContent = String(n).padStart(3, '0');
    const b = $('#prebar'); if (b) b.style.width = n + '%';
    if (k < 1) requestAnimationFrame(step); else finish();
  };
  const finish = () => { if (el.dataset.done) return; el.dataset.done = 1; const o = panes('out', null, 8); o.classList.add('brand'); el.remove(); setTimeout(() => o.remove(), 1100); };
  el.onclick = finish;
  requestAnimationFrame(step);
}

/* ============ LANDING PAGE ============ */
function pgWelcome() {
  const words = (s, d0 = 0, cls = '') => s.split(' ').map((w, i) => `<span class="kw"><span class="${cls}" style="animation-delay:${d0 + i * 90}ms">${esc(w)}</span></span>`).join(' ');
  const r = last(), st = stationStatus(), oa = openAlerts();
  return `<div class="land">${GLASS_FILTER}
  <canvas id="ascii" aria-hidden="true"></canvas>
  <header class="land-nav">
    <a href="#/welcome" class="brand" style="padding:0;text-decoration:none;color:inherit">${LOGO(36)}<div><div class="brand-name">${APP.name}</div><div class="brand-sub">Group 2 · IEEE EPICS</div></div></a>
    <div style="display:flex;gap:12px;align-items:center">${themeButton()}<button class="lq sm violet" data-act="enter">Dashboard ${ICON.arrow}</button></div>
  </header>
  <section class="hero">
    <div class="hero-copy">
      <div class="eyebrow"><span class="dotc pulse" style="color:var(--good)"></span>Low-cost water filtration · Phase 1 prototype</div>
      <h1 class="hero-h">${words('Clean water')}<br>${words('you can check.', 260, 'neon')}</h1>
      <p class="hero-p">A gravity water filter for village schools and Anganwadis, with simple monitoring, maintenance alerts and a public Water Passport, so everyone can see that their water is being looked after.</p>
      <div class="hero-cta"><button class="lq violet" data-act="enter">Open dashboard ${ICON.arrow}</button></div>
    </div>
    <div class="preview" id="preview" aria-label="Live preview of the dashboard">
      <div class="pv-stack" id="pvstack">
        <div class="pv pv1"><div class="head-row"><div class="label">Station status</div>${readingTag()}</div><div style="margin:10px 0 12px"><span class="pill ${st.cls}" style="font-size:15px"><span class="dotc pulse"></span>${st.text}</span></div>
          <div class="label">Tank fill-rate · last 2 min</div><div class="mid" style="margin-top:4px"><span data-k="fill">${(r.fill || 0).toFixed(2)}</span> <span class="note">L/min</span></div><div data-spark="fill" data-c="#a855f7">${spark(R.readings.map(x => x.fill), '#a855f7')}</div></div>
        <div class="pv pv2"><div class="label">Covered tank</div><div class="tank" style="height:150px;margin-top:10px"><div class="fill" id="ov-fill" style="height:${r.tank || 0}%"><div class="wave"></div></div><div class="lvl"><span data-k="tank">${Math.round(r.tank || 0)}</span>%</div></div></div>
        <div class="pv pv3"><div style="display:flex;gap:12px;align-items:center"><div style="width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#a855f7,#22d3ee);display:grid;place-items:center;flex:none">${LOGO(24).replace('#0B5D73', '#fff')}</div><div><div style="font-size:12px;color:#94a3b8">${APP.name} · now</div><div style="font-weight:600">${oa.length ? esc(oa[0].title) : 'Filter needs cleaning soon'}</div><div style="font-size:13px;color:#cbd5e1">${oa.length ? 'Open alert' : 'Example alert: fill-rate 42% below the starting rate'}</div></div></div></div>
      </div>
    </div>
  </section>
</div>`;
}
function tiltPreview() {
  const p = $('#preview'), s = $('#pvstack'); if (!p || !s) return;
  const mv = (e) => { const r = p.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5; s.style.transform = `rotateY(${(x * 16).toFixed(2)}deg) rotateX(${(-y * 12).toFixed(2)}deg)`; };
  s.style.transform = 'rotateY(-12deg) rotateX(6deg)';
  p.addEventListener('pointermove', mv); p.addEventListener('pointerleave', () => s.style.transform = 'rotateY(-12deg) rotateX(6deg)');
}
let ASCII = null;
function startAscii() {
  const c = $('#ascii'); if (!c) return;
  const x = c.getContext('2d'); let mx = -999, my = -999, raf = 0, alive = true;
  const mv = (e) => { const r = c.getBoundingClientRect(); mx = e.clientX - r.left; my = e.clientY - r.top; };
  addEventListener('pointermove', mv);
  const draw = (t) => {
    if (!alive || !c.isConnected) return stop();
    const dpr = Math.min(devicePixelRatio || 1, 2), w = c.clientWidth, h = c.clientHeight;
    if (c.width !== w * dpr) { c.width = w * dpr; c.height = h * dpr; }
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, w, h);
    const cs = getComputedStyle(document.documentElement), ink = cs.getPropertyValue('--ink').trim(), water = cs.getPropertyValue('--water').trim();
    x.font = '13px ' + cs.getPropertyValue('--f-mono'); x.textAlign = 'center'; x.textBaseline = 'middle';
    const G = 24, R2 = 170 * 170;
    const auto = mx < -900; const ax = w * (.5 + .3 * Math.sin(t / 2600)), ay = h * (.55 + .2 * Math.cos(t / 3100));
    const px = auto ? ax : mx, py = auto ? ay : my;
    for (let gy = G / 2; gy < h; gy += G) for (let gx = G / 2; gx < w; gx += G) {
      const dx = gx - px, dy = gy - py, d2 = dx * dx + dy * dy;
      if (d2 < R2) {
        const k = 1 - d2 / R2, wv = Math.sin(gx * .05 + t / 280) * .5 + .5;
        x.globalAlpha = .18 + k * .7; x.fillStyle = water; x.fillText(k > .55 ? '≈' : wv > .5 ? '~' : '-', gx, gy + Math.sin(gx * .04 + t / 400) * 3 * k);
      } else { x.globalAlpha = .13; x.fillStyle = ink; x.fillText('·', gx, gy); }
    }
    raf = requestAnimationFrame(draw);
  };
  const stop = () => { alive = false; cancelAnimationFrame(raf); removeEventListener('pointermove', mv); };
  raf = requestAnimationFrame(draw);
  ASCII = { stop };
}

/* ============ VIEW ON MAP (port of the pasted component, no external images) ============ */
function mapWidget(address, id = 'map1') {
  return `<div class="vom" id="${id}" data-addr="${esc(address)}">
    <button class="vom-box" data-act="mapopen" data-id="${id}" aria-expanded="false">
      <span class="vom-bg" aria-hidden="true"></span>
      <span class="vom-pill">${ic('<path d="M9 4l-6 2v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>')}View on Map</span>
    </button>
  </div>`;
}
function openMap(id) {
  const w = document.getElementById(id); if (!w) return;
  const box = w.querySelector('.vom-box'); const addr = w.dataset.addr;
  if (w.classList.contains('open')) return;
  w.classList.add('open'); box.setAttribute('aria-expanded', 'true');
  box.outerHTML = `<div class="vom-box"><span class="vom-bg" aria-hidden="true"></span>
    <div class="vom-map">${navigator.onLine ? `<iframe title="Map of ${esc(addr)}" src="https://maps.google.com/maps?q=${encodeURIComponent(addr)}&t=&z=15&ie=UTF8&iwloc=&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>` : ''}</div>
    <div class="vom-load">${navigator.onLine ? '<span class="spin"></span>' : `<div style="text-align:center;padding:24px"><b>Map needs an internet connection</b><div class="note" style="margin-top:6px">${esc(addr)}</div></div>`}</div>
    <button class="vom-close" data-act="mapclose" data-id="${id}" aria-label="Close map">${ICON.x}</button>
    <div class="vom-addr">${esc(addr)}</div></div>`;
  const f = w.querySelector('iframe');
  if (f) {
    f.onload = () => { f.classList.add('ok'); const l = w.querySelector('.vom-load'); l && l.remove(); };
    setTimeout(() => { if (!f.classList.contains('ok')) { const l = w.querySelector('.vom-load'); if (l) l.innerHTML = `<div style="text-align:center;padding:24px"><b>The map could not load here</b><div class="note" style="margin-top:6px">${esc(addr)}</div></div>`; } }, 9000);
  }
}
function closeMap(id) {
  const w = document.getElementById(id); if (!w) return;
  w.classList.remove('open');
  w.innerHTML = mapWidget(w.dataset.addr, id).replace(/^<div[^>]*>|<\/div>\s*$/g, '');
}
