// ================= TESOROS PERDIDOS EN 60 · EL ORO ESCONDIDO EN EL LAGO TOPLITZ (ESCENARIO, tanda 60 n.º 3) =================
// 8 beats distintos, detalle en 3 capas, personaje cabeza grande en movimiento continuo,
// medidor visible que avanza por fases y movimiento que rellena los silencios (sin lageeos).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
const PAL = {"bg": 10471656, "cielo": ["#2a4a7e", "#7fb0d8", "#ffe9c0"], "capa": "montanas", "capaColor": 3828298, "suelo": 2775678, "manchas": ["#1f4a6e", "#35709e", "#4a8ab8"], "a": 16765503, "b": 3065014, "c": 15889966};
const ESTILO = 'ESCENARIO';
const BG = 'exterior';
const BEATS = [{"t": "ORO\nESCONDIDO", "e": "BAJO EL LAGO", "hero": "tesoro", "m": 0.1}, {"t": "1945", "e": "CAJAS AL AGUA", "hero": "camion", "m": 0.25}, {"t": "100\nMETROS", "e": "FONDO OSCURO", "hero": "lago", "m": 0.45}, {"t": "TRONCOS\nTRAMPA", "e": "BUZOS EN PELIGRO", "hero": "troncos", "m": 0.6}, {"t": "BILLETES\nFALSOS", "e": "PRUEBAS REALES", "hero": "billete", "m": 0.7}, {"t": "SIN\nORO", "e": "MAPAS QUE MIENTEN", "hero": "robot", "m": 0.85}, {"t": "¿SIGUE\nABAJO?", "e": "NADIE LO SABE", "hero": "signo", "m": 0.95}, {"t": "EL LAGO\nCALLA", "e": "¿Y CANADÁ?", "hero": "lago", "m": 1.0}];
scene.background = new THREE.Color(PAL.bg);
scene.fog = new THREE.Fog(PAL.bg, 60, 240);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x33404e, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(12, 30, 16); scene.add(luz);
const AMB = [];
function caja(padre, w, h, d, color, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color)); m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m; }
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bola(padre, r, color, x, y, z) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bolaBasica(padre, r, color, x, y, z, op = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op })); m.position.set(x, y, z); padre.add(m); return m; }
function cono(padre, r, h, color, x, y, z, seg = 14) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function anilloM(padre, r, tube, color, x, y, z, arco) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 36, arco || Math.PI * 2), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) { const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })); m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m; }
function planoTexto(txt, w, { size = 200, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n'); const cw = 1024; let fs = size;
  { const mc = lienzo(8, 8).getContext('2d'); mc.font = '900 ' + fs + 'px Arial, sans-serif'; let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width); if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max); }
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 30); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => { const y = 18 + lh * (i + 0.5); if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.9)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); } x.fillStyle = color; x.fillText(ln, cw / 2, y); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
const popK = (k, d = 0, dur = 0.35) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.35) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.16 * Math.sin(p * Math.PI))); };
function guia(padre, x1, y1, z1, x2, y2, z2, color) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1, L = Math.hypot(dx, dy, dz) || 0.001;
  const m = cil(padre, 0.045, 0.045, L, color || PAL.b, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L)); return m;
}
const css = n => '#' + n.toString(16).padStart(6, '0');

// ================= FONDO EN 3 CAPAS =================
const entorno = new THREE.Group(); scene.add(entorno);
if (BG === 'exterior') {
  FND.cielo(scene, { arriba: PAL.cielo[0], medio: PAL.cielo[1], abajo: PAL.cielo[2], nubes: 26, semilla: 205 });
  FND.capaLejana(scene, { tema: PAL.capa, color: PAL.capaColor, ancho: 360, alto: 64, y: 17, z: -95, semilla: 205 + 1 });
  FND.suelo(scene, { color: PAL.suelo, manchas: PAL.manchas, radio: 85, x: 0, z: -28, y: -0.02, rep: 11, semilla: 205 + 2 });
  bola(entorno, 3.1, 0xffd23f, -25, 20, -58);
  const halo = bola(entorno, 4.9, 0xffe98a, -25, 20, -59); halo.material.transparent = true; halo.material.opacity = 0.35;
  const nubesMov = [];
  const rngN = rngSemilla(205 + 3);
  for (let i = 0; i < 9; i++) { const n = FND.prop('nube', {}); n.position.set(entre(rngN, -34, 34), entre(rngN, 14, 24), entre(rngN, -52, -30)); n.scale.setScalar(entre(rngN, 1.1, 2.2)); entorno.add(n); nubesMov.push({ n, bx: n.position.x, v: entre(rngN, 0.25, 0.6) }); }
  AMB.push(t => { for (const o of nubesMov) o.n.position.x = o.bx + Math.sin(t * 0.07 + o.bx) * 2.2 + (t * o.v % 8); });
  const tipos = ["arbol", "roca", "arbusto", "arbol", "tronco", "hongo"];
  const rngP = rngSemilla(205 + 4);
  for (let i = 0; i < 26; i++) {
    const tipo = tipos[i % tipos.length];
    let px = entre(rngP, -26, 26); if (Math.abs(px) < 8) px += (px < 0 ? -9 : 9);
    const pz = entre(rngP, -36, -9);
    const p = FND.prop(tipo, { semilla: 205 + i * 7, h: entre(rngP, 4.5, 7.5), r: entre(rngP, 0.8, 1.6), color: [PAL.a, PAL.b, PAL.c][i % 3] });
    p.position.set(px, 0, pz); p.rotation.y = entre(rngP, -0.5, 0.5); entorno.add(p);
  }
  // franja de agua / camino en el medio (capa media que se mueve)
  const franja = caja(entorno, 90, 0.22, 5.5, PAL.a, 0, 0.08, -19);
  franja.material.transparent = true; franja.material.opacity = 0.55;
  const brillos = [];
  for (let i = 0; i < 14; i++) { const b = caja(entorno, entre(rngP, 1.2, 2.6), 0.1, 0.35, 0xffffff, entre(rngP, -30, 30), 0.24, -19 + entre(rngP, -2, 2)); b.material.transparent = true; b.material.opacity = 0.5; brillos.push({ b, bx: b.position.x, f: rngP() * 6.28 }); }
  AMB.push(t => { for (const o of brillos) { o.b.position.x = o.bx + Math.sin(t * 0.8 + o.f) * 1.4; o.b.material.opacity = 0.3 + 0.3 * (0.5 + 0.5 * Math.sin(t * 2.2 + o.f)); } });
  FND.particulas(scene, { n: 70, color: 0xfff2b0, size: 0.42, centro: [0, 7, -14], dims: [42, 13, 24], vel: 0.32, opacidad: 0.5, semilla: 205 + 5 });
  FND.pasto(scene, { n: 220, cx: 0, cz: -16, rx: 34, rz: 19, semilla: 305 });
  FND.floresCampo(scene, { n: 55, cx: 0, cz: -16, rx: 32, rz: 18, semilla: 315 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
} else {
  // interior / motion: pared texturizada + laterales + suelo con rejilla + tiras de luz
  const c = lienzo(512, 512), x = c.getContext('2d');
  x.fillStyle = PAL.pared; x.fillRect(0, 0, 512, 512);
  const rngW = rngSemilla(205);
  for (let i = 0; i < 900; i++) { x.fillStyle = rngW() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.18)'; x.fillRect(rngW() * 512, rngW() * 512, 2.4, 2.4); }
  x.strokeStyle = 'rgba(255,255,255,0.13)'; x.lineWidth = 3;
  for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 512); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(512, i * 64); x.stroke(); }
  x.strokeStyle = css(PAL.a); x.globalAlpha = 0.28; x.lineWidth = 7;
  for (let i = -4; i < 9; i++) { x.beginPath(); x.moveTo(i * 96, 512); x.lineTo(i * 96 + 180, 0); x.stroke(); }
  x.globalAlpha = 1;
  const texP = new THREE.CanvasTexture(c); texP.colorSpace = THREE.SRGBColorSpace; texP.wrapS = texP.wrapT = THREE.RepeatWrapping; texP.repeat.set(3, 2);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(42, 30), new THREE.MeshToonMaterial({ map: texP, gradientMap: gradMap }));
  pared.position.set(0, 13, -15); entorno.add(pared);
  for (const sx of [-1, 1]) { const lat = new THREE.Mesh(new THREE.PlaneGeometry(36, 30), TOON(PAL.bg)); lat.position.set(sx * 16.5, 13, -2); lat.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; entorno.add(lat); }
  const cf = lienzo(256, 256), xf = cf.getContext('2d');
  xf.fillStyle = PAL.suelo; xf.fillRect(0, 0, 256, 256);
  xf.strokeStyle = 'rgba(255,255,255,0.16)'; xf.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { xf.beginPath(); xf.moveTo(i * 64, 0); xf.lineTo(i * 64, 256); xf.stroke(); xf.beginPath(); xf.moveTo(0, i * 64); xf.lineTo(256, i * 64); xf.stroke(); }
  const texF = new THREE.CanvasTexture(cf); texF.colorSpace = THREE.SRGBColorSpace; texF.wrapS = texF.wrapT = THREE.RepeatWrapping; texF.repeat.set(7, 7);
  const sueloM = new THREE.Mesh(new THREE.PlaneGeometry(40, 36), new THREE.MeshToonMaterial({ map: texF, gradientMap: gradMap }));
  sueloM.rotation.x = -Math.PI / 2; sueloM.position.set(0, 0, 0); entorno.add(sueloM);
  const tiras = [];
  for (const [tx, col] of [[-12, PAL.a], [-8, PAL.b], [8, PAL.c], [12, PAL.a]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 24, 0.12), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 }));
    m.position.set(tx, 12.5, -14.7); entorno.add(m); tiras.push(m);
  }
  AMB.push(t => tiras.forEach((m, i) => { m.material.opacity = 0.45 + 0.3 * Math.sin(t * 2 + i * 1.7); }));
  // props laterales colgantes (capa frente, sin tapar el centro)
  const rngS = rngSemilla(205 + 6);
  for (let i = 0; i < 16; i++) {
    const sx = i % 2 ? 1 : -1, px = sx * entre(rngS, 7.5, 12.5), py = entre(rngS, 2, 15), pz = entre(rngS, -11, -4);
    const m = i % 3 === 0 ? bola(entorno, entre(rngS, 0.35, 0.7), [PAL.a, PAL.b, PAL.c][i % 3], px, py, pz)
      : caja(entorno, entre(rngS, 0.7, 1.3), entre(rngS, 0.7, 1.3), 0.7, [PAL.a, PAL.b, PAL.c][i % 3], px, py, pz, rngS());
    const by = py, f = rngS() * 6.28;
    AMB.push(t => { m.position.y = by + Math.sin(t * 1.1 + f) * 0.35; m.rotation.y = t * 0.35 + f; });
  }
  FND.particulas(scene, { n: 60, color: PAL.c, size: 0.42, centro: [0, 7, -7], dims: [28, 13, 12], vel: 0.3, opacidad: 0.5, semilla: 205 + 7 });
  FND.particulas(scene, { n: 34, color: PAL.b, size: 0.34, centro: [0, 5, -5], dims: [24, 10, 9], vel: 0.24, opacidad: 0.45, semilla: 205 + 8 });
}

