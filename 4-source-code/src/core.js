/* ============ CONFIG ============ */
const APP = { name: 'JalTwin', tagline: 'Smart monitoring for low-cost village water filters' };
const LIMITS = { // BIS IS 10500 drinking water: acceptable / permissible (no alternate source)
  turbidity: { acc: 1, perm: 5, unit: 'NTU' },
  tds: { acc: 500, perm: 2000, unit: 'mg/L' },
  ph: { lo: 6.5, hi: 8.5 },
  fluoride: { acc: 1.0, perm: 1.5, unit: 'mg/L' },
  arsenic: { acc: 0.01, perm: 0.01, unit: 'mg/L' },
};
const SOURCES = {
  well:     { name: 'Clear well water',        turb: 3,  tds: 380, cart: null, note: 'Low turbidity. Settling stays as a light pre-filter.' },
  muddy:    { name: 'Muddy pond / river',      turb: 36, tds: 260, cart: null, note: 'High turbidity. Moringa or longer settling recommended before the biosand filter.' },
  fluoride: { name: 'High-fluoride groundwater', turb: 4, tds: 820, cart: 'F', note: 'Tests show fluoride above 1.5 mg/L. Activated alumina cartridge is switched on.' },
  arsenic:  { name: 'Arsenic-affected groundwater', turb: 6, tds: 540, cart: 'As', note: 'Tests show arsenic above 0.01 mg/L. Iron-based arsenic cartridge is switched on.' },
};
const SCENARIOS = {
  normal:   { name: 'Normal operation' },
  clog:     { name: 'Filter clogging', desc: 'Sand slowly clogs, so the tank fills more slowly.' },
  muddy:    { name: 'Very muddy inflow', desc: 'Inlet turbidity jumps after rain.' },
  lowtank:  { name: 'Low tank level', desc: 'Heavy use empties the storage tank.' },
  offline:  { name: 'Sensor disconnected', desc: 'The turbidity sensor stops sending data.' },
  abnormal: { name: 'Abnormal sensor reading', desc: 'Outlet turbidity reads higher than inlet, which is physically unlikely.' },
};

/* ============ STORE ============ */
const KEY = 'jaltwin-v1';
const defaults = () => ({
  station: { id: 'ST-001', name: 'Pilot Station 01', village: 'Demo village', site: 'Government school', source: 'muddy', since: '2026-10-26', address: 'Alliance University, Anekal, Bengaluru' },
  settings: { publicUrl: '' },
  thresholds: { fillPct: 60, turbOut: 5, tankLow: 20, persist: 3 },
  alerts: [], maintenance: seedMaintenance(), tests: seedTests(),
});
function seedTests() {
  const base = { station: 'ST-001', demo: true, lab: '', notes: 'Demo sample record for presentation. Replace with real test results.' };
  return [
    { ...base, id: 't1', point: 'inlet', date: '2026-11-24T09:10', method: 'field', values: { turbidity: 38, tds: 410, ph: 7.4, temperature: 26.4, bacteria: 'positive' } },
    { ...base, id: 't2', point: 'outlet', date: '2026-11-24T09:40', method: 'field', values: { turbidity: 2.1, tds: 395, ph: 7.3, temperature: 26.2, bacteria: 'negative' } },
  ];
}
function seedMaintenance() {
  return [
    { id: 'm1', date: '2026-11-18', type: 'Sand cleaned (swirl and dump)', by: 'Operator', demo: true },
    { id: 'm2', date: '2026-11-10', type: 'Storage tank washed', by: 'Operator', demo: true },
    { id: 'm3', date: '2026-10-26', type: 'Filter started', by: 'Team', demo: true },
  ];
}
let S = load();
function load() {
  try { const raw = localStorage.getItem(KEY); if (raw) { const d = defaults(), o = { ...d, ...JSON.parse(raw) }; o.station = { ...d.station, ...o.station }; return o; } } catch (e) {}
  return defaults();
}
function save() { try { localStorage.setItem(KEY, JSON.stringify({ station: S.station, settings: S.settings, thresholds: S.thresholds, alerts: S.alerts, maintenance: S.maintenance, tests: S.tests })); return true; } catch (e) { return false; } }

/* runtime (not saved) */
const R = { mode: 'sim', scenario: 'normal', readings: [], tank: 64, litres: 0, fill: 0.42, baseline: 0.42, counters: {}, offlineTicks: 0, listeners: [] };
const emit = () => R.listeners.forEach(f => { try { f(); } catch (e) { console.error(e); } });

