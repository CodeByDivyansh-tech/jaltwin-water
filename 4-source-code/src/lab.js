/* ============ FILTER LAB (animated cutaway) ============ */
const STEPS = [
  { n: 0, name: 'Test the source', short: 'Decide what is needed',
    does: 'Before building, test the real water: bacteria (H2S strip), turbidity, TDS, and fluoride or arsenic where the area is known for them.',
    not: 'Testing does not clean water. It decides which stages this village needs.',
    op: 'Repeat tests every season and log them in Water Testing.' },
  { n: 1, name: 'Settle + strain', short: 'Mud sinks',
    does: 'Water rests so mud and sand sink to the bottom, and a cloth strains what is left. For very muddy water, crushed Moringa seed powder makes mud clump and sink faster.',
    not: 'Most germs (Moringa removes only about half) and dissolved chemicals.',
    op: 'Wash the cloth daily and empty the settled sludge every week.' },
  { n: 2, name: 'Biosand filter', short: 'Germs trapped',
    does: 'Water trickles slowly through fine sand. A living biological layer grows on top and traps and eats most bacteria and protozoa.',
    not: 'Not all viruses, especially in the first weeks while the layer grows. It does not remove fluoride, arsenic or salts.',
    op: 'Use it every day. When the fill-rate drops, clean with swirl-and-dump.' },
  { n: 3, name: 'Disinfect', short: 'Remaining germs killed',
    does: 'A measured chlorine dose kills germs that get past the sand, especially viruses, and protects the stored water.',
    not: 'Mud, fluoride and arsenic.',
    op: 'Dose using the kit chart and check free chlorine with a test kit.' },
  { n: 4, name: 'Fluoride / arsenic', short: 'Only if tests show it',
    does: 'Added only when tests show fluoride or arsenic above the limit: activated alumina for fluoride, iron-based media for arsenic.',
    not: 'Germs. That is why it always comes with stages 2 and 3.',
    op: 'Replace or regenerate the media on schedule and confirm with a lab test.' },
  { n: 5, name: 'Covered storage', short: 'Stays clean',
    does: 'A covered tank with a tap keeps treated water from getting dirty again. Nobody dips cups or hands inside.',
    not: 'It does not treat water. It protects water that is already treated.',
    op: 'Wash the tank every week and always keep the lid closed.' },
];
const LAB = { step: 0, playing: false, auto: false, timer: null, raf: null, parts: [], lastSpawn: {}, sediment: 0, view: 'cut', t0: 0, stepStart: 0 };
const STEP_MS = 7500;

