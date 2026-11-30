/* ============ ICONS ============ */
const ic = (d, w = 2) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICON = {
  overview: ic('<rect x="3" y="3" width="7" height="9" rx="1.5"/><rect x="14" y="3" width="7" height="5" rx="1.5"/><rect x="14" y="12" width="7" height="9" rx="1.5"/><rect x="3" y="16" width="7" height="5" rx="1.5"/>'),
  lab: ic('<path d="M12 3c3.5 4.5 6 7.6 6 11a6 6 0 0 1-12 0c0-3.4 2.5-6.5 6-11z"/><path d="M9 14a3 3 0 0 0 3 3"/>'),
  deck: ic('<rect x="2" y="4" width="20" height="13" rx="2"/><path d="M8 21h8M12 17v4M10 8.5v5l4-2.5z"/>'),
  monitor: ic('<path d="M3 12h4l3-8 4 16 3-8h4"/>'),
  alerts: ic('<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10.3 21a1.9 1.9 0 0 0 3.4 0"/>'),
  testing: ic('<path d="M9 3h6M10 3v6l-5 9a2 2 0 0 0 2 3h10a2 2 0 0 0 2-3l-5-9V3"/><path d="M7.5 15h9"/>'),
  impact: ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>'),
  passport: ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4"/>'),
  settings: ic('<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>'),
  play: ic('<path d="M7 4l13 8-13 8z"/>'), pause: ic('<path d="M8 4v16M16 4v16"/>', 3), restart: ic('<path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/>'),
  zap: ic('<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'), info: ic('<circle cx="12" cy="12" r="9"/><path d="M12 8h.01M11 12h1v5h1"/>'), check: ic('<path d="M5 12l5 5L20 7"/>', 2.5),
  plus: ic('<path d="M12 5v14M5 12h14"/>', 2.4), print: ic('<path d="M6 9V3h12v6M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><rect x="6" y="14" width="12" height="7"/>'),
  x: ic('<path d="M6 6l12 12M18 6L6 18"/>', 2.4), arrow: ic('<path d="M5 12h14M13 6l6 6-6 6"/>', 2.2), down: ic('<path d="M12 4v12M6 12l6 6 6-6M5 21h14"/>'),
  ext: ic('<path d="M14 4h6v6M20 4l-9 9M19 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1h5"/>'),
};
const LOGO = (s = 34) => `<svg width="${s}" height="${s}" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18" fill="none" stroke="#0B5D73" stroke-width="2.5"/><path d="M20 8c4.5 5.8 7.6 9.8 7.6 14.2a7.6 7.6 0 0 1-15.2 0C12.4 17.8 15.5 13.8 20 8z" fill="#D0643A"/><path d="M16.5 23a3.6 3.6 0 0 0 3.6 3.6" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round" opacity=".9"/></svg>`;

const NAV = [
  ['overview', 'Overview'], ['monitor', 'Live Monitoring'], ['alerts', 'Smart Alerts'],
  ['testing', 'Water Testing'], ['impact', 'Village Impact'], ['passport', 'Water Passport'], ['settings', 'Settings'],
];

/* ============ STATUS ============ */
function stationStatus() {
  const oa = openAlerts();
  if (R.mode === 'live') return { cls: 'p-mute', text: 'No hardware connected', sub: 'Waiting for ESP32 data' };
  if (oa.some(a => a.sev === 'critical')) return { cls: 'p-bad', text: 'Attention needed', sub: oa.find(a => a.sev === 'critical').title };
  if (oa.some(a => a.sev === 'warning')) return { cls: 'p-warn', text: 'Maintenance due', sub: oa.find(a => a.sev === 'warning').title };
  if (oa.length) return { cls: 'p-info', text: 'Running, with a notice', sub: oa[0].title };
  return { cls: 'p-good', text: 'Running normally', sub: 'All checks passing' };
}
const latestTest = (point, pred = () => true) => S.tests.filter(t => (!point || t.point === point) && pred(t)).sort((a, b) => b.date.localeCompare(a.date))[0];

/* ============ SHELL ============ */
function shell(active, title, crumb, body) {
  const oa = openAlerts().length;
  const sc = R.scenario !== 'normal' ? `<span class="pill p-warn"><span class="dotc pulse"></span>Simulating: ${esc(SCENARIOS[R.scenario].name)} <button class="btn sm ghost" data-act="scenario" data-v="normal" style="min-height:24px;padding:0 6px;color:inherit">Stop</button></span>` : '';
  return `<div class="app">
  <aside class="side" aria-label="Main navigation">
    <a class="brand" href="#/welcome" style="text-decoration:none;color:inherit">${LOGO()}<div><div class="brand-name">${APP.name}</div><div class="brand-sub">Water filter monitoring</div></div></a>
    <nav class="nav">${NAV.map(([k, l]) => `<a href="#/${k}" class="${active === k ? 'on' : ''}" ${active === k ? 'aria-current="page"' : ''}>${ICON[k]}<span>${l}</span>${k === 'alerts' && oa ? `<span class="count">${oa}</span>` : ''}</a>`).join('')}</nav>
    <div class="side-foot"><div class="avatar">OP</div><div><div class="who">Station operator</div><div class="role">${esc(S.station.id)} · ${esc(S.station.site)}</div></div></div>
  </aside>
  <div class="main">
    <header class="top">
      <div><div class="crumb">${esc(S.station.name)} · ${esc(S.station.village)}</div><h1>${title.split(' ').map((w, i) => `<span class="word" style="animation-delay:${i * 80}ms">${w}</span>`).join(' ')}</h1></div>
      <div class="top-right">
        ${sc}
        <div style="position:relative">
          <button class="btn clay" data-act="simmenu" aria-haspopup="true">${ICON.zap}Simulate issue</button>
          <div id="simmenu" class="card" style="display:none;position:absolute;right:0;top:50px;width:300px;padding:8px;z-index:30;box-shadow:var(--shadow-lg)">
            ${Object.entries(SCENARIOS).map(([k, v]) => `<button class="list-item" style="width:100%;text-align:left;padding:10px 12px" data-act="scenario" data-v="${k}"><div><div style="font-weight:600;font-size:14.5px">${v.name}</div>${v.desc ? `<div class="note" style="font-size:13px">${v.desc}</div>` : ''}</div></button>`).join('')}
          </div>
        </div>
        ${themeButton()}
        <div class="mode" role="group" aria-label="Data mode"><button class="${R.mode === 'sim' ? 'on sim' : ''}" data-act="mode" data-v="sim">Simulation</button><button class="${R.mode === 'live' ? 'on live' : ''}" data-act="mode" data-v="live">Live hardware</button></div>
        <a class="iconbtn" id="bell" href="#/alerts" aria-label="Alerts, ${oa} open">${ICON.alerts}${oa ? `<span class="dot">${oa}</span>` : ''}</a>
      </div>
    </header>
    <main class="page" id="page">${body}</main>
  </div>
</div>`;
}

