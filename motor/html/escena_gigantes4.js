// lote 6 tanda 60 n.º 4 · gigantes4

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
function etiqueta(padre, texto, x, y, z, ancho = 6.2, alto = 1.0) { const c = FND.prop('cartel', { texto, ancho, alto, h: 0.7, semilla: 40 + texto.length * 3 }); c.position.set(x, y, z); padre.add(c); return c; }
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

// GIGANTES · ESCENARIO: armillaria gigante bajo el bosque (medidor de tamaño)
scene.fog = new THREE.Fog(0xb8d4c0, 60, 280);
FND.cielo(scene, { arriba: '#5a9ac4', medio: '#a8d0b8', abajo: '#ffe9b0', nubes: 18, semilla: 31 });
FND.capaLejana(scene, { tema: 'bosque', color: 0x3a6e48, ancho: 380, alto: 62, y: 17, z: -100, semilla: 32 });
FND.suelo(scene, { color: 0x4e7a3e, manchas: ['#3d6630', '#5d8a48', '#2f5228'], radio: 88, x: 0, z: -26, y: -0.02, rep: 12, semilla: 33 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(34);
bola(entorno, 2.9, 0xffd23f, 25, 22, -58); const halo = bola(entorno, 4.8, 0xffe98a, 25, 22, -59); halo.material.transparent = true; halo.material.opacity = 0.3;
for (let i = 0; i < 9; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 16, 27), entre(rngE, -64, -42), entre(rngE, 1.1, 2.3), entre(rngE, 0.5, 1.1));
function pino(padre, x, z, s, seco = false) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.3, 0.48, 3.2, seco ? 0x8a7a68 : 0x6e4a30, 0, 1.6, 0, 9);
  const cols = seco ? [0xa8905a, 0x9a7a4a, 0xb89a62] : [0x2e6e3e, 0x3a8048, 0x2a5e36];
  for (let i = 0; i < 3; i++) { const c = cono(g, 2.1 - i * 0.5, 3.0, cols[i], 0, 3.9 + i * 1.65, 0, 11); c.userData.fase = x + i; copasP.push(c); }
  return g;
}
const copasP = [];
for (const [tx, tz, s] of [[-11, -21, 1.25], [11.5, -22, 1.35], [-15.5, -26, 1.5], [16, -27, 1.45], [-7.5, -27, 1.15], [7, -28, 1.2], [-18, -17, 1.0], [18.5, -16, 1.05], [-13, -13, 0.85], [13.5, -12.5, 0.8]]) pino(entorno, tx, tz, s);
reg(t => { copasP.forEach(c => { c.rotation.z = Math.sin(t * 0.9 + c.userData.fase) * 0.022; }); });
for (let i = 0; i < 16; i++) { const p = FND.prop(i % 3 ? 'arbusto' : 'hongo', i % 3 ? { r: entre(rngE, 0.7, 1.3), hojas: ['#33512c', '#3f6634'] } : {}); p.position.set(entre(rngE, -15, 15), 0, entre(rngE, -24, -9)); entorno.add(p); }
FND.pasto(scene, { n: 220, cx: 0, cz: -16, rx: 27, rz: 15, colores: [0x3d6630, 0x4e7a3e, 0x5d8a48], semilla: 35 });
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 7, -15], dims: [36, 13, 20], vel: 0.3, opacidad: 0.45, semilla: 36 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#24301f', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 11 });
// seta color miel
function seta(padre, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.22, 0.3, 0.95, 0xf2e3c2, 0, 0.48, 0, 10);
  const som = bola(g, 0.85, 0xd8a84e, 0, 1.05, 0); som.scale.set(1, 0.52, 1);
  bola(g, 0.3, 0xb8873a, 0, 1.32, 0).scale.y = 0.5;
  for (let i = 0; i < 6; i++) bola(g, 0.09, 0x8a5f24, Math.cos(i * 1.05) * 0.55, 1.28, Math.sin(i * 1.05) * 0.55);
  reg(t => { g.rotation.z = Math.sin(t * 1.9 + x * 2) * 0.045; });
  return g;
}
// explorador chibi con gorra y mochila
const CFG = { piel: '#8a5a3a', iris: '#2e2a20', pelo: '#14100e', estiloPelo: 'gorra', ropa: '#5a7a3a', acento: '#f2762e', camisa: '#f7f1de', chaleco: '#8a5a2e', brazos: 'senala' };
const CARAS = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'preocupada', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-3.5, 0, -12.6); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.14);
FND.sombra(scene, { x: -3.5, z: -11.6, r: 1.9, op: 0.32 });
const CHARX = [-3.6, -3.8, -3.6, -3.4, -3.8, -3.6, -3.4, -3.2];
reg((t, b) => { persGrupo.position.x = CHARX[b]; persGrupo.rotation.z = Math.sin(t * 1.6) * 0.03; const salto = b === 5 ? Math.abs(Math.sin(t * 4.4)) * 0.16 : 0; animarChar(pers, TEX_P, t, b, PIE * 1.14 + salto); });
const med = medidor(4.55, -14.5, ['SETA', 'RED', 'BOSQUE', 'SIGLOS', 'GIGANTE'], 0xd8a84e);
const NIVEL = [1, 0.22, 0.75, 0.88, 0.65, 0.95, 0.8, 0.4];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 5) * 0.01); });
// corte de tierra para beats subterráneos
function corteTierra(g) {
  const placa = caja(g, 11.5, 5.6, 0.5, 0x6e4a30, 0.4, 2.8, -0.6);
  for (let i = 0; i < 22; i++) { const p = bola(g, entre(rngE, 0.18, 0.42), i % 2 ? 0x5d3e28 : 0x7d5a3a, entre(rngE, -5, 5.8), entre(rngE, 0.5, 5.2), -0.28); p.scale.z = 0.4; }
  caja(g, 11.5, 0.55, 0.6, 0x4e7a3e, 0.4, 5.85, -0.6);
  return placa;
}
function redMicelio(g, n = 16, color = 0xffe9a0) {
  const rngM = rngSemilla(77); const nodos = [];
  for (let i = 0; i < n; i++) { const x = entre(rngM, -4.8, 5.6), y = entre(rngM, 0.8, 5.0); nodos.push([x, y]); bolaBasica(g, 0.15, color, x, y, 0.15, 0.95); }
  for (let i = 1; i < n; i++) { const [x1, y1] = nodos[i - 1], [x2, y2] = nodos[i]; guia(g, x1, y1, 0.05, (x1 + x2) / 2, Math.min(y1, y2) - 0.5, 0.05, color); guia(g, (x1 + x2) / 2, Math.min(y1, y2) - 0.5, 0.05, x2, y2, 0.05, color); }
  g.userData.pulsos = [];
  for (let i = 0; i < 8; i++) { const p = bolaBasica(g, 0.2, 0xffffff, 0, 0, 0.3, 0.95); p.userData = { nodos, off: i / 8 }; g.userData.pulsos.push(p); }
}
crearBeats([
  g => { seta(g, 0.8, 0, 1.6, 1.9); seta(g, 2.6, 0, 2.6, 1.2); seta(g, -1.2, 0, 2.8, 1.0);
    textoAt(g, '9 km²\nUN SOLO HONGO', 0, 10.3, 0.6, 9.0, '#ffd23f', 250); etiqueta(g, 'BAJO OREGÓN', 1.1, 5.4, 1.6, 5.4); },
  g => { const tronco = cil(g, 1.05, 1.3, 5.2, 0x6e4a30, 2.2, 2.6, 0.6, 12);
    for (let i = 0; i < 5; i++) seta(g, 1.15 + (i % 3) * 0.75, 0.25 + Math.floor(i / 3) * 0.9, 1.75, 1.05 - i * 0.1);
    seta(g, -0.6, 0, 2.4, 1.35); seta(g, -2.0, 0, 3.2, 0.9);
    g.userData.hojas = []; const rngH = rngSemilla(81);
    for (let i = 0; i < 14; i++) { const h = bolaBasica(g, 0.16, [0xf2762e, 0xd2483d, 0xf2c53d][i % 3], entre(rngH, -4, 4.5), 7, entre(rngH, 0, 3), 0.9); h.scale.set(1.4, 0.5, 0.8); h.userData = { off: rngH(), bx: h.position.x }; g.userData.hojas.push(h); }
    textoAt(g, 'SETAS COLOR MIEL', 0, 9.6, 0.6, 9.0, '#f2c53d', 255); etiqueta(g, 'SOLO EN OTOÑO', 0.6, 6.9, 1.6, 5.4); },
  g => { corteTierra(g); redMicelio(g, 17);
    for (const rx of [-4, -1, 2.2, 5]) { cil(g, 0.32, 0.45, 2.6, 0x6e4a30, rx, 7.2, -0.4, 9); cono(g, 1.5, 2.6, 0x2e6e3e, rx, 9.6, -0.4, 10); guia(g, rx, 5.9, 0, rx + 0.4, 3.4, 0.1, 0xffe9a0); }
    textoAt(g, 'EL MICELIO', 0.2, 12.6, 0.6, 8.8, '#ffe9a0', 300); etiqueta(g, 'HILOS VIVOS', 1.1, 0.9, 1.8, 5.4); },
  g => { corteTierra(g); redMicelio(g, 13, 0xffd23f);
    for (let i = 0; i < 4; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(1.1 + i * 0.85, 0.09, 7, 36), TOON([0x2ec4b6, 0x7ec3ee, 0xf2a03d, 0xe77fb1][i])); an.position.set(0.4, 3.1, 0.5); g.add(an); }
    textoAt(g, 'MILES DE AÑOS', 0, 10.4, 0.6, 9.0, '#7fe7ff', 275); etiqueta(g, 'SIN PARAR', 1.1, 7.3, 1.4, 5.32); },
  g => { pino(g, 1.8, 1.2, 1.35, true); pino(g, -1.4, 0.2, 0.95, true);
    for (let i = 0; i < 6; i++) seta(g, 0.6 + i * 0.55, 0, 2.9 - (i % 2) * 0.5, 0.85);
    const x1 = caja(g, 3.0, 0.36, 0.2, 0xd2483d, 1.8, 7.6, 2.2); x1.rotation.z = 0.7; const x2 = caja(g, 3.0, 0.36, 0.2, 0xd2483d, 1.8, 7.6, 2.2); x2.rotation.z = -0.7;
    textoAt(g, 'NO ES AMABLE', 0, 10.4, 0.6, 8.8, '#ff8a5c', 285); etiqueta(g, 'INVADE RAÍCES', 0.6, 4.6, 2.4, 5.4); },
  g => { corteTierra(g); redMicelio(g, 19);
    for (const rx of [-4.4, -2, 0.6, 3, 5.4]) { cil(g, 0.3, 0.42, 2.4, 0x6e4a30, rx, 7.1, -0.4, 9); cono(g, 1.4, 2.5, 0x2e6e3e, rx, 9.4, -0.4, 10); }
    textoAt(g, '1 SOLO SER VIVO', 0.2, 12.7, 0.6, 9.0, '#7fe7a0', 275); },
  g => { corteTierra(g); redMicelio(g, 15);
    seta(g, -4.2, 6.1, 0.6, 1.15); seta(g, 0.4, 6.1, 0.8, 1.35); seta(g, 5.0, 6.1, 0.6, 1.05);
    guia(g, -4.2, 6.0, 0.7, -3.4, 3.2, 0.4, 0xffe9a0); guia(g, 0.4, 6.0, 0.8, 0.4, 3.0, 0.4, 0xffe9a0); guia(g, 5.0, 6.0, 0.7, 4.2, 3.4, 0.4, 0xffe9a0);
    textoAt(g, 'MUCHAS VENTANAS,\nUN SOLO HONGO', 0.2, 11.6, 0.6, 9.0, '#ffd23f', 235); },
  g => { const arbol = new THREE.Group(); arbol.position.set(2.0, 0, 1.0); g.add(arbol);
    const tr = cil(arbol, 0.85, 1.5, 5.6, 0x6e4a30, 0, 2.8, 0, 12);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const r = cil(arbol, 0.16, 0.3, 3.0, 0x7a5230, Math.cos(a) * 1.5, 6.2, Math.sin(a) * 1.5, 8); r.rotation.z = Math.cos(a) * 0.8; r.rotation.x = -Math.sin(a) * 0.8;
      const copa = bola(arbol, 1.55, i % 2 ? 0x3a8048 : 0x2e6e3e, Math.cos(a) * 2.7, 7.6, Math.sin(a) * 2.7); copa.scale.y = 0.72; }
    bola(arbol, 2.0, 0x35804a, 0, 8.4, 0).scale.y = 0.7;
    textoAt(g, '¿EL ÁRBOL-BOSQUE?', 0, 12.3, 0.6, 9.0, '#7fe7ff', 265); etiqueta(g, 'SOLO HILOS', 0.9, 3.4, 3.2, 5.4); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.hojas) g.userData.hojas.forEach(h => { const fr = (t * 0.22 + h.userData.off) % 1; h.position.y = 8.2 - fr * 7.6; h.position.x = h.userData.bx + Math.sin(t * 2 + h.userData.off * 9) * 0.5; h.rotation.z = t * 2 + h.userData.off * 7; });
  if (g.userData.pulsos) g.userData.pulsos.forEach(p => { const nodos = p.userData.nodos; const fr = (t * 0.14 + p.userData.off) % 1; const idx = Math.floor(fr * (nodos.length - 1)); const f2 = fr * (nodos.length - 1) - idx; p.position.set(nodos[idx][0] + (nodos[idx + 1][0] - nodos[idx][0]) * f2, nodos[idx][1] + (nodos[idx + 1][1] - nodos[idx][1]) * f2, 0.35); }); });
