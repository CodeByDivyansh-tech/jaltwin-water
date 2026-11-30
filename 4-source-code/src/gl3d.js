/* ============ Tiny WebGL engine + 3D filter scene (no libraries, works offline) ============ */
const M4 = {
  id() { const m = new Float32Array(16); m[0] = m[5] = m[10] = m[15] = 1; return m; },
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  persp(fov, asp, n, f) { const t = 1 / Math.tan(fov / 2), m = new Float32Array(16); m[0] = t / asp; m[5] = t; m[10] = (f + n) / (n - f); m[11] = -1; m[14] = 2 * f * n / (n - f); return m; },
  look(e, c, u) {
    let z = norm(sub(e, c)), x = norm(cross(u, z)), y = cross(z, x);
    return new Float32Array([x[0], y[0], z[0], 0, x[1], y[1], z[1], 0, x[2], y[2], z[2], 0, -dot(x, e), -dot(y, e), -dot(z, e), 1]);
  },
  trs(t = [0, 0, 0], r = [0, 0, 0], s = [1, 1, 1]) {
    const [a, b, c] = r, ca = Math.cos(a), sa = Math.sin(a), cb = Math.cos(b), sb = Math.sin(b), cc = Math.cos(c), sc = Math.sin(c);
    // R = Rz * Ry * Rx
    const R = [cb * cc, cb * sc, -sb, sa * sb * cc - ca * sc, sa * sb * sc + ca * cc, sa * cb, ca * sb * cc + sa * sc, ca * sb * sc - sa * cc, ca * cb];
    return new Float32Array([R[0] * s[0], R[1] * s[0], R[2] * s[0], 0, R[3] * s[1], R[4] * s[1], R[5] * s[1], 0, R[6] * s[2], R[7] * s[2], R[8] * s[2], 0, t[0], t[1], t[2], 1]);
  },
  seg(a, b, r) { // unit cylinder (y 0..1, radius 1) from a to b
    const d = sub(b, a), L = Math.hypot(...d), y = d.map(v => v / L);
    const ref = Math.abs(y[1]) < .9 ? [0, 1, 0] : [1, 0, 0];
    const x = norm(cross(ref, y)), z = cross(x, y);
    return new Float32Array([x[0] * r, x[1] * r, x[2] * r, 0, y[0] * L, y[1] * L, y[2] * L, 0, z[0] * r, z[1] * r, z[2] * r, 0, a[0], a[1], a[2], 1]);
  },
};
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const norm = (a) => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
const hex = (h) => [parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255];