// ================= HÉROES POR BEAT (una pieza protagonista) =================
function crearHero(kind) {
  const g = new THREE.Group(); const spin = [], pulse = [], osc = [];
  const A = PAL.a, B = PAL.b, C = PAL.c, OSC = 0x2a3444, CREMA = 0xf7f1de;
  const ruedaG = (x, y, z, r) => { const w = new THREE.Group(); w.position.set(x, y, z); const t = cil(w, r, r, 0.32, 0x2e2a26, 0, 0, 0, 18); t.rotation.x = Math.PI / 2; const hub = cil(w, r * 0.42, r * 0.42, 0.4, 0x9aa0a6, 0, 0, 0, 12); hub.rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) { const s = caja(w, r * 1.7, r * 0.2, 0.36, B, 0, 0, 0); s.rotation.z = i * Math.PI / 4; } g.add(w); spin.push(w); return w; };
  switch (kind) {
    case 'coche': caja(g, 5.2, 1.25, 2.3, A, 0, -0.7, 0); caja(g, 2.7, 1.15, 2.1, C, -0.3, 0.45, 0); caja(g, 2.2, 0.8, 2.16, 0xbfe3f2, -0.3, 0.5, 0); caja(g, 5.4, 0.35, 2.4, OSC, 0, -1.5, 0); ruedaG(-1.7, -1.75, 1.05, 0.72); ruedaG(1.7, -1.75, 1.05, 0.72); bola(g, 0.24, B, 2.65, -0.65, 0.75); bola(g, 0.24, B, 2.65, -0.65, -0.75); caja(g, 1.5, 0.22, 0.5, B, 0.9, 1.25, 0); break;
    case 'camion': caja(g, 3.4, 2.4, 2.2, CREMA, -1.1, 0.1, 0); caja(g, 1.7, 1.6, 2.1, A, 1.65, -0.3, 0); caja(g, 0.9, 0.8, 2.16, 0xbfe3f2, 1.85, 0.15, 0); caja(g, 5.6, 0.35, 2.3, OSC, 0, -1.35, 0); ruedaG(-1.9, -1.8, 1.05, 0.66); ruedaG(1.8, -1.8, 1.05, 0.66); caja(g, 1.1, 1.1, 0.2, B, -1.1, 0.25, 1.16); break;
    case 'tren': caja(g, 6.2, 1.9, 2.2, A, 0, 0.15, 0); caja(g, 6.4, 0.4, 2.4, OSC, 0, -1.05, 0); for (let i = 0; i < 5; i++) caja(g, 0.85, 0.85, 0.15, 0xffe9a8, -2.4 + i * 1.2, 0.45, 1.14); caja(g, 6.2, 0.35, 2.3, B, 0, 1.3, 0); ruedaG(-2.2, -1.6, 1.0, 0.55); ruedaG(0, -1.6, 1.0, 0.55); ruedaG(2.2, -1.6, 1.0, 0.55); bolaBasica(g, 0.3, 0xffe9a8, 3.2, 0.2, 0.6); caja(g, 7.4, 0.16, 0.3, 0x8a939c, 0, -2.25, 1.0); caja(g, 7.4, 0.16, 0.3, 0x8a939c, 0, -2.25, -0.6); break;
    case 'bateria': caja(g, 4.6, 2.6, 1.6, 0x3d5268, 0, 0, 0); for (let i = 0; i < 4; i++) { const cel = caja(g, 0.9, 1.9, 0.3, i % 2 ? A : B, -1.65 + i * 1.1, 0, 0.9); pulse.push(cel); } caja(g, 0.7, 0.5, 0.7, B, -1.4, 1.55, 0); caja(g, 0.7, 0.5, 0.7, C, 1.4, 1.55, 0); break;
    case 'inversor': caja(g, 3.6, 3.2, 1.5, 0x3d5268, 0, 0, 0); for (let i = 0; i < 5; i++) caja(g, 3.0, 0.32, 0.25, A, 0, -1.2 + i * 0.6, 0.85); for (let i = 0; i < 6; i++) { const p = bolaBasica(g, 0.17, B, -1.5 + i * 0.6, 1.95, 0.4); pulse.push(p); } break;
    case 'bobina': case 'rotor': case 'motor': {
      const an = anilloM(g, 2.0, 0.55, kind === 'motor' ? OSC : 0xb87333, 0, 0, 0);
      for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const b = caja(g, 0.55, 0.85, 0.9, i % 2 ? 0xd98a4a : 0xb87333, Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0); b.rotation.z = a + Math.PI / 2; }
      const rot = new THREE.Group(); g.add(rot); spin.push(rot);
      cil(rot, 0.55, 0.55, 1.5, 0x9aa0a6, 0, 0, 0, 14).rotation.x = Math.PI / 2;
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; const im = caja(rot, 0.6, 1.05, 0.8, i % 2 ? C : A, Math.cos(a) * 1.05, Math.sin(a) * 1.05, 0); im.rotation.z = a + Math.PI / 2; }
      if (kind === 'motor') { caja(g, 1.4, 0.8, 1.2, B, 0, 2.85, 0); caja(g, 3.4, 0.5, 2.0, OSC, 0, -2.8, 0); }
      break; }
    case 'rueda': ruedaG(0, 0, 0, 2.1); anilloM(g, 2.75, 0.14, A, 0, 0, -0.4); break;
    case 'rayo': { const pts = [[0.5, 2.4], [-0.7, 0.2], [0.15, 0.2], [-0.5, -2.4], [0.9, 0.55], [0.05, 0.55]]; for (let i = 0; i < pts.length - 1; i++) guia(g, pts[i][0], pts[i][1], 0, pts[i + 1][0], pts[i + 1][1], 0, B).scale.x = 3.2; const halo = bolaBasica(g, 1.5, B, 0, 0, -0.7, 0.22); pulse.push(halo); break; }
    case 'claqueta': { const base = caja(g, 4.6, 3.0, 0.35, OSC, 0, -0.5, 0); for (let i = 0; i < 4; i++) caja(g, 4.0, 0.14, 0.12, CREMA, 0, -1.5 + i * 0.65, 0.24); const tapa = new THREE.Group(); tapa.position.set(-2.3, 1.15, 0); g.add(tapa); caja(tapa, 4.6, 0.75, 0.35, OSC, 2.3, 0.35, 0); for (let i = 0; i < 5; i++) { const s = caja(tapa, 0.55, 0.78, 0.4, i % 2 ? CREMA : A, 0.5 + i * 0.92, 0.35, 0); s.rotation.z = 0.35; } osc.push(tapa); break; }
    case 'camara': caja(g, 3.4, 2.2, 1.8, OSC, -0.4, 0, 0); const lente = cil(g, 0.85, 1.05, 1.5, A, 1.9, 0, 0, 18); lente.rotation.z = Math.PI / 2; const ojo = cil(g, 0.6, 0.6, 0.25, 0x8fd8ff, 2.7, 0, 0, 18); ojo.rotation.z = Math.PI / 2; const carrete = new THREE.Group(); carrete.position.set(-1.2, 1.85, 0); g.add(carrete); cil(carrete, 0.95, 0.95, 0.3, B, 0, 0, 0, 20).rotation.x = Math.PI / 2; for (let i = 0; i < 4; i++) bola(carrete, 0.22, OSC, Math.cos(i * 1.57) * 0.55, Math.sin(i * 1.57) * 0.55, 0.2); spin.push(carrete); const rec = bolaBasica(g, 0.2, 0xff3b30, -1.7, 0.8, 0.95); pulse.push(rec); break;
    case 'ciudad': { const rng = rngSemilla(41); for (let i = 0; i < 7; i++) { const h = 2 + rng() * 3.4; caja(g, 0.95, h, 1.2, [OSC, A, C][i % 3], -3 + i, h / 2 - 2.2, (i % 2) * -0.7); for (let j = 0; j < 4; j++) caja(g, 0.2, 0.28, 0.1, 0xffe9a8, -3 + i + (rng() - 0.5) * 0.5, -1.6 + rng() * h * 0.8, 0.65 + (i % 2) * -0.7); } bola(g, 0.65, CREMA, 2.9, 2.6, -0.8); break; }
    case 'papel': caja(g, 3.0, 4.0, 0.16, CREMA, 0, 0, 0).rotation.z = -0.06; for (let i = 0; i < 7; i++) caja(g, 2.3 - (i % 3) * 0.4, 0.13, 0.1, 0x8a97a8, -0.15, 1.45 - i * 0.48, 0.14); caja(g, 1.4, 0.4, 0.12, A, 0, 1.85, 0.14); const lap = cil(g, 0.14, 0.14, 2.6, B, 2.1, -0.4, 0.4, 8); lap.rotation.z = 0.7; cono(g, 0.15, 0.5, OSC, 1.25, -1.55, 0.4, 8).rotation.z = 0.7 + Math.PI; break;
    case 'reloj': case 'contador': { const cara = cil(g, 2.1, 2.1, 0.35, CREMA, 0, 0, 0, 28); cara.rotation.x = Math.PI / 2; anilloM(g, 2.1, 0.2, A, 0, 0, 0.1); for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; const tk = caja(g, 0.14, i % 3 === 0 ? 0.5 : 0.3, 0.1, OSC, Math.sin(a) * 1.7, Math.cos(a) * 1.7, 0.24); tk.rotation.z = -a; } const man = new THREE.Group(); man.position.z = 0.3; g.add(man); caja(man, 0.17, 1.85, 0.1, C, 0, 0.85, 0); spin.push(man); caja(g, 0.2, 1.15, 0.12, OSC, 0, 0.5, 0.26); bola(g, 0.24, C, 0, 0, 0.34); break; }
    case 'alarma': bola(g, 1.7, C, 0, -0.2, 0).scale.y = 0.9; bola(g, 0.55, B, -1.55, 1.35, 0); bola(g, 0.55, B, 1.55, 1.35, 0); caja(g, 0.25, 0.9, 0.25, OSC, -1.2, -1.95, 0).rotation.z = 0.4; caja(g, 0.25, 0.9, 0.25, OSC, 1.2, -1.95, 0).rotation.z = -0.4; const cara2 = cil(g, 1.25, 1.25, 0.3, CREMA, 0, -0.2, 1.25, 24); cara2.rotation.x = Math.PI / 2; caja(g, 0.14, 0.95, 0.1, OSC, 0.3, 0.1, 1.45).rotation.z = -0.7; break;
    case 'ojo': bola(g, 1.9, CREMA, 0, 0, 0).scale.set(1.25, 0.85, 0.7); bola(g, 0.85, A, 0, 0, 1.15); bola(g, 0.42, OSC, 0, 0, 1.75); bolaBasica(g, 0.18, 0xffffff, 0.3, 0.35, 2.05); anilloM(g, 2.7, 0.12, B, 0, 0, -0.5); break;
    case 'cartucho': caja(g, 3.2, 3.6, 0.55, 0x8a939c, 0, 0, 0); caja(g, 2.5, 2.2, 0.2, A, 0, 0.35, 0.36); caja(g, 1.8, 0.5, 0.22, B, 0, 1.15, 0.38); bola(g, 0.5, C, 0, 0.15, 0.5).scale.z = 0.4; for (let i = 0; i < 5; i++) caja(g, 0.32, 0.7, 0.2, OSC, -1.1 + i * 0.55, -1.95, 0.2); caja(g, 3.2, 0.4, 0.6, OSC, 0, 1.95, 0); break;
    case 'cajas': { const pos = [[-1.5, -1.2, 0, 2.2], [1.3, -1.35, 0.3, 1.9], [-0.4, 0.85, 0.1, 2.0], [1.7, 0.55, -0.5, 1.5]]; pos.forEach((p, i) => { const b = caja(g, p[3], p[3] * 0.85, p[3] * 0.8, [0xb5854d, 0xa06a38, 0xc49a5e, 0x9a7a4a][i], p[0], p[1], p[2], (i - 1.5) * 0.14); caja(g, p[3] * 1.02, 0.22, p[3] * 0.82, OSC, p[0], p[1] + p[3] * 0.42, p[2], (i - 1.5) * 0.14); }); break; }
    case 'excavadora': caja(g, 3.6, 0.8, 2.0, OSC, -0.6, -1.9, 0); ruedaG(-1.9, -1.95, 1.0, 0.55); ruedaG(0.7, -1.95, 1.0, 0.55); caja(g, 2.0, 1.5, 1.8, B, -1.2, -0.75, 0); caja(g, 1.1, 1.0, 1.7, 0xbfe3f2, -1.5, 0.45, 0); const brazo = new THREE.Group(); brazo.position.set(0.2, -0.4, 0); g.add(brazo); caja(brazo, 3.2, 0.55, 0.6, B, 1.5, 0.9, 0).rotation.z = 0.5; caja(brazo, 2.2, 0.45, 0.55, B, 3.1, 0.35, 0).rotation.z = -0.85; caja(brazo, 1.1, 0.9, 1.2, OSC, 3.7, -0.85, 0).rotation.z = 0.4; osc.push(brazo); break;
    case 'cemento': caja(g, 5.4, 1.1, 2.6, 0x9aa0a6, 0, -1.6, 0); caja(g, 4.4, 0.9, 2.2, 0xb8bec6, 0, -0.65, 0); for (let i = 0; i < 6; i++) caja(g, 0.14, 0.8, 0.14, OSC, -2.2 + i * 0.88, -0.1, 1.05).rotation.z = (i % 2 ? 0.3 : -0.25); const cart = caja(g, 1.6, 1.9, 0.4, A, 0, 1.15, 0.4); cart.rotation.z = 0.28; break;
    case 'signo': { const t = planoTexto('?', 3.4, { size: 380, color: css(B) }); t.position.set(0, 0.3, 0); g.add(t); pulse.push(t); anilloM(g, 2.5, 0.13, A, 0, 0, -0.6); break; }
    case 'pala': { const mango = cil(g, 0.13, 0.13, 3.6, 0x9a6a3a, 0.7, 0.7, 0, 8); mango.rotation.z = 0.6; caja(g, 1.5, 1.7, 0.18, 0x9aa0a6, -0.85, -1.55, 0).rotation.z = 0.6; bola(g, 0.85, 0xd9b26a, -1.3, -2.3, 0.5).scale.y = 0.5; bola(g, 0.6, 0xc9a45c, 0.2, -2.45, 0.7).scale.y = 0.5; break; }
    case 'onda': for (let i = 0; i < 13; i++) { const h = 0.5 + Math.abs(Math.sin(i * 0.75)) * 3.2; const b = caja(g, 0.34, h, 0.4, [A, B, C][i % 3], -3 + i * 0.5, 0, 0); pulse.push(b); } caja(g, 6.8, 0.14, 0.3, CREMA, 0, -2.15, 0); break;
    case 'disco': { const d = new THREE.Group(); g.add(d); cil(d, 2.2, 2.2, 0.22, 0x1c1c24, 0, 0, 0, 36).rotation.x = Math.PI / 2; for (const r of [1.85, 1.45, 1.05]) anilloM(d, r, 0.045, 0x4a4a58, 0, 0, 0.14); cil(d, 0.72, 0.72, 0.3, A, 0, 0, 0.05, 24).rotation.x = Math.PI / 2; bola(d, 0.16, CREMA, 0, 0, 0.25); spin.push(d); break; }
    case 'cerebro': { const cols = [0xf28ba8, 0xf6a8bc, 0xe87a9a]; const rng = rngSemilla(53); for (let i = 0; i < 16; i++) { const a = rng() * 6.28, r = rng() * 1.5; bola(g, 0.55 + rng() * 0.45, cols[i % 3], Math.cos(a) * r * 1.25, Math.sin(a) * r * 0.8 + 0.2, (rng() - 0.5) * 0.9); } for (let i = 0; i < 5; i++) { const n = bolaBasica(g, 0.16, B, -1.6 + i * 0.8, 2.35 + Math.sin(i * 1.8) * 0.3, 0.5); pulse.push(n); } break; }
    case 'nota': { const mk = (x, y, s, col) => { const n = new THREE.Group(); n.position.set(x, y, 0); n.scale.setScalar(s); bola(n, 0.62, col, 0, 0, 0).scale.set(1.25, 0.85, 0.6); caja(n, 0.18, 2.4, 0.18, col, 0.68, 1.15, 0); caja(n, 0.85, 0.5, 0.16, col, 1.05, 2.2, 0).rotation.z = -0.35; g.add(n); pulse.push(n); }; mk(-1.5, -1.4, 1.15, A); mk(0.7, -0.9, 0.9, B); mk(2.0, 0.6, 0.65, C); break; }
    case 'escalera': for (let i = 0; i < 6; i++) caja(g, 1.15, 0.42 + i * 0.62, 1.4, [A, B, C][i % 3], -2.6 + i * 1.05, -2.1 + (0.42 + i * 0.62) / 2, 0); bola(g, 0.5, B, 2.7, 2.3, 0.4); break;
    case 'microfono': bola(g, 1.05, OSC, 0, 1.35, 0); anilloM(g, 1.05, 0.09, A, 0, 1.35, 0).rotation.x = 0.5; anilloM(g, 1.05, 0.09, B, 0, 1.35, 0).rotation.y = 0.6; cil(g, 0.3, 0.42, 2.4, C, 0, -0.9, 0, 12); caja(g, 1.6, 0.35, 1.2, OSC, 0, -2.25, 0); for (let i = 0; i < 3; i++) { const ar = anilloM(g, 1.5 + i * 0.55, 0.08, B, 0, 1.35, -0.5, Math.PI * 0.9); ar.rotation.z = -0.45; pulse.push(ar); } break;
    case 'espiral': case 'huracan': { const grp = new THREE.Group(); g.add(grp); spin.push(grp); for (let i = 0; i < 42; i++) { const a = i * 0.42, r = 0.35 + i * 0.062; bola(grp, 0.3 + i * 0.008, i % 3 ? CREMA : A, Math.cos(a) * r, Math.sin(a) * r * 0.72, (i % 5) * 0.09 - 0.2); } bola(g, 0.55, 0x8fd8ff, 0, 0, 0.5); anilloM(g, 0.8, 0.13, B, 0, 0, 0.45); break; }
    case 'sol': { bola(g, 1.65, B, 0, 0, 0); const halo = bolaBasica(g, 2.2, B, 0, 0, -0.6, 0.25); pulse.push(halo); const rayos = new THREE.Group(); g.add(rayos); spin.push(rayos); for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; const r = caja(rayos, 0.3, 1.05, 0.3, 0xf2a03d, Math.cos(a) * 2.45, Math.sin(a) * 2.45, 0); r.rotation.z = a + Math.PI / 2; } break; }
    case 'termometro': caja(g, 0.95, 4.3, 0.5, CREMA, 0, 0.35, 0); const merc = caja(g, 0.45, 2.9, 0.3, 0xd2483d, 0, -0.15, 0.32); pulse.push(merc); bola(g, 0.85, 0xd2483d, 0, -2.15, 0.1); for (let i = 0; i < 5; i++) caja(g, 0.55, 0.1, 0.12, OSC, 0.75, -1.2 + i * 0.85, 0.3); break;
    case 'planeta': bola(g, 1.95, A, 0, 0, 0); bola(g, 0.7, 0x3f9e4d, -0.8, 0.7, 1.55).scale.z = 0.45; bola(g, 0.55, 0x3f9e4d, 0.9, -0.5, 1.65).scale.z = 0.45; bola(g, 0.42, CREMA, 0.2, 1.45, 1.35).scale.z = 0.4; const orb = anilloM(g, 2.8, 0.09, B, 0, 0, 0); orb.rotation.x = 1.15; spin.push(orb); break;
    case 'viento': for (let r = 0; r < 4; r++) { const y = 1.6 - r * 1.05; for (let i = 0; i < 7; i++) { const b = caja(g, 0.75, 0.2, 0.25, [CREMA, A, B][(i + r) % 3], -2.9 + i * 0.95, y + Math.sin(i * 0.9 + r) * 0.22, 0); pulse.push(b); } cono(g, 0.42, 1.0, B, 3.35, y, 0).rotation.z = -Math.PI / 2; } break;
    case 'nube': case 'lluvia': { const cl = new THREE.Group(); cl.position.y = 1.15; g.add(cl); bola(cl, 1.35, CREMA, 0, 0, 0).scale.y = 0.62; bola(cl, 1.0, 0xe8eef4, -1.35, -0.2, 0.2).scale.y = 0.6; bola(cl, 1.1, 0xf2f7fb, 1.4, -0.15, -0.1).scale.y = 0.6; bola(cl, 0.8, CREMA, 0.3, 0.55, 0.2).scale.y = 0.65; if (kind === 'lluvia') for (let i = 0; i < 9; i++) { const d = bola(g, 0.15, 0x57b0e8, -2.2 + i * 0.55, -0.9 - (i % 3) * 0.55, 0.4); d.scale.y = 1.7; pulse.push(d); } else { const rayo = cono(g, 0.5, 1.9, B, 0.2, -1.35, 0.3, 6); rayo.rotation.x = Math.PI; pulse.push(rayo); } break; }
    case 'tesoro': caja(g, 3.8, 1.7, 2.2, 0x7a4a26, 0, -0.85, 0); const tapa = cil(g, 1.15, 1.15, 3.8, 0x9a6236, 0, 0.05, 0, 16); tapa.rotation.z = Math.PI / 2; tapa.scale.set(1, 1, 0.95); caja(g, 0.55, 2.5, 2.3, B, -1.3, -0.35, 0); caja(g, 0.55, 2.5, 2.3, B, 1.3, -0.35, 0); caja(g, 0.8, 0.95, 0.3, B, 0, -0.35, 1.2); bola(g, 0.22, OSC, 0, -0.35, 1.4); for (let i = 0; i < 8; i++) { const m = cil(g, 0.34, 0.34, 0.12, B, -1.8 + i * 0.52, -2.05 + (i % 2) * 0.16, 1.25, 14); m.rotation.x = Math.PI / 2; } break;
    case 'lago': { const agua = cil(g, 3.1, 3.4, 0.5, A, 0, -1.55, 0, 30); agua.scale.z = 0.62; for (let i = 0; i < 4; i++) { const an = anilloM(g, 0.8 + i * 0.65, 0.07, CREMA, 0, -1.25, 0.3); an.rotation.x = Math.PI / 2; an.scale.y = 0.62; pulse.push(an); } cono(g, 1.7, 3.4, 0x3a6a4a, -2.9, 0.4, -1.1, 7); cono(g, 2.1, 4.2, 0x2e5a3e, 2.9, 0.8, -1.3, 7); cono(g, 0.55, 1.1, CREMA, 2.9, 2.75, -1.3, 7); bola(g, 0.5, B, 0.6, -0.55, 0.8); break; }
    case 'troncos': for (let i = 0; i < 5; i++) { const t = cil(g, 0.42, 0.5, 4.6, [0x7a5230, 0x8a6238, 0x6a4526][i % 3], -1.9 + i * 0.95, -0.4 + (i % 2) * 0.75, (i % 3 - 1) * 0.45, 10); t.rotation.z = 1.15 + (i % 3) * 0.22; const copa = cil(g, 0.4, 0.4, 0.16, 0xd9bd7f, t.position.x + Math.sin(t.rotation.z) * 2.3, t.position.y + Math.cos(t.rotation.z) * 2.3, t.position.z, 10); copa.rotation.z = t.rotation.z; } break;
    case 'billete': { const b = caja(g, 4.8, 2.3, 0.16, 0x7ab87a, 0, 0, 0); b.rotation.z = -0.07; caja(g, 4.3, 1.85, 0.1, 0xa8d8a8, 0, 0, 0.12).rotation.z = -0.07; bola(g, 0.72, 0x4a7a4a, 0, 0, 0.24).scale.z = 0.35; for (const sx of [-1.9, 1.9]) bola(g, 0.4, B, sx, 0.55, 0.24).scale.z = 0.35; break; }
    case 'robot': caja(g, 2.2, 2.0, 1.5, 0x9aa0a6, 0, -0.5, 0); caja(g, 1.7, 1.4, 1.3, 0xb8bec6, 0, 1.35, 0); bolaBasica(g, 0.24, A, -0.42, 1.5, 0.7); bolaBasica(g, 0.24, A, 0.42, 1.5, 0.7); caja(g, 0.8, 0.16, 0.12, OSC, 0, 0.95, 0.7); cil(g, 0.07, 0.07, 0.9, OSC, 0, 2.45, 0, 6); const antena = bolaBasica(g, 0.2, C, 0, 2.95, 0); pulse.push(antena); for (const sx of [-1, 1]) { const br = caja(g, 0.5, 1.9, 0.5, 0x8a939c, sx * 1.5, -0.6, 0); br.rotation.z = sx * 0.25; } for (const sx of [-0.6, 0.6]) caja(g, 0.6, 0.9, 0.6, OSC, sx, -1.95, 0); break;
    case 'saco': bola(g, 1.65, 0xb8a06a, 0, -0.55, 0).scale.set(1, 1.12, 0.85); cil(g, 0.62, 0.85, 0.8, 0xa8905a, 0, 1.35, 0, 12); anilloM(g, 0.68, 0.13, 0x7a5230, 0, 1.05, 0).rotation.x = Math.PI / 2; const t = planoTexto('£', 1.5, { size: 300, color: '#5a4632' }); t.position.set(0, -0.55, 1.45); g.add(t); break;
    case 'semaforo': caja(g, 1.25, 3.4, 0.8, OSC, 0, 0.55, 0); cil(g, 0.14, 0.14, 2.2, OSC, 0, -2.1, 0, 8); const luces = [[0xd2483d, 1.65], [B, 0.55], [0x39d353, -0.55]]; luces.forEach(([col, y], i) => { const l = bolaBasica(g, 0.42, col, 0, y, 0.45); if (i === 0) pulse.push(l); }); caja(g, 2.4, 0.5, 0.3, OSC, 1.55, 2.35, 0); break;
    case 'puente': caja(g, 6.6, 0.5, 2.2, 0x8a939c, 0, 0.7, 0); for (const px of [-2.4, 0, 2.4]) caja(g, 0.65, 2.6, 1.8, 0x9aa0a6, px, -0.85, 0); for (let i = 0; i < 9; i++) caja(g, 0.16, 0.85, 0.16, B, -3 + i * 0.75, 1.35, 1.0); caja(g, 6.6, 0.16, 0.16, B, 0, 1.8, 1.0); const agua2 = caja(g, 7.2, 0.3, 3.0, A, 0, -2.25, 0); pulse.push(agua2); break;
    case 'monedas': { const rng = rngSemilla(61); for (let i = 0; i < 15; i++) { const m = cil(g, 0.52, 0.52, 0.14, i % 3 ? B : 0xf2c53d, (rng() - 0.5) * 4.6, -1.9 + Math.floor(i / 5) * 0.55 + rng() * 0.2, (rng() - 0.5) * 1.4, 16); m.rotation.set(rng() * 0.5, 0, rng() * 0.5); } const t = planoTexto('£', 1.7, { size: 320, color: css(B) }); t.position.set(0, 1.5, 0.6); g.add(t); pulse.push(t); break; }
    case 'casa': caja(g, 3.8, 2.6, 2.4, CREMA, 0, -0.7, 0); const techo = cono(g, 3.1, 1.9, C, 0, 1.55, 0, 4); techo.rotation.y = Math.PI / 4; techo.scale.z = 0.78; caja(g, 0.95, 1.7, 0.18, 0x7a4a26, 0, -1.15, 1.25); for (const sx of [-1.25, 1.25]) caja(g, 0.85, 0.85, 0.15, 0xffe9a8, sx, -0.25, 1.25); caja(g, 0.6, 1.4, 0.6, 0x9a6a5a, 1.35, 1.9, -0.4); break;
    case 'rejas': caja(g, 5.2, 0.45, 0.4, OSC, 0, 2.05, 0); caja(g, 5.2, 0.45, 0.4, OSC, 0, -2.05, 0); for (let i = 0; i < 8; i++) cil(g, 0.13, 0.13, 4.1, 0x4a5568, -2.3 + i * 0.66, 0, 0, 8); caja(g, 0.85, 1.05, 0.35, B, 0, 0, 0.35); bola(g, 0.2, OSC, 0, 0.12, 0.58); break;
    case 'escudo': { const e = cil(g, 2.05, 2.05, 0.35, C, 0, 0, 0, 28); e.rotation.x = Math.PI / 2; anilloM(g, 2.05, 0.2, B, 0, 0, 0.12); bola(g, 0.72, B, 0, 0, 0.35).scale.z = 0.55; for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bola(g, 0.2, B, Math.cos(a) * 1.55, Math.sin(a) * 1.55, 0.3); } const lanza = cil(g, 0.09, 0.09, 5.4, 0x9a6a3a, 2.55, 0.2, -0.3, 8); lanza.rotation.z = 0.32; cono(g, 0.3, 1.0, 0xd8dee6, 3.42, 2.75, -0.3, 10).rotation.z = 0.32; break; }
    case 'ejercito': { const rng = rngSemilla(71); for (let r = 0; r < 3; r++) for (let i = 0; i < 6; i++) { const px = -2.9 + i * 1.16 + (r % 2) * 0.4, py = -1.7 + r * 1.25, pz = -r * 0.75; bola(g, 0.42, 0xe8a878, px, py + 0.55, pz); caja(g, 0.72, 0.95, 0.5, r % 2 ? C : A, px, py - 0.25, pz); const l = cil(g, 0.05, 0.05, 2.2, 0x9a6a3a, px + 0.5, py + 0.5, pz, 6); l.rotation.z = -0.18; } break; }
    case 'montana': cono(g, 2.9, 4.6, 0x8a7a68, -1.2, -0.1, -0.6, 7); cono(g, 2.3, 3.8, 0x7a6a58, 1.7, -0.5, -0.2, 7); cono(g, 0.95, 1.5, CREMA, -1.2, 1.75, -0.6, 7); cono(g, 0.75, 1.2, CREMA, 1.7, 1.15, -0.2, 7); for (let i = 0; i < 5; i++) cono(g, 0.42, 1.25, 0x2e6a44, -2.7 + i * 1.35, -2.0, 1.15, 8); break;
    case 'lanza': for (let i = 0; i < 4; i++) { const x0 = -1.8 + i * 1.2; const l = cil(g, 0.09, 0.09, 5.2, 0x9a6a3a, x0, -0.2, (i % 2) * -0.5, 8); l.rotation.z = 0.42; cono(g, 0.3, 1.05, 0xd8dee6, x0 + 1.12, 2.35, (i % 2) * -0.5, 10).rotation.z = 0.42; const e2 = cil(g, 0.78, 0.78, 0.22, i % 2 ? A : C, x0 - 0.55, -1.75, 0.55, 20); e2.rotation.x = Math.PI / 2; } break;
    case 'sendero': cono(g, 3.0, 4.8, 0x6a7a5e, 0, -0.2, -0.9, 7); for (let i = 0; i < 8; i++) { const p = bolaBasica(g, 0.2, B, -2.3 + i * 0.62, -2.15 + i * 0.52 + Math.sin(i * 1.4) * 0.22, 1.35 - i * 0.16); pulse.push(p); } bola(g, 0.55, CREMA, 0, 2.35, -0.9); break;
    case 'espada': { const hoja = caja(g, 0.5, 3.9, 0.14, 0xd8dee6, 0.55, 0.85, 0); hoja.rotation.z = -0.5; cono(g, 0.36, 0.95, 0xd8dee6, 1.62, 2.85, 0, 4).rotation.z = -0.5; caja(g, 1.7, 0.32, 0.3, B, -0.55, -1.05, 0).rotation.z = -0.5; const mango = cil(g, 0.17, 0.17, 1.25, 0x5a3a26, -1.05, -1.7, 0, 10); mango.rotation.z = -0.5; bola(g, 0.34, B, -1.42, -2.25, 0); break; }
    case 'monumento': caja(g, 3.6, 0.7, 2.2, 0x9a8a76, 0, -2.05, 0); caja(g, 2.7, 0.65, 1.8, 0xa89a84, 0, -1.4, 0); caja(g, 1.15, 3.3, 1.1, 0xb8aa94, 0, 0.55, 0); const e3 = cil(g, 0.85, 0.85, 0.3, A, 0, 1.35, 0.62, 24); e3.rotation.x = Math.PI / 2; anilloM(g, 0.85, 0.13, B, 0, 1.35, 0.72); bola(g, 0.4, B, 0, 2.55, 0); break;
    case 'dino': bola(g, 1.55, 0x5a9a4e, -0.3, -0.5, 0).scale.set(1.35, 0.95, 0.85); bola(g, 0.85, 0x6ab05e, 1.85, 0.75, 0); caja(g, 1.15, 0.55, 0.8, 0x6ab05e, 2.65, 0.45, 0); bolaBasica(g, 0.15, OSC, 2.05, 1.0, 0.72); for (let i = 0; i < 5; i++) cono(g, 0.34, 0.85, B, -1.7 + i * 0.72, 0.95 - Math.abs(i - 2) * 0.16, 0, 6); const cola = cono(g, 0.75, 2.6, 0x5a9a4e, -2.85, -0.75, 0, 10); cola.rotation.z = 1.25; for (const px of [-1.15, 0.75]) { cil(g, 0.42, 0.5, 1.5, 0x4e8a44, px, -1.95, 0.55, 10); caja(g, 0.95, 0.35, 0.7, 0x4e8a44, px + 0.18, -2.65, 0.55); } break;
    case 'hueso': { const h = new THREE.Group(); h.rotation.z = 0.65; g.add(h); cil(h, 0.42, 0.42, 3.6, CREMA, 0, 0, 0, 12); for (const sy of [-1.85, 1.85]) for (const sx of [-0.42, 0.42]) bola(h, 0.62, CREMA, sx, sy, 0); break; }
    case 'lodo': { const m = bola(g, 2.5, 0x8a6a44, 0, -1.5, 0); m.scale.set(1.25, 0.62, 0.85); bola(g, 1.1, 0x9a7a52, -1.9, -1.25, 0.7).scale.y = 0.55; bola(g, 0.9, 0x7a5a38, 2.0, -1.35, 0.6).scale.y = 0.55; for (let i = 0; i < 6; i++) { const b = bolaBasica(g, 0.2, 0xc9b184, -2.2 + i * 0.9, -0.55 + (i % 3) * 0.22, 1.15); pulse.push(b); } const h2 = cil(g, 0.3, 0.3, 2.2, CREMA, 0.4, 0.35, 0.3, 10); h2.rotation.z = 0.9; bola(g, 0.5, CREMA, -0.55, 0.95, 0.3); bola(g, 0.5, CREMA, 1.35, -0.25, 0.3); break; }
    case 'capas': { const cols = [0xd9bd7f, 0xb5854d, 0x8a6238, 0x6a7a8e, 0x5a4632]; cols.forEach((col, i) => caja(g, 5.6 - i * 0.25, 0.88, 2.5, col, (i % 2 ? 0.18 : -0.18), 1.85 - i * 0.92, 0)); const h3 = cil(g, 0.26, 0.26, 2.0, CREMA, 0.2, -0.15, 1.35, 10); h3.rotation.z = 1.35; bola(g, 0.44, CREMA, -0.75, 0.02, 1.35); bola(g, 0.44, CREMA, 1.15, -0.32, 1.35); break; }
    case 'cristal': { const cols = [A, B, C, 0x9fd4e8]; [[-1.5, -0.6, 2.6, 0.3], [0, 0.1, 3.8, 0], [1.5, -0.8, 2.3, -0.32], [0.75, -1.3, 1.7, -0.15]].forEach((p, i) => { const cr = cono(g, 0.72, p[2], cols[i % 4], p[0], p[1], (i % 2) * -0.4, 6); cr.rotation.z = p[3]; pulse.push(cr); }); bola(g, 1.5, 0x6a5a4a, 0, -2.3, 0).scale.set(1.5, 0.5, 0.9); break; }
    case 'fosil': { const roca = cil(g, 2.55, 2.75, 0.7, 0xa89a84, 0, 0, 0, 24); roca.rotation.x = Math.PI / 2; const esp = new THREE.Group(); esp.position.z = 0.45; g.add(esp); spin.push(esp); for (let i = 0; i < 26; i++) { const a = i * 0.5, r = 0.18 + i * 0.072; bola(esp, 0.17 + i * 0.006, 0x7a5a38, Math.cos(a) * r, Math.sin(a) * r, 0); } break; }
    case 'pincel': { const mango = cil(g, 0.16, 0.2, 3.4, 0xd2483d, 0.8, 0.85, 0, 10); mango.rotation.z = 0.55; cono(g, 0.34, 1.15, B, -0.35, -1.35, 0, 10).rotation.z = 0.55 + Math.PI; const roca2 = bola(g, 1.65, 0xa89a84, -1.15, -2.15, -0.3); roca2.scale.set(1.3, 0.55, 0.9); const esp2 = anilloM(g, 0.62, 0.14, 0x7a5a38, -1.15, -1.55, 0.85); break; }
    case 'ciudadela': { caja(g, 6.4, 0.9, 2.6, 0x8a9a7a, 0, -2.05, 0); const rng = rngSemilla(83); for (let i = 0; i < 6; i++) { const h = 1.5 + rng() * 1.9; caja(g, 0.95, h, 1.5, 0xb8aa94, -2.6 + i * 1.05, -1.6 + h / 2, (i % 2) * -0.55); const t = cono(g, 0.78, 0.75, 0x8a6a4a, -2.6 + i * 1.05, -1.6 + h + 0.36, (i % 2) * -0.55, 4); t.rotation.y = Math.PI / 4; } for (let i = 0; i < 3; i++) caja(g, 5.8 - i * 0.9, 0.42, 0.5, 0x5a9a5e, 0, -2.75 + i * 0.1, 1.55 - i * 0.42); break; }
    case 'terraza': for (let i = 0; i < 5; i++) { caja(g, 5.8 - i * 0.85, 0.62, 2.3, 0x9a8a76, -i * 0.32, -2.0 + i * 0.85, -i * 0.18); caja(g, 5.8 - i * 0.85, 0.3, 2.35, i % 2 ? 0x74b478 : 0x5a9a5e, -i * 0.32, -1.62 + i * 0.85, -i * 0.18); for (let j = 0; j < 4; j++) cono(g, 0.24, 0.65, 0x3f9e4d, -2.2 + j * 1.25 - i * 0.32, -1.15 + i * 0.85, 0.75 - i * 0.18, 7); } break;
    case 'canal': { caja(g, 6.4, 0.65, 2.4, 0x9a8a76, 0, -1.15, 0); caja(g, 6.4, 0.9, 0.55, 0xa89a84, 0, -0.45, 1.05); caja(g, 6.4, 0.9, 0.55, 0xa89a84, 0, -0.45, -1.05); const agua3 = caja(g, 6.3, 0.35, 1.55, A, 0, -0.62, 0); pulse.push(agua3); for (let i = 0; i < 7; i++) { const f = bolaBasica(g, 0.2, CREMA, -2.8 + i * 0.93, -0.35, (i % 2 ? 0.4 : -0.4)); pulse.push(f); } caja(g, 1.1, 1.9, 1.8, 0xb8aa94, -3.35, 0.35, 0); break; }
    case 'cascada': caja(g, 4.6, 3.4, 1.8, 0x7a8a72, 0, 0.9, -0.8); const caida = caja(g, 1.7, 4.1, 0.35, A, 0, -0.55, 0.35); caida.material.transparent = true; caida.material.opacity = 0.85; pulse.push(caida); for (let i = 0; i < 5; i++) { const d = bola(g, 0.16, 0xbfe3f2, -0.65 + i * 0.33, -1.4 - (i % 3) * 0.5, 0.65); d.scale.y = 1.8; pulse.push(d); } const poza = cil(g, 2.3, 2.5, 0.4, A, 0, -2.65, 0.7, 24); poza.scale.z = 0.6; break;
    case 'piedra': { const p1 = bola(g, 1.9, 0x9a8a76, -0.7, -0.6, 0); p1.scale.set(1.2, 0.95, 0.9); const p2 = bola(g, 1.35, 0xa89a84, 1.55, -1.15, 0.3); p2.scale.set(1.1, 0.85, 0.85); caja(g, 2.6, 0.55, 1.7, 0xb8aa94, 0.35, 1.35, 0).rotation.z = 0.06; for (let i = 0; i < 4; i++) caja(g, 0.14, 1.5, 0.14, OSC, -1.5 + i * 0.85, -0.5, 1.55).rotation.z = (i % 2 ? 0.25 : -0.2); break; }
    default: bola(g, 1.8, A, 0, 0, 0); anilloM(g, 2.5, 0.16, B, 0, 0, -0.5);
  }
  g.userData = { spin, pulse, osc };
  return g;
}

