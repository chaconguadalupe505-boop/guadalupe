// Tu Cuerpo en 60 · Qué pasa en tu cuerpo cuando te enamoras (tanda 60 n.º 4, lote 1)

const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(13, 30, 15); scene.add(luz);
function caja(padre, w, h, d, color, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color)); m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m; }
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bola(padre, r, color, x, y, z) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bolaBasica(padre, r, color, x, y, z, op = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, fog: false })); m.position.set(x, y, z); padre.add(m); return m; }
function cono(padre, r, h, color, x, y, z, seg = 12) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function anillo(padre, r, tube, color, x, y, z) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 36), TOON(color)); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); padre.add(m); return m; }
function plano(padre, w, h, color, x, y, z, op = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, side: THREE.DoubleSide })); m.position.set(x, y, z); padre.add(m); return m; }
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) { const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })); m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m; }
function etiqueta(padre, texto, x, y, z, ancho = 6.2, alto = 1.45) { const c = FND.prop('cartel', { texto, ancho, alto, h: 0.7, semilla: 40 + texto.length * 3 }); c.position.set(x, y, z); padre.add(c); return c; }
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) { const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1; const L = Math.hypot(dx, dy, dz) || 0.001; const m = cil(padre, 0.055, 0.055, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L)); bolaBasica(padre, 0.16, color, x2, y2, z2); return m; }
function planoTexto(txt, w, { size = 210, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n'); const cw = 1024; let fs = size;
  const mc = lienzo(8, 8).getContext('2d'); mc.font = '900 ' + fs + 'px Arial, sans-serif';
  let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
  if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max);
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 30); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => { const y = 18 + lh * (i + 0.5); if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.92)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); } x.fillStyle = color; x.fillText(ln, cw / 2, y); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
function textoAt(padre, txt, x, y, z, w, color = '#ffffff', size = 210) { const m = planoTexto(txt, w, { color, size }); m.position.set(x, y, z); padre.add(m); return m; }
const popK = (k, d = 0, dur = 0.4) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.4) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.15 * Math.sin(p * Math.PI))); };
function apar(b, idx, k) { return b > idx ? 1 : (b === idx ? k : 0); }
const ANIM = []; function reg(fn) { ANIM.push(fn); return fn; }
const beatGrupos = [];
function crearBeats(builders, posiciones) {
  for (let i = 0; i < 8; i++) { const g = new THREE.Group(); const p = posiciones[i] || [0, 0, -14]; g.position.set(p[0], p[1], p[2]); g.userData.y0 = p[1]; scene.add(g); builders[i](g); beatGrupos.push(g); }
}
// flechas de flujo acumulativas (SISTEMA): arco + punta + esfera viajera
const flechas = [];
function flechaArco(x, y, z, R, a0, a1, idx, off = 0, color = 0xf2762e) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.16, 8, 34, Math.abs(a1 - a0)), TOON(color));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.44, 1.1, color, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 < a0 ? a1 - Math.PI : a1; // cono +y alineado con la tangente
  const esfera = bolaBasica(g, 0.32, 0xffd23f, 0, 0, 0.2);
  g.userData = { esfera, R, a0, a1, idx, off }; flechas.push(g); return g;
}
reg((t, b, k) => { flechas.forEach(g => { const u = g.userData; g.visible = b >= u.idx; if (!g.visible) return; const fr = (t * 0.42 + u.off) % 1; const th = u.a0 + fr * (u.a1 - u.a0); u.esfera.position.set(u.R * Math.cos(th), u.R * Math.sin(th), 0.2); const sc = apar(b, u.idx, k); g.scale.setScalar(0.65 + 0.35 * sc); }); });
// medidor vertical con etiquetas (ESCENARIO)
function medidor(x, z, etiquetas, colorBarra = 0xd2483d) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  caja(g, 1.35, 5.4, 0.14, 0xf7f1de, 0, 2.7, -0.2);
  caja(g, 0.2, 5.6, 0.2, 0x37424e, -0.78, 2.8, 0); caja(g, 0.2, 5.6, 0.2, 0x37424e, 0.78, 2.8, 0);
  const barra = caja(g, 0.78, 1, 0.3, colorBarra, 0, 0.5, 0);
  caja(g, 1.8, 0.5, 0.32, 0xf2a03d, 0, 5.62, 0);
  etiquetas.forEach((txt, i) => { const hy = 0.75 + i * (4.3 / Math.max(1, etiquetas.length - 1)); const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.6, alto: 1.05, h: 0.8 }); c.scale.setScalar(0.52); c.position.set(x > 0 ? -1.8 : 1.8, hy - 0.5, 0); g.add(c); caja(g, 1.35, 0.09, 0.09, 0x37424e, 0, hy, 0.06); });
  return { g, barra };
}
function setMedidor(m, nivel01) { const n = 0.3 + clamp01(nivel01) * 4.75; m.barra.scale.y = n; m.barra.position.y = 0.22 + n / 2; }
// nubes que derivan sin parar
const nubesMov = [];
function racimoNube(padre, x, y, z, s, vel, gris = false) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s);
  const c1 = gris ? 0x9fb2c4 : 0xffffff, c2 = gris ? 0x8498ae : 0xf2f7fb;
  bola(g, 1.6, c1, 0, 0, 0).scale.y = 0.55; bola(g, 1.15, c2, -1.5, -0.15, 0.2).scale.y = 0.55;
  bola(g, 1.25, c1, 1.55, -0.1, -0.2).scale.y = 0.55; bola(g, 0.95, c2, 0.4, 0.45, 0.3).scale.y = 0.6;
  g.userData = { bx: x, vel }; padre.add(g); nubesMov.push(g); return g;
}
const wrapX = (x, r) => ((x + r) % (2 * r) + 2 * r) % (2 * r) - r;
reg(t => { nubesMov.forEach(n => { n.position.x = wrapX(n.userData.bx + t * n.userData.vel, 56); }); });
// pez cartoon (mira a +x) + nado orbital
function pez(color, s = 1, franja = 0x5a6a72, panza = null) {
  const g = new THREE.Group();
  const cuerpo = bola(g, 1, color, 0, 0, 0); cuerpo.scale.set(1.3, 0.66, 0.44);
  if (panza) { const p = bola(g, 0.92, panza, 0.08, -0.28, 0); p.scale.set(1.15, 0.5, 0.4); }
  const cola = cono(g, 0.55, 1.0, color, -1.55, 0, 0); cola.rotation.z = Math.PI / 2; cola.scale.z = 0.35;
  const aleta = caja(g, 0.55, 0.45, 0.09, franja, -0.1, 0.62, 0); aleta.rotation.z = -0.4;
  const dorso = caja(g, 1.55, 0.17, 0.32, franja, -0.1, 0.52, 0);
  bola(g, 0.13, 0x14181c, 0.95, 0.2, 0.42); bola(g, 0.13, 0x14181c, 0.95, 0.2, -0.42);
  bolaBasica(g, 0.045, 0xffffff, 1.0, 0.27, 0.5);
  g.scale.setScalar(s); return g;
}
function nadar(p, prm, t) {
  const a = t * prm.vel + prm.fase;
  const x = prm.cx + Math.cos(a) * prm.rx, z = prm.cz + Math.sin(a) * prm.rz;
  const dx = -Math.sin(a) * prm.rx * Math.sign(prm.vel), dz = Math.cos(a) * prm.rz * Math.sign(prm.vel);
  p.position.set(x, prm.cy + Math.sin(t * 1.7 + prm.fase * 2) * 0.14, z);
  p.rotation.y = Math.atan2(-dz, dx); p.rotation.z = Math.sin(t * 3.2 + prm.fase) * 0.07;
}
// burbujas / gotas que suben o caen en bucle dentro de una caja
function flujo(n, { x = 0, y0 = 0, y1 = 8, z = -14, rx = 7, rz = 3, color = 0xbfe3f2, r = 0.14, vel = 0.25, op = 0.75, semilla = 5, cae = false } = {}) {
  const rng = rngSemilla(semilla); const items = [];
  for (let i = 0; i < n; i++) {
    const m = bolaBasica(scene, r * (0.6 + rng() * 0.9), color, x + entre(rng, -rx, rx), y0, z + entre(rng, -rz, rz), op);
    m.userData = { off: rng(), bx: m.position.x, bz: m.position.z, fase: rng() * 6.28 };
    items.push(m);
  }
  reg(t => { items.forEach(m => { const fr = (t * vel + m.userData.off) % 1; m.position.y = cae ? y1 - fr * (y1 - y0) : y0 + fr * (y1 - y0); m.position.x = m.userData.bx + Math.sin(t * 1.8 + m.userData.fase) * 0.22; }); });
  return items;
}
// fondo MOTION: pared + suelo con patrón canvas, tiras de luz, partículas
function fondoMotion({ base = '#141c2a', patron = '#26344c', acento = '#2ec4b6', semilla = 91 } = {}) {
  scene.background = new THREE.Color(base); scene.fog = new THREE.Fog(base, 60, 240);
  const c = lienzo(256, 256), x = c.getContext('2d'); const rng = rngSemilla(semilla);
  x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = patron; x.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); }
  x.strokeStyle = acento + '55'; x.lineWidth = 1.4;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64 + 32, 0); x.lineTo(i * 64 + 32, 256); x.stroke(); }
  for (let i = 0; i < 420; i++) { x.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.18)'; x.fillRect(rng() * 256, rng() * 256, 2.4, 2.4); }
  for (let i = 0; i < 26; i++) { x.fillStyle = acento + '88'; x.beginPath(); x.arc(rng() * 256, rng() * 256, 2 + rng() * 3, 0, 6.29); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 5);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(42, 32), new THREE.MeshToonMaterial({ map: tex, gradientMap: gradMap }));
  pared.position.set(0, 13, -17); scene.add(pared);
  const tex2 = tex.clone(); tex2.repeat.set(7, 7); tex2.needsUpdate = true;
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(42, 36), new THREE.MeshToonMaterial({ map: tex2, gradientMap: gradMap }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, -2); scene.add(suelo);
  const tiras = [];
  for (const [tx, col] of [[-11.5, 0xf2a03d], [-7.8, 0x2ec4b6], [7.8, 0xffd23f], [11.5, 0xf2a03d]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 26, 0.14), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55 }));
    m.position.set(tx, 13, -16.8); scene.add(m); tiras.push(m);
  }
  reg(t => { tiras.forEach((m, i) => { m.material.opacity = 0.42 + 0.22 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7)); }); });
  FND.particulas(scene, { n: 60, color: 0x7fe7ff, size: 0.42, centro: [0, 7, -8], dims: [28, 14, 12], vel: 0.3, opacidad: 0.5, semilla: semilla + 3 });
  FND.particulas(scene, { n: 32, color: 0xffb35c, size: 0.34, centro: [0, 5, -6], dims: [24, 10, 9], vel: 0.22, opacidad: 0.45, semilla: semilla + 7 });
}
// barras de contador MOTION (se llenan según nivel por beat)
function barrasContador(padre, x, y, z, n, color, ancho = 0.62, altoMax = 4.6) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g); const barras = [];
  for (let i = 0; i < n; i++) { const b = caja(g, ancho, 1, 0.4, i === n - 1 ? 0xd2483d : color, (i - (n - 1) / 2) * (ancho + 0.32), 0.5, 0); barras.push(b); }
  caja(g, n * (ancho + 0.32) + 0.4, 0.18, 0.5, 0xf7f1de, 0, -0.05, 0);
  return { g, barras, altoMax };
}

