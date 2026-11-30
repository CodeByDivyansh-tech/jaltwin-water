/* ============ HTML PRESENTATION (3D slide deck inside the app) ============ */
const W = (s, d0 = 0) => s.split(' ').map((w, i) => `<span class="w"><span style="animation-delay:${d0 + i * 85}ms">${w}</span></span>`).join(' ');
const NEON = (s, d0) => s.split(' ').map((w, i) => `<span class="w"><span class="neon" style="animation-delay:${d0 + i * 85}ms">${w}</span></span>`).join(' ');
const STAGE_SLIDE = (i) => {
  const s = STEPS[i];
  return {
    model: 'right', focus: i, labels: true,
    html: `<div class="col"><div class="kick rise">STAGE ${s.n} OF 5</div><h2 class="sh">${W(s.name)}</h2>
      <ul class="blist">
        <li class="rise" style="--d:100"><span class="ico i-ok">✓</span><span><b>What it does.</b> ${esc(s.does)}</span></li>
        <li class="rise" style="--d:220"><span class="ico i-no">✕</span><span><b>What it does not remove.</b> ${esc(s.not)}</span></li>
        <li class="rise" style="--d:340"><span class="ico i-op">!</span><span><b>Operator task.</b> ${esc(s.op)}</span></li>
      </ul></div>`,
  };
};
function deckSlides() {
  const url = publicUrl();
  const ONLY = !!window.DECK_ONLY;
  return [
    ...(ONLY ? [{ model: 'intro', html: `<div class="col intro-col"><div class="kick rise" style="--d:5200">GROUP 2 · ${APP.name.toUpperCase()}</div><p class="sp rise" style="--d:5400;font-size:18px">Press <b>→</b> or <b>space</b> to begin</p></div>` }] : []),
    { model: 'right', spin: true, html: `<div class="col"><div class="kick rise">GROUP 2 · IEEE EPICS · LOW-COST WATER FILTRATION</div>
      <h1 class="sh xl">${W('Clean water')}<br>${NEON('you can check.', 200)}</h1>
      <p class="sp rise" style="--d:300">${APP.name}: a gravity-fed, multi-stage water filter for village schools and Anganwadis, with simple monitoring, alerts and a public Water Passport.</p>
      <div class="rise" style="--d:450;margin-top:28px;display:flex;gap:12px;flex-wrap:wrap"><button class="lq violet" data-act="deck-next">Begin ${ICON.arrow}</button></div></div>` },
    { model: 'none', wide: true, html: `<div class="col"><div class="kick rise">THE PROBLEM</div><h2 class="sh">${W('A tap is not')} ${NEON('safe water.', 260)}</h2>
      <div class="stats">
        <div class="stat rise" style="--d:100"><div class="n">81.6%</div><div class="t">of rural households now have a tap connection</div><div class="s">Jal Jeevan Mission data, 24 Jan 2026 (PIB)</div></div>
        <div class="stat rise" style="--d:220"><div class="n" style="color:var(--bad)">1 in 4</div><div class="t">household tap samples failed germ tests</div><div class="s">Ministry of Jal Shakti functionality assessment, 2024 fieldwork</div></div>
        <div class="stat rise" style="--d:340"><div class="n">3 in 4</div><div class="t">rural households drink their water without treating it</div><div class="s">Same assessment</div></div>
        <div class="stat rise" style="--d:460"><div class="n" style="color:var(--warn)">92%</div><div class="t">still say they are satisfied with their water</div><div class="s">Same assessment</div></div>
      </div>
      <p class="sp rise" style="--d:600;margin-top:26px">Water gets dirty between the source and the glass, and most people do not know it. Our project treats water where people drink it, and makes the checks visible.</p></div>` },
    { model: 'none', wide: true, html: `<div class="col"><div class="kick rise">EXISTING OPTIONS</div><h2 class="sh">${W('Every option has')} ${NEON('a gap.', 250)}</h2>
      <table class="cmp rise" style="--d:150"><thead><tr><th>Option</th><th>Needs power</th><th>Wastes water</th><th>Germs</th><th>Fluoride / arsenic</th><th>Main problem</th></tr></thead><tbody>
        <tr><td>RO plant or purifier</td><td class="bad">Yes</td><td class="bad">Up to 80%</td><td class="good">Removed</td><td class="good">Removed</td><td>Breaks down without care: 1,165 of 5,911 Karnataka government RO plants were found not working</td></tr>
        <tr><td>Boiling</td><td class="bad">Fuel</td><td class="good">No</td><td class="good">Killed</td><td class="bad">No</td><td>Fuel cost, and stored water can get dirty again</td></tr>
        <tr><td>Cloth or candle filter</td><td class="good">No</td><td class="good">No</td><td>Partly</td><td class="bad">No</td><td>Misses many germs; candles crack</td></tr>
        <tr><td style="color:var(--primary)">Our multi-stage filter</td><td class="good">No</td><td class="good">No</td><td class="good">Biosand + disinfection</td><td class="good">Only if tests show it</td><td>Needs regular care, so we built monitoring and alerts</td></tr>
      </tbody></table></div>` },
    { model: 'right', focus: -1, labels: true, html: `<div class="col"><div class="kick rise">OUR SOLUTION</div><h2 class="sh">${W('Each stage covers')} ${NEON("another's weakness.", 260)}</h2>
      <ul class="blist">
        <li class="rise" style="--d:100"><span class="ico i-in">1</span><span><b>Gravity-fed.</b> No electricity is needed to treat water.</span></li>
        <li class="rise" style="--d:220"><span class="ico i-in">2</span><span><b>Multi-barrier.</b> Settling removes mud, biosand traps germs, disinfection kills what is left, covered storage keeps it clean.</span></li>
        <li class="rise" style="--d:340"><span class="ico i-in">3</span><span><b>Test first, then build.</b> The fluoride or arsenic cartridge is added only where tests show it is needed.</span></li>
      </ul><p class="note rise" style="--d:480;margin-top:18px">Drag the model to rotate it. Brown dots are mud, red dots are germs, blue dots are clean water.</p></div>` },
    STAGE_SLIDE(0), STAGE_SLIDE(1), STAGE_SLIDE(2), STAGE_SLIDE(3), { ...STAGE_SLIDE(4), src: S.station.source === 'arsenic' ? 'arsenic' : 'fluoride' }, STAGE_SLIDE(5),
    { model: 'right', focus: -1, labels: true, html: `<div class="col"><div class="kick rise">TEST FIRST, THEN BUILD</div><h2 class="sh">${W('One design,')} ${NEON('any village.', 200)}</h2>
      <p class="sp rise" style="--d:150">Choose the source water. The model adds the fluoride or arsenic cartridge only when the tests need it, so villages do not pay for parts they do not need.</p>
      <div class="chips rise" style="--d:300">${Object.entries(SOURCES).map(([k, v]) => `<button class="chip ${S.station.source === k ? 'on' : ''}" data-act="deck-src" data-v="${k}">${v.name}</button>`).join('')}</div>
      <p class="sp rise" id="deck-srcnote" style="--d:400;margin-top:18px;font-size:17px">${esc(SOURCES[S.station.source].note)}</p></div>` },
    { model: 'dim', focus: -1, html: `<div class="col" style="max-width:min(80vw,1100px)"><div class="kick rise">SMART MONITORING</div><h2 class="sh">${W('Honest about')} ${NEON('what sensors see.', 220)}</h2>
      <div class="phase">
        <div class="stat rise" style="--d:120"><h4>Sensors can show</h4><ul><li>Clarity (turbidity) in and out</li><li>Dissolved salts (TDS) and temperature</li><li>Tank level, and from it the <b>fill-rate</b></li><li>A slowing fill-rate means the sand is clogging</li></ul></div>
        <div class="stat rise" style="--d:240"><h4>Sensors cannot show</h4><ul><li>Bacteria and viruses</li><li>Fluoride or arsenic</li><li>So safety comes from H2S strip, field kit and lab tests</li><li>Every number is tagged: sensor, field test, lab or simulated</li></ul></div>
      </div>
      <p class="sp rise" style="--d:380;margin-top:20px;font-size:17px">Alerts fire only when a rule holds for several readings in a row, so one noisy reading never raises a false alarm.</p></div>` },
    { model: 'right', focus: 2, labels: true, html: `<div class="col"><div class="kick rise">LIVE DEMO</div><h2 class="sh">${W('Watch it')} ${NEON('catch a problem.', 180)}</h2>
      <p class="sp rise" style="--d:120">Press the button. The sand starts to clog, the tank fills more slowly, and the alert engine warns the operator within seconds.</p>
      <div class="livebox">
        <div class="stat rise" style="--d:200" data-dk-card="fill"><div class="s" style="margin:0">Tank fill-rate</div><div class="n"><span data-dk="fill">${(last().fill || 0).toFixed(2)}</span><span style="font-size:15px;color:var(--muted)"> L/min</span></div><div class="s">starting rate ${R.baseline.toFixed(2)}</div></div>
        <div class="stat rise" style="--d:280"><div class="s" style="margin:0">Covered tank</div><div class="n"><span data-dk="tank">${Math.round(last().tank || 0)}</span><span style="font-size:15px;color:var(--muted)">%</span></div><div class="s">level sensor</div></div>
        <div class="stat rise" style="--d:360"><div class="s" style="margin:0">Open alerts</div><div class="n" data-dk="alerts" style="color:${openAlerts().length ? 'var(--bad)' : 'var(--ink)'}">${openAlerts().length}</div><div class="s" data-dk="atitle">${openAlerts()[0] ? esc(openAlerts()[0].title) : 'none'}</div></div>
      </div>
      <div class="rise" style="--d:460;margin-top:24px;display:flex;gap:12px;flex-wrap:wrap"><button class="lq cyan" data-act="deck-sim" data-v="clog">${ICON.zap}Simulate filter clogging</button><button class="lq sm" data-act="deck-sim" data-v="normal">Clean the filter</button>${ONLY ? '' : '<a class="lq sm" href="#/alerts">Open alerts</a>'}</div>
      <p class="note rise" style="--d:520;margin-top:12px">Simulated readings for the demonstration.</p></div>` },
    { model: 'none', wide: true, html: `<div class="col" style="display:grid;grid-template-columns:minmax(0,1fr) auto;gap:48px;align-items:center"><div><div class="kick rise">WATER PASSPORT</div><h2 class="sh">${W('Scan it.')} ${NEON('See the water.', 180)}</h2>
      <p class="sp rise" style="--d:150">Every station gets a QR code. Anyone can scan it to see the last germ test, lab results, sensor readings and when the filter was last cleaned. No login, no private data.</p>
      <p class="note rise" style="--d:300;margin-top:14px">${url ? esc(url) : 'Set the public link in Settings to activate the QR code.'}</p></div>
      <div class="rise" style="--d:250"><div class="qrbox" style="padding:22px;border-radius:24px">${url ? qrSVG(url, 300) : '<div class="empty" style="width:300px;height:300px;display:grid;place-items:center">QR appears when the app is hosted</div>'}</div></div></div>` },
    { model: 'none', wide: true, html: `<div class="col"><div class="kick rise">WHO RUNS IT</div><h2 class="sh">${W('Owned by')} ${NEON('the village.', 180)}</h2>
      <div class="stats" style="grid-template-columns:repeat(3,minmax(0,1fr))">
        <div class="stat rise" style="--d:100"><div class="t" style="font-weight:700;font-size:20px">Site</div><div class="t">A school or Anganwadi, where people already go. Easy access is the biggest reason people keep using a water point.</div></div>
        <div class="stat rise" style="--d:220"><div class="t" style="font-weight:700;font-size:20px">Operator</div><div class="t">A trained women's self-help group runs the daily checks, cleaning and tests, guided by the app.</div></div>
        <div class="stat rise" style="--d:340"><div class="t" style="font-weight:700;font-size:20px">Ownership</div><div class="t">The village water committee owns the station. A small fee pays for repairs, like the Rs 5 per 20 litres charged by community water stations.</div><div class="s">Fee benchmark: Safe Water Network, 2021</div></div>
      </div></div>` },
    { model: 'dim', focus: -1, wide: true, html: `<div class="col"><div class="kick rise">ROADMAP</div><h2 class="sh">${W('Built now,')} ${NEON('ready to grow.', 180)}</h2>
      <div class="phase">
        <div class="stat rise" style="--d:120"><h4 style="color:var(--water)">Phase 1 · this prototype</h4><ul><li>Multi-stage gravity filter design</li><li>Monitoring, alerts and maintenance history (simulated data)</li><li>Water testing records and before / after report</li><li>QR Water Passport</li></ul></div>
        <div class="stat rise" style="--d:240"><h4 style="color:var(--primary)">Phase 2 · future scope</h4><ul><li>ESP32 sensors sending real readings</li><li>Shared database and SMS alerts</li><li>Phone-camera reader for test strips</li><li>More stations, and predicting fluoride risk from data</li></ul></div>
      </div></div>` },
    { model: 'right', spin: true, html: `<div class="col"><div class="kick rise">GROUP 2</div><h2 class="sh xl">${W('Thank')} ${NEON('you.', 170)}</h2><p class="sp rise" style="--d:300">Questions are welcome.</p>
      <div class="rise" style="--d:420;margin-top:26px;display:flex;gap:12px;flex-wrap:wrap">${ONLY ? '' : `<button class="lq violet" data-act="enter">Open dashboard ${ICON.arrow}</button>`}<button class="lq" data-act="deck-go" data-v="0">Back to start</button></div></div>` },
  ];
}
let DECK = { i: 0, slides: [], busy: false };
function pgDeck(start) {
  DECK.slides = deckSlides(); DECK.i = Math.max(0, Math.min(DECK.slides.length - 1, start || 0));
  return `<div class="deck ${window.DECK_ONLY ? 'hallmode' : ''}" id="deck">${GLASS_FILTER}<div class="deck-grid"></div>
    <div class="deck-3d" id="deck3d"><canvas id="deckgl" aria-label="3D model of the filter. Drag to rotate."></canvas><div class="lbls" id="decklbls"></div></div>
    <header class="deck-top"><a href="#/welcome" class="brand" style="padding:0;text-decoration:none;color:inherit">${LOGO(32)}<div><div class="brand-name" style="font-size:19px">${APP.name}</div></div></a>
      <div style="display:flex;align-items:center;gap:14px"><span class="deck-count" id="deckcount"></span>${themeButton()}${window.DECK_ONLY ? '<button class="lq sm" data-act="fullscreen">Full screen</button>' : '<a class="lq sm" href="#/overview">Exit</a>'}</div></header>
    <div class="deck-stage" id="deckstage">${DECK.slides.map((s, i) => `<section class="slide ${s.wide ? 'wide' : ''}" data-i="${i}" aria-hidden="true">${s.html}</section>`).join('')}</div>
    <div class="deck-hint">← → or space to move</div>
    <footer class="deck-bot"><button class="lq sm" data-act="deck-prev" aria-label="Previous slide">${ic('<path d="M15 6l-6 6 6 6"/>', 2.4)}</button><div class="deck-dots">${DECK.slides.map((_, i) => `<button data-act="deck-go" data-v="${i}" aria-label="Slide ${i + 1}"></button>`).join('')}</div><div class="deck-prog"><i id="deckprog"></i></div><button class="lq sm violet" data-act="deck-next" aria-label="Next slide">${ic('<path d="M9 6l6 6-6 6"/>', 2.4)}</button></footer>
  </div>`;
}
function deckInit() {
  const cv = $('#deckgl');
  const H = 1024, hall = !!window.DECK_ONLY;
  window.G3 = createFilter3D(cv, { labels: $('#decklbls'), light: THEME === 'light', fogc: hall ? (THEME === 'light' ? '#dcdce4' : '#05050a') : (THEME === 'light' ? '#fafafc' : '#030305'), fog: hall ? 16 : 12, hall,
    screenLines: [['GROUP 2', 56, '#22d3ee', H * .37, 600, 18], [APP.name, 250, '#ffffff', H * .62, 700], ['Low-Cost Water Filtration System for Rural Communities', 60, '#d6d6e0', H * .755, 500], ['IEEE EPICS', 42, '#c084fc', H * .845, 600, 12]] });
  if (!window.G3) $('#deck3d').innerHTML = '<div class="empty" style="margin:40% 10%">3D needs WebGL, which this browser has turned off.</div>';
  else { G3.state.source = S.station.source; G3.state.tank = R.tank; }
  deckShow(DECK.i, 1, true);
}
function deckShow(i, dir = 1, first) {
  const n = DECK.slides.length; if (i < 0 || i >= n) return;
  const els = $$('.slide'); const prev = els[DECK.i];
  if (!first && prev && i !== DECK.i) { prev.classList.remove('on', 'back'); prev.classList.add(dir > 0 ? 'out-l' : 'out-r'); setTimeout(() => prev.classList.remove('out-l', 'out-r'), 720); prev.setAttribute('aria-hidden', 'true'); }
  DECK.i = i; const el = els[i];
  el.classList.remove('out-l', 'out-r'); void el.offsetWidth; el.classList.add('on'); el.classList.toggle('back', dir < 0); el.setAttribute('aria-hidden', 'false');
  const s = DECK.slides[i];
  const m = $('#deck3d'); m.className = 'deck-3d ' + (s.model === 'right' ? '' : s.model);
  if (window.DECK_ONLY && window.G3) { G3.state.screenDim = i === 0 ? 1 : .28; G3.state.shift = s.model === 'right' ? .48 : 0; if (s.model === 'intro') G3.startIntro(); else if (G3.state.intro) { G3.state.intro = performance.now() - 7200; } }
  if (window.G3) {
    G3.state.spin = !!s.spin; G3.focus(s.focus ?? -1);
    const src = s.src || S.station.source; if (G3.state.source !== src) { G3.state.source = src; G3.clearSed(); }
    if (s.model === 'intro') {} else if (s.model === 'full') { G3.state.dist = 12.8; G3.state.tgt = [-.6, 1.1, 0]; } else if (s.focus == null || s.focus < 0) { G3.state.dist = 11.5; G3.state.tgt = [-.55, 1.15, 0]; }
    $('#decklbls').style.display = s.labels ? '' : 'none';
  }
  $('#deckcount').innerHTML = `<b>${String(i + 1).padStart(2, '0')}</b> / ${String(n).padStart(2, '0')}`;
  $('#deckprog').style.width = ((i + 1) / n * 100) + '%';
  $$('.deck-dots button').forEach((b, k) => b.classList.toggle('on', k === i));
  history.replaceState(null, '', '#/deck/' + i);
}
function deckLive() {
  const r = last(); if (!r.t) return;
  $$('[data-dk="fill"]').forEach(e => e.textContent = r.fill.toFixed(2));
  $$('[data-dk="tank"]').forEach(e => e.textContent = Math.round(r.tank));
  const oa = openAlerts();
  $$('[data-dk="alerts"]').forEach(e => { e.textContent = oa.length; e.style.color = oa.length ? 'var(--bad)' : 'var(--ink)'; });
  $$('[data-dk="atitle"]').forEach(e => e.textContent = oa[0] ? oa[0].title : 'none');
  $$('[data-dk-card="fill"]').forEach(e => e.classList.toggle('alarm', r.fill < R.baseline * S.thresholds.fillPct / 100));
}
document.addEventListener('keydown', (e) => {
  if (CUR.page !== 'deck' || e.target.closest('input,select,textarea')) return;
  if (['ArrowRight', 'PageDown', ' '].includes(e.key)) { e.preventDefault(); deckShow(DECK.i + 1, 1); }
  else if (['ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); deckShow(DECK.i - 1, -1); }
  else if (e.key === 'Home') deckShow(0, -1); else if (e.key === 'End') deckShow(DECK.slides.length - 1, 1);
});