/* ============ SIMULATION ============ */
const rnd = (a) => (Math.random() - .5) * 2 * a;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
function tick() {
  if (R.mode !== 'sim') { R.offlineTicks++; emit(); return; }
  const src = SOURCES[S.station.source];
  const last = R.readings[R.readings.length - 1];
  const sc = R.scenario;
  // inlet turbidity
  let inT = last ? last.turbIn : src.turb;
  let targetIn = src.turb;
  if (sc === 'muddy') targetIn = 310;
  inT = inT + (targetIn - inT) * (sc === 'muddy' ? 0.5 : 0.3) + rnd(src.turb * 0.06 + .2);
  inT = Math.max(0.5, inT);
  let outT = Math.max(0.4, inT * (sc === 'muddy' ? 0.022 : 0.058) + rnd(0.15));
  if (sc === 'abnormal') outT = inT * 1.35 + 4;
  // fill-rate
  const target = sc === 'clog' ? 0.17 : R.baseline;
  R.fill = R.fill + (target - R.fill) * (sc === 'clog' ? 0.5 : 0.25) + rnd(0.008);
  R.fill = clamp(R.fill, 0.05, 0.6);
  // tank (demo time is sped up)
  const use = sc === 'lowtank' ? 14 : 1.4 + Math.max(0, Math.sin(Date.now() / 9000)) * 0.8;
  R.tank = clamp(R.tank + R.fill * 4.2 - use, 2, 98);
  R.litres += R.fill * 2 * 12;
  const tds = src.tds + rnd(6);
  const off = sc === 'offline';
  if (off) R.offlineTicks++; else R.offlineTicks = 0;
  const r = { t: Date.now(), turbIn: off ? null : inT, turbOut: off ? null : outT, tds, temp: 26.4 + rnd(0.25), tank: R.tank, fill: R.fill, litres: R.litres, src: 'sim' };
  R.readings.push(r); if (R.readings.length > 150) R.readings.shift();
  evaluate(r);
  emit();
}
function seedHistory() {
  for (let i = 0; i < 60; i++) { tick(); }
  R.readings.forEach((r, i) => r.t = Date.now() - (60 - i) * 2000);
  R.litres = 186;
}
function setScenario(k) {
  R.scenario = k;
  if (k === 'normal') { R.counters = {}; }
  emit();
}