function labSVG() {
  const src = SOURCES[S.station.source];
  const cart = src.cart;
  const sand = [];
  for (let i = 0; i < 140; i++) sand.push(`<circle cx="${352 + Math.random() * 146}" cy="${195 + Math.random() * 215}" r="${(Math.random() * 1.3 + .4).toFixed(1)}" fill="${Math.random() > .5 ? '#B89A6A' : '#E8D7B0'}"/>`);
  const grav = [];
  for (let i = 0; i < 46; i++) grav.push(`<ellipse cx="${354 + Math.random() * 142}" cy="${420 + Math.random() * 48}" rx="${(Math.random() * 4 + 3).toFixed(1)}" ry="${(Math.random() * 3 + 2.5).toFixed(1)}" fill="${['#8E8478', '#A39787', '#776D62', '#B5AA98'][i % 4]}"/>`);
  const pipe = (d) => `<path d="${d}" fill="none" stroke="#3B4148" stroke-width="12" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="#7CC8F0" stroke-width="3" stroke-dasharray="6 12" stroke-linecap="round" stroke-linejoin="round" class="flowline"/>`;
  return `
<svg id="labsvg" viewBox="0 0 1000 560" role="img" aria-label="Animated cutaway of the multi-stage gravity water filter" class="${LAB.auto || LAB.focus ? 'dim' : ''}">
  <defs>
    <linearGradient id="gw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5FB6E4" stop-opacity=".85"/><stop offset="1" stop-color="#2E86C1" stop-opacity=".95"/></linearGradient>
    <linearGradient id="gmud" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9C7A4E" stop-opacity=".55"/><stop offset="1" stop-color="#6E5131" stop-opacity=".8"/></linearGradient>
    <linearGradient id="glass" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".15" stop-color="#fff" stop-opacity=".02"/><stop offset=".85" stop-color="#fff" stop-opacity=".02"/><stop offset="1" stop-color="#fff" stop-opacity=".12"/></linearGradient>
    <clipPath id="tankclip"><rect x="824" y="208" width="147" height="258" rx="8"/></clipPath>
    <clipPath id="bucketclip"><path d="M162 192 L288 192 L277 398 L173 398 Z"/></clipPath>
  </defs>
  <ellipse cx="500" cy="482" rx="480" ry="16" fill="#000" opacity=".35"/>
  <line x1="20" y1="476" x2="980" y2="476" stroke="#2A2E33" stroke-width="2"/>

  <!-- pipes -->
  <g class="part pipes">
    ${pipe('M305 352 H322 V98 H405 V116')}
    ${pipe('M500 458 H522 V168 H598 V232')}
    ${pipe('M680 392 H745 V246 H800 L842 208')}
  </g>

  <!-- STAGE 0: test bench -->
  <g class="part" data-step="0" id="st0">
    <rect class="hl-ring" x="22" y="318" width="122" height="168" rx="14"/>
    <rect x="30" y="430" width="108" height="9" rx="3" fill="#4A4F56"/>
    <rect x="38" y="439" width="6" height="36" fill="#3B4148"/><rect x="124" y="439" width="6" height="36" fill="#3B4148"/>
    <rect x="40" y="396" width="88" height="8" rx="2" fill="#5A6068"/>
    ${[['#E8B65C', 55], ['#A57BEA', 84], ['#7CC8F0', 113]].map(([c, x]) => `<rect x="${x - 7}" y="346" width="14" height="70" rx="7" fill="none" stroke="#C9CBCF" stroke-width="2"/><rect x="${x - 5}" y="378" width="10" height="36" rx="5" fill="${c}"/>`).join('')}
    <rect x="52" y="330" width="16" height="12" rx="3" fill="#E9E6E0" opacity=".85"/>
  </g>

  <!-- raw water jug -->
  <g class="part" data-step="1">
    <g transform="rotate(28 170 110)">
      <path d="M135 72 h62 v74 a8 8 0 0 1 -8 8 h-46 a8 8 0 0 1 -8 -8 z" fill="#3B4148" stroke="#5A6068" stroke-width="2"/>
      <path d="M140 96 h52 v50 a5 5 0 0 1 -5 5 h-42 a5 5 0 0 1 -5 -5 z" fill="url(#gmud)"/>
      <path d="M197 84 q16 4 16 22 q0 14 -16 18" fill="none" stroke="#5A6068" stroke-width="5"/>
    </g>
    <path id="pour" d="M206 150 Q214 182 222 214" stroke="#9C7A4E" stroke-width="6" stroke-linecap="round" fill="none" opacity=".75"/>
    <text x="150" y="58" class="svg-label small">Raw water</text>
  </g>

  <!-- STAGE 1: settling bucket -->
  <g class="part" data-step="1" id="st1">
    <rect class="hl-ring" x="150" y="178" width="152" height="232" rx="14"/>
    <g clip-path="url(#bucketclip)">
      <rect x="150" y="210" width="160" height="200" fill="url(#gmud)" opacity="${S.station.source === 'muddy' ? 1 : .45}"/>
      <rect id="sediment" x="150" y="398" width="160" height="0" fill="#5E4428"/>
    </g>
    <path d="M160 190 L290 190 L278 400 L172 400 Z" fill="url(#glass)" stroke="#8A9096" stroke-width="3" stroke-linejoin="round"/>
    <path d="M162 197 Q225 210 288 197" fill="none" stroke="#E9E6E0" stroke-width="2.5" stroke-dasharray="5 4"/>
    <rect x="285" y="345" width="22" height="14" rx="3" fill="#6A7078"/>
  </g>

  <!-- STAGE 2: biosand drum -->
  <g class="part" data-step="2" id="st2">
    <rect class="hl-ring" x="334" y="92" width="182" height="394" rx="16"/>
    <rect x="350" y="120" width="150" height="62" fill="url(#gw)"/>
    <rect x="350" y="134" width="150" height="5" fill="#9AA0A6"/>
    ${Array.from({ length: 12 }, (_, i) => `<rect x="${356 + i * 12}" y="135" width="4" height="3" fill="#3B4148"/>`).join('')}
    <rect x="350" y="182" width="150" height="10" fill="#5E7A3A"/>
    <rect x="350" y="192" width="150" height="168" fill="#D9C49A"/>
    <rect x="350" y="360" width="150" height="55" fill="#C3A577"/>
    <rect x="350" y="415" width="150" height="55" fill="#8E8478"/>
    ${sand.join('')}${grav.join('')}
    <rect x="345" y="105" width="160" height="370" rx="10" fill="url(#glass)" stroke="#8A9096" stroke-width="3"/>
    <rect x="340" y="98" width="170" height="12" rx="4" fill="#4A4F56"/>
    <g id="layerlabels" style="opacity:0;transition:opacity .5s">
      ${[['Standing water ~5 cm', 160], ['Biological layer', 187], ['Fine sand', 280], ['Coarse sand', 388], ['Gravel', 442]].map(([t, y]) => `<line x1="345" y1="${y}" x2="300" y2="${y}" stroke="#E9E6E0" stroke-width="1"/><text x="296" y="${y + 4}" text-anchor="end" class="svg-label small" style="fill:#F3F1EC;stroke:#121416;stroke-width:5px;paint-order:stroke;font-size:12px;font-weight:600">${t}</text>`).join('')}
    </g>
  </g>

  <!-- STAGE 3: disinfection -->
  <g class="part" data-step="3" id="st3">
    <rect class="hl-ring" x="548" y="176" width="144" height="246" rx="14"/>
    <rect x="600" y="186" width="30" height="40" rx="6" fill="#E9E6E0"/><rect x="606" y="180" width="18" height="8" rx="2" fill="#5A6068"/>
    <text x="615" y="211" text-anchor="middle" font-size="10" font-weight="700" fill="#2E9BD6">Cl</text>
    <circle id="drip" cx="615" cy="232" r="3" fill="#BFE6FA"/>
    <rect x="565" y="262" width="110" height="144" fill="url(#gw)" opacity=".75"/>
    <rect x="560" y="235" width="120" height="175" rx="10" fill="url(#glass)" stroke="#8A9096" stroke-width="3"/>
  </g>

  <!-- STAGE 4: optional cartridge -->
  <g class="part" data-step="4" id="st4">
    <rect class="hl-ring" x="708" y="232" width="74" height="182" rx="14"/>
    <g class="slot ${cart ? '' : 'gone'}" id="cartridge">
      <rect x="722" y="250" width="46" height="150" rx="16" fill="${cart === 'As' ? '#6B4A2A' : '#5B4B86'}" stroke="#C9CBCF" stroke-width="2"/>
      ${Array.from({ length: 14 }, (_, i) => `<circle cx="${732 + (i % 3) * 13}" cy="${268 + Math.floor(i / 3) * 24}" r="4" fill="${cart === 'As' ? '#A0703F' : '#8C79C9'}"/>`).join('')}
      <text x="745" y="243" text-anchor="middle" class="svg-label" style="fill:${cart === 'As' ? '#E8B65C' : '#C9B8F5'}">${cart === 'As' ? 'As' : 'F'}</text>
    </g>
    ${cart ? '' : '<text x="745" y="330" text-anchor="middle" class="svg-label small">not needed</text>'}
  </g>

  <!-- STAGE 5: covered storage -->
  <g class="part" data-step="5" id="st5">
    <rect class="hl-ring" x="808" y="184" width="182" height="302" rx="16"/>
    <g clip-path="url(#tankclip)"><rect id="tankwater" x="820" y="300" width="160" height="200" fill="url(#gw)"/></g>
    <rect x="820" y="205" width="155" height="265" rx="10" fill="url(#glass)" stroke="#8A9096" stroke-width="3"/>
    <rect x="814" y="194" width="167" height="14" rx="5" fill="#4A4F56"/>
    <path d="M975 440 h18 v14 h-8 v10" fill="none" stroke="#9AA0A6" stroke-width="6" stroke-linecap="round"/>
    <text id="tankpct" x="897" y="250" text-anchor="middle" font-family="var(--f-mono)" font-size="22" font-weight="600" fill="#fff">--%</text>
  </g>

  <g id="particles"></g>

  <g font-family="var(--f-body)">
    ${[['0', 'Test source', 83], ['1', 'Settle + strain', 225], ['2', 'Biosand filter', 425], ['3', 'Disinfect', 620], ['4', 'F / As (optional)', 745], ['5', 'Covered storage', 897]].map(([n, t, x]) => `<text x="${x}" y="510" text-anchor="middle" class="svg-label stage-lbl" data-l="${n}"><tspan fill="#D0643A" font-family="var(--f-mono)">${n}</tspan>  ${t}</text>`).join('')}
  </g>
  <g id="fullcover" style="display:${LAB.view === 'full' ? 'block' : 'none'}">
    <path d="M160 190 L290 190 L278 400 L172 400 Z" fill="#4A5058"/>
    <rect x="345" y="110" width="160" height="365" rx="10" fill="#3E5468"/>
    <rect x="560" y="235" width="120" height="175" rx="10" fill="#4A5058"/>
    <rect x="820" y="208" width="155" height="262" rx="10" fill="#3E5468"/>
  </g>
</svg>`;
}

