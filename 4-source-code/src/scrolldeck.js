/* ============ SCROLL PRESENTATION: intro + step-by-step process ============ */
let THEME = (() => { try { const t = localStorage.getItem('jt-mode'); return t === 'light' ? 'light' : 'dark'; } catch (e) { return 'dark'; } })();
document.documentElement.dataset.theme = THEME;
const ln = (html) => `<span class="ln"><span>${html}</span></span>`;
const fact = (k, v) => `<div class="fact"><dt>${k}</dt><dd>${v}</dd></div>`;
const SECS = [
  { key: 'intro', label: 'Intro', model: { focus: -1, shift: 0, spin: true, ap: true } },
  { key: 's0', label: '01 Test', model: { focus: 0, shift: .42 } },
  { key: 's1', label: '02 Settle', model: { focus: 1, shift: .42 } },
  { key: 's2', label: '03 Biosand', model: { focus: 2, shift: .42 } },
  { key: 's3', label: '04 Disinfect', model: { focus: 3, shift: .42, late: { focus: 4, src: 'fluoride' } } },
  { key: 's5', label: '05 Store', model: { focus: 5, shift: .42 } },
  { key: 'outro', label: 'Thanks', model: { focus: -1, shift: 0, spin: true } },
];
function sectionsHTML() {
  const r = last();
  return `
  <section class="sec" data-k="intro"><div class="pin hero"><div class="copy">
    <div class="kicker fadein" style="animation-delay:.2s">Group 2 &nbsp;·&nbsp; IEEE EPICS</div>
    <h1 class="mega">${APP.name.split('').map((c, i) => `<span class="ch" style="animation-delay:${.35 + i * .07}s">${c}</span>`).join('')}</h1>
    <p class="sub fadein" style="animation-delay:1.1s">Low-Cost Water Filtration System <em>for rural communities</em></p>
  </div><div class="scrollcue fadein" style="animation-delay:1.6s">Scroll<i></i></div></div></section>

  <section class="sec" data-k="s0"><div class="pin"><div class="copy">
    <div class="idx rv"><b>01</b> / 05 &nbsp; Test the source</div>
    <h2 class="h">${ln('Test first,')}${ln('<em>then build.</em>')}</h2>
    <p class="lead rv d1">Before anything is built, we test the real water. The results decide which stages this village needs, so nobody pays for parts they don't need.</p>
    <dl class="facts rv d2">${fact('Tests', 'H2S strip for faecal bacteria, turbidity, TDS, and fluoride or arsenic where the area is known for them')}${fact('Does not', 'Clean any water. It decides the design.')}${fact('Operator', 'Repeats the tests every season and logs them in the app')}</dl>
    <div class="inst rv d3"><div><div class="k">H2S strip</div><div class="strip"><span style="background:#2b2b28"></span><span style="background:#e9e2cf"></span></div></div><div><div class="k">Fluoride</div><div class="v">0.8<small>mg/L</small></div></div><div><div class="k">Limit</div><div class="v">1.5<small>mg/L</small></div></div><div class="tagsim">Sample readings for illustration · limit from IS 10500</div></div>
  </div></div></section>

  <section class="sec" data-k="s1"><div class="pin"><div class="copy">
    <div class="idx rv"><b>02</b> / 05 &nbsp; Settle + strain</div>
    <h2 class="h">${ln('Let the mud')}${ln('<em>sink.</em>')}</h2>
    <p class="lead rv d1">Raw water rests in the first container so sand and mud fall to the bottom. A cloth strains what is left. For very muddy water, crushed Moringa seed makes the mud clump and sink faster.</p>
    <dl class="facts rv d2">${fact('Removes', 'Most mud and sand, which protects the sand filter from clogging')}${fact('Does not', 'Remove most germs or dissolved chemicals')}${fact('Operator', 'Washes the cloth daily and empties the sludge weekly')}</dl>
    <div class="inst rv d3"><div><div class="k">Inlet turbidity</div><div class="v"><span data-live="tin">${r.turbIn ? r.turbIn.toFixed(1) : '—'}</span><small>NTU</small></div></div><div><div class="k">Outlet turbidity</div><div class="v"><span data-live="tout">${r.turbOut ? r.turbOut.toFixed(1) : '—'}</span><small>NTU</small></div></div><div><div class="k">Clearer by</div><div class="v"><span data-live="tred">—</span><small>%</small></div></div><div class="tagsim">Simulated live readings</div></div>
  </div></div></section>

  <section class="sec" data-k="s2"><div class="pin"><div class="copy">
    <div class="idx rv"><b>03</b> / 05 &nbsp; Biosand filter</div>
    <h2 class="h">${ln('Sand that')}${ln('<em>cleans itself.</em>')}</h2>
    <p class="lead rv d1">Water trickles slowly down through fine sand. A thin living layer grows on top of the sand and traps and eats most bacteria and protozoa. Coarse sand and gravel below hold the sand in place.</p>
    <dl class="facts rv d2">${fact('Removes', 'Most bacteria and protozoa, and more mud')}${fact('Does not', 'All viruses, especially in the first weeks; fluoride, arsenic or salts')}${fact('Operator', 'Uses it every day; cleans the top with swirl-and-dump when it slows down')}</dl>
    <div class="inst rv d3"><div><div class="k">Fill-rate</div><div class="v"><span data-live="fill">${(r.fill || 0).toFixed(2)}</span><small>L/min</small></div></div><div><div class="k">Of starting rate</div><div class="v"><span data-live="fillpct">—</span><small>%</small></div><div class="bar2"><i data-live-bar="fillpct" style="width:0"></i></div></div><div><div class="k">Layers</div><div class="v" style="font-size:15px;line-height:1.4">bio · sand<br>coarse · gravel</div></div><div class="tagsim">Simulated live readings</div></div>
  </div></div></section>

  <section class="sec" data-k="s3"><div class="pin"><div class="copy">
    <div class="idx rv"><b>04</b> / 05 &nbsp; Disinfect · optional cartridge</div>
    <h2 class="h">${ln('Finish what')}${ln('<em>sand misses.</em>')}</h2>
    <p class="lead rv d1">A measured chlorine dose kills the germs that get past the sand, especially viruses. Only where tests show fluoride or arsenic above the limit, a cartridge is added after it. Keep scrolling to see it appear.</p>
    <dl class="facts rv d2">${fact('Chlorine', 'Kills remaining germs and protects stored water')}${fact('Cartridge', 'Activated alumina for fluoride, iron-based media for arsenic')}${fact('Operator', 'Doses by the kit chart; replaces cartridge media on schedule')}</dl>
    <div class="inst rv d3"><div><div class="k">Disinfection</div><div class="v" style="font-size:18px">Chlorine</div></div><div><div class="k">Cartridge</div><div class="v" style="font-size:18px" data-live="cart">Off</div></div><div><div class="k">Switches on</div><div class="v" style="font-size:18px">F &gt; 1.5</div></div><div class="tagsim">Fluoride limit from IS 10500</div></div>
  </div></div></section>

  <section class="sec" data-k="s5"><div class="pin"><div class="copy">
    <div class="idx rv"><b>05</b> / 05 &nbsp; Store + monitor</div>
    <h2 class="h">${ln('Kept clean,')}${ln('<em>kept watched.</em>')}</h2>
    <p class="lead rv d1">Treated water goes into a covered tank with a tap, so nobody dips cups inside. The app watches how fast the tank fills: when the sand starts to clog, it warns the operator before the filter fails.</p>
    <div class="inst rv d2" id="liveinst"><div><div class="k">Covered tank</div><div class="v"><span data-live="tank">${Math.round(r.tank || 0)}</span><small>%</small></div><div class="bar2"><i data-live-bar="tank" style="width:${Math.round(r.tank || 0)}%"></i></div></div><div><div class="k">Fill-rate</div><div class="v"><span data-live="fill">${(r.fill || 0).toFixed(2)}</span><small>L/min</small></div></div><div><div class="k">Open alerts</div><div class="v" data-live="alerts">0</div></div><div class="tagsim">Simulated live readings · sensors cannot detect germs, fluoride or arsenic</div></div>
    <div class="cta rv d3"><button class="btn solid" data-act="sim" data-v="clog">Simulate filter clogging</button><button class="btn" data-act="sim" data-v="normal">Clean the filter</button></div>
  </div></div></section>

  <section class="sec short" data-k="outro"><div class="pin hero"><div class="copy">
    <div class="kicker rv">Group 2 &nbsp;·&nbsp; ${APP.name}</div>
    <h2 class="mega" style="font-size:clamp(84px,12vw,200px)"><span class="ln" style="display:inline-block;overflow:hidden"><span style="display:inline-block">Thank <em style="font-style:italic;color:var(--acc)">you.</em></span></span></h2>
    <p class="sub rv d1">Questions are welcome.</p>
    <div class="cta rv d2" style="justify-content:center"><button class="btn" data-act="goto" data-v="0">Back to the start</button></div>
  </div></div></section>`;
}
function page() {
  return `<div class="stage"><div class="aperture" id="ap"><canvas id="gl" aria-label="3D model of the filter. Drag to rotate."></canvas><div class="lbls" id="lbls"></div></div></div>
  <div class="vignette center" id="vig"></div><div class="grain"></div><div class="progress" id="prog"></div>
  <header class="bar"><div class="brand">${APP.name}<small>Group 2</small></div><div class="tools"><button class="pill" data-act="theme">${THEME === 'dark' ? 'White' : 'Black'} theme</button><button class="pill" data-act="fs">Full screen</button></div></header>
  <nav class="rail" aria-label="Sections">${SECS.map((s, i) => `<button data-act="goto" data-v="${i}"><span>${s.label}</span><i></i></button>`).join('')}</nav>
  <main id="main">${sectionsHTML()}</main><div class="toasts" id="toasts" aria-live="polite"></div>`;
}
let G = null;
function make3D() {
  if (G) G.destroy();
  const L = THEME === 'light';
  G = createFilter3D($('#gl'), { labels: $('#lbls'), light: L, fogc: L ? '#F3F1EC' : '#020202', fog: 13,
    platc: L ? '#E2DFD8' : '#0A0A0A', plat2c: L ? '#ECE9E2' : '#121212', gridc: L ? '#000000' : '#FFFFFF', grida: L ? .07 : .06,
    rimc: L ? [.3, .3, .3] : [.55, .85, .92], glowc: L ? [.05, .45, .56] : [.49, .83, .91] });
  if (G) { G.state.source = S.station.source; G.state.tank = R.tank; G.state.dist = 12.5; G.state.tgt = [-.6, 1.1, 0]; }
}
/* smooth scroll (Lenis-style easing) */
const SS = { target: 0, cur: 0, running: false, t: 0 };
function smoothTo(y) { SS.target = Math.max(0, Math.min(y, document.documentElement.scrollHeight - innerHeight)); if (!SS.running) { SS.running = true; SS.cur = scrollY; SS.t = performance.now(); requestAnimationFrame(ssStep); } }
function ssStep(now) { const dt = Math.min(.1, Math.max(0, (now - SS.t) / 1000)); SS.t = now; SS.cur += (SS.target - SS.cur) * (1 - Math.exp(-dt * 6.5)); if (Math.abs(SS.target - SS.cur) < .5) { SS.cur = SS.target; SS.running = false; } scrollTo(0, SS.cur); if (SS.running) requestAnimationFrame(ssStep); }
addEventListener('wheel', (e) => { if (e.ctrlKey) return; e.preventDefault(); if (!SS.running) SS.target = scrollY; smoothTo(SS.target + e.deltaY * 1.1); }, { passive: false });
const secTop = (i) => { const el = $$('.sec')[i]; return el ? el.offsetTop + (i && i < SECS.length - 1 ? innerHeight * .45 : 0) : 0; };
function curIndex() { const y = scrollY + innerHeight * .5; let k = 0; $$('.sec').forEach((s, i) => { if (y >= s.offsetTop) k = i; }); return k; }
addEventListener('keydown', (e) => {
  if (e.target.closest('input,select,textarea')) return;
  const i = curIndex();
  if (['ArrowDown', 'ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); smoothTo(secTop(Math.min(SECS.length - 1, i + 1))); }
  else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); smoothTo(secTop(Math.max(0, i - 1))); }
  else if (e.key === 'Home') smoothTo(0); else if (e.key === 'End') smoothTo(document.documentElement.scrollHeight);
});
/* per-frame: drive the 3D model and reveals from scroll */
function onScrollFrame() {
  const secs = $$('.sec'); const vh = innerHeight;
  const i = curIndex(); const s = SECS[i], el = secs[i];
  const p = Math.max(0, Math.min(1, (scrollY - el.offsetTop) / Math.max(1, el.offsetHeight - vh)));
  secs.forEach((x, k) => x.classList.toggle('in', k === i || (k === i + 1 && scrollY + vh > x.offsetTop + vh * .35)));
  if (G) {
    const m = (s.model.late && p > .5) ? { ...s.model, ...s.model.late } : s.model;
    G.focus(m.focus); G.state.shift = m.shift; G.state.spin = !!m.spin;
    const src = m.src || S.station.source; if (G.state.source !== src) { G.state.source = src; G.clearSed(); }
    if (m.focus < 0) { G.state.dist = i === 0 ? 12.5 : 13.5; G.state.tgt = [-.6, 1.1, 0]; }
    $('#lbls').style.opacity = m.focus >= 0 ? 1 : 0;
  }
  const cartEl = $$('[data-live="cart"]'); cartEl.forEach(e => e.textContent = (s.model.late && p > .5) ? 'On (fluoride)' : 'Off');
  // aperture: the intro opens from a small circle to full screen
  const ap = i === 0 ? 16 + Math.pow(p, .8) * 120 : 150;
  $('#ap').style.setProperty('--ap', ap.toFixed(1) + '%');
  $('#vig').className = 'vignette' + (s.model.shift ? '' : ' center');
  $('#prog').style.width = (scrollY / Math.max(1, document.documentElement.scrollHeight - vh) * 100).toFixed(2) + '%';
  $$('.rail button').forEach((b, k) => b.classList.toggle('on', k === i));
  requestAnimationFrame(onScrollFrame);
}
function live() {
  const r = last(); if (!r.t) return;
  const set = (k, v) => $$(`[data-live="${k}"]`).forEach(e => e.textContent = v);
  set('tin', r.turbIn != null ? r.turbIn.toFixed(1) : '—'); set('tout', r.turbOut != null ? r.turbOut.toFixed(1) : '—');
  if (r.turbIn && r.turbOut != null) set('tred', Math.max(0, Math.round((1 - r.turbOut / r.turbIn) * 100)));
  set('fill', r.fill.toFixed(2)); const pct = Math.round(r.fill / R.baseline * 100); set('fillpct', pct);
  $$('[data-live-bar="fillpct"]').forEach(e => e.style.width = Math.min(100, pct) + '%');
  set('tank', Math.round(r.tank)); $$('[data-live-bar="tank"]').forEach(e => e.style.width = Math.round(r.tank) + '%');
  const oa = openAlerts(); set('alerts', oa.length);
  const li = $('#liveinst'); if (li) li.classList.toggle('alarm', oa.length > 0);
  if (G) { G.state.tank = R.tank; G.state.clog = R.scenario === 'clog'; G.state.muddy = R.scenario === 'muddy'; }
}
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]'); if (!t) return; const a = t.dataset.act, v = t.dataset.v;
  if (a === 'goto') smoothTo(secTop(+v));
  else if (a === 'sim') { R.mode = 'sim'; setScenario(v); if (v === 'normal') { R.fill = Math.max(R.fill, R.baseline * .97); S.alerts.filter(x => x.status !== 'resolved').forEach(x => resolveAlert(x.id)); } tick(); live(); }
  else if (a === 'theme') { const y = scrollY; THEME = THEME === 'dark' ? 'light' : 'dark'; try { localStorage.setItem('jt-mode', THEME); } catch (err) {} const go = () => { document.documentElement.dataset.theme = THEME; boot(); scrollTo(0, y); SS.target = SS.cur = y; }; if (document.startViewTransition) document.startViewTransition(go); else go(); }
  else if (a === 'fs') { const fail = () => { t.textContent = 'Press F11'; setTimeout(() => { if (t.isConnected) t.textContent = 'Full screen'; }, 3000); }; try { const pr = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (pr && pr.catch) pr.catch(fail); } catch (err) { fail(); } }
});
let started = false;
function boot() {
  document.body.innerHTML = page();
  make3D(); live();
  if (!started) { started = true; requestAnimationFrame(onScrollFrame); }
}
seedHistory(); R.listeners.push(live);
boot();
setInterval(tick, 1500);