// presentador anclado a cámara (patrón AF1): siempre abajo a la izquierda, animado
let PRES = null;
function presentador(cfg, caras, escala = 0.92) {
  const texs = caras.map(c => texAnim({ ...cfg, cara: c }));
  const grupo = new THREE.Group(); scene.add(grupo);
  const disco = cil(grupo, 1.55, 1.75, 0.28, 0x37424e, 0, -0.12, 0.25, 22);
  const aro = anillo(grupo, 1.6, 0.09, 0xf2c53d, 0, 0.04, 0.25);
  const pers = persona(grupo, texs[0][0], 0, 0.02, 0.25, escala);
  PRES = { grupo, pers, texs, escala, disco, aro };
  return PRES;
}
function setBarras(bc, nivel01, t) { bc.barras.forEach((b, i) => { const f = clamp01(nivel01 * bc.barras.length - i); const h = 0.25 + f * bc.altoMax * (0.55 + 0.45 * (i + 1) / bc.barras.length) + Math.sin(t * 2.4 + i * 0.9) * 0.07; b.scale.y = h; b.position.y = h / 2; }); }

// TU CUERPO EN 60 · ESCENARIO: enamorarse (medidor de fases, parque al atardecer)
scene.fog = new THREE.Fog(0xf2c9b0, 60, 280);
FND.cielo(scene, { arriba: '#5a4a9e', medio: '#e88bb0', abajo: '#ffd9a0', nubes: 18, semilla: 71 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x5a6a4a, ancho: 360, alto: 58, y: 16, z: -95, semilla: 72 });
FND.suelo(scene, { color: 0x5d9a4d, manchas: ['#4e8a3e', '#6eaa58', '#3d7030'], radio: 85, x: 0, z: -26, y: -0.02, rep: 11, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
bola(entorno, 3.4, 0xffb35c, -24, 10, -58);
const haloS = bola(entorno, 5.4, 0xffd9a0, -24, 10, -59); haloS.material.transparent = true; haloS.material.opacity = 0.32;
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 13, 23), entre(rngE, -60, -34), entre(rngE, 1.3, 2.5), entre(rngE, 0.5, 1.2));
const propsP = [
  ['arbol', { h: 8.5, semilla: 5, hojas: ['#e88bb0', '#f2a8c8', '#d86a98'] }, -9.5, -20], ['arbol', { h: 7, semilla: 9, hojas: ['#4e8a3e', '#5d9a4d'] }, 10.5, -22],
  ['arbol', { h: 6, semilla: 17, hojas: ['#e88bb0', '#f2a8c8'] }, 13.5, -15], ['arbol', { h: 5.5, semilla: 23 }, -14, -26],
  ['arbusto', { r: 1.6, hojas: ['#4e8a3e', '#5d9a4d'], flores: 0xe88bb0 }, -6.5, -11], ['arbusto', { r: 1.3, flores: 0xf2c53d }, 7.5, -10.5],
  ['cerca', { n: 7 }, -10, -29], ['cartel', { texto: 'PARQUE', semilla: 8 }, -6.6, -18], ['tronco', {}, 8.4, -8.5],
];
for (const [tipo, opts, px, pz] of propsP) { const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); entorno.add(p); }
for (const [fx, fz] of [[-5.2, -12.5], [5.6, -13]]) { const f = FND.prop('farol', { h: 3.2 }); f.position.set(fx, 0, fz); entorno.add(f); }
const band = FND.prop('banderines', { ancho: 11, alto: 3.6 }); band.position.set(0, 0, -21); entorno.add(band);
for (let i = 0; i < 16; i++) { const p = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xffffff, 0xd2483d][i % 4] }); p.position.set(entre(rngE, -13, 13), 0, entre(rngE, -19, -8)); p.scale.setScalar(1.25); entorno.add(p); }
FND.pasto(scene, { n: 210, cx: 0, cz: -15, rx: 28, rz: 16, colores: [0x4e8a3e, 0x5d9a4d, 0x3d7030], semilla: 76 });
flujo(46, { x: 0, y0: 0.6, y1: 7.5, z: -14, rx: 11, rz: 5, color: 0xffc9dd, r: 0.13, vel: 0.16, op: 0.7, semilla: 77 });
FND.particulas(scene, { n: 44, color: 0xffe9b0, size: 0.36, centro: [0, 6, -15], dims: [36, 11, 20], vel: 0.4, opacidad: 0.45, semilla: 78 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#3a2a3a', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
// banco del parque
const banco = new THREE.Group(); banco.position.set(-3.4, 0, -15.5); banco.rotation.y = 0.25; scene.add(banco);
for (let i = 0; i < 3; i++) caja(banco, 4.2, 0.22, 0.5, 0x8a6a44, 0, 1.05, -0.55 + i * 0.55);
for (let i = 0; i < 2; i++) caja(banco, 4.2, 0.34, 0.16, 0x7a5c3e, 0, 1.85 + i * 0.62, -0.95);
for (const sx of [-1.8, 1.8]) { caja(banco, 0.24, 1.05, 1.5, 0x37424e, sx, 0.52, 0); caja(banco, 0.24, 2.5, 0.24, 0x37424e, sx, 1.25, -0.95); }
// protagonista enamorada + su persona favorita
const CFG = { piel: '#f6c89f', iris: '#5a3a6e', pelo: '#7a3a1e', estiloPelo: 'largo', vestido: '#e86a98', ropa: '#e86a98', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS = ['sorpresa', 'feliz', 'sorpresa', 'normal', 'feliz', 'feliz', 'feliz', 'preocupada'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-1.5, 0, -14); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.18);
const CFG2 = { piel: '#8a5a3a', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'despeinado', ropa: '#3d7bd9', acento: '#f2c53d', camisa: '#f7f1de' };
const TEX_2 = texAnim({ ...CFG2, cara: 'feliz' });
const parejaGrupo = new THREE.Group(); parejaGrupo.position.set(1.7, 0, -14.4); scene.add(parejaGrupo);
const pareja = persona(parejaGrupo, TEX_2[0], 0, 0, 0, 1.14);
FND.sombra(scene, { x: -1.5, z: -13, r: 2.0, op: 0.32 });
FND.sombra(scene, { x: 1.7, z: -13.4, r: 1.9, op: 0.32 });
const CHARX = [-1.5, -2.4, -1.5, -2.4, -1.5, -0.9, -0.9, -1.5];
const PAREJAX = [1.7, 2.6, 1.7, 2.6, 1.7, 0.95, 0.95, 2.2];
reg((t, b) => {
  persGrupo.position.x = CHARX[b]; parejaGrupo.position.x = PAREJAX[b];
  persGrupo.rotation.z = Math.sin(t * 1.9) * 0.045;
  parejaGrupo.rotation.z = Math.sin(t * 1.9 + 1.4) * 0.045;
  const salto = (b === 0 || b === 4) ? Math.abs(Math.sin(t * 5.2)) * 0.2 : 0;
  animarChar(pers, TEX_P, t, b, PIE * 1.18 + salto);
  animarChar(pareja, [TEX_2], t, 0, PIE * 1.14 + Math.abs(Math.sin(t * 2.6)) * 0.07);
});
const med = medidor(4.6, -14.5, ['CALMA', 'DOPAMINA', 'PULSO', 'OBSESIÓN', 'MARIPOSAS', 'ABRAZO', 'VÍNCULO'], 0xe86a98);
const NIVEL = [0.9, 0.85, 0.95, 0.8, 0.88, 0.62, 0.42, 0.3];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 7) * 0.014); });
function corazon(padre, x, y, z, s, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 0.85, col, -0.42, 0.35, 0); bola(g, 0.85, col, 0.42, 0.35, 0);
  const punta = cono(g, 1.02, 1.7, col, 0, -0.62, 0); punta.rotation.z = Math.PI; punta.scale.z = 0.62;
  bola(g, 0.3, 0xffc9dd, -0.45, 0.68, 0.62).scale.set(1, 0.7, 0.4);
  g.userData = { y0: y, s0: s, fase: x * 1.9 + y }; return g;
}
function mariposa(padre, x, y, z, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  const a1 = bola(g, 0.42, col, -0.4, 0.12, 0); a1.scale.set(1, 0.72, 0.18);
  const a2 = bola(g, 0.42, col, 0.4, 0.12, 0); a2.scale.set(1, 0.72, 0.18);
  cil(g, 0.09, 0.11, 0.85, 0x37424e, 0, 0, 0, 7);
  g.userData = { a1, a2, x0: x, y0: y, fase: x * 2.3 + z }; return g;
}
crearBeats([
  g => { g.userData.corazon = corazon(g, -0.2, 8.3, 1.2, 1.5, 0xd2483d);
    textoAt(g, '¡LATE FUERTE!', -0.2, 11.6, 1, 9.2, '#ff8aa8', 250); },
  g => { const cer = new THREE.Group(); cer.position.set(-2.7, 7.6, 1); g.add(cer); g.userData.cerebro = cer;
    bola(cer, 1.7, 0xf2a8c8, -0.8, 0.3, 0).scale.set(1, 0.82, 0.8); bola(cer, 1.7, 0xe88bb0, 0.8, 0.3, 0).scale.set(1, 0.82, 0.8);
    bola(cer, 1.25, 0xf7c3d8, 0, 0.95, 0.2).scale.set(1.15, 0.7, 0.8);
    g.userData.chispas = []; const rngC = rngSemilla(83);
    for (let i = 0; i < 18; i++) { const s = bolaBasica(g, 0.13, 0xffd23f, -2.7 + entre(rngC, -2, 2), 7.6 + entre(rngC, -1.2, 1.6), 2.2, 0.95); s.userData = { y0: s.position.y, fase: rngC() * 6.28 }; g.userData.chispas.push(s); }
    textoAt(g, 'DOPAMINA', 2.4, 10.4, 1, 8.2, '#ffd23f', 260); },
  g => { textoAt(g, 'PULSO\nACELERADO', -0.4, 10.8, 1, 9.0, '#ff8a5c', 240);
    let px = -4.6, py = 6.6; const pts = [[-3.2, 6.6], [-2.7, 8.3], [-2.2, 5.2], [-1.7, 6.6], [-0.5, 6.6], [0, 8.6], [0.5, 5.0], [1.0, 6.6], [2.4, 6.6]];
    for (const [nx, ny] of pts) { guia(g, px, py, 1.4, nx, ny, 1.4, 0x2ec4b6); px = nx; py = ny; }
    g.userData.gotas = []; for (let i = 0; i < 8; i++) { const d = bolaBasica(g, 0.13, 0x7ec3ee, -3.6 + i * 0.95, 4.4, 1.8, 0.9); d.scale.y = 1.55; d.userData = { off: i / 8, bx: d.position.x }; g.userData.gotas.push(d); }
    etiqueta(g, 'MANOS QUE SUDAN', 0.2, 2.4, 2.4, 7.2); },
  g => { const burb = new THREE.Group(); burb.position.set(0.4, 8.4, 1); g.add(burb); g.userData.burbuja = burb;
    bola(burb, 2.15, 0xffffff, 0, 0, 0).scale.set(1.15, 0.92, 0.55);
    bola(burb, 0.55, 0xffffff, -1.9, -1.7, 0); bola(burb, 0.36, 0xffffff, -2.6, -2.5, 0);
    g.userData.corazon = corazon(burb, -0.75, 0.15, 1.0, 0.85, 0xe86a98);
    g.userData.corazon2 = corazon(burb, 0.95, 0.35, 1.0, 0.65, 0xd2483d);
    textoAt(g, 'SOLO PIENSAS\nEN ELLA', 0.2, 12.2, 1, 9.2, '#ffffff', 230); },
  g => { textoAt(g, 'MARIPOSAS', -0.4, 11.2, 1, 9.2, '#e88bb0', 270);
    g.userData.mariposas = [mariposa(g, -3.8, 7.6, 1.6, 0xf2762e), mariposa(g, -1.2, 8.6, 1.8, 0x9a6ad9), mariposa(g, 1.6, 7.4, 1.6, 0x2ec4b6), mariposa(g, 3.9, 8.8, 1.8, 0xe86a98), mariposa(g, 0.2, 6.2, 2.2, 0xf2c53d)];
    for (const sx of [-1.15, 1.15]) { bola(g, 0.95, 0xffffff, sx - 0.2, 4.4, 1.4).scale.z = 0.5; bola(g, 0.52, 0x5a3a6e, sx - 0.2, 4.4, 1.85).scale.z = 0.4; bolaBasica(g, 0.16, 0xffffff, sx - 0.38, 4.66, 2.15); } },
  g => { g.userData.corazon = corazon(g, 0.1, 9.2, 1.2, 1.35, 0xe86a98);
    textoAt(g, 'OXITOCINA', 0.1, 12.3, 1, 9.0, '#ffc9dd', 260);
    etiqueta(g, 'LA HORMONA DEL ABRAZO', 0.1, 6.2, 1.8, 8.2);
    g.userData.corazoncitos = []; for (let i = 0; i < 6; i++) g.userData.corazoncitos.push(corazon(g, -4.2 + i * 1.7, 4.6 + (i % 2) * 0.8, 2.0, 0.42, i % 2 ? 0xe88bb0 : 0xd2483d)); },
  g => { const casa = new THREE.Group(); casa.position.set(-3.3, 0, -0.6); g.add(casa);
    caja(casa, 4.0, 2.9, 3.0, 0xf2e3c2, 0, 1.45, 0); const te = cono(casa, 3.3, 1.8, 0xb0503a, 0, 3.8, 0, 4); te.rotation.y = Math.PI / 4; te.scale.z = 0.78;
    const pu = FND.prop('puerta', {}); pu.scale.setScalar(0.7); pu.position.set(0.8, 0, 1.55); casa.add(pu);
    const ve = FND.prop('ventana', { ancho: 1.4, alto: 1.6 }); ve.position.set(-1.1, 1.5, 1.55); casa.add(ve);
    g.userData.corazon = corazon(g, 2.9, 7.8, 1.2, 1.05, 0xd2483d);
    textoAt(g, 'CASA SEGURA', 0.4, 11.4, 1, 9.2, '#ffd23f', 250); },
  g => { const mitad1 = corazon(g, -1.5, 8.2, 1.2, 1.25, 0x9aa0a6); mitad1.rotation.z = 0.28; g.userData.mitad1 = mitad1;
    const mitad2 = corazon(g, 1.3, 8.0, 1.2, 1.25, 0x8a939c); mitad2.rotation.z = -0.28; g.userData.mitad2 = mitad2;
    textoAt(g, '¿Y SI TE\nROMPEN…?', -0.2, 12.0, 1, 8.8, '#ffffff', 240);
    etiqueta(g, 'EL CORAZÓN', -0.2, 4.6, 2.0, 6.2); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b];
  const latido = 1 + Math.max(0, Math.sin(t * (b < 3 ? 6.4 : 3.6))) * 0.13;
  if (g.userData.corazon) { g.userData.corazon.scale.setScalar(g.userData.corazon.userData.s0 * latido); g.userData.corazon.position.y = g.userData.corazon.userData.y0 + Math.sin(t * 1.8) * 0.14; }
  if (g.userData.corazon2) g.userData.corazon2.scale.setScalar(g.userData.corazon2.userData.s0 * (2 - latido));
  if (g.userData.corazoncitos) g.userData.corazoncitos.forEach(c => { c.position.y = c.userData.y0 + Math.sin(t * 2.4 + c.userData.fase) * 0.3; c.rotation.z = Math.sin(t * 1.8 + c.userData.fase) * 0.14; });
  if (g.userData.cerebro) { g.userData.cerebro.rotation.z = Math.sin(t * 1.4) * 0.05; g.userData.cerebro.position.y = 7.6 + Math.sin(t * 1.7) * 0.16; }
  if (g.userData.chispas) g.userData.chispas.forEach(s => { s.position.y = s.userData.y0 + Math.sin(t * 3.4 + s.userData.fase) * 0.26; });
  if (g.userData.gotas) g.userData.gotas.forEach(d => { const fr = (t * 0.55 + d.userData.off) % 1; d.position.y = 4.9 - fr * 2.4; });
  if (g.userData.burbuja) g.userData.burbuja.position.y = 8.4 + Math.sin(t * 1.5) * 0.18;
  if (g.userData.mariposas) g.userData.mariposas.forEach(m => { const u = m.userData; m.position.x = u.x0 + Math.sin(t * 1.1 + u.fase) * 0.7; m.position.y = u.y0 + Math.sin(t * 2.3 + u.fase) * 0.45; const f = Math.sin(t * 13 + u.fase) * 0.75; u.a1.rotation.y = f; u.a2.rotation.y = -f; });
  if (g.userData.mitad1) { g.userData.mitad1.position.x = -1.5 - Math.sin(t * 1.3) * 0.16; g.userData.mitad2.position.x = 1.3 + Math.sin(t * 1.3) * 0.16; }
});
const PLANOS = [
  { p0: [0, 6.5, 6], p1: [0, 6, 3], l0: [0.4, 4.2, -14], l1: [0.4, 4.2, -14] },
  { p0: [2.6, 6, 1], p1: [2.2, 5.6, -1], l0: [-0.4, 4.6, -14], l1: [-0.4, 4.6, -14] },
  { p0: [-3.2, 5.4, 0], p1: [-2.8, 5.1, -2], l0: [0, 4.2, -14], l1: [0, 4.2, -14] },
  { p0: [0.4, 6.8, 5], p1: [0.4, 6.3, 2], l0: [0.2, 4.8, -14], l1: [0.2, 4.8, -14] },
  { p0: [-2.8, 5.8, -1], p1: [-2.4, 5.5, -3], l0: [0, 4.4, -14], l1: [0, 4.4, -14] },
  { p0: [2.8, 6.2, -2], p1: [2.4, 5.9, -4], l0: [-0.2, 4.8, -14], l1: [-0.2, 4.8, -14] },
  { p0: [0, 7.2, 7], p1: [0, 6.7, 4], l0: [0.2, 4.6, -14], l1: [0.2, 4.6, -14] },
  { p0: [0, 7.0, 10], p1: [0, 6.5, 7], l0: [0.4, 5.0, -14], l1: [0.4, 4.6, -14] },
];

const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t); const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = (i === b); if (g.visible && !g.userData.sinPop) { const s = 0.72 + 0.28 * popK(k, 0, 0.45); g.scale.setScalar(s); } });
  ANIM.forEach(fn => fn(t, b, k));
  camaraEn(t);
  if (PRES) {
    animarChar(PRES.pers, PRES.texs, t, b, 0.02 + PIE * PRES.escala);
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
    PRES.grupo.position.copy(camera.position).addScaledVector(fwd, 12).addScaledVector(right, -2.05).addScaledVector(up2, -3.75 + Math.sin(t * 1.4) * 0.08);
    PRES.grupo.rotation.y = Math.atan2(camera.position.x - PRES.grupo.position.x, camera.position.z - PRES.grupo.position.z);
    PRES.aro.rotation.z = t * 0.7;
  }
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