// ================= PERSONAJE (cabeza grande, se mueve siempre) =================
const CFG = {"piel": "#e8a878", "iris": "#6e4525", "pelo": "#4a2c1a", "estiloPelo": "sombreroAncho", "sombrero": "#5a4632", "ropa": "#3a6a4a", "acento": "#ffd23f", "camisa": "#f7f1de"};
const CARAS = ["sorpresa", "preocupada", "normal", "preocupada", "sorpresa", "normal", "preocupada", "normal"];
const TEXS = CARAS.map((c, i) => texAnim({ ...CFG, cara: c, brazos: i === 7 ? 'palmas' : 'gesto' }));
const ESC_P = ESTILO === 'TECNICO' ? 0.92 : (BG === 'exterior' ? 1.28 : 1.12);
const persGrupo = new THREE.Group(); scene.add(persGrupo);
const pers = persona(persGrupo, TEXS[0], 0, 0, 0, ESC_P);
const sombraP = FND.sombra(scene, { x: 0, z: -3, r: 2.0, op: 0.4 });
if (ESTILO === 'TECNICO') { const plat = cil(persGrupo, 1.15, 1.32, 0.28, PAL.a, 0, -0.16, 0, 22); sombraP.visible = false; }
const CHARX = [[-1.8, 0.4, -3.0], [2.2, 0.8, -2.8], [-2.6, -1.0, -3.2], [1.4, 2.8, -2.8], [-0.6, -2.4, -2.6], [2.8, 1.2, -3.0], [-2.2, -0.4, -2.8], [0.6, 1.8, -3.2]];