/* particle paths */
const PATH = {
  head: [[206, 150], [222, 214]],
  bucketToDrum: [[240, 320], [300, 352], [322, 352], [322, 98], [405, 98], [420, 124]],
  outlet: [[500, 458], [522, 458], [522, 168], [598, 168], [604, 236]],
  dis: [[620, 330], [660, 392], [680, 392], [745, 392]],
  cartUp: [[745, 246], [800, 246], [842, 208]],
};
const rx = (a, b) => a + Math.random() * (b - a);
function makePath(type) {
  const p = [...PATH.head];
  if (type === 'mud') { p.push([rx(178, 270), 398 - LAB.sediment - rx(0, 4)]); return p; }
  p.push([rx(185, 265), rx(225, 300)], ...PATH.bucketToDrum);
  const x1 = rx(360, 490);
  p.push([x1, 160], [x1 + rx(-6, 6), 186]);
  if (type === 'germ' && Math.random() < .85) return p;           // trapped in biological layer
  const x2 = rx(360, 490);
  p.push([x2, rx(260, 330)], [rx(360, 490), 455], ...PATH.outlet);
  if (type === 'germ') { p.push([rx(580, 660), rx(300, 390)]); return p; } // dies in disinfection
  p.push(...PATH.dis);
  if (type === 'chem') { p.push([745 + rx(-12, 12), rx(270, 380)]); return p; } // caught in cartridge
  p.push(...PATH.cartUp);
  const lvl = 466 - (R.tank / 100) * 258;
  p.push([rx(835, 960), Math.min(458, lvl + rx(4, 30))]);
  return p;
}
const COLORS = { water: '#9ED8F7', mud: '#8B5E34', germ: '#FF5A43', chem: null };
function spawn(type) {
  const g = $('#particles'); if (!g) return;
  const pts = makePath(type);
  const segs = []; let len = 0;
  for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); segs.push(d); len += d; }
  const el = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
  const cart = SOURCES[S.station.source].cart;
  el.setAttribute('r', type === 'water' ? 3 : type === 'mud' ? 4 : 3.6);
  el.setAttribute('fill', type === 'chem' ? (cart === 'As' ? '#E8A33C' : '#B48CFF') : COLORS[type]);
  if (type === 'germ') { el.setAttribute('stroke', '#FFD2CA'); el.setAttribute('stroke-width', '1'); }
  g.appendChild(el);
  const speed = type === 'mud' ? 80 : 150;
  LAB.parts.push({ el, pts, segs, len, d: 0, speed: speed * rx(.85, 1.15), type, done: false, life: 0 });
}
function posAt(p) {
  let d = p.d;
  for (let i = 0; i < p.segs.length; i++) {
    if (d <= p.segs[i]) { const k = d / p.segs[i]; const a = p.pts[i], b = p.pts[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k]; }
    d -= p.segs[i];
  }
  return p.pts[p.pts.length - 1];
}
function labLoop(t) {
  if (!$('#stagewrap')) { LAB.raf = null; return; }
  const dt = Math.min(.05, (t - (LAB.lt || t)) / 1000); LAB.lt = t;
  if (LAB.playing && $('#labsvg')) {
    const src = SOURCES[S.station.source];
    const rates = { water: 140, mud: src.turb > 20 ? 260 : 900, germ: 650, chem: src.cart ? 520 : 0 };
    if (R.scenario === 'muddy') rates.mud = 140;
    Object.entries(rates).forEach(([k, ms]) => { if (!ms) return; if (!LAB.lastSpawn[k] || t - LAB.lastSpawn[k] > ms) { LAB.lastSpawn[k] = t; if (LAB.parts.length < 420) spawn(k); } });
    for (const p of LAB.parts) {
      if (!p.done) { p.d += p.speed * dt * (R.scenario === 'clog' && p.d > 600 ? .45 : 1); if (p.d >= p.len) { p.d = p.len; p.done = true; if (p.type === 'mud') LAB.sediment = Math.min(16, LAB.sediment + .05); } }
      else { p.life += dt; }
      const [x, y] = posAt(p); p.el.setAttribute('cx', x.toFixed(1)); p.el.setAttribute('cy', y.toFixed(1));
      if (p.done) {
        const fadeAfter = p.type === 'mud' ? 6 : p.type === 'germ' ? 2.2 : p.type === 'chem' ? 3 : .4;
        if (p.type === 'germ' && p.pts[p.pts.length - 1][0] > 560) p.el.setAttribute('fill', '#7D8187');
        if (p.life > fadeAfter) p.el.setAttribute('opacity', Math.max(0, 1 - (p.life - fadeAfter) / 1.2).toFixed(2));
        if (p.life > fadeAfter + 1.2) { p.el.remove(); p.dead = true; }
      }
    }
    LAB.parts = LAB.parts.filter(p => !p.dead);
    const sed = $('#sediment'); if (sed) { sed.setAttribute('y', 398 - LAB.sediment); sed.setAttribute('height', LAB.sediment); }
    const drip = $('#drip'); if (drip) { const k = (t / 900) % 1; drip.setAttribute('cy', 230 + k * 34); drip.setAttribute('opacity', 1 - k); }
    $$('.flowline').forEach(l => l.style.strokeDashoffset = (-(t / 30) % 1000).toFixed(1));
  }
  const tw = $('#tankwater'); if (tw) { const y = 466 - (R.tank / 100) * 258; tw.setAttribute('y', y.toFixed(1)); }
  const tp = $('#tankpct'); if (tp) tp.textContent = Math.round(R.tank) + '%';
  if (LAB.auto && LAB.playing) {
    const el = t - LAB.stepStart;
    const prog = (LAB.step + Math.min(1, el / STEP_MS)) / STEPS.length;
    const bar = $('#journeybar'); if (bar) bar.style.width = (prog * 100).toFixed(1) + '%';
    if (el > STEP_MS) { if (LAB.step < STEPS.length - 1) goStep(LAB.step + 1, true); else { LAB.auto = false; LAB.focus = false; renderLabSide(); } }
  }
  LAB.raf = requestAnimationFrame(labLoop);
}
function goStep(i, auto) {
  LAB.step = i; LAB.stepStart = performance.now(); LAB.focus = true;
  if (!auto) LAB.auto = false;
  renderLabSide();
}
function startJourney() { LAB.auto = true; LAB.playing = true; LAB.focus = true; goStep(0, true); }
function renderLabSide() {
  if (window.G3) { G3.focus(LAB.focus ? LAB.step : -1); G3.state.playing = LAB.playing; }
  const svg = $('#labsvg'); if (svg) svg.classList.toggle('dim', !!LAB.focus);
  $$('#labsvg .part[data-step]').forEach(g => g.classList.toggle('hl', LAB.focus && +g.dataset.step === LAB.step));
  const ll = $('#layerlabels'); if (ll) ll.style.opacity = LAB.focus && LAB.step === 2 ? 1 : 0;
  const cart = SOURCES[S.station.source].cart;
  $$('.step').forEach(b => { const n = +b.dataset.n; b.classList.toggle('on', LAB.focus && n === LAB.step); b.classList.toggle('done', LAB.auto && n < LAB.step); b.classList.toggle('off', n === 4 && !cart); });
  const s = STEPS[LAB.step];
  const ex = $('#explain'); if (!ex) return;
  const title = LAB.focus ? s.name : 'The full filter';
  ex.innerHTML = LAB.focus ? `
    <div class="k">Stage ${s.n}${s.n === 4 && !cart ? ' · not needed for this source' : ''}</div>
    <h3>${title.split(' ').map((w, i) => `<span class="word" style="animation-delay:${i * 70}ms">${esc(w)}</span>`).join(' ')}</h3>
    <ul>
      <li><span class="ico" style="background:#1F4A3A;color:#7CC69A">✓</span><span><b>What it does.</b> ${esc(s.does)}</span></li>
      <li><span class="ico" style="background:#4A2420;color:#FF9A8A">✕</span><span><b>What it does not remove.</b> ${esc(s.not)}</span></li>
      <li><span class="ico" style="background:#3A2E1C;color:#E8B65C">!</span><span><b>Operator task.</b> ${esc(s.op)}</span></li>
    </ul>` : `
    <div class="k">Overview</div>
    <h3>Each stage covers another stage's weakness</h3>
    <ul>
      <li><span class="ico" style="background:#3B2A1C;color:#D89A62">●</span><span><b>Brown dots</b> are mud. They sink in stage 1.</span></li>
      <li><span class="ico" style="background:#4A2420;color:#FF7A66">●</span><span><b>Red dots</b> are germs. Most get trapped in the biological layer; the rest are killed in stage 3.</span></li>
      <li><span class="ico" style="background:#2E2748;color:#B48CFF">●</span><span><b>Purple / orange dots</b> are fluoride or arsenic. They appear only when tests show them, and are caught in stage 4.</span></li>
      <li><span class="ico" style="background:#16324A;color:#9ED8F7">●</span><span><b>Blue dots</b> are clean water reaching the covered tank. The tank level is the live reading from Monitoring.</span></li>
    </ul>
    <p class="note" style="color:#8E9297">Simplified illustration of the treatment process, not a measured simulation of removal rates.</p>`;
  const pb = $('#playbtn'); if (pb) pb.innerHTML = LAB.playing ? ICON.pause + 'Pause' : ICON.play + 'Play';
  const bar = $('#journeybar'); if (bar && !LAB.auto) bar.style.width = LAB.focus ? ((LAB.step + 1) / STEPS.length * 100) + '%' : '0%';
}
function rebuildLab() {
  const w = $('#stagewrap'); if (!w) return;
  if (window.G3) { G3.state.source = S.station.source; G3.clearSed(); renderLabSide(); return; }
  LAB.parts.forEach(p => p.el.remove()); LAB.parts = []; LAB.sediment = 0;
  w.innerHTML = labSVG(); renderLabSide();
}