/* ============ ALERT ENGINE ============ */
const RULES = [
  { type: 'clog', sev: 'warning', title: 'Filter needs cleaning soon', comp: 'Biosand filter · tank fill-rate',
    test: (r, th) => r.fill < R.baseline * th.fillPct / 100,
    rule: (th) => `Fill-rate below ${th.fillPct}% of this filter's starting rate for ${th.persist} readings in a row`,
    desc: (r) => `The storage tank is filling at ${r.fill.toFixed(2)} L/min, ${Math.round((1 - r.fill / R.baseline) * 100)}% below the starting rate of ${R.baseline.toFixed(2)} L/min. The top of the sand is most likely clogged.`,
    steps: ['Stop adding water and let the filter drain to the normal resting level.', 'Remove the lid and diffuser plate.', 'Gently swirl only the top 1–2 cm of sand with your hand (swirl and dump).', 'Scoop out the dirty water and replace the diffuser and lid.', 'Restart normal filling and check that the fill-rate recovers.', 'Expect slightly weaker germ removal for a few days while the biological layer regrows. Run an H2S strip test after one week.'] },
  { type: 'turb', sev: 'critical', title: 'Treated water is cloudy', comp: 'Outlet turbidity sensor',
    test: (r, th) => r.turbOut != null && r.turbOut > th.turbOut,
    rule: (th) => `Outlet turbidity above ${th.turbOut} NTU (IS 10500 permissible limit) for ${th.persist} readings in a row`,
    desc: (r) => `Outlet turbidity is ${r.turbOut.toFixed(1)} NTU. Cloudy water can carry germs and weakens disinfection.`,
    steps: ['Put a "Do not drink – testing" sign on the tap.', 'Check the inlet water: if it is very muddy, let it settle longer or add Moringa seed powder in stage 1.', 'Check the cloth strainer and diffuser plate for damage.', 'Run an H2S strip test on the outlet water.', 'Reopen the tap only when turbidity is back below the limit and the strip test is negative.'] },
  { type: 'lowtank', sev: 'info', title: 'Storage tank level low', comp: 'Tank level sensor',
    test: (r, th) => r.tank < th.tankLow,
    rule: (th) => `Tank below ${th.tankLow}% for ${th.persist} readings in a row`,
    desc: (r) => `The covered storage tank is at ${Math.round(r.tank)}%. Demand is higher than the filter's production.`,
    steps: ['Refill the settling bucket so the filter keeps running.', 'Ask families to collect water in the morning batch.', 'If this happens every day, plan a second filter for this site.'] },
  { type: 'offline', sev: 'warning', title: 'Turbidity sensor not responding', comp: 'Turbidity sensors',
    test: (r) => r.turbIn == null,
    rule: (th) => `No turbidity data for ${th.persist} readings in a row`,
    desc: () => 'The turbidity sensors have stopped sending readings. Water may still be fine, but the station cannot watch clarity right now.',
    steps: ['Check the sensor cable and connector at the controller box.', 'Check that the controller has power.', 'Wipe the sensor window with a clean, soft cloth.', 'Until it is fixed, check clarity by eye in a clear glass every morning.'] },
  { type: 'abnormal', sev: 'warning', title: 'Implausible sensor reading', comp: 'Outlet turbidity sensor',
    test: (r) => r.turbOut != null && r.turbIn != null && r.turbOut > r.turbIn * 1.1 && r.turbOut > 3,
    rule: (th) => `Outlet turbidity higher than inlet for ${th.persist} readings in a row (physically unlikely)`,
    desc: (r) => `Outlet reads ${r.turbOut.toFixed(1)} NTU but inlet reads ${r.turbIn.toFixed(1)} NTU. Filtered water should be clearer, so the sensor itself is suspect.`,
    steps: ['Check for air bubbles or dirt on the outlet sensor window.', 'Compare with a clear glass of outlet water by eye.', 'Recalibrate or swap the two sensors to see if the fault follows the sensor.'] },
];
function evaluate(r) {
  const th = S.thresholds;
  RULES.forEach(rule => {
    const hit = rule.test(r, th);
    R.counters[rule.type] = hit ? (R.counters[rule.type] || 0) + 1 : 0;
    const open = S.alerts.find(a => a.type === rule.type && a.status !== 'resolved');
    if (hit && R.counters[rule.type] >= th.persist && !open) {
      const a = { id: 'a' + Date.now() + rule.type, type: rule.type, sev: rule.sev, title: rule.title, comp: rule.comp, rule: rule.rule(th), desc: rule.desc(r), steps: rule.steps, time: new Date().toISOString(), status: 'new', src: r.src };
      S.alerts.unshift(a); save(); toast(a);
    }
  });
}
function ackAlert(id) { const a = S.alerts.find(x => x.id === id); if (a) { a.status = 'acknowledged'; a.ackAt = new Date().toISOString(); save(); emit(); } }
function resolveAlert(id) {
  const a = S.alerts.find(x => x.id === id); if (!a) return;
  a.status = 'resolved'; a.resolvedAt = new Date().toISOString();
  const label = { clog: 'Sand cleaned (swirl and dump)', turb: 'Turbidity issue checked and cleared', lowtank: 'Tank refilled', offline: 'Sensor cable checked and reconnected', abnormal: 'Outlet sensor cleaned and checked' }[a.type] || 'Issue resolved';
  S.maintenance.unshift({ id: 'm' + Date.now(), date: new Date().toISOString().slice(0, 10), type: label, by: 'Operator', fromAlert: a.title, demo: R.mode === 'sim' });
  setScenario('normal');
  if (a.type === 'lowtank') R.tank = Math.max(R.tank, 55);
  save(); emit();
}
const openAlerts = () => S.alerts.filter(a => a.status !== 'resolved');

/* ============ HELPERS ============ */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const fmtDate = (iso) => { const d = new Date(iso); return isNaN(d) ? esc(iso) : d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }); };
const fmtTime = (iso) => new Date(iso).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' });
const fmtDT = (iso) => fmtDate(iso) + ', ' + fmtTime(iso);
const ago = (t) => { const s = Math.round((Date.now() - t) / 1000); return s < 5 ? 'just now' : s < 60 ? s + ' s ago' : Math.round(s / 60) + ' min ago'; };
const last = () => R.readings[R.readings.length - 1] || {};

const TAG = {
  sim: '<span class="tag t-sim">Simulated</span>',
  sensor: `<span class="tag t-sensor"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M2 12h4l3-8 6 16 3-8h4"/></svg>Sensor</span>`,
  field: `<span class="tag t-field"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/></svg>Field test</span>`,
  lab: `<span class="tag t-lab"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="M5 12l5 5L20 7"/></svg>Lab verified</span>`,
  demo: '<span class="tag t-sim">Demo sample</span>',
  none: '<span class="tag t-none">Not tested</span>',
};
const readingTag = () => R.mode === 'sim' ? TAG.sim : TAG.sensor;
const testTag = (t) => t.demo ? TAG.demo : (t.method === 'lab' ? TAG.lab : t.method === 'field' ? TAG.field : TAG.sensor);