// ================= MEDIDOR VISIBLE (avanza por fases) =================
const medidor = new THREE.Group();
medidor.position.set(ESTILO === 'TECNICO' ? -4.55 : 4.2, 0, -6.8); scene.add(medidor);
let barraMedidor; const valoresMedidor = [];
{
  caja(medidor, 1.55, 7.4, 0.18, 0x141c28, 0, 3.9, -0.22);
  caja(medidor, 1.75, 0.55, 0.3, PAL.b, 0, 7.85, 0);
  barraMedidor = caja(medidor, 0.85, 1, 0.34, PAL.c, 0, 0.7, 0);
  for (let i = 0; i <= 6; i++) caja(medidor, 1.25, 0.09, 0.1, 0xf7f1de, 0, 0.7 + i * 1.08, 0.12);
  const lab = planoTexto('PROFUNDIDAD', 2.35, { size: 170, color: css(PAL.b) }); lab.position.set(0, 9.35, 0); medidor.add(lab);
  BEATS.forEach((bt, i) => { const v = planoTexto(Math.round(bt.m * 100) + '%', 2.2, { size: 230, color: '#ffffff' }); v.position.set(0, 8.35, 0.3); v.visible = false; medidor.add(v); valoresMedidor.push(v); });
}
// flechas del SISTEMA: aparecen eslabón a eslabón y se quedan
const flechas = [];
function flechaArco(x, y, z, R, a0, a1, idx) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.15, 8, 30, Math.abs(a1 - a0)), TOON(0xf2762e));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.42, 1.05, 0xf2762e, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 - Math.PI / 2 + (a1 < a0 ? Math.PI : 0);
  const esfera = bolaBasica(g, 0.3, 0xffd23f, 0, 0, 0.2);
  g.userData = { esfera, R, a0, a1, idx };
  flechas.push(g); return g;
}
if (ESTILO === 'SISTEMA') {
  flechaArco(-3.6, 8.6, -8.5, 1.9, 2.9, 0.4, 1);
  flechaArco(3.6, 8.6, -8.5, 1.9, 2.7, 0.2, 2);
  flechaArco(3.9, 4.2, -8.5, 1.7, 3.4, 0.9, 3);
  flechaArco(-3.9, 4.2, -8.5, 1.7, 2.4, -0.1, 4);
  flechaArco(0, 10.6, -9, 2.6, 3.3, 6.0, 6);
}