/* ============ OVERVIEW ============ */
function pgOverview() {
  const st = stationStatus(), r = last(), lt = latestTest('outlet');
  const oa = openAlerts();
  const recent = [...S.alerts.slice(0, 4).map(a => ({ t: a.time, txt: a.title, k: a.status === 'resolved' ? 'Resolved' : 'Alert', cls: a.status === 'resolved' ? 'p-good' : a.sev === 'critical' ? 'p-bad' : 'p-warn' })),
    ...S.maintenance.slice(0, 3).map(m => ({ t: m.date, txt: m.type, k: 'Maintenance', cls: 'p-info' }))].sort((a, b) => String(b.t).localeCompare(String(a.t))).slice(0, 5);
  return `
  <div class="grid g4">
    <div class="card"><div class="label">Station status</div><div style="margin:12px 0 8px"><span class="pill ${st.cls}" style="font-size:15px;padding:6px 13px"><span class="dotc ${st.cls === 'p-good' ? 'pulse' : ''}"></span>${st.text}</span></div><div class="note" data-k="stsub">${esc(st.sub)}</div></div>
    <div class="card"><div class="head-row"><div class="label">Water produced today</div>${readingTag()}</div><div class="big" style="margin-top:8px"><span data-k="litres">${Math.round(r.litres || 0)}</span><small>litres</small></div><div class="note">Counted from tank level rise</div></div>
    <div class="card"><div class="head-row"><div class="label">Last germ test (treated water)</div>${lt ? testTag(lt) : ''}</div>${lt ? `<div class="mid" style="margin-top:10px;color:${lt.values.bacteria === 'negative' ? 'var(--good)' : lt.values.bacteria === 'positive' ? 'var(--bad)' : 'var(--ink)'}">${lt.values.bacteria === 'negative' ? 'Passed' : lt.values.bacteria === 'positive' ? 'Failed' : 'Not tested'}</div><div class="note">${fmtDate(lt.date)} · H2S strip</div>` : '<div class="note" style="margin-top:12px">No test recorded yet</div>'}</div>
    <a class="card" href="#/alerts" style="text-decoration:none;color:inherit"><div class="label">Open alerts</div><div class="big" style="margin-top:8px;color:${oa.length ? 'var(--bad)' : 'var(--ink)'}">${oa.length}</div><div class="note">${oa.length ? esc(oa[0].title) : 'Nothing needs attention'}</div></a>
  </div>
  <div class="grid ov3" style="margin-top:20px">
    <div class="card"><div class="head-row"><div><h3>Treated water tank</h3><div class="sub">Covered storage · stage 5</div></div>${readingTag()}</div>
      <div class="tank" style="margin-top:16px"><div class="fill" id="ov-fill" style="height:${r.tank || 0}%"><div class="wave"></div></div><div class="lvl"><span data-k="tank">${Math.round(r.tank || 0)}</span>%</div></div>
      <div class="head-row" style="margin-top:14px"><div><div class="label">Tank fill-rate</div><div class="mid"><span data-k="fill">${(r.fill || 0).toFixed(2)}</span> <span class="note">L/min</span></div></div><div style="text-align:right"><div class="label">Starting rate</div><div class="mid" style="color:var(--muted)">${R.baseline.toFixed(2)}</div></div></div>
    </div>
    <div class="card" style="display:flex;flex-direction:column">
      <h3>How this station cleans water</h3><div class="sub">Source: ${esc(SOURCES[S.station.source].name)}</div>
      <div style="display:flex;flex-wrap:wrap;gap:8px;margin:18px 0">${STEPS.map(s => `<span class="pill ${s.n === 4 && !SOURCES[S.station.source].cart ? 'p-mute' : 'p-info'}"><span class="mono" style="color:var(--clay)">${s.n}</span>${s.name}</span>`).join('')}</div>
      <p class="note" style="font-size:15px">${esc(SOURCES[S.station.source].note)}</p>
      <div style="margin-top:auto;padding-top:18px;display:flex;gap:10px;flex-wrap:wrap"><a class="btn primary" href="#/monitor">Live monitoring</a><a class="btn" href="#/testing">Water tests</a></div>
    </div>
    <div class="card"><h3>Recent activity</h3><div style="margin-top:10px;display:flex;flex-direction:column;gap:4px">${recent.length ? recent.map(x => `<div style="display:flex;gap:10px;align-items:center;padding:8px 0;border-bottom:1px solid #F0EBE2"><span class="pill ${x.cls}" style="font-size:11.5px">${x.k}</span><span style="font-size:14.5px;flex:1">${esc(x.txt)}</span><span class="note" style="font-size:12.5px;white-space:nowrap">${String(x.t).length > 10 ? fmtTime(x.t) : fmtDate(x.t)}</span></div>`).join('') : '<div class="empty">No activity yet</div>'}</div></div>
  </div>
  <div class="card" style="margin-top:20px"><div class="head-row"><div><h3>Turbidity: water in vs water out</h3><div class="sub">Clarity indicator only. It does not show germs, fluoride or arsenic.</div></div>${readingTag()}</div>
    <div class="grid g2" style="margin-top:12px"><div><div class="label">Inlet (raw water)</div><div class="mid"><span data-k="tin">${r.turbIn != null ? r.turbIn.toFixed(1) : '—'}</span> <span class="note">NTU</span></div><div data-spark="turbIn" data-c="#f59e0b">${spark(R.readings.map(x => x.turbIn), '#f59e0b')}</div></div>
    <div><div class="label">Outlet (treated water)</div><div class="mid"><span data-k="tout">${r.turbOut != null ? r.turbOut.toFixed(1) : '—'}</span> <span class="note">NTU</span></div><div data-spark="turbOut" data-c="#22d3ee">${spark(R.readings.map(x => x.turbOut), '#22d3ee')}</div></div></div>
  </div>`;
}