function spark(vals, color = '#0B5D73', h = 46) {
  const v = vals.filter(x => x != null); if (v.length < 2) return `<svg class="spark" viewBox="0 0 200 ${h}"></svg>`;
  const mn = Math.min(...v), mx = Math.max(...v), rg = mx - mn || 1;
  const pts = vals.map((x, i) => x == null ? null : [i / (vals.length - 1) * 200, h - 4 - (x - mn) / rg * (h - 8)]).filter(Boolean);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  return `<svg class="spark" viewBox="0 0 200 ${h}" preserveAspectRatio="none"><path d="${d} L200 ${h} L0 ${h}Z" fill="${color}" opacity=".08"/><path class="line" d="${d}" fill="none" stroke="${color}" stroke-width="2.2" vector-effect="non-scaling-stroke" stroke-linejoin="round"/></svg>`;
}
function bigChart(vals, color, unit, limit) {
  const W = 500, H = 200, v = vals.filter(x => x != null); if (v.length < 2) return '<div class="empty">No data yet</div>';
  let mn = Math.min(...v), mx = Math.max(...v); if (limit != null) { mx = Math.max(mx, limit * 1.1); mn = Math.min(mn, 0); }
  const rg = mx - mn || 1, y = (x) => H - 20 - (x - mn) / rg * (H - 40);
  const pts = vals.map((x, i) => x == null ? null : [30 + i / (vals.length - 1) * (W - 40), y(x)]).filter(Boolean);
  const d = pts.map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join(' ');
  const lim = limit != null ? `<line x1="30" x2="${W - 10}" y1="${y(limit)}" y2="${y(limit)}" stroke="#B83A2E" stroke-dasharray="5 5"/><text x="${W - 12}" y="${y(limit) - 6}" text-anchor="end" font-size="11" fill="#B83A2E">limit ${limit} ${unit}</text>` : '';
  return `<svg viewBox="0 0 ${W} ${H}" style="width:100%;height:auto"><line x1="30" x2="${W - 10}" y1="${H - 20}" y2="${H - 20}" stroke="#E7E1D6"/><text x="30" y="${H - 4}" font-size="11" fill="#8A8C91">${Math.round(vals.length * 2 / 60)} min ago</text><text x="${W - 10}" y="${H - 4}" font-size="11" fill="#8A8C91" text-anchor="end">now</text><text x="26" y="${y(mx) + 4}" font-size="11" fill="#8A8C91" text-anchor="end">${mx.toFixed(1)}</text><text x="26" y="${y(mn) + 4}" font-size="11" fill="#8A8C91" text-anchor="end">${mn.toFixed(1)}</text>${lim}<path d="${d} L${W - 10} ${H - 20} L30 ${H - 20}Z" fill="${color}" opacity=".08"/><path class="line" d="${d}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" style="stroke-dasharray:2000;animation:draw 1.4s var(--ease) forwards"/></svg>`;
}
function countTo(el, to, dec = 0, dur = 650) {
  const from = parseFloat(el.dataset.v ?? to); el.dataset.v = to;
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = (+to).toFixed(dec); return; }
  const t0 = performance.now();
  const step = (t) => { const k = Math.min(1, (t - t0) / dur), e = 1 - Math.pow(1 - k, 3); el.textContent = (from + (to - from) * e).toFixed(dec); if (k < 1) requestAnimationFrame(step); };
  requestAnimationFrame(step);
}

/* ============ TOASTS ============ */
function toast(a) {
  const box = $('#toasts'); if (!box) return;
  const col = a.sev === 'critical' ? '#B83A2E' : a.sev === 'warning' ? '#B7791F' : '#0B5D73';
  const el = document.createElement('div'); el.className = 'toast'; el.setAttribute('role', 'alert');
  el.innerHTML = `<div class="ic" style="background:${col}"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2.2"><path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11z"/></svg></div><div><div class="app-n">${APP.name} · ${esc(S.station.name)} · now</div><div class="t">${esc(a.title)}</div><div class="d">${esc(a.desc).slice(0, 110)}${a.desc.length > 110 ? '…' : ''}</div></div>`;
  el.onclick = () => { location.hash = '#/alerts/' + a.id; el.remove(); };
  box.prepend(el);
  const bell = $('#bell'); if (bell) { bell.classList.remove('ring'); void bell.offsetWidth; bell.classList.add('ring'); }
  setTimeout(() => { el.style.transition = 'opacity .4s, transform .4s'; el.style.opacity = '0'; el.style.transform = 'translateY(-8px)'; setTimeout(() => el.remove(), 400); }, 7000);
}