// ================= GRUPOS POR BEAT =================
const beatGrupos = [], UPD = [];
const HEROPOS = ESTILO === 'TECNICO' ? [1.3, 6.1, -8] : BG === 'exterior' ? [0, 4.9, -8.2] : [0, 5.7, -7.2];
BEATS.forEach((bt, i) => {
  const g = new THREE.Group(); scene.add(g);
  // panel de disección / fondo gráfico tras el héroe
  if (ESTILO === 'TECNICO') {
    const panel = caja(g, 9.6, 7.6, 0.18, 0x101824, HEROPOS[0], 6.0, -10.6);
    panel.material.transparent = true; panel.material.opacity = 0.55;
    caja(g, 9.6, 0.22, 0.22, PAL.a, HEROPOS[0], 9.85, -10.5);
    caja(g, 9.6, 0.22, 0.22, PAL.b, HEROPOS[0], 2.2, -10.5);
  }
  const titulo = planoTexto(bt.t, 9.4, { size: 300, color: i % 2 ? css(PAL.b) : '#ffffff' });
  titulo.position.set(ESTILO === 'TECNICO' ? 0.8 : 0, 12.8, -9.5); g.add(titulo);
  const hero = crearHero(bt.hero);
  hero.position.set(HEROPOS[0], HEROPOS[1], HEROPOS[2]); g.add(hero);
  const sombraH = FND.sombra(g, { x: HEROPOS[0], z: HEROPOS[2] + 1.2, r: 2.6, op: 0.32, y: 0.05 });
  const chip = planoTexto(bt.e, 6.0, { size: 165, color: '#101820', bg: css(i % 2 ? PAL.a : PAL.b), trazo: false });
  chip.position.set(ESTILO === 'TECNICO' ? -2.7 : 0, 10.55, -8.6); g.add(chip);
  if (ESTILO === 'TECNICO') { guia(g, -0.6, 10.2, -8.6, HEROPOS[0] - 0.6, 7.6, -8.2); bolaBasica(g, 0.18, PAL.b, HEROPOS[0] - 0.6, 7.6, -8.1); }
  // piezas secundarias que orbitan / se separan (vista explotada en técnico)
  const orbitas = [];
  for (let j = 0; j < 5; j++) {
    const m = j % 2 ? bola(g, 0.3, [PAL.a, PAL.b, PAL.c][j % 3], 0, 0, 0) : caja(g, 0.55, 0.55, 0.55, [PAL.a, PAL.b, PAL.c][j % 3], 0, 0, 0, j);
    orbitas.push({ m, f: j / 5 * Math.PI * 2, r: 4.3 + (j % 2) * 0.7 });
  }
  // flujo de esferas que cruza sin parar (movimiento rellena silencios)
  const flujo = [];
  for (let j = 0; j < 7; j++) { const s = bolaBasica(g, 0.19, [PAL.a, PAL.b, PAL.c][j % 3], 0, 3.55, -5.2); flujo.push(s); }
  // barras-contador que se arman solas
  const barras = [];
  const bx0 = ESTILO === 'TECNICO' ? 2.7 : -4.4;
  for (let j = 0; j < 7; j++) { const b = caja(g, 0.42, 1, 0.4, [PAL.a, PAL.b, PAL.c][j % 3], bx0 + j * 0.58, 1.2, -7.4); barras.push(b); }
  caja(g, 4.5, 0.14, 0.3, 0xf7f1de, bx0 + 1.75, 0.95, -7.4);
  // puntos de fase (escalada visible)
  const puntos = [];
  for (let j = 0; j < 8; j++) { const p = bolaBasica(g, j === i ? 0.3 : 0.17, j <= i ? PAL.b : 0x8a97a8, -2.45 + j * 0.7, 1.55, -4.6); puntos.push(p); }
  // anillos de peligro / ondas según estilo
  const anillos = [];
  if (ESTILO === 'ESCENARIO' || ESTILO === 'SISTEMA') for (let j = 0; j < 3; j++) { const an = anilloM(g, 1.6 + j * 0.85, 0.09, j % 2 ? PAL.b : PAL.a, HEROPOS[0], 0.32, HEROPOS[2] + 1.6); an.rotation.x = Math.PI / 2; anillos.push(an); }
  UPD.push((t, k) => {
    const esc = popS(k, 0, 0.4) * (BG === 'exterior' ? 1.12 : 1.38) * (ESTILO === 'ESCENARIO' ? 0.9 + bt.m * 0.25 : 1);
    hero.scale.setScalar(Math.max(0.001, esc));
    hero.position.y = HEROPOS[1] + Math.sin(t * 1.7 + i * 1.3) * 0.22;
    hero.rotation.y = Math.sin(t * 0.55 + i) * 0.16;
    hero.rotation.z = Math.sin(t * 0.9 + i * 2) * 0.03;
    for (const s of hero.userData.spin) s.rotation.z = t * 1.9 + i;
    for (const s of hero.userData.osc) s.rotation.z = Math.sin(t * 2.1 + i) * 0.32 - 0.08;
    hero.userData.pulse.forEach((p, j) => { const sc = 1 + Math.sin(t * 3.4 + j * 1.4) * 0.14; p.scale.setScalar(Math.max(0.05, sc)); });
    titulo.scale.setScalar(popS(k, 0.1, 0.35));
    titulo.position.y = 12.8 + Math.sin(t * 1.3 + i) * 0.12;
    chip.scale.setScalar(popS(k, 0.28, 0.32));
    orbitas.forEach((o, j) => {
      const sep = ESTILO === 'TECNICO' ? 0.55 + k * 0.75 : 1;
      const a = o.f + t * 0.65;
      o.m.position.set(HEROPOS[0] + Math.cos(a) * o.r * sep, HEROPOS[1] + Math.sin(a * 1.3) * 1.55, HEROPOS[2] + 0.9 + Math.sin(a) * 0.5);
      o.m.rotation.y = t * 1.6 + j; o.m.rotation.z = t * 0.9 + j;
      o.m.scale.setScalar(popS(k, 0.15 + j * 0.06, 0.3));
    });
    flujo.forEach((s, j) => {
      const f = (t * 0.16 + j / 7) % 1;
      s.position.x = -6.4 + f * 12.8;
      s.position.y = 3.55 + Math.sin(f * 12 + j) * 0.35;
      s.material.opacity = 0.35 + 0.65 * Math.sin(f * Math.PI); s.material.transparent = true;
    });
    barras.forEach((b, j) => {
      const meta = (0.35 + bt.m * 2.4) * (0.45 + 0.55 * Math.abs(Math.sin(j * 0.85 + i)));
      const h = Math.max(0.12, meta * popK(k, 0.12 + j * 0.05, 0.45) + Math.sin(t * 3 + j * 1.2) * 0.09);
      b.scale.y = h; b.position.y = 1.02 + h / 2;
    });
    puntos.forEach((p, j) => { if (j === i) p.scale.setScalar(1 + Math.sin(t * 4) * 0.25); });
    anillos.forEach((an, j) => { const s = 1 + Math.sin(t * 2.3 - j * 0.9) * 0.1; an.scale.set(s, s, 1); });
  });
  beatGrupos.push(g);
});