const PLANOS = [
  { p0: [0.0, 7.1, 9.0], p1: [0.0, 6.6, 6.0], l0: [0.2, 4.3, -14.0], l1: [0.2, 4.3, -14.0] },
  { p0: [-3.0, 5.3, 3.0], p1: [-2.6, 5.0, 1.0], l0: [0.2, 3.5, -14.0], l1: [0.2, 3.5, -14.0] },
  { p0: [2.6, 7.9, 10.0], p1: [2.2, 7.5, 7.0], l0: [0.0, 5.1, -14.0], l1: [0.0, 5.1, -14.0] },
  { p0: [-2.8, 7.3, 8.0], p1: [-2.4, 6.9, 5.5], l0: [0.2, 4.9, -14.0], l1: [0.2, 4.9, -14.0] },
  { p0: [3.0, 6.7, 6.0], p1: [2.6, 6.3, 3.5], l0: [-0.2, 4.3, -14.0], l1: [-0.2, 4.3, -14.0] },
  { p0: [0.0, 8.3, 11.0], p1: [0.0, 7.8, 8.0], l0: [0.2, 5.3, -14.0], l1: [0.2, 5.3, -14.0] },
  { p0: [-2.6, 7.7, 9.0], p1: [-2.2, 7.3, 6.5], l0: [0.2, 5.1, -14.0], l1: [0.2, 5.1, -14.0] },
  { p0: [0.0, 7.9, 11.0], p1: [0.0, 7.4, 8.0], l0: [0.2, 5.1, -14.0], l1: [0.2, 5.1, -14.0] },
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