/* ============ LAB ============ */
function pgLab() {
  const cart = SOURCES[S.station.source].cart;
  return `
  <div class="lab">
    <div class="lab-top">
      <div><div style="font-family:var(--f-head);font-size:20px;font-weight:600;color:#fff">Filtration journey</div><div style="font-size:13px;color:#8E9297">Gravity-fed, no electricity needed to treat water</div></div>
      <div style="margin-left:auto;display:flex;gap:10px;align-items:center;flex-wrap:wrap">
        <label style="font-size:13px;color:#8E9297" for="srcsel">Source water</label>
        <select id="srcsel" data-act="source" style="background:#1F2226;color:#fff;border:1px solid #33373C;border-radius:10px;padding:8px 10px;min-height:40px">${Object.entries(SOURCES).map(([k, v]) => `<option value="${k}" ${S.station.source === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select>
        <div class="seg" role="group" aria-label="View"><button class="${LAB.view === 'cut' ? 'on' : ''}" data-act="view" data-v="cut">Cutaway</button><button class="${LAB.view === 'full' ? 'on' : ''}" data-act="view" data-v="full">Full system</button></div>
      </div>
    </div>
    <div class="lab-body">
      <div class="stepper" role="list">${STEPS.map(s => `<button class="step ${s.n === 4 && !cart ? 'off' : ''}" data-act="step" data-n="${s.n}" role="listitem"><span class="n">${s.n}</span><span><span class="nm">${s.name}</span><br><span class="st">${s.short}</span></span></button>`).join('')}</div>
      <div class="stage-wrap three" id="stagewrap"><canvas id="gl3d" aria-label="Interactive 3D model of the filter. Drag to rotate, scroll to zoom, double-click to reset."></canvas><div class="lbls" id="lbls"></div><div class="lab-hint">Drag to rotate · scroll to zoom · double-click to reset</div></div>
      <div class="explain" id="explain"></div>
    </div>
    <div class="lab-bottom">
      <button class="btn clay" data-act="journey">${ICON.play}Start filtration journey</button>
      <button class="btn" id="playbtn" data-act="play">${ICON.pause}Pause</button>
      <button class="btn" data-act="labreset">${ICON.restart}Restart</button>
      <button class="btn" data-act="overviewmode">Show all stages</button>
      <div class="progress" aria-label="Journey progress"><i id="journeybar" style="width:0%"></i></div>
      <span class="tag t-sim">Simplified model</span>
    </div>
  </div>
  <div class="banner info" style="margin-top:18px">${ICON.info}<div><b>Test first, then build.</b> Change the source water above: stage 4 (fluoride or arsenic) switches on only when tests show it is needed. This keeps the filter cheap where the extra cartridge is not required.</div></div>`;
}

/* ============ MONITORING ============ */
const SENSORS = [
  { k: 'turbIn', name: 'Inlet turbidity', unit: 'NTU', dec: 1, c: '#f59e0b', what: 'How cloudy the raw water is, measured by how much light scatters in it.', cant: 'Germs, fluoride, arsenic or dissolved salts.', limit: null },
  { k: 'turbOut', name: 'Outlet turbidity', unit: 'NTU', dec: 1, c: '#22d3ee', what: 'How clear the treated water is. A rising value means a stage is not working well.', cant: 'Germs, viruses, fluoride or arsenic. Clear water can still be unsafe.', limit: 5 },
  { k: 'tds', name: 'TDS (dissolved salts)', unit: 'mg/L', dec: 0, c: '#818cf8', what: 'Total dissolved solids, estimated from electrical conductivity. Shows saltiness and big changes in the source.', cant: 'Which salts are present, fluoride or arsenic levels, or germs.', limit: 2000 },
  { k: 'temp', name: 'Water temperature', unit: '°C', dec: 1, c: '#f472b6', what: 'Water temperature. Used to correct the TDS reading and to watch storage conditions.', cant: 'Anything about safety on its own.', limit: null },
  { k: 'fill', name: 'Tank fill-rate', unit: 'L/min', dec: 2, c: '#a855f7', what: 'How fast the storage tank is filling, worked out from the tank level sensor. A falling rate means the sand is clogging.', cant: 'Water quality. Note: gravity flow is too slow for most cheap flow meters, which is why we use tank level.', limit: null },
];
function sensorCard(s) {
  const r = last(), v = r[s.k];
  const alarm = (s.k === 'fill' && v != null && v < R.baseline * S.thresholds.fillPct / 100) ? 'alarm' : (s.k === 'turbOut' && v != null && v > S.thresholds.turbOut) ? 'crit' : '';
  const off = v == null;
  return `<button class="card sensor ${alarm}" data-act="sensor" data-sk="${s.k}" style="text-align:left" data-card="${s.k}">
    <div class="head-row"><div class="label">${s.name}</div>${readingTag()}</div>
    <div class="big" style="margin-top:6px"><span data-k="${s.k}">${off ? '—' : v.toFixed(s.dec)}</span><small>${s.unit}</small></div>
    <div data-spark="${s.k}" data-c="${s.c}">${spark(R.readings.map(x => x[s.k]), s.c)}</div>
    <div class="conn" style="margin-top:8px"><span class="dotc ${off ? '' : 'pulse'}" style="color:${off ? 'var(--bad)' : 'var(--good)'}"></span><span data-conn="${s.k}">${off ? 'No data' : R.mode === 'sim' ? 'Simulated · updated ' + ago(r.t) : 'Connected'}</span></div>
  </button>`;
}
function pgMonitor() {
  const r = last(), ph = latestTest(null, t => t.values.ph != null);
  return `
  <div class="banner info" style="margin-bottom:20px">${ICON.info}<div>Sensors show clarity, dissolved salts, temperature and water level. <b>They cannot detect bacteria, viruses, fluoride or arsenic.</b> Safety comes from field and lab tests in Water Testing.</div></div>
  ${R.mode === 'live' ? `<div class="banner warn" style="margin-bottom:20px">${ICON.info}<div><b>Live hardware mode: no ESP32 is connected.</b> No readings are shown because no real data is arriving. Switch back to Simulation for the demonstration. Phase 2 will connect real sensors (see Settings).</div></div>` : ''}
  <div class="grid g3">${SENSORS.slice(0, 3).map(sensorCard).join('')}</div>
  <div class="grid mon3" style="margin-top:20px">
    ${SENSORS.slice(3).map(sensorCard).join('')}
    <div class="card"><div class="head-row"><div><h3>Tank level</h3><div class="sub">Ultrasonic level sensor</div></div>${readingTag()}</div><div class="tank" style="margin-top:14px;height:150px"><div class="fill" id="mon-fill" style="height:${r.tank || 0}%"><div class="wave"></div></div><div class="lvl"><span data-k="tank">${Math.round(r.tank || 0)}</span>%</div></div></div>
  </div>
  <div class="grid g2" style="margin-top:20px">
    <div class="card"><div class="head-row"><div><h3>pH</h3><div class="sub">Spot check only. pH probes drift and need regular calibration, so pH is tested by hand, not left running.</div></div>${ph ? testTag(ph) : TAG.none}</div>
      ${ph ? `<div class="big" style="margin-top:10px">${ph.values.ph}<small>pH</small></div><div class="note">${ph.point === 'inlet' ? 'Raw water' : 'Treated water'} · ${fmtDate(ph.date)} · acceptable range 6.5–8.5</div>` : '<div class="empty" style="margin-top:12px">No pH test recorded</div>'}</div>
    <div class="card"><h3>Sensor connection</h3><div class="sub">ESP32 controller box</div>
      <table style="margin-top:8px"><tbody>
        <tr><td>Data source</td><td style="text-align:right">${R.mode === 'sim' ? '<span class="pill p-warn">Simulation</span>' : '<span class="pill p-mute">Live – not connected</span>'}</td></tr>
        <tr><td>Last reading</td><td style="text-align:right" data-k="lastat">${r.t ? ago(r.t) : '—'}</td></tr>
        <tr><td>Reading interval</td><td style="text-align:right" class="mono">2 s (demo speed)</td></tr>
        <tr><td>Readings in this session</td><td style="text-align:right" class="mono" data-k="nread">${R.readings.length}</td></tr>
      </tbody></table></div>
  </div>`;
}
function openSensor(k) {
  const s = SENSORS.find(x => x.k === k); if (!s) return;
  drawer(`<div><div class="label">Sensor detail</div><h2>${s.name}</h2></div>`, `
    <div class="head-row"><div class="big"><span data-k="${s.k}">${last()[s.k] != null ? last()[s.k].toFixed(s.dec) : '—'}</span><small>${s.unit}</small></div>${readingTag()}</div>
    <div class="card" style="padding:14px">${bigChart(R.readings.map(x => x[s.k]), s.c, s.unit, s.k === 'turbOut' ? S.thresholds.turbOut : null)}</div>
    <div><div class="label">What it measures</div><p style="margin-top:4px">${s.what}</p></div>
    <div class="banner warn">${ICON.info}<div><b>What it cannot detect:</b> ${s.cant}</div></div>
    <div class="grid g2"><div><div class="label">Unit</div><div class="mono">${s.unit}</div></div><div><div class="label">Status</div><div>${last()[s.k] != null ? (R.mode === 'sim' ? 'Simulated data' : 'Connected') : 'No data'}</div></div></div>`);
}

/* ============ ALERTS ============ */
let ALERT_TAB = 'alerts';
function pgAlerts(selId) {
  const list = S.alerts;
  const sel = list.find(a => a.id === selId) || list.find(a => a.status !== 'resolved') || list[0];
  const sevCol = (s) => s === 'critical' ? 'var(--bad)' : s === 'warning' ? 'var(--warn)' : 'var(--primary)';
  const stPill = (a) => a.status === 'resolved' ? '<span class="pill p-good">Resolved</span>' : a.status === 'acknowledged' ? '<span class="pill p-info">Acknowledged</span>' : '<span class="pill p-bad">New</span>';
  const tabs = `<div class="seg" style="margin-bottom:18px"><button class="${ALERT_TAB === 'alerts' ? 'on' : ''}" data-act="atab" data-v="alerts">Alerts (${list.length})</button><button class="${ALERT_TAB === 'hist' ? 'on' : ''}" data-act="atab" data-v="hist">Maintenance history (${S.maintenance.length})</button><button class="${ALERT_TAB === 'rules' ? 'on' : ''}" data-act="atab" data-v="rules">Alert rules</button></div>`;
  if (ALERT_TAB === 'hist') return tabs + `<div class="card"><div class="tbl-wrap"><table><thead><tr><th>Date</th><th>Work done</th><th>By</th><th>Linked alert</th><th>Source</th></tr></thead><tbody>${S.maintenance.map(m => `<tr><td class="mono" style="white-space:nowrap">${fmtDate(m.date)}</td><td>${esc(m.type)}</td><td>${esc(m.by)}</td><td class="note">${esc(m.fromAlert || '—')}</td><td>${m.demo ? TAG.demo : '<span class="tag t-field">Recorded</span>'}</td></tr>`).join('')}</tbody></table></div></div>`;
  if (ALERT_TAB === 'rules') return tabs + `<div class="card"><h3>How alerts are decided</h3><div class="sub">A rule must be true for ${S.thresholds.persist} readings in a row, so one noisy reading never raises an alarm. Thresholds can be changed in Settings.</div><div class="tbl-wrap" style="margin-top:12px"><table><thead><tr><th>Alert</th><th>Severity</th><th>Rule</th></tr></thead><tbody>${RULES.map(r => `<tr><td style="font-weight:600">${r.title}</td><td><span class="pill" style="background:transparent;color:${sevCol(r.sev)};border:1.5px solid currentColor">${r.sev}</span></td><td>${r.rule(S.thresholds)}</td></tr>`).join('')}</tbody></table></div></div>`;
  return tabs + (list.length ? `<div class="split al2">
    <div class="card" style="padding:10px">${list.map(a => `<a class="list-item ${sel && a.id === sel.id ? 'sel' : ''}" href="#/alerts/${a.id}" style="text-decoration:none;color:inherit"><span class="sev" style="background:${sevCol(a.sev)}"></span><div style="flex:1;min-width:0"><div style="font-weight:600">${esc(a.title)}</div><div class="note" style="font-size:13px">${esc(a.comp)} · ${fmtTime(a.time)}</div></div>${stPill(a)}</a>`).join('')}</div>
    ${sel ? `<div class="card" style="display:flex;flex-direction:column;gap:16px">
      <div class="head-row"><div><div class="label" style="color:${sevCol(sel.sev)};text-transform:uppercase;letter-spacing:.06em;font-weight:700">${sel.sev}</div><h2 style="font-size:26px">${esc(sel.title)}</h2><div class="note">${esc(sel.comp)} · ${fmtDT(sel.time)}</div></div><div style="display:flex;gap:6px;align-items:center">${sel.src === 'sim' ? TAG.sim : TAG.sensor}${stPill(sel)}</div></div>
      <p style="font-size:16px">${esc(sel.desc)}</p>
      <div class="banner info">${ICON.info}<div><b>Rule:</b> ${esc(sel.rule)}</div></div>
      <div><div class="label" style="margin-bottom:10px">Recommended operator action</div><ol class="steps-ol">${sel.steps.map(s => `<li>${esc(s)}</li>`).join('')}</ol></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:4px">
        ${sel.status === 'new' ? `<button class="btn" data-act="ack" data-id="${sel.id}">${ICON.check}Acknowledge</button>` : ''}
        ${sel.status !== 'resolved' ? `<button class="btn primary" data-act="resolve" data-id="${sel.id}">${ICON.check}Mark resolved</button>` : `<span class="pill p-good">Resolved ${fmtTime(sel.resolvedAt)} · added to maintenance history</span>`}
      </div>
      <div class="note" style="font-size:13px">SMS / WhatsApp delivery: <b>not configured</b> (Phase 2). Alerts currently appear in this app only.</div>
    </div>` : ''}
  </div>` : `<div class="card empty" style="padding:48px"><div style="font-size:18px;font-weight:600;color:var(--ink)">No alerts</div><p style="margin:6px 0 16px">Use <b>Simulate issue</b> at the top to see how the system reacts.</p><button class="btn clay" data-act="scenario" data-v="clog">${ICON.zap}Simulate filter clogging</button></div>`);
}

/* ============ WATER TESTING ============ */
const PARAMS = [
  { k: 'turbidity', name: 'Turbidity', unit: 'NTU', judge: v => v <= LIMITS.turbidity.acc ? 'good' : v <= LIMITS.turbidity.perm ? 'ok' : 'bad', limit: '≤ 1 (max 5)' },
  { k: 'tds', name: 'TDS', unit: 'mg/L', judge: v => v <= 500 ? 'good' : v <= 2000 ? 'ok' : 'bad', limit: '≤ 500 (max 2000)' },
  { k: 'ph', name: 'pH', unit: '', judge: v => v >= 6.5 && v <= 8.5 ? 'good' : 'bad', limit: '6.5 – 8.5' },
  { k: 'temperature', name: 'Temperature', unit: '°C', judge: () => null, limit: '—' },
  { k: 'bacteria', name: 'Faecal bacteria (H2S strip)', unit: '', judge: v => v === 'negative' ? 'good' : v === 'positive' ? 'bad' : null, limit: 'Must be absent' },
  { k: 'fluoride', name: 'Fluoride', unit: 'mg/L', judge: v => v <= 1 ? 'good' : v <= 1.5 ? 'ok' : 'bad', limit: '≤ 1.0 (max 1.5)' },
  { k: 'arsenic', name: 'Arsenic', unit: 'mg/L', judge: v => v <= .01 ? 'good' : 'bad', limit: '≤ 0.01' },
];
const fmtV = (k, v) => v == null || v === '' ? null : k === 'bacteria' ? (v === 'negative' ? 'Not detected' : v === 'positive' ? 'Detected' : null) : v;
function pgTesting() {
  const inl = latestTest('inlet'), out = latestTest('outlet');
  const J = { good: '<span class="pill p-good">Within limit</span>', ok: '<span class="pill p-warn">Above ideal, below max</span>', bad: '<span class="pill p-bad">Above limit</span>' };
  const box = (t, title, col) => `<div class="card" style="border-top:4px solid ${col}"><div class="label">${title}</div>${t ? `<div style="margin:6px 0 10px;display:flex;gap:6px;flex-wrap:wrap">${testTag(t)}</div><div class="note">${fmtDT(t.date)}</div>${PARAMS.slice(0, 5).map(p => { const v = fmtV(p.k, t.values[p.k]); return `<div class="kv"><span>${p.name}</span><b class="mono">${v ?? '<span class="note">not tested</span>'}${v != null && p.unit ? ' ' + p.unit : ''}</b></div>`; }).join('')}` : '<div class="empty" style="margin-top:10px">No sample recorded</div>'}</div>`;
  return `
  <div class="head-row no-print" style="margin-bottom:18px"><p class="note" style="max-width:720px;font-size:15px">Real safety is decided here, not by sensors. Each result shows <b>where it came from</b>. Missing results stay empty; they are never filled in.</p>
    <div style="display:flex;gap:10px"><button class="btn primary" data-act="addtest">${ICON.plus}Add test record</button><button class="btn" data-act="print">${ICON.print}Save as PDF</button></div></div>
  <div class="flow3">${box(inl, 'Untreated water (inlet)', '#8B5E34')}<div class="arrow">${ICON.arrow}</div>
    <div class="card" style="display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:10px;background:var(--surface-2)">${LOGO(46)}<div style="font-family:var(--f-head);font-weight:600;font-size:18px">${APP.name} filter</div><div class="note">${STEPS.filter(s => s.n !== 0 && (s.n !== 4 || SOURCES[S.station.source].cart)).map(s => s.name).join(' → ')}</div></div>
    <div class="arrow">${ICON.arrow}</div>${box(out, 'Treated water (outlet)', '#2E9BD6')}</div>
  <div class="card" style="margin-top:20px"><div class="head-row"><div><h3>Before vs after</h3><div class="sub">Limits from Indian Standard IS 10500 (drinking water). "max" is the permissible limit when no other source is available.</div></div></div>
    <div class="tbl-wrap" style="margin-top:10px"><table><thead><tr><th>Parameter</th><th>Inlet</th><th>Outlet</th><th>Change</th><th>IS 10500</th><th>Outlet status</th><th>Source</th></tr></thead><tbody>
    ${PARAMS.map(p => { const a = inl?.values[p.k], b = out?.values[p.k]; const fa = fmtV(p.k, a), fb = fmtV(p.k, b);
      const ch = typeof a === 'number' && typeof b === 'number' ? (a ? `${b < a ? '↓' : '↑'} ${Math.abs(Math.round((b - a) / a * 100))}%` : '—') : (p.k === 'bacteria' && a === 'positive' && b === 'negative' ? 'Removed' : '—');
      const j = b != null && b !== '' ? p.judge(b) : null;
      return `<tr><td style="font-weight:600">${p.name}</td><td class="mono">${fa ?? '<span class="note">Not tested</span>'}${fa != null && p.unit ? ' ' + p.unit : ''}</td><td class="mono">${fb ?? '<span class="note">Not tested</span>'}${fb != null && p.unit ? ' ' + p.unit : ''}</td><td class="mono">${ch}</td><td class="note">${p.limit}</td><td>${j ? J[j] : '<span class="note">—</span>'}</td><td>${fb != null ? testTag(out) : TAG.none}</td></tr>`; }).join('')}
    </tbody></table></div>
    <div class="banner warn" style="margin-top:14px">${ICON.info}<div>This table shows only the parameters that were tested. It does not certify the water as safe: a full drinking-water assessment needs an accredited lab test.</div></div>
  </div>
  <div class="card" style="margin-top:20px"><h3>All test records</h3><div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Date</th><th>Sample</th><th>Method</th><th>Turbidity</th><th>TDS</th><th>pH</th><th>Bacteria</th><th>Fluoride</th><th>Source</th></tr></thead><tbody>
    ${S.tests.slice().sort((a, b) => b.date.localeCompare(a.date)).map(t => `<tr><td class="mono" style="white-space:nowrap">${fmtDT(t.date)}</td><td>${t.point === 'inlet' ? 'Inlet' : 'Outlet'}</td><td>${{ field: 'Field kit', lab: 'Laboratory', sensor: 'Sensor' }[t.method]}${t.lab ? `<div class="note" style="font-size:12.5px">${esc(t.lab)}</div>` : ''}</td>${['turbidity', 'tds', 'ph', 'bacteria', 'fluoride'].map(k => `<td class="mono">${fmtV(k, t.values[k]) ?? '<span class="note">—</span>'}</td>`).join('')}<td>${testTag(t)}</td></tr>`).join('')}
  </tbody></table></div></div>`;
}
function openAddTest() {
  const now = new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 16);
  drawer(`<div><div class="label">Water testing</div><h2>Add test record</h2></div>`, `
  <form id="testform" style="display:flex;flex-direction:column;gap:14px">
    <div class="grid g2"><div class="field"><label for="f-point">Sample point</label><select id="f-point" name="point"><option value="inlet">Inlet (untreated)</option><option value="outlet">Outlet (treated)</option></select></div>
    <div class="field"><label for="f-date">Date and time</label><input id="f-date" name="date" type="datetime-local" value="${now}" required></div></div>
    <div class="grid g2"><div class="field"><label for="f-method">Method</label><select id="f-method" name="method"><option value="field">Field test kit</option><option value="lab">Laboratory</option><option value="sensor">Sensor reading</option></select></div>
    <div class="field"><label for="f-lab">Lab or kit name</label><input id="f-lab" name="lab" placeholder="e.g. District water testing lab"></div></div>
    <div class="grid g2">
      <div class="field"><label for="f-turb">Turbidity (NTU)</label><input id="f-turb" name="turbidity" type="number" step="0.1" min="0"></div>
      <div class="field"><label for="f-tds">TDS (mg/L)</label><input id="f-tds" name="tds" type="number" step="1" min="0"></div>
      <div class="field"><label for="f-ph">pH</label><input id="f-ph" name="ph" type="number" step="0.1" min="0" max="14"></div>
      <div class="field"><label for="f-temp">Temperature (°C)</label><input id="f-temp" name="temperature" type="number" step="0.1"></div>
      <div class="field"><label for="f-bac">Faecal bacteria (H2S strip)</label><select id="f-bac" name="bacteria"><option value="">Not tested</option><option value="negative">Not detected (strip stayed clear)</option><option value="positive">Detected (strip turned black)</option></select></div>
      <div class="field"><label for="f-f">Fluoride (mg/L)</label><input id="f-f" name="fluoride" type="number" step="0.01" min="0"></div>
      <div class="field"><label for="f-as">Arsenic (mg/L)</label><input id="f-as" name="arsenic" type="number" step="0.001" min="0"></div>
      <div class="field"><label for="f-file">Lab report (photo or PDF)</label><input id="f-file" name="file" type="file" accept="image/*,application/pdf"></div>
    </div>
    <div class="field"><label for="f-notes">Notes</label><textarea id="f-notes" name="notes" rows="3"></textarea></div>
    <p class="note">Leave a field empty if it was not tested. Empty fields are shown as "Not tested", never guessed.</p>
    <div style="display:flex;gap:10px"><button class="btn primary" type="button" data-act="savetest">${ICON.check}Save record</button><button class="btn" type="button" data-act="closedrawer">Cancel</button></div>
  </form>`);
  $('#testform').onsubmit = (e) => { e.preventDefault(); saveTest(); };
}
function saveTest() {
  const form = $('#testform'); if (!form) return;
  const f = new FormData(form); const num = (k) => f.get(k) === '' ? null : +f.get(k);
    const values = { turbidity: num('turbidity'), tds: num('tds'), ph: num('ph'), temperature: num('temperature'), bacteria: f.get('bacteria') || null, fluoride: num('fluoride'), arsenic: num('arsenic') };
    Object.keys(values).forEach(k => values[k] == null && delete values[k]);
    const file = f.get('file');
    S.tests.unshift({ id: 't' + Date.now(), station: S.station.id, point: f.get('point'), date: f.get('date'), method: f.get('method'), lab: f.get('lab'), notes: f.get('notes'), file: file && file.name ? file.name : '', values, demo: false });
    save(); closeDrawer(); render();
}

/* ============ IMPACT ============ */
function pgImpact() {
  const days = Math.max(1, Math.round((Date.now() - new Date(S.station.since)) / 86400000));
  const daily = [312, 298, 335, 341, 0, 322, 330, 318, 352, 347, 339, 361, 344, 358];
  const mx = Math.max(...daily);
  const metric = (label, v, unit, note, real) => `<div class="card"><div class="head-row"><div class="label">${label}</div>${real ? '<span class="tag t-field">From records</span>' : TAG.demo}</div><div class="counter" style="margin-top:8px"><span data-count="${v}">0</span>${unit ? `<span class="note" style="font-size:16px;margin-left:6px">${unit}</span>` : ''}</div><div class="note">${note}</div></div>`;
  return `
  <div class="ribbon" style="margin-bottom:20px">SAMPLE DATA: these figures show how the dashboard will look. They are not project results. Replace them with field records once the pilot station runs.</div>
  <div class="grid g4">
    ${metric('Families served', 48, '', 'Households collecting water at the station', false)}
    ${metric('Water delivered', 4580, 'litres', 'Since the station started', false)}
    ${metric('Days in operation', days, 'days', 'Since ' + fmtDate(S.station.since), true)}
    ${metric('System uptime', 96, '%', 'Days the filter was working', false)}
    ${metric('Maintenance jobs', S.maintenance.length, '', 'From the maintenance history', true)}
    ${metric('Women operators trained', 3, '', 'Trained to run and test the station', false)}
    ${metric('Filtration units', 1, '', 'Pilot station', true)}
    ${metric('Germ tests logged', S.tests.filter(t => t.values.bacteria).length, '', 'H2S strip tests recorded', true)}
  </div>
  <div class="split" style="margin-top:20px">
    <div class="card"><div class="head-row"><div><h3>Daily water produced</h3><div class="sub">Last 14 days</div></div>${TAG.demo}</div>
      <svg class="bar-chart" viewBox="0 0 700 240" style="width:100%;height:auto;margin-top:12px">${daily.map((d, i) => { const h = d / mx * 180; return `<rect x="${20 + i * 48}" y="${210 - h}" width="34" height="${h}" rx="6" fill="${d ? '#2E9BD6' : '#E7E1D6'}" opacity=".9"/><text x="${37 + i * 48}" y="228" text-anchor="middle" font-size="11" fill="#8A8C91">${i + 1}</text>${d ? '' : `<text x="${37 + i * 48}" y="200" text-anchor="middle" font-size="10" fill="#B83A2E">cleaning</text>`}`; }).join('')}</svg>
    </div>
    <div class="card"><h3>Stations</h3><div class="sub">Where the filters are</div>
      <div style="margin-top:12px;display:flex;flex-direction:column;gap:10px">
        <div class="list-item" style="cursor:default;border-color:var(--line)"><span class="sev" style="background:${stationStatus().cls === 'p-good' ? 'var(--good)' : 'var(--warn)'}"></span><div style="flex:1"><div style="font-weight:600">${esc(S.station.name)} <span class="mono note">${esc(S.station.id)}</span></div><div class="note">${esc(S.station.site)}, ${esc(S.station.village)}</div></div><span class="pill ${stationStatus().cls}">${stationStatus().text}</span></div>
        <div class="list-item" style="cursor:default;border-color:var(--line);opacity:.7"><span class="sev" style="background:var(--line-2)"></span><div style="flex:1"><div style="font-weight:600">Next station</div><div class="note">Planned for Phase 2</div></div><span class="pill p-mute">Planned</span></div>
      </div><div style="margin-top:16px">${mapWidget(S.station.address, 'mapImpact')}</div><div class="note" style="text-align:center;margin-top:8px;font-size:12.5px">Demo location. Set the real station address in Settings.</div></div>
  </div>`;
}

/* ============ PASSPORT ============ */
function publicUrl() {
  const set = (S.settings.publicUrl || '').trim();
  let inFrame = false; try { inFrame = window.top !== window; } catch (e) { inFrame = true; }
  // Inside the Claude viewer the page runs in a private frame whose address phones cannot open, so only a saved public link is used there.
  const base = set || (!inFrame && location.protocol.startsWith('http') && !/localhost|127\.0\.0\.1/.test(location.hostname) ? location.href.split('#')[0] : '');
  if (!base) return '';
  const clean = base.replace(/#.*$/, '');
  return /claude\.ai\/(artifact|public)/.test(clean) ? clean + '#passport' : clean + '#/p/' + encodeURIComponent(S.station.id);
}
function qrSVG(text, size = 220) {
  const q = new QRLib.QRCode(-1, QRLib.ECL.M); q.addData(text); q.make();
  const n = q.getModuleCount(), c = size / (n + 8); let rects = '';
  for (let r = 0; r < n; r++) for (let col = 0; col < n; col++) if (q.isDark(r, col)) rects += `<rect class="m" x="${((col + 4) * c).toFixed(2)}" y="${((r + 4) * c).toFixed(2)}" width="${(c + .3).toFixed(2)}" height="${(c + .3).toFixed(2)}" style="animation-delay:${((r + col) * 9)}ms"/>`;
  return `<svg id="qrsvg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="QR code for the public Water Passport"><rect width="${size}" height="${size}" fill="#fff"/><g fill="#15171A">${rects}</g></svg>`;
}
function passportBody() {
  const out = latestTest('outlet'), r = last();
  const bac = latestTest('outlet', t => t.values.bacteria);
  const labF = latestTest(null, t => t.method === 'lab' && (t.values.fluoride != null || t.values.arsenic != null));
  const lastM = S.maintenance[0];
  const next = bac ? new Date(new Date(bac.date).getTime() + 7 * 86400000) : null;
  const overdue = !bac || Date.now() - new Date(bac.date) > 30 * 86400000;
  const st = stationStatus();
  const big = !bac ? { c: 'var(--muted)', t: 'No germ test yet', s: 'This station has not recorded a germ test.' } : bac.values.bacteria === 'negative' ? { c: 'var(--good)', t: 'Last germ test passed', s: `H2S strip · treated water · ${fmtDate(bac.date)}` } : { c: 'var(--bad)', t: 'Last germ test failed', s: `Do not drink until re-tested · ${fmtDate(bac.date)}` };
  return `<div class="pp">
    <div class="pp-head"><div class="t">${LOGO(26).replace('#0B5D73', '#fff')}Water Passport</div><div class="s">${esc(S.station.name)} · <span class="mono" id="stid">${esc(S.station.id)}</span></div><div class="s">${esc(S.station.site)}, ${esc(S.station.village)}</div></div>
    <div class="pp-body">
      ${R.mode === 'sim' || bac?.demo ? '<div class="ribbon" style="font-size:12.5px">Demonstration page. Results below are sample records, not real tests.</div>' : ''}
      <div class="card" style="border-left:5px solid ${big.c}"><div style="font-family:var(--f-head);font-size:21px;font-weight:700;color:${big.c}">${overdue && bac ? 'Test overdue' : big.t}</div><div class="note" style="margin-top:4px">${big.s}</div><div style="margin-top:10px;display:flex;gap:6px;flex-wrap:wrap">${bac ? testTag(bac) : ''}<span class="pill ${st.cls}" style="font-size:12px">${st.text}</span></div></div>
      <div class="card"><div style="font-weight:600;margin-bottom:4px">Lab results</div>${labF ? `${labF.values.fluoride != null ? `<div class="kv"><span>Fluoride</span><b>${labF.values.fluoride} mg/L</b></div>` : ''}${labF.values.arsenic != null ? `<div class="kv"><span>Arsenic</span><b>${labF.values.arsenic} mg/L</b></div>` : ''}<div class="note" style="font-size:12.5px">${esc(labF.lab || 'Laboratory')} · ${fmtDate(labF.date)}</div>` : '<div class="note">No lab test recorded yet for fluoride or arsenic.</div>'}</div>
      <div class="card"><div class="head-row"><div style="font-weight:600">Live sensor readings</div>${readingTag()}</div>
        <div class="kv"><span>Clarity (turbidity)</span><b class="mono">${r.turbOut != null ? r.turbOut.toFixed(1) + ' NTU' : '—'}</b></div><div class="kv"><span>Dissolved salts (TDS)</span><b class="mono">${r.tds != null ? Math.round(r.tds) + ' mg/L' : '—'}</b></div><div class="kv"><span>Tank level</span><b class="mono">${r.tank != null ? Math.round(r.tank) + '%' : '—'}</b></div>
        <div class="note" style="font-size:12.5px;margin-top:4px">Sensors cannot detect germs, fluoride or arsenic. ${r.t ? 'Updated ' + ago(r.t) + '.' : ''}</div></div>
      <div class="card"><div style="font-weight:600;margin-bottom:4px">Care and testing</div><div class="kv"><span>Last maintenance</span><b>${lastM ? fmtDate(lastM.date) : '—'}</b></div><div class="kv"><span>Work done</span><b style="text-align:right">${lastM ? esc(lastM.type) : '—'}</b></div><div class="kv"><span>Next germ test due</span><b>${next ? fmtDate(next) : 'As soon as possible'}</b></div></div>
      <div class="card"><div style="font-weight:600;margin-bottom:4px">This station</div><div class="kv"><span>Water source</span><b style="text-align:right">${esc(SOURCES[S.station.source].name)}</b></div><div class="kv"><span>Treatment</span><b style="text-align:right">${STEPS.filter(s => s.n && (s.n !== 4 || SOURCES[S.station.source].cart)).map(s => s.name).join(', ')}</b></div><div class="kv"><span>Running since</span><b>${fmtDate(S.station.since)}</b></div></div>
      <div class="card" style="display:flex;flex-direction:column;align-items:center;gap:8px"><div style="font-weight:600;align-self:flex-start">Location</div>${mapWidget(S.station.address, 'mapPP' + Math.random().toString(36).slice(2, 6))}</div>
      <button class="btn primary" style="justify-content:center;width:100%" data-act="report">Report a problem with this water</button>
    </div></div>`;
}
function pgPassport() {
  const url = publicUrl();
  return `<div class="grid pp2" style="align-items:start">
    <div class="card"><h3>Station QR code</h3><div class="sub">Print this and stick it on the filter. Anyone can scan it to see this station's latest checks.</div>
      <div style="display:flex;gap:24px;align-items:flex-start;margin-top:18px;flex-wrap:wrap">
        <div class="qrbox">${url ? qrSVG(url) : `<div class="empty" style="width:220px;height:220px;display:grid;place-items:center">Add the public link in Settings to create the QR code</div>`}</div>
        <div style="flex:1;min-width:220px;display:flex;flex-direction:column;gap:12px">
          <div><div class="label">Station</div><div style="font-weight:600;font-size:17px">${esc(S.station.name)} <span class="mono note">${esc(S.station.id)}</span></div></div>
          <div><div class="label">Public link</div><div class="mono" style="font-size:13px;word-break:break-all">${url ? esc(url) : '<span class="note">Not set</span>'}</div></div>
          <div style="display:flex;gap:10px;flex-wrap:wrap">${url ? `<button class="btn primary" data-act="qrpng">${ICON.down}Download PNG</button><a class="btn" href="#/p/${encodeURIComponent(S.station.id)}">${ICON.ext}Open public page</a>` : `<a class="btn primary" href="#/settings">Set public link</a>`}</div>
          ${!url ? `<div class="banner warn">${ICON.info}<div><b>Phones need a public link to open the Passport.</b> Share this app publicly (Claude: Share → public link, or upload the file to GitHub Pages or Netlify Drop), then paste that link in Settings. The QR code appears here as soon as the link is saved.</div></div>` : ''}
          <div class="banner info">${ICON.info}<div>The public page shows only test results, sensor readings and care dates. No operator names or private details.</div></div>
        </div>
      </div></div>
    <div><div class="label" style="text-align:center;margin-bottom:8px">Phone preview</div><div class="phone" style="max-height:780px;overflow:auto">${passportBody()}</div></div>
  </div>`;
}
function downloadQR() {
  const svg = $('#qrsvg'); if (!svg) return;
  const clone = svg.cloneNode(true); $$('rect.m', clone).forEach(r => { r.removeAttribute('class'); r.removeAttribute('style'); });
  const data = new XMLSerializer().serializeToString(clone);
  const img = new Image(); img.onload = () => { const c = document.createElement('canvas'); c.width = c.height = 880; const x = c.getContext('2d'); x.drawImage(img, 0, 0, 880, 880); const a = document.createElement('a'); a.download = `${S.station.id}-water-passport-qr.png`; a.href = c.toDataURL('image/png'); a.click(); };
  img.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(data);
}

/* ============ SETTINGS ============ */
function pgSettings() {
  const st = S.station, th = S.thresholds;
  return `<div class="grid g2" style="align-items:start">
    <form class="card" id="stform" style="display:flex;flex-direction:column;gap:14px"><h3>Station</h3>
      <div class="grid g2"><div class="field"><label for="s-name">Station name</label><input id="s-name" name="name" value="${esc(st.name)}"></div><div class="field"><label for="s-id">Station ID</label><input id="s-id" name="id" value="${esc(st.id)}"></div>
      <div class="field"><label for="s-vil">Village</label><input id="s-vil" name="village" value="${esc(st.village)}"></div><div class="field"><label for="s-site">Site</label><input id="s-site" name="site" value="${esc(st.site)}"></div>
      <div class="field"><label for="s-src">Water source</label><select id="s-src" name="source">${Object.entries(SOURCES).map(([k, v]) => `<option value="${k}" ${st.source === k ? 'selected' : ''}>${v.name}</option>`).join('')}</select></div><div class="field"><label for="s-since">Running since</label><input id="s-since" name="since" type="date" value="${esc(st.since)}"></div></div>
      <div class="field"><label for="s-addr">Station address (for the map)</label><input id="s-addr" name="address" value="${esc(st.address || '')}"></div>
      <div class="field"><label for="s-url">Public link of this app (for the QR code)</label><input id="s-url" name="publicUrl" placeholder="Public link, e.g. https://claude.ai/public/artifacts/… or https://you.github.io/jaltwin/" value="${esc(S.settings.publicUrl)}"></div>
      <h3 style="margin-top:6px">Alert thresholds</h3>
      <div class="grid g2"><div class="field"><label for="t-fill">Clogging: fill-rate below (% of start)</label><input id="t-fill" name="fillPct" type="number" min="10" max="95" value="${th.fillPct}"></div><div class="field"><label for="t-turb">Cloudy water: outlet turbidity above (NTU)</label><input id="t-turb" name="turbOut" type="number" step="0.5" min="0.5" value="${th.turbOut}"></div>
      <div class="field"><label for="t-tank">Low tank below (%)</label><input id="t-tank" name="tankLow" type="number" min="5" max="60" value="${th.tankLow}"></div><div class="field"><label for="t-per">Readings in a row before alerting</label><input id="t-per" name="persist" type="number" min="1" max="10" value="${th.persist}"></div></div>
      <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn primary" type="button" data-act="savesettings">${ICON.check}Save settings</button><button class="btn" type="button" data-act="resetdata">Reset demo data</button></div>
      <div id="savedmsg" class="note"></div>
    </form>
    <div class="grid" style="gap:20px">
      <div class="card"><div class="head-row"><h3>Phase 2: hardware connection</h3><span class="pill p-mute">Not connected</span></div>
        <p class="note" style="margin-top:6px">The ESP32 controller will send readings over HTTPS with a device key. The app is already built around this format; only the server and real sensors are missing.</p>
        <div class="label" style="margin-top:12px">Endpoint</div><div class="mono" style="font-size:14px">POST /api/stations/{id}/readings</div>
        <div class="label" style="margin-top:12px">Example reading (development only)</div>
        <pre class="mono" style="background:#15171A;color:#E9E6E0;border-radius:12px;padding:14px;font-size:13px;overflow:auto;margin-top:6px">{
  "station_id": "${esc(st.id)}",
  "timestamp": "2026-12-02T10:30:00Z",
  "turbidity_in_ntu": 36.2,
  "turbidity_out_ntu": 2.1,
  "tds_mg_l": 262,
  "temperature_c": 26.5,
  "tank_level_pct": 64
}</pre>
        <p class="note" style="margin-top:8px">Tank fill-rate is calculated on the server from tank level, so no flow meter is needed. Sensor calibration must be confirmed before real readings are trusted.</p></div>
      <div class="card"><h3>Where data is kept</h3><p class="note" style="margin-top:6px">In this prototype, test records, alerts and maintenance are saved in this browser only. A phone that scans the QR code sees the demo records. Phase 2 moves everything to a shared database (Supabase) so every device sees the same data.</p></div>
    </div>
  </div>`;
}

/* ============ DRAWER ============ */
function drawer(head, body) {
  closeDrawer();
  const sc = document.createElement('div'); sc.className = 'scrim'; sc.onclick = closeDrawer;
  const d = document.createElement('div'); d.className = 'drawer'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true');
  d.innerHTML = `<div class="drawer-h"><div style="flex:1">${head}</div><button class="iconbtn" data-act="closedrawer" aria-label="Close">${ICON.x}</button></div><div class="drawer-b">${body}</div>`;
  document.body.append(sc, d); const f = d.querySelector('input,select,button'); f && f.focus();
}
function closeDrawer() { $$('.scrim,.drawer').forEach(e => e.remove()); }

/* ============ ROUTER ============ */
const TITLES = { welcome: 'Welcome', overview: 'Overview', deck: 'Presentation', monitor: 'Live Monitoring', alerts: 'Smart Alerts', testing: 'Water Testing', impact: 'Village Impact', passport: 'Water Passport', settings: 'Settings' };
let CUR = { page: 'overview', id: null, sig: '' };
function parse() {
  if (/^#passport$/i.test(location.hash)) return { page: 'p', id: S.station.id, q: new URLSearchParams() };
  const h = location.hash.replace(/^#\/?/, ''); const [path, q] = h.split('?'); const [page, id] = path.split('/');
  if (window.DECK_ONLY) { const m = h.match(/deck\/(\d+)/); return { page: 'deck', id: m ? m[1] : '0', q: new URLSearchParams() }; }
  return { page: page || 'welcome', id: id ? decodeURIComponent(id) : null, q: new URLSearchParams(q || '') };
}
function render() {
  const { page, id, q } = parse();
  CUR = { page, id };
  if (window.G3) { G3.destroy(); window.G3 = null; }
  if (page === 'lab') { location.hash = '#/deck/3'; return; }
  if (window.H3) { H3.destroy(); window.H3 = null; }
  if (ASCII) { ASCII.stop(); ASCII = null; }
  if (page === 'welcome') { document.body.innerHTML = pgWelcome() + '<div class="toasts" id="toasts" aria-live="polite"></div>'; startAscii(); tiltPreview(); CUR.sig = sig(); return; }
  if (page === 'deck' && !window.DECK_ONLY) { location.hash = '#/overview'; return; }
  if (page === 'deck') { document.body.innerHTML = pgDeck(+id || 0) + '<div class="toasts" id="toasts" aria-live="polite"></div>'; deckInit(); CUR.sig = sig(); return; }
  if (page === 'p') { document.body.innerHTML = `<div style="max-width:480px;margin:0 auto">${passportBody()}</div>`; scrambleId(); return; }
  if (!TITLES[page]) { location.hash = '#/overview'; return; }
  const body = { overview: pgOverview, monitor: pgMonitor, alerts: () => pgAlerts(id), testing: pgTesting, impact: pgImpact, passport: pgPassport, settings: pgSettings }[page]();
  const oldT = $('#toasts');
  document.body.innerHTML = shell(page, TITLES[page], '', body) + '<div class="toasts" id="toasts" aria-live="polite"></div>';
  if (oldT && oldT.children.length) $('#toasts').replaceWith(oldT);
  CUR.sig = sig();
  if (page === 'impact') $$('[data-count]').forEach(el => countTo(el, +el.dataset.count, 0, 1200));
  if (page === 'passport') scrambleId();
  if (page === 'settings') bindSettings();
  window.scrollTo({ top: 0 });
}
const sig = () => S.alerts.map(a => a.id + a.status).join() + '|' + R.scenario + '|' + R.mode + '|' + S.maintenance.length;
function scrambleId() {
  const el = $('#stid'); if (!el) return; const target = S.station.id, chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789'; let n = 0;
  const iv = setInterval(() => { n++; el.textContent = target.split('').map((c, i) => i < n / 2 || c === '-' ? c : chars[Math.floor(Math.random() * chars.length)]).join(''); if (n / 2 >= target.length) { clearInterval(iv); el.textContent = target; } }, 45);
}
function bindSettings() { const f = $('#stform'); if (f) f.onsubmit = (e) => { e.preventDefault(); saveSettings(); }; }
function normUrl(u) {
  u = String(u || '').trim(); if (!u) return '';
  if (!/^https?:\/\//i.test(u)) u = 'https://' + u;
  const gh = u.match(/^https?:\/\/(?:www\.)?github\.com\/([^\/#?]+)\/([^\/#?]+)/i); // repository page -> its GitHub Pages site
  if (gh) { const user = gh[1].toLowerCase(), repo = gh[2].replace(/\.git$/, ''); u = repo.toLowerCase() === user + '.github.io' ? `https://${user}.github.io/` : `https://${user}.github.io/${repo}/`; }
  return u;
}
function saveSettings() {
  const form = $('#stform'); if (!form) return;
  { const f = new FormData(form);
    ['name', 'id', 'village', 'site', 'source', 'since', 'address'].forEach(k => S.station[k] = String(f.get(k) || '').trim() || S.station[k]);
    const raw = String(f.get('publicUrl') || '').trim(); S.settings.publicUrl = normUrl(raw); S.settings.converted = raw && S.settings.publicUrl !== raw && /github\.com/i.test(raw);
    ['fillPct', 'turbOut', 'tankLow', 'persist'].forEach(k => { const v = +f.get(k); if (!isNaN(v) && v > 0) S.thresholds[k] = v; });
    const ok = save(); render(); setTimeout(() => { const m = $('#savedmsg'); if (m) { m.innerHTML = (ok === false ? '<b style="color:var(--warn)">Saved for this session only.</b> This viewer does not keep data after a reload; use the downloaded file or your hosted site to keep it.' : '<b style="color:var(--good)">Saved.</b>') + (S.settings.converted ? ` The GitHub repository link was changed to its website address: ${esc(S.settings.publicUrl)}` : '') + (S.settings.publicUrl ? ' <a href="#/passport">See the QR code →</a>' : ''); } }, 60);
  }
}

/* live update without full re-render */
function liveUpdate() {
  [window.G3, window.H3].forEach(g => { if (g) { g.state.tank = R.tank; g.state.clog = R.scenario === 'clog'; g.state.muddy = R.scenario === 'muddy'; } });
  if (CUR.page === 'deck') { deckLive(); return; }
  if (CUR.page === 'p') return;
  if (sig() !== CUR.sig && ['overview', 'alerts', 'monitor'].includes(CUR.page) && !document.querySelector('.vom.open')) {
    const y = window.scrollY; const keep = $('.drawer') ? $('.drawer').outerHTML : null;
    render(); if (keep) { document.body.insertAdjacentHTML('beforeend', '<div class="scrim"></div>' + keep); $('.scrim').onclick = closeDrawer; }
    window.scrollTo({ top: y }); return;
  }
  if (sig() !== CUR.sig) { // update shell bits (badge) cheaply
    CUR.sig = sig();
    const oa = openAlerts().length, b = $('#bell'); if (b) { const d = b.querySelector('.dot'); if (oa) { if (d) d.textContent = oa; else b.insertAdjacentHTML('beforeend', `<span class="dot">${oa}</span>`); } else d && d.remove(); }
  }
  const r = last();
  const set = (k, v) => $$(`[data-k="${k}"]`).forEach(el => el.textContent = v);
  if (r.t) {
    set('litres', Math.round(r.litres)); set('tank', Math.round(r.tank)); set('fill', r.fill.toFixed(2));
    set('tin', r.turbIn != null ? r.turbIn.toFixed(1) : '—'); set('tout', r.turbOut != null ? r.turbOut.toFixed(1) : '—');
    SENSORS.forEach(s => $$(`[data-k="${s.k}"]`).forEach(el => { const v = r[s.k]; if (v == null) el.textContent = '—'; else countTo(el, +v.toFixed(s.dec), s.dec, 500); }));
    set('lastat', ago(r.t)); set('nread', R.readings.length);
    $$('[data-conn]').forEach(el => { const v = r[el.dataset.conn]; el.textContent = v == null ? 'No data' : R.mode === 'sim' ? 'Simulated · updated just now' : 'Connected'; });
    $$('[data-spark]').forEach(el => { el.innerHTML = spark(R.readings.map(x => x[el.dataset.spark]), el.dataset.c).replace('class="line"', 'class="line" style="animation:none;stroke-dasharray:none"'); });
    $$('#ov-fill,#mon-fill').forEach(el => el.style.height = r.tank + '%');
    $$('[data-card]').forEach(el => { const k = el.dataset.card, v = r[k]; el.classList.toggle('alarm', k === 'fill' && v != null && v < R.baseline * S.thresholds.fillPct / 100); el.classList.toggle('crit', k === 'turbOut' && v != null && v > S.thresholds.turbOut); });
  }
}

/* ============ EVENTS ============ */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]'); if (!t) { const m = $('#simmenu'); if (m && !e.target.closest('#simmenu')) m.style.display = 'none'; return; }
  const a = t.dataset.act, v = t.dataset.v;
  if (a !== 'simmenu') { const m = $('#simmenu'); if (m) m.style.display = 'none'; }
  if (a === 'toggletheme') toggleTheme(e);
  else if (a === 'fullscreen') { const fail = () => { t.textContent = 'Press F11 for full screen'; setTimeout(() => { if (t.isConnected) t.textContent = 'Full screen'; }, 3500); }; try { const pr = document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen(); if (pr && pr.catch) pr.catch(fail); } catch (err) { fail(); } }
  else if (a === 'godeck') { e.preventDefault(); paneWipe(() => { location.hash = '#/deck/0'; }); }
  else if (a === 'deck-next') deckShow(DECK.i + 1, 1);
  else if (a === 'deck-prev') deckShow(DECK.i - 1, -1);
  else if (a === 'deck-go') deckShow(+v, +v >= DECK.i ? 1 : -1);
  else if (a === 'deck-src') { S.station.source = v; save(); if (window.G3) { G3.state.source = v; G3.clearSed(); } $$('.chip').forEach(c => c.classList.toggle('on', c.dataset.v === v)); const n = $('#deck-srcnote'); if (n) n.textContent = SOURCES[v].note; }
  else if (a === 'deck-sim') { R.mode = 'sim'; setScenario(v); if (v === 'normal') { R.fill = Math.max(R.fill, R.baseline * .97); S.alerts.filter(x => x.type === 'clog' && x.status !== 'resolved').forEach(x => resolveAlert(x.id)); } tick(); deckLive(); }
  else if (a === 'enter') paneWipe(() => { location.hash = '#/overview'; });
  else if (a === 'enterlab') paneWipe(() => { location.hash = '#/deck/3'; });
  else if (a === 'mapopen') openMap(t.dataset.id);
  else if (a === 'mapclose') closeMap(t.dataset.id);
  else if (a === 'simmenu') { const m = $('#simmenu'); m.style.display = m.style.display === 'none' ? 'block' : 'none'; }
  else if (a === 'scenario') { R.mode = 'sim'; setScenario(v); if (v === 'normal') R.fill = Math.max(R.fill, R.baseline * .95); tick(); render(); }
  else if (a === 'mode') { R.mode = v; render(); }
  else if (a === 'sensor') openSensor(t.dataset.sk);
  else if (a === 'closedrawer') closeDrawer();
  else if (a === 'ack') ackAlert(t.dataset.id);
  else if (a === 'resolve') resolveAlert(t.dataset.id);
  else if (a === 'atab') { ALERT_TAB = v; render(); }
  else if (a === 'addtest') openAddTest();
  else if (a === 'savesettings') saveSettings();
  else if (a === 'savetest') saveTest();
  else if (a === 'print') { if (framed()) flash(t, 'Printing is blocked inside the Claude viewer. Open the downloaded file in Chrome to save the PDF.'); else window.print(); }
  else if (a === 'qrpng') { if (framed()) flash(t, 'Downloads are blocked inside the Claude viewer. Open the downloaded file in Chrome, or take a screenshot of the QR code.'); else downloadQR(); }
  else if (a === 'report') { t.textContent = 'Thank you. The operator has been notified (demo).'; t.disabled = true; }
  else if (a === 'resetdata') { if (t.dataset.sure) { try { localStorage.removeItem(KEY); } catch (e) {} S = load(); render(); } else { t.dataset.sure = 1; t.textContent = 'Click again to reset'; setTimeout(() => { if (t.isConnected) { delete t.dataset.sure; t.textContent = 'Reset demo data'; } }, 4000); } }
  else if (a === 'step') goStep(+t.dataset.n, false);
  else if (a === 'journey') startJourney();
  else if (a === 'play') { LAB.playing = !LAB.playing; renderLabSide(); }
  else if (a === 'labreset') { LAB.auto = false; LAB.focus = false; LAB.step = 0; LAB.playing = true; if (window.G3) G3.reset(); rebuildLab(); }
  else if (a === 'overviewmode') { LAB.auto = false; LAB.focus = false; renderLabSide(); }
  else if (a === 'view') { LAB.view = v; if (window.G3) G3.state.view = v; $$('.lab .seg button').forEach(b => b.classList.toggle('on', b.dataset.v === v)); const fc = $('#fullcover'); if (fc) fc.style.display = v === 'full' ? 'block' : 'none'; $('#particles').style.display = v === 'full' ? 'none' : ''; }
});
document.addEventListener('change', (e) => {
  if (e.target.dataset.act === 'source') { S.station.source = e.target.value; save(); rebuildLab(); }
});
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeDrawer(); const m = $('#simmenu'); if (m) m.style.display = 'none'; } });

/* ============ INTRO ============ */
function intro(done) {
  if (location.hash.startsWith('#/p/') || sessionStorage.getItem('jt-intro')) return done();
  const el = document.createElement('div'); el.className = 'intro';
  el.innerHTML = `<div style="text-align:center">
    <svg width="140" height="140" viewBox="0 0 140 140" aria-hidden="true">
      <ellipse class="ripple" cx="70" cy="70" rx="58" ry="58" fill="none" stroke="#2E9BD6" stroke-width="2" style="animation-delay:.85s"/>
      <ellipse class="ripple" cx="70" cy="70" rx="58" ry="58" fill="none" stroke="#2E9BD6" stroke-width="1.5" style="animation-delay:1.05s"/>
      <circle class="logo-ring" cx="70" cy="70" r="62" fill="none" stroke="#0B5D73" stroke-width="5"/>
      <g class="drop"><path d="M70 28c16 20.5 27 34.7 27 50.3a27 27 0 0 1-54 0C43 62.7 54 48.5 70 28z" fill="#D0643A"/><path d="M57.5 82a12.8 12.8 0 0 0 12.8 12.8" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round" opacity=".9"/></g>
    </svg>
    <div class="intro-name">${APP.name.split('').map((c, i) => `<span class="ch" style="animation-delay:${1.15 + i * .07}s">${c}</span>`).join('')}</div>
    <div class="intro-tag">${APP.tagline}</div></div>
    <button class="btn ghost skip">Skip intro</button>`;
  document.body.appendChild(el);
  const end = () => { if (el.dataset.out) return; el.dataset.out = 1; sessionStorage.setItem('jt-intro', 1); el.classList.add('out'); setTimeout(() => el.remove(), 650); };
  el.onclick = end; const k = () => { end(); removeEventListener('keydown', k); }; addEventListener('keydown', k);
  setTimeout(end, 3600); done();
}

/* ============ BOOT ============ */
seedHistory();
LAB.playing = true;
R.listeners.push(liveUpdate);
addEventListener('hashchange', render);
render(); if (!window.DECK_ONLY) preloader();
setInterval(tick, 1500);

window.onThemeChange = () => { if (CUR.page !== 'p') { const keep = CUR.page === 'deck' ? DECK.i : null; render(); if (keep != null) deckShow(keep, 1, true); } };

function framed() { try { return window.top !== window; } catch (e) { return true; } }
function flash(el, msg) { let n = el.parentElement.querySelector('.flashmsg'); if (!n) { n = document.createElement('div'); n.className = 'flashmsg banner warn'; n.style.marginTop = '10px'; n.style.width = '100%'; el.parentElement.appendChild(n); } n.textContent = msg; }