// ================= CÁMARA: 8 planos distintos, deriva suave sin saltos =================
const PLANOS = [{"p0": [0, 6.8, 13.5], "p1": [0, 6.3, 12], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [4.2, 5.6, 12], "p1": [3.6, 5.2, 10.6], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [-4.2, 7.6, 12.5], "p1": [-3.6, 7.1, 11], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [0, 10.6, 14.5], "p1": [0, 10, 13], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [4.8, 8.6, 12], "p1": [4, 8.1, 10.8], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [-4.8, 5.8, 11.5], "p1": [-4, 5.4, 10.2], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [0, 6, 10.6], "p1": [0, 5.7, 9.5], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}, {"p0": [0, 8.8, 16], "p1": [0, 8.3, 14.5], "l0": [0, 6.2, -7], "l1": [0, 6.2, -7]}];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t), pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  for (const f of AMB) f(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = (i === b); });
  if (UPD[b]) UPD[b](t, kBeat);
  // medidor: sube suave de la fase anterior a la actual
  const mPrev = b === 0 ? 0.04 : BEATS[b - 1].m;
  const nivel = lerp(mPrev, BEATS[b].m, kBeat);
  barraMedidor.scale.y = Math.max(0.08, nivel * 6.4);
  barraMedidor.position.y = 0.7 + barraMedidor.scale.y / 2;
  valoresMedidor.forEach((v, i) => { v.visible = (i === b); });
  medidor.rotation.y = Math.sin(t * 0.5) * 0.05;
  // flechas del sistema acumulativas con esfera viajera
  for (const f of flechas) {
    f.visible = b >= f.userData.idx;
    if (!f.visible) continue;
    const u = (t * 0.22 + f.userData.idx * 0.27) % 1;
    const a = lerp(f.userData.a0, f.userData.a1, u);
    f.userData.esfera.position.set(Math.cos(a) * f.userData.R, Math.sin(a) * f.userData.R, 0.2);
    const s = popS(kBeat, 0, 0.4);
    f.scale.setScalar(b === f.userData.idx ? s : 1);
  }
  camaraEn(t);
  // personaje: desplazamiento dentro del beat + balanceo (nunca quieto)
  animarChar(pers, TEXS, t, b, PIE * ESC_P);
  if (ESTILO === 'TECNICO') {
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
    persGrupo.position.copy(camera.position).addScaledVector(fwd, 12.5).addScaledVector(right, -2.35).addScaledVector(up2, -3.9 + Math.sin(t * 1.6) * 0.07);
    persGrupo.rotation.y = Math.atan2(camera.position.x - persGrupo.position.x, camera.position.z - persGrupo.position.z);
  } else {
    const cx = lerp(CHARX[b][0], CHARX[b][1], kBeat);
    persGrupo.position.set(cx, Math.abs(Math.sin(t * 2.4)) * 0.07, CHARX[b][2]);
    persGrupo.rotation.z = Math.sin(t * 1.5 + b) * 0.035;
    persGrupo.rotation.y = Math.sin(t * 0.7 + b * 1.7) * 0.14;
    sombraP.position.x = cx; sombraP.position.z = CHARX[b][2] + 0.4;
  }
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