/* geometry: frustum (radius rb at y=0, rt at y=h), optional partial sweep with flat cut face */
function geoCyl(rb, rt, h, seg = 48, half = false, caps = true) {
  const P = [], N = [], I = [];
  const t0 = 0, tl = half ? Math.PI : Math.PI * 2, slope = (rb - rt) / h;
  const v = (p, n) => { P.push(...p); N.push(...n); return P.length / 3 - 1; };
  for (let i = 0; i <= seg; i++) {
    const t = t0 + tl * i / seg, cx = Math.cos(t), sz = -Math.sin(t), n = norm([cx, slope, sz]);
    v([rb * cx, 0, rb * sz], n); v([rt * cx, h, rt * sz], n);
  }
  for (let i = 0; i < seg; i++) { const a = i * 2; I.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  if (caps) [[0, rb, -1], [h, rt, 1]].forEach(([y, r, ny]) => {
    const c = v([0, y, 0], [0, ny, 0]), s = P.length / 3;
    for (let i = 0; i <= seg; i++) { const t = t0 + tl * i / seg; v([r * Math.cos(t), y, -r * Math.sin(t)], [0, ny, 0]); }
    for (let i = 0; i < seg; i++) I.push(c, s + i, s + i + 1);
  });
  if (half) { const a = v([-rb, 0, 0], [0, 0, 1]), b = v([rb, 0, 0], [0, 0, 1]), c = v([rt, h, 0], [0, 0, 1]), d = v([-rt, h, 0], [0, 0, 1]); I.push(a, b, c, a, c, d); }
  return { P, N, I };
}
function geoBox(w, h, d) {
  const P = [], N = [], I = [], x = w / 2, z = d / 2;
  const f = (n, a, b, c, e) => { const s = P.length / 3; [a, b, c, e].forEach(p => { P.push(...p); N.push(...n); }); I.push(s, s + 1, s + 2, s, s + 2, s + 3); };
  f([0, 0, 1], [-x, 0, z], [x, 0, z], [x, h, z], [-x, h, z]); f([0, 0, -1], [x, 0, -z], [-x, 0, -z], [-x, h, -z], [x, h, -z]);
  f([1, 0, 0], [x, 0, z], [x, 0, -z], [x, h, -z], [x, h, z]); f([-1, 0, 0], [-x, 0, -z], [-x, 0, z], [-x, h, z], [-x, h, -z]);
  f([0, 1, 0], [-x, h, z], [x, h, z], [x, h, -z], [-x, h, -z]); f([0, -1, 0], [-x, 0, -z], [x, 0, -z], [x, 0, z], [-x, 0, z]);
  return { P, N, I };
}

const VS = `attribute vec3 p;attribute vec3 n;uniform mat4 P,V,Mo;uniform vec3 off;varying vec3 wn;varying vec3 wp;
void main(){vec4 w=Mo*vec4(p,1.);w.xyz+=off;wp=w.xyz;wn=normalize(mat3(Mo)*n);gl_Position=P*V*w;}`;
const FS = `precision mediump float;varying vec3 wn;varying vec3 wp;uniform vec3 col,eye,fogc,rimc,glowc;uniform float a,dim,glow,fres,fog,emis;
void main(){vec3 N=normalize(wn);vec3 Vd=normalize(eye-wp);
vec3 L1=normalize(vec3(-.5,.9,.7)),L2=normalize(vec3(.8,.35,-.4));
float d=max(dot(N,L1),0.)*.75+max(dot(N,L2),0.)*.25+.32;
float sp=pow(max(dot(N,normalize(L1+Vd)),0.),40.)*.45;
float rim=pow(1.-max(dot(N,Vd),0.),3.);
vec3 c=col*d+sp+rim*rimc*.55;c=mix(c,glowc,glow*.6)+glowc*glow*.25;c*=dim;c=mix(c,col*1.15,emis);
float al=clamp(a+fres*rim,0.,1.);if(dim<.99)al*=mix(.45,1.,dim);
float fd=clamp((length(eye-wp)-fog)/18.,0.,.6);c=mix(c,fogc,fd);
gl_FragColor=vec4(c,al);}`;
const PVS = `attribute vec3 p;attribute vec4 c;uniform mat4 P,V;uniform float sc;uniform vec3 off;varying vec4 vc;
void main(){vec4 e=V*vec4(p+off,1.);gl_Position=P*e;gl_PointSize=sc/(-e.z);vc=c;}`;
const PFS = `precision mediump float;varying vec4 vc;void main(){vec2 q=gl_PointCoord-.5;float r=length(q);if(r>.5)discard;float s=smoothstep(.5,.28,r);gl_FragColor=vec4(vc.rgb*(1.15-r*.6),vc.a*s);}`;

const SVS = `attribute vec3 p;attribute vec2 uv;uniform mat4 P,V,Mo;varying vec2 vu;void main(){vu=uv;gl_Position=P*V*Mo*vec4(p,1.);}`;
const SFS = `precision mediump float;uniform sampler2D tex;uniform float br;varying vec2 vu;void main(){vec3 c=texture2D(tex,vu).rgb;gl_FragColor=vec4(c*br,1.);}`;
function screenCanvas(lines, w = 2048, h = 1024) {
  const c = document.createElement('canvas'); c.width = w; c.height = h; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, w, h); g.addColorStop(0, '#0b0b16'); g.addColorStop(1, '#141026'); x.fillStyle = g; x.fillRect(0, 0, w, h);
  const r1 = x.createRadialGradient(w * .85, h * .2, 20, w * .85, h * .2, w * .55); r1.addColorStop(0, 'rgba(168,85,247,.35)'); r1.addColorStop(1, 'rgba(168,85,247,0)'); x.fillStyle = r1; x.fillRect(0, 0, w, h);
  const r2 = x.createRadialGradient(w * .1, h * .95, 20, w * .1, h * .95, w * .5); r2.addColorStop(0, 'rgba(34,211,238,.28)'); r2.addColorStop(1, 'rgba(34,211,238,0)'); x.fillStyle = r2; x.fillRect(0, 0, w, h);
  x.strokeStyle = 'rgba(255,255,255,.05)'; x.lineWidth = 2; for (let i = 0; i < w; i += 64) { x.beginPath(); x.moveTo(i, 0); x.lineTo(i, h); x.stroke(); } for (let j = 0; j < h; j += 64) { x.beginPath(); x.moveTo(0, j); x.lineTo(w, j); x.stroke(); }
  // logo drop
  const cx = w * .5, cy = h * .2, R = h * .07;
  x.strokeStyle = '#22d3ee'; x.lineWidth = 10; x.beginPath(); x.arc(cx, cy, R, 0, Math.PI * 2); x.stroke();
  x.fillStyle = '#a855f7'; x.beginPath(); x.moveTo(cx, cy - R * .68); x.bezierCurveTo(cx + R * .5, cy - R * .05, cx + R * .45, cy + R * .52, cx, cy + R * .52); x.bezierCurveTo(cx - R * .45, cy + R * .52, cx - R * .5, cy - R * .05, cx, cy - R * .68); x.fill();
  x.textAlign = 'center'; x.textBaseline = 'alphabetic';
  lines.forEach(([t, size, color, y, weight, spacing]) => { x.font = `${weight || 700} ${size}px "Space Grotesk","Avenir Next","Segoe UI",sans-serif`; x.fillStyle = color; if (spacing) { x.letterSpacing = spacing + 'px'; } x.fillText(t, w / 2, y); x.letterSpacing = '0px'; });
  const lg = x.createLinearGradient(w * .38, 0, w * .62, 0); lg.addColorStop(0, '#a855f7'); lg.addColorStop(1, '#22d3ee'); x.fillStyle = lg; x.fillRect(w * .38, h * .9, w * .24, 8);
  return c;
}
function createFilter3D(canvas, opts = {}) {
  const gl = canvas.getContext('webgl', { antialias: true, alpha: true, premultipliedAlpha: false });
  if (!gl) return null;
  const prog = (vs, fs) => { const p = gl.createProgram(); [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]].forEach(([t, s]) => { const sh = gl.createShader(t); gl.shaderSource(sh, s); gl.compileShader(sh); if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(sh)); gl.attachShader(p, sh); }); gl.linkProgram(p); return p; };
  const mp = prog(VS, FS), pp = prog(PVS, PFS);
  const U = {}; ['P', 'V', 'Mo', 'col', 'eye', 'fogc', 'a', 'dim', 'glow', 'fres', 'fog', 'rimc', 'glowc', 'off', 'emis'].forEach(k => U[k] = gl.getUniformLocation(mp, k));
  const PU = { P: gl.getUniformLocation(pp, 'P'), V: gl.getUniformLocation(pp, 'V'), sc: gl.getUniformLocation(pp, 'sc'), off: gl.getUniformLocation(pp, 'off') };
  const sp = prog(SVS, SFS); const SU = { P: gl.getUniformLocation(sp, 'P'), V: gl.getUniformLocation(sp, 'V'), Mo: gl.getUniformLocation(sp, 'Mo'), br: gl.getUniformLocation(sp, 'br'), tex: gl.getUniformLocation(sp, 'tex') };
  const geoCache = new Map();
  const upload = (key, g) => {
    if (geoCache.has(key)) return geoCache.get(key);
    const b = { p: gl.createBuffer(), n: gl.createBuffer(), i: gl.createBuffer(), count: g.I.length };
    gl.bindBuffer(gl.ARRAY_BUFFER, b.p); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.P), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, b.n); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(g.N), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, b.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(g.I), gl.STATIC_DRAW);
    geoCache.set(key, b); return b;
  };
  const objs = [];
  const add = (key, geo, m, color, o = {}) => { const ob = { g: upload(key, geo), m, col: hex(color), a: o.a ?? 1, fres: o.fres ?? 0, step: o.step ?? -1, glass: !!o.glass, name: o.name || '', vis: true, hall: !!o.hall, emis: o.emis || 0 }; ob.tr = ob.a < 1; ob.c = [m[12], m[13], m[14]]; objs.push(ob); return ob; };
  const UNIT = geoCyl(1, 1, 1, 20, false, true);
  const pipe = (a, b, step) => { add('pipe', UNIT, M4.seg(a, b, .055), '#AEB6BE', { a: .32, fres: .45, step, glass: true }); };

  /* ---------- build the filter (world units, y up, flow along +x) ---------- */
  const X = { test: -5.3, bucket: -3.45, drum: -1.25, dis: 1.0, cart: 2.35, tank: 4.05 };
  const sedBox = { m: null };
  // platform
  const LT = !!opts.light;
  add('plat', geoBox(12.4, .22, 3.2), M4.trs([-.6, -.22, -.2]), opts.platc || (LT ? '#D9D9E3' : '#0B0B12'));
  add('plat2', geoBox(12.6, .04, 3.4), M4.trs([-.6, -.02, -.2]), opts.plat2c || (LT ? '#ECECF2' : '#12121C'));
  for (let i = 0; i <= 12; i++) add('gx', geoBox(.012, .008, 3.3), M4.trs([-6.8 + i * 1.03, .02, -.2]), opts.gridc || (LT ? '#7C3AED' : '#22D3EE'), { a: opts.grida ?? (LT ? .18 : .35) });
  for (let i = 0; i <= 3; i++) add('gz', geoBox(12.5, .008, .012), M4.trs([-.6, .02, -1.75 + i * 1.03]), opts.gridc || (LT ? '#7C3AED' : '#A855F7'), { a: opts.grida ?? (LT ? .18 : .35) });
  // 0 test bench
  add('tbtop', geoBox(1.1, .07, .6), M4.trs([X.test, .78, 0]), '#5A6068', { step: 0 });
  [[-.48, -.22], [.48, -.22], [-.48, .22], [.48, .22]].forEach(([dx, dz], i) => add('leg', geoBox(.06, .78, .06), M4.trs([X.test + dx, 0, dz]), '#3B4148', { step: 0 }));
  ['#E8B65C', '#A57BEA', '#5FB6E4'].forEach((c, i) => {
    const x = X.test - .3 + i * .3;
    add('tubeliq', geoCyl(.05, .05, .22, 20), M4.trs([x, .86, .05]), c, { step: 0 });
    add('tube', geoCyl(.065, .065, .42, 24, false, false), M4.trs([x, .85, .05]), '#E6EEF2', { a: .18, fres: .6, step: 0, glass: true });
  });
  add('kit', geoBox(.32, .2, .22), M4.trs([X.test + .35, .85, -.15]), '#E9E6E0', { step: 0 });
  // raw water jug (tilted)
  add('jug', geoCyl(.22, .2, .5, 32), M4.trs([X.bucket - .55, 1.75, .02], [0, 0, -.75]), '#4A5058', { step: 1 });
  // 1 settling bucket
  add('bwater', geoCyl(.44, .52, 1.02, 40, true), M4.trs([X.bucket, .04, 0]), '#8B6A43', { a: .62, step: 1 });
  const sed = add('sed', geoCyl(.44, .45, 1, 40, true), M4.trs([X.bucket, .04, 0], [0, 0, 0], [1, .02, 1]), '#5E4428', { step: 1 });
  add('bucket', geoCyl(.46, .56, 1.22, 48, false, false), M4.trs([X.bucket, 0, 0]), LT ? '#C9CED8' : '#9FB4C8', { a: .14, fres: .55, step: 1, glass: true });
  add('bbase', geoCyl(.46, .46, .03, 40), M4.trs([X.bucket, 0, 0]), '#8A9096', { step: 1 });
  add('cloth', geoCyl(.55, .55, .015, 40), M4.trs([X.bucket, 1.16, 0]), '#F2EEE6', { a: .55, step: 1 });
  add('btap', geoCyl(1, 1, 1, 16), M4.seg([X.bucket + .46, .32, 0], [X.bucket + .66, .32, 0], .05), '#6A7078', { step: 1 });
  // 2 biosand drum (layers as half cylinders showing the cut face)
  const L = [['grav', 0, .34, '#8E8478'], ['coarse', .34, .66, '#C3A577'], ['fine', .66, 2.0, '#DCC79E'], ['bio', 2.0, 2.08, '#5E7A3A']];
  L.forEach(([k, y0, y1, c]) => add('l' + k, geoCyl(.57, .57, y1 - y0, 48, true), M4.trs([X.drum, y0 + .03, 0]), c, { step: 2, name: k }));
  add('stand', geoCyl(.57, .57, .3, 48, true), M4.trs([X.drum, 2.11, 0]), '#4FA6D8', { a: .55, step: 2 });
  add('diff', geoCyl(.57, .57, .025, 48), M4.trs([X.drum, 2.33, 0]), '#9AA0A6', { a: .9, step: 2 });
  add('drum', geoCyl(.6, .6, 2.6, 56, false, false), M4.trs([X.drum, 0, 0]), LT ? '#C9CED8' : '#9FB4C8', { a: .12, fres: .55, step: 2, glass: true });
  add('dbase', geoCyl(.6, .6, .03, 48), M4.trs([X.drum, 0, 0]), '#8A9096', { step: 2 });
  add('dlid', geoCyl(.64, .64, .07, 48), M4.trs([X.drum, 2.6, 0]), '#4A4F56', { step: 2 });
  // 3 disinfection tank
  add('dwater', geoCyl(.42, .42, 1.05, 40, true), M4.trs([X.dis, .03, 0]), '#5FB6E4', { a: .5, step: 3 });
  add('dis', geoCyl(.45, .45, 1.4, 48, false, false), M4.trs([X.dis, 0, 0]), LT ? '#C9CED8' : '#9FB4C8', { a: .12, fres: .55, step: 3, glass: true });
  add('disbase', geoCyl(.45, .45, .03, 40), M4.trs([X.dis, 0, 0]), '#8A9096', { step: 3 });
  add('dislid', geoCyl(.48, .48, .06, 40), M4.trs([X.dis, 1.4, 0]), '#4A4F56', { step: 3 });
  add('doser', geoCyl(.12, .12, .34, 24), M4.trs([X.dis + .18, 1.46, -.12]), '#F2EEE6', { step: 3 });
  add('dosercap', geoCyl(.07, .07, .08, 16), M4.trs([X.dis + .18, 1.8, -.12]), '#2E9BD6', { step: 3 });
  // 4 cartridge (optional)
  const cartF = add('cartF', geoCyl(.17, .17, 1.05, 32), M4.trs([X.cart, .2, 0]), '#6B5AA8', { step: 4 });
  const cartAs = add('cartAs', geoCyl(.17, .17, 1.05, 32), M4.trs([X.cart, .2, 0]), '#8A5A2E', { step: 4 });
  // 5 covered storage tank
  const twater = add('twater', geoCyl(.66, .66, 1, 48, true), M4.trs([X.tank, .03, 0], [0, 0, 0], [1, 1.2, 1]), '#3E9AD6', { a: .72, step: 5 });
  add('tank', geoCyl(.7, .7, 2.05, 56, false, false), M4.trs([X.tank, 0, 0]), LT ? '#C9CED8' : '#9FB4C8', { a: .13, fres: .55, step: 5, glass: true });
  add('tbase', geoCyl(.7, .7, .03, 48), M4.trs([X.tank, 0, 0]), '#8A9096', { step: 5 });
  add('tlid', geoCyl(.74, .74, .08, 48), M4.trs([X.tank, 2.05, 0]), '#3B4148', { step: 5 });
  add('ttap', geoCyl(1, 1, 1, 16), M4.seg([X.tank + .68, .28, .25], [X.tank + .98, .28, .25], .055), '#9AA0A6', { step: 5 });
  add('ttap2', geoCyl(1, 1, 1, 16), M4.seg([X.tank + .96, .3, .25], [X.tank + .96, .1, .25], .045), '#9AA0A6', { step: 5 });
  // pipes
  const PP = {
    a: [[X.bucket + .66, .32, 0], [X.bucket + .95, .32, 0], [X.bucket + .95, 2.95, 0], [X.drum, 2.95, 0], [X.drum, 2.62, 0]],
    b: [[X.drum + .6, .15, 0], [X.drum + .92, .15, 0], [X.drum + .92, 2.2, 0], [X.dis, 2.2, 0], [X.dis, 1.46, 0]],
    c: [[X.dis + .45, .26, 0], [X.cart, .26, 0], [X.cart, .2, 0]],
    d: [[X.cart, 1.25, 0], [X.cart, 2.4, 0], [X.tank, 2.4, 0], [X.tank, 2.13, 0]],
  };
  Object.entries(PP).forEach(([k, pts]) => { for (let i = 1; i < pts.length; i++) pipe(pts[i - 1], pts[i], -1); });
  pipe([X.cart, .2, 0], [X.cart, 1.25, 0], -2); // bypass through cartridge position (shown when no cartridge)
  const bypass = objs[objs.length - 1];

  /* ---------- presentation hall (optional) ---------- */
  const screens = [];
  if (opts.hall) {
    const H = (key, geo, m, c, o = {}) => add(key, geo, m, c, { ...o, hall: true });
    const C = LT ? { floor: '#CFCFD6', stage: '#BDBDC7', wall: '#E6E6EC', seat: '#7A2A36', seatB: '#6A2430', truss: '#9A9AA4', frame: '#2A2A30' } : { floor: '#0E0E13', stage: '#17171E', wall: '#0B0B10', seat: '#3B141B', seatB: '#321117', truss: '#26262E', frame: '#050507' };
    H('hfloor', geoBox(70, .1, 70), M4.trs([0, -1.05, 4]), C.floor);
    H('hstage', geoBox(22, .73, 10), M4.trs([-.5, -.95, -1]), C.stage);
    H('hstep', geoBox(22, .36, 1.2), M4.trs([-.5, -.95, 4.6]), C.stage);
    H('hled', geoBox(22, .02, .02), M4.trs([-.5, -.23, 4.0]), '#7FDDEB', { emis: .45 });
    H('hback', geoBox(70, 24, .4), M4.trs([0, -1.05, -8.5]), C.wall);
    H('hwallL', geoBox(.4, 24, 40), M4.trs([-19, -1.05, 4]), C.wall);
    H('hwallR', geoBox(.4, 24, 40), M4.trs([19, -1.05, 4]), C.wall);
    // acoustic panels on the back wall
    for (let i = -6; i <= 6; i++) if (Math.abs(i) > 3) H('panel', geoBox(2.1, 9, .12), M4.trs([i * 2.4, 2.2, -8.25]), LT ? '#D9D9E0' : '#101017');
    // main screen + two side screens
    const tex = (cv) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, cv); [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T].forEach(k => gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE)); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); return t; };
    const lines = opts.screenLines || [];
    const T = tex(screenCanvas(lines));
    const quad = { p: gl.createBuffer(), uv: gl.createBuffer() }; screens.quad = quad;
    gl.bindBuffer(gl.ARRAY_BUFFER, quad.p); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-.5, 0, 0, .5, 0, 0, .5, 1, 0, -.5, 0, 0, .5, 1, 0, -.5, 1, 0]), gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad.uv); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 1, 1, 1, 1, 0, 0, 1, 1, 0, 0, 0]), gl.STATIC_DRAW);
    const scr = (pos, rotY, w, h) => {
      H('frame', geoBox(w + .35, h + .35, .18), M4.trs([pos[0] - Math.sin(rotY) * .1, pos[1] - .175, pos[2] - Math.cos(rotY) * .1], [0, rotY, 0]), C.frame);
      screens.push({ m: M4.trs([pos[0], pos[1], pos[2] + (rotY ? 0 : .01)], [0, rotY, 0], [w, h, 1]), tex: T });
    };
    scr([0, 4.3, -8.05], 0, 15, 7.5);
    scr([-18.6, 4.6, 0], Math.PI / 2, 8, 4);
    scr([18.6, 4.6, 0], -Math.PI / 2, 8, 4);
    // lighting truss + fixtures
    [-3, 3].forEach(z => H('truss', geoBox(30, .25, .25), M4.trs([0, 12.4, z]), C.truss));
    for (let i = -5; i <= 5; i++) { if (!i) continue; H('fix', geoBox(.45, .35, .45), M4.trs([i * 2.6, 12.0, -3]), '#1A1A20'); H('lens', geoCyl(.16, .16, .04, 20), M4.trs([i * 2.6, 11.96, -3]), '#FFF1D6', { emis: 1 }); }
    // tiered seating with an aisle
    for (let r = 0; r < 7; r++) {
      const z = 7.2 + r * 1.45, y = -1.0 + r * .32;
      H('tier', geoBox(36, .32, 1.45), M4.trs([0, y - .32, z]), C.floor);
      for (let x = -15.5; x <= 15.6; x += 1.15) {
        if (Math.abs(x) < 1.2) continue;
        H('seat', geoBox(.86, .16, .74), M4.trs([x, y + .36, z]), C.seat);
        H('seatb', geoBox(.86, .78, .14), M4.trs([x, y + .36, z + .38]), C.seatB);
      }
    }
  }

  /* ---------- particles ---------- */
  const MAXP = 700, pbuf = gl.createBuffer(), cbuf = gl.createBuffer();
  const parr = new Float32Array(MAXP * 3), carr = new Float32Array(MAXP * 4);
  const parts = []; const last = {};
  const rx = (a, b) => a + Math.random() * (b - a);
  const zf = () => rx(.03, .1); // just in front of the cut face
  const state = { shift: 0, drop: 0, intro: null, spin: !!opts.spin, tank: 60, source: 'muddy', focus: -1, auto: true, az: -.18, el: .3, dist: 11.5, tgt: [-.55, 1.15, 0], cam: null, view: 'cut', playing: true, sed: 0, clog: false, muddy: false };
  const COL = { water: [.62, .85, .97, .95], mud: [.55, .37, .2, 1], germ: [1, .35, .26, 1], F: [.71, .55, 1, 1], As: [.91, .64, .24, 1] };
  function path(type) {
    const p = [[X.bucket - .72, 1.95, .05], [X.bucket - .25, 1.1, .05]];
    if (type === 'mud') { p.push([X.bucket + rx(-.3, .3), .07 + state.sed, zf()]); return p; }
    p.push([X.bucket + rx(-.25, .25), rx(.45, .85), zf()], [X.bucket + .5, .32, .02], ...PP.a.map(v => [v[0], v[1], .01]));
    const x1 = X.drum + rx(-.42, .42); p.push([x1, 2.25, zf()], [x1 + rx(-.05, .05), 2.05, zf()]);
    if (type === 'germ' && Math.random() < .85) return p;
    p.push([X.drum + rx(-.42, .42), rx(.9, 1.7), zf()], [X.drum + rx(-.42, .42), .18, zf()], ...PP.b.map(v => [v[0], v[1], .01]));
    if (type === 'germ') { p.push([X.dis + rx(-.3, .3), rx(.3, .9), zf()]); return p; }
    p.push([X.dis + rx(-.25, .25), rx(.35, .8), zf()], ...PP.c.map(v => [v[0], v[1], .01]));
    if (type === 'F' || type === 'As') { p.push([X.cart, rx(.35, 1.1), .19]); return p; }
    p.push([X.cart, 1.25, .01], ...PP.d.map(v => [v[0], v[1], .01]));
    const top = .05 + Math.max(.05, state.tank / 100 * 1.95);
    p.push([X.tank + rx(-.5, .5), rx(.12, top), zf()]);
    return p;
  }
  function spawn(type) {
    if (parts.length >= MAXP) return;
    const pts = path(type), segs = []; let len = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(...sub(pts[i], pts[i - 1])); segs.push(d); len += d; }
    parts.push({ pts, segs, len, d: 0, sp: (type === 'mud' ? .55 : 1.25) * rx(.85, 1.15), type, done: false, life: 0, col: COL[type], size: type === 'mud' ? 1.25 : type === 'water' ? .9 : 1.1 });
  }
  const posAt = (p) => { let d = p.d; for (let i = 0; i < p.segs.length; i++) { if (d <= p.segs[i]) { const k = d / p.segs[i], a = p.pts[i], b = p.pts[i + 1]; return [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k]; } d -= p.segs[i]; } return p.pts[p.pts.length - 1]; };

  /* ---------- camera + input ---------- */
  const STAGE_FOCUS = [[X.test, .9, 4.2], [X.bucket - .2, 1.2, 4.6], [X.drum, 1.4, 5.2], [X.dis, 1.0, 4.4], [X.cart, .9, 4.0], [X.tank, 1.1, 4.8]];
  let drag = null, userAt = 0;
  const onDown = (e) => { drag = { x: e.clientX, y: e.clientY, az: state.az, el: state.el }; userAt = performance.now(); canvas.setPointerCapture?.(e.pointerId); };
  const onMove = (e) => { if (!drag) return; state.az = drag.az - (e.clientX - drag.x) * .006; state.el = Math.max(-.05, Math.min(1.25, drag.el + (e.clientY - drag.y) * .005)); userAt = performance.now(); };
  const onUp = () => { drag = null; };
  const onWheel = (e) => { if (opts.noZoom) return; e.preventDefault(); state.dist = Math.max(3, Math.min(18, state.dist * (1 + e.deltaY * .0012))); userAt = performance.now(); };
  if (!opts.noInput) { canvas.addEventListener('pointerdown', onDown); addEventListener('pointermove', onMove); addEventListener('pointerup', onUp); canvas.addEventListener('wheel', onWheel, { passive: false }); canvas.addEventListener('dblclick', () => api.reset()); }
  const cur = { az: state.az, el: state.el, dist: state.dist, tgt: [...state.tgt] };

  /* ---------- labels ---------- */
  const labelEls = opts.labels ? STAGE_FOCUS.map((f, i) => { const d = document.createElement('div'); d.className = 'lbl3d'; d.innerHTML = `<b>${i}</b>${['Test source', 'Settle + strain', 'Biosand filter', 'Disinfect', 'F / As cartridge', 'Covered storage'][i]}`; opts.labels.appendChild(d); return d; }) : [];
  const LABEL_Y = [1.55, 2.05, 3.25, 2.15, 1.65, 2.75];

  let raf = 0, lt = 0, alive = true;
  const bg = opts.bg ? hex(opts.bg) : null;
  function frame(t) {
    if (!alive) return;
    const dt = Math.min(.05, (t - (lt || t)) / 1000); lt = t;
    const dpr = Math.min(devicePixelRatio || 1, 1.75), w = canvas.clientWidth, h = canvas.clientHeight;
    if (!w || !h) { raf = requestAnimationFrame(frame); return; }
    if (canvas.width !== Math.round(w * dpr) || canvas.height !== Math.round(h * dpr)) { canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr); }
    gl.viewport(0, 0, canvas.width, canvas.height);
    // camera targets
    let tz = state, tgt = state.tgt, dist = state.dist, az = state.az, el = state.el;
    let introEye = null, introTgt = null;
    if (state.intro) {
      const k = Math.min(1, (t - state.intro) / 7200), e = 1 - Math.pow(1 - k, 3);
      const L = (a, b, q) => a + (b - a) * q;
      introEye = [L(0, .4, e), L(6.2, 4.2, e), L(27, 17.5, e)]; introTgt = [L(0, -.5, e), L(5.2, 2.6, e), L(-7, -1, e)];
      const dk = Math.min(1, Math.max(0, (k - .22) / .5)); const bounce = dk < 1 ? 1 - (1 - dk) * (1 - dk) * (1 - dk) + Math.sin(dk * Math.PI) * .06 : 1;
      state.drop = 15 * (1 - Math.min(1, bounce)); state.playing = dk >= 1;
      state.screenBr = Math.min(1, k * 4);
      if (k >= 1) { state.intro = null; state.az = .0486; state.el = .0862; state.dist = 18.59; state.tgt = [-.5, 2.6, -1]; Object.assign(cur, { az: state.az, el: state.el, dist: state.dist, tgt: [...state.tgt] }); }
    }
    if (state.focus >= 0) { const f = STAGE_FOCUS[state.focus]; tgt = [f[0], f[1], 0]; dist = f[2]; if (performance.now() - userAt > 2500) { az = -.32 + Math.sin(t / 3000) * .12; el = .22; } }
    else if (state.spin) { az = state.az = state.az + dt * .16; }
    else if (performance.now() - userAt > 4000 && !drag) { az = state.az + Math.sin(t / 4000) * .25; }
    const k = 1 - Math.pow(.0015, dt);
    cur.az += (az - cur.az) * k; cur.el += (el - cur.el) * k; cur.dist += (dist - cur.dist) * k; for (let i = 0; i < 3; i++) cur.tgt[i] += (tgt[i] - cur.tgt[i]) * k;
    cur.shift = (cur.shift || 0) + ((state.shift || 0) - (cur.shift || 0)) * k;
    let eye = [cur.tgt[0] + cur.dist * Math.sin(cur.az) * Math.cos(cur.el), cur.tgt[1] + cur.dist * Math.sin(cur.el), cur.tgt[2] + cur.dist * Math.cos(cur.az) * Math.cos(cur.el)];
    let look = cur.tgt;
    if (introEye) { eye = introEye; look = introTgt; }
    const P = M4.persp(opts.fov || .62, w / h, .1, 120); P[8] = -cur.shift; const V = M4.look(eye, look, [0, 1, 0]);
    // dynamic objects
    state.sed = Math.min(.16, state.sed);
    sed.m = M4.trs([X.bucket, .04, 0], [0, 0, 0], [1, Math.max(.02, state.sed), 1]);
    const lvl = Math.max(.03, state.tank / 100 * 1.95); twater.m = M4.trs([X.tank, .03, 0], [0, 0, 0], [1, lvl, 1]);
    const cart = SOURCES[state.source]?.cart;
    cartF.vis = cart === 'F'; cartAs.vis = cart === 'As'; bypass.vis = !cart;
    // particles
    if (state.playing) {
      const src = SOURCES[state.source];
      const rates = { water: 70, mud: (src.turb > 20 || state.muddy) ? (state.muddy ? 60 : 160) : 700, germ: 420, F: cart === 'F' ? 300 : 0, As: cart === 'As' ? 300 : 0 };
      for (const [ty, ms] of Object.entries(rates)) if (ms && (!last[ty] || t - last[ty] > ms)) { last[ty] = t; spawn(ty); }
      for (const p of parts) {
        if (!p.done) { p.d += p.sp * dt * (state.clog && p.d > 5 && p.d < 9 ? .35 : 1); if (p.d >= p.len) { p.d = p.len; p.done = true; if (p.type === 'mud') state.sed += .0012; } }
        else p.life += dt;
      }
      for (let i = parts.length - 1; i >= 0; i--) { const p = parts[i], fade = p.type === 'mud' ? 5 : p.type === 'water' ? .25 : 2; if (p.done && p.life > fade + 1) parts.splice(i, 1); }
    }
    let n = 0;
    if (state.view === 'cut') for (const p of parts) {
      const [x, y, z] = posAt(p); parr.set([x, y, z], n * 3);
      const fade = p.type === 'mud' ? 5 : p.type === 'water' ? .25 : 2;
      const al = p.done ? Math.max(0, 1 - Math.max(0, p.life - fade)) : 1;
      let c = p.col; if (p.type === 'germ' && p.done && p.pts[p.pts.length - 1][0] > X.drum + 1) c = [.5, .52, .55, 1];
      const dimF = state.focus >= 0 ? .8 : 1;
      carr.set([c[0], c[1], c[2], c[3] * al * dimF], n * 4); n++;
    }
    // draw
    if (bg) gl.clearColor(bg[0], bg[1], bg[2], 1); else gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    gl.enable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);
    gl.useProgram(mp);
    gl.uniformMatrix4fv(U.P, false, P); gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.eye, eye);
    gl.uniform3fv(U.fogc, opts.fogc ? hex(opts.fogc) : (bg || [.07, .08, .09])); gl.uniform1f(U.fog, opts.fog ?? 9); gl.uniform3fv(U.rimc, opts.rimc || (LT ? [.49, .23, .93] : [.13, .83, .93])); gl.uniform3fv(U.glowc, opts.glowc || (LT ? [.49, .23, .93] : [.66, .33, .97]));
    const pl = gl.getAttribLocation(mp, 'p'), nl = gl.getAttribLocation(mp, 'n');
    const draw = (o) => {
      if (!o.vis) return;
      const foc = state.focus;
      const dim = o.hall ? (foc < 0 ? 1 : .55) : foc < 0 || o.step === foc || o.step === -2 && foc === 4 ? 1 : o.step === -1 ? .55 : .38;
      const glow = foc >= 0 && o.step === foc && !o.glass ? .18 + .1 * Math.sin(lt / 300) : 0;
      let a = o.a; if (state.view === 'full' && o.glass) a = .96;
      gl.uniform3fv(U.off, o.hall ? [0, 0, 0] : [0, state.drop, 0]); gl.uniform1f(U.emis, o.emis); gl.uniformMatrix4fv(U.Mo, false, o.m); gl.uniform3fv(U.col, o.col); gl.uniform1f(U.a, a); gl.uniform1f(U.fres, state.view === 'full' ? 0 : o.fres); gl.uniform1f(U.dim, dim); gl.uniform1f(U.glow, glow);
      gl.bindBuffer(gl.ARRAY_BUFFER, o.g.p); gl.enableVertexAttribArray(pl); gl.vertexAttribPointer(pl, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, o.g.n); gl.enableVertexAttribArray(nl); gl.vertexAttribPointer(nl, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, o.g.i); gl.drawElements(gl.TRIANGLES, o.g.count, gl.UNSIGNED_SHORT, 0);
    };
    gl.depthMask(true); objs.filter(o => !o.tr && !(state.view === 'full' && o.glass)).forEach(draw);
    if (screens.length) {
      gl.useProgram(sp); gl.uniformMatrix4fv(SU.P, false, P); gl.uniformMatrix4fv(SU.V, false, V); gl.uniform1f(SU.br, (state.screenBr ?? 1) * (state.intro ? 1 : (state.screenDim ?? 1)));
      const spl = gl.getAttribLocation(sp, 'p'), sul = gl.getAttribLocation(sp, 'uv');
      screens.forEach(sc => { gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, sc.tex); gl.uniform1i(SU.tex, 0); gl.uniformMatrix4fv(SU.Mo, false, sc.m);
        gl.bindBuffer(gl.ARRAY_BUFFER, screens.quad.p); gl.enableVertexAttribArray(spl); gl.vertexAttribPointer(spl, 3, gl.FLOAT, false, 0, 0);
        gl.bindBuffer(gl.ARRAY_BUFFER, screens.quad.uv); gl.enableVertexAttribArray(sul); gl.vertexAttribPointer(sul, 2, gl.FLOAT, false, 0, 0);
        gl.drawArrays(gl.TRIANGLES, 0, 6); });
      gl.disableVertexAttribArray(sul);
      gl.useProgram(mp); gl.uniformMatrix4fv(U.P, false, P); gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.eye, eye);
    }
    // particles
    if (n) {
      gl.useProgram(pp); gl.uniformMatrix4fv(PU.P, false, P); gl.uniformMatrix4fv(PU.V, false, V); gl.uniform1f(PU.sc, canvas.height * .055); gl.uniform3fv(PU.off, [0, state.drop, 0]);
      const ppl = gl.getAttribLocation(pp, 'p'), pcl = gl.getAttribLocation(pp, 'c');
      gl.bindBuffer(gl.ARRAY_BUFFER, pbuf); gl.bufferData(gl.ARRAY_BUFFER, parr.subarray(0, n * 3), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(ppl); gl.vertexAttribPointer(ppl, 3, gl.FLOAT, false, 0, 0);
      gl.bindBuffer(gl.ARRAY_BUFFER, cbuf); gl.bufferData(gl.ARRAY_BUFFER, carr.subarray(0, n * 4), gl.DYNAMIC_DRAW); gl.enableVertexAttribArray(pcl); gl.vertexAttribPointer(pcl, 4, gl.FLOAT, false, 0, 0);
      gl.depthMask(false); if (!LT) gl.blendFunc(gl.SRC_ALPHA, gl.ONE); gl.drawArrays(gl.POINTS, 0, n); gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA); gl.disableVertexAttribArray(pcl);
      gl.useProgram(mp); gl.uniformMatrix4fv(U.P, false, P); gl.uniformMatrix4fv(U.V, false, V); gl.uniform3fv(U.eye, eye);
    }
    // transparent, back to front
    gl.depthMask(false);
    const tr = objs.filter(o => o.tr || (state.view === 'full' && o.glass));
    tr.forEach(o => { const d = sub([o.m[12], o.m[13], o.m[14]], eye); o.dd = dot(d, d) - (o.glass ? 0 : .01); });
    tr.sort((a, b) => b.dd - a.dd).forEach(draw);
    gl.depthMask(true);
    // labels
    if (labelEls.length) {
      const PV = M4.mul(P, V);
      labelEls.forEach((el, i) => {
        const wp = [STAGE_FOCUS[i][0], LABEL_Y[i] + state.drop, 0, 1];
        const c = [0, 0, 0, 0]; for (let r = 0; r < 4; r++) c[r] = PV[r] * wp[0] + PV[4 + r] * wp[1] + PV[8 + r] * wp[2] + PV[12 + r];
        const vis = c[3] > 0; const x = (c[0] / c[3] * .5 + .5) * w, y = (1 - (c[1] / c[3] * .5 + .5)) * h;
        el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`;
        el.style.opacity = !vis || state.intro ? 0 : state.focus < 0 ? 1 : state.focus === i ? 1 : .25;
        el.classList.toggle('on', state.focus === i);
        el.classList.toggle('off', i === 4 && !cart);
      });
    }
    raf = requestAnimationFrame(frame);
  }
  raf = requestAnimationFrame(frame);
  const api = {
    state,
    reset() { state.az = -.18; state.el = .3; state.dist = 11.5; state.tgt = [-.55, 1.15, 0]; userAt = 0; },
    focus(i) { state.focus = i; userAt = 0; },
    startIntro() { state.intro = performance.now(); state.drop = 15; state.focus = -1; state.spin = false; state.playing = false; parts.length = 0; state.sed = 0; state.screenBr = 0; },
    clearSed() { state.sed = 0; parts.length = 0; },
    destroy() { alive = false; cancelAnimationFrame(raf); removeEventListener('pointermove', onMove); removeEventListener('pointerup', onUp); labelEls.forEach(e => e.remove()); const ext = gl.getExtension('WEBGL_lose_context'); ext && ext.loseContext(); },
  };
  return api;
}
