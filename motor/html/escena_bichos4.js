// lote 6 tanda 60 n.º 4 · bichos4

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

// BICHOS · SISTEMA: termitas catedral, ciclo construir->ventilar->cultivar (flechas + contadores)
scene.fog = new THREE.Fog(0xf2d8a8, 65, 300);
FND.cielo(scene, { arriba: '#4a90d9', medio: '#a8d4f0', abajo: '#ffe9b0', nubes: 16, semilla: 111 });
FND.capaLejana(scene, { tema: 'colinas', color: 0xc9a86a, ancho: 380, alto: 50, y: 12, z: -100, semilla: 112 });
FND.suelo(scene, { color: 0xd8b878, manchas: ['#c9a86a', '#e8cc8e', '#b8935a'], radio: 92, x: 0, z: -27, y: -0.02, rep: 12, semilla: 113 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(114);
bola(entorno, 3.4, 0xffd23f, -26, 23, -60); const halo = bola(entorno, 5.6, 0xffe98a, -26, 23, -61); halo.material.transparent = true; halo.material.opacity = 0.32;
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 15, 27), entre(rngE, -66, -42), entre(rngE, 1.1, 2.4), entre(rngE, 0.5, 1.2));
// acacias de sabana y hierba alta
const copasA = [];
function acacia(padre, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  const tr = cil(g, 0.3, 0.55, 4.4, 0x6e4a30, 0, 2.2, 0, 9); tr.rotation.z = 0.1;
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; const r = cil(g, 0.11, 0.2, 2.6, 0x7a5230, Math.cos(a) * 1.2, 5.0, Math.sin(a) * 1.2, 7); r.rotation.z = Math.cos(a) * 0.85; r.rotation.x = -Math.sin(a) * 0.85; }
  const copa = bola(g, 3.3, 0x5a8a3a, 0, 6.1, 0); copa.scale.set(1, 0.3, 1); copasA.push(copa);
  for (let i = 0; i < 8; i++) { const h = bola(g, entre(rngE, 0.7, 1.2), i % 2 ? 0x6e9a44 : 0x4e7a34, entre(rngE, -2.6, 2.6), 6.35, entre(rngE, -2.2, 2.2)); h.scale.y = 0.42; }
  return g;
}
acacia(entorno, -12.5, -21, 1.15); acacia(entorno, 13, -22, 1.25); acacia(entorno, -17.5, -16, 0.9); acacia(entorno, 18, -15, 0.85); acacia(entorno, 8.5, -28, 1.4);
reg(t => { copasA.forEach((c, i) => { c.rotation.z = Math.sin(t * 0.8 + i * 1.7) * 0.018; }); });
FND.pasto(scene, { n: 240, cx: 0, cz: -16, rx: 28, rz: 15, colores: [0xc9a86a, 0xb8935a, 0xd8bc7a], semilla: 115 });
for (let i = 0; i < 12; i++) { const p = FND.prop('roca', { r: entre(rngE, 0.5, 1.2), semilla: i * 6 }); p.position.set(entre(rngE, -17, 17), 0, entre(rngE, -25, -9)); entorno.add(p); }
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 7, -15], dims: [38, 13, 20], vel: 0.32, opacidad: 0.45, semilla: 116 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#4a3a1e', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 16 });
// montículo catedral: agujas de barro con chimeneas
function monticulo(padre, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  const base = bola(g, 3.6, 0xa86a3e, 0, 0.4, 0); base.scale.set(1.25, 0.5, 0.95);
  const agujas = [[0, 9.2, 1.55], [-2.3, 6.4, 1.15], [2.4, 7.0, 1.25], [-3.9, 4.2, 0.9], [4.1, 4.6, 0.95], [-1.2, 5.2, 0.85], [1.3, 5.8, 0.9]];
  for (const [ax, ah, ar] of agujas) {
    const conoM = cono(g, ar, ah, 0xb87a48, ax, ah / 2, entre(rngE, -0.7, 0.7), 13);
    const punta = cono(g, ar * 0.42, ah * 0.3, 0xc98d55, ax, ah * 1.02, conoM.position.z, 11);
    for (let i = 0; i < 7; i++) { const yy = entre(rngE, 0.8, ah * 0.85); const rr = ar * (1 - yy / ah) * 0.92; const p = bola(g, entre(rngE, 0.16, 0.34), i % 2 ? 0x9a6236 : 0xc98d55, ax + Math.cos(i * 2.4) * rr, yy, conoM.position.z + Math.sin(i * 2.4) * rr); p.scale.y = 0.7; }
  }
  return g;
}
const monti = monticulo(scene, 1.2, -18.5, 1.12);
monticulo(entorno, -11.5, -25, 0.62); monticulo(entorno, 13.5, -26, 0.72); monticulo(entorno, -16, -19, 0.45);
// termita obrera diminuta con granito
function termita(padre, s = 1, color = 0xe8d8b8) {
  const g = new THREE.Group(); padre.add(g);
  const abd = bola(g, 0.34, color, -0.32, 0.34, 0); abd.scale.set(1.45, 0.9, 0.85);
  bola(g, 0.26, 0xd8bc8e, 0.28, 0.42, 0);
  bola(g, 0.07, 0x8a6a44, 0.48, 0.52, 0.14); bola(g, 0.07, 0x8a6a44, 0.48, 0.52, -0.14);
  for (const sz of [-1, 1]) { const ant = cil(g, 0.025, 0.02, 0.55, 0x8a6a44, 0.62, 0.72, sz * 0.16, 5); ant.rotation.z = -0.7; ant.rotation.x = sz * 0.4; }
  const patas = [];
  for (let i = 0; i < 3; i++) for (const sz of [-1, 1]) { const p = cil(g, 0.035, 0.03, 0.55, 0xb8935a, 0.32 - i * 0.3, 0.18, sz * 0.3, 5); p.rotation.x = sz * 0.75; patas.push(p); }
  g.scale.setScalar(s); g.userData.patas = patas;
  reg(t => { patas.forEach((p, i) => { p.rotation.z = Math.sin(t * 14 + i * 1.9 + s * 7) * 0.3; }); });
  return g;
}
const filaTermitas = [];
for (let i = 0; i < 9; i++) { const tm = termita(scene, 0.85); if (i % 2 === 0) bola(tm, 0.2, 0xa86a3e, 0.72, 0.62, 0);
  tm.userData = { ...tm.userData, off: i / 9 }; filaTermitas.push(tm); }
reg(t => { filaTermitas.forEach(tm => { const fr = (t * 0.055 + tm.userData.off) % 1; const x = -7.5 + fr * 15; tm.position.set(x, Math.abs(Math.sin(t * 9 + tm.userData.off * 20)) * 0.05, -11.6 + Math.sin(fr * 12.6) * 0.85); tm.rotation.y = Math.cos(fr * 12.6) * 0.35; }); });
presentador({ piel: '#8a5a3a', iris: '#2e2a20', pelo: '#14100e', estiloPelo: 'gorra', ropa: '#c9a86a', acento: '#5a7a3a', camisa: '#f7f1de', chaleco: '#8a6a44', brazos: 'senala' },
  ['sorpresa', 'normal', 'normal', 'sorpresa', 'feliz', 'sorpresa', 'normal', 'feliz']);
flechaArco(1.2, 6.4, -14.6, 6.6, 2.55, 1.4, 3, 0.1, 0xf2762e);
flechaArco(1.2, 6.4, -14.6, 6.6, 1.15, 0.2, 4, 0.4, 0x2ec4b6);
flechaArco(1.2, 6.4, -14.6, 6.6, -0.05, -1.2, 5, 0.7, 0xe77fb1);
flechaArco(1.2, 6.4, -14.6, 6.6, -1.45, -2.55, 6, 0.25, 0xffd23f);
flechaArco(1.2, 6.4, -14.6, 6.6, 2.8, 3.65, 7, 0.55, 0xd2483d);
function corteMonticulo(g) {
  const placa = caja(g, 10.5, 6.2, 0.5, 0x9a6236, 0.6, 3.1, -0.8);
  for (let i = 0; i < 24; i++) { const p = bola(g, entre(rngE, 0.2, 0.45), i % 2 ? 0x8a5530 : 0xa86a3e, entre(rngE, -4.4, 5.6), entre(rngE, 0.5, 5.8), -0.48); p.scale.z = 0.4; }
  const aguja = cono(g, 1.7, 5.4, 0xb87a48, 0.6, 8.6, -0.8, 13);
  return placa;
}
crearBeats([
  g => { textoAt(g, '9 METROS\nDE BARRO', 0, 14.6, 0.6, 9.0, '#ffd23f', 255); etiqueta(g, 'SIN OJOS', 0.6, 2.6, 3.6, 5.18);
    const tm = termita(g, 1.7); tm.position.set(-3.6, 0.1, 3.4); tm.rotation.y = -0.5; bola(tm, 0.22, 0xa86a3e, 0.72, 0.62, 0); },
  g => { corteMonticulo(g);
    const camara = bola(g, 1.85, 0x6e4525, 0.6, 2.6, 0.1); camara.scale.set(1.35, 0.85, 0.55);
    const reina = new THREE.Group(); reina.position.set(0.6, 2.35, 0.75); g.add(reina); g.userData.reina = reina;
    const abdR = bola(reina, 1.05, 0xf2e3c2, -0.5, 0, 0); abdR.scale.set(1.7, 0.85, 0.8);
    for (let i = 0; i < 5; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.82 - i * 0.07, 0.07, 7, 20), TOON(0xd8bc8e)); an.position.set(-1.55 + i * 0.55, 0, 0); an.rotation.y = Math.PI / 2; reina.add(an); }
    bola(reina, 0.42, 0xd8bc8e, 1.55, 0.18, 0);
    g.userData.huevos = [];
    for (let i = 0; i < 12; i++) { const h = bola(g, 0.24, 0xffffff, -1.8 + (i % 6) * 0.85, 1.05 + Math.floor(i / 6) * 0.42, 1.15); h.scale.y = 1.3; h.userData.fase = i * 0.8; g.userData.huevos.push(h); }
    textoAt(g, 'LA REINA GIGANTE', 0.4, 13.6, 0.6, 9.0, '#e7b8ff', 265); etiqueta(g, 'MILES AL DÍA', 0.6, 5.6, 1.6, 5.4); },
  g => { const rampa = caja(g, 9.5, 0.5, 2.6, 0xa86a3e, 0.4, 2.2, 1.2); rampa.rotation.z = 0.24;
    g.userData.obreras = [];
    for (let i = 0; i < 7; i++) { const tm = termita(g, 1.25); bola(tm, 0.24, 0x8a5530, 0.74, 0.66, 0); tm.userData.off = i / 7; g.userData.obreras.push(tm); }
    textoAt(g, 'GRANITO A GRANITO', 0.2, 11.4, 0.6, 9.0, '#ffd23f', 265); etiqueta(g, 'ALBAÑILES', 1.1, 7.6, 2.0, 5.4); },
  g => { g.userData.aire = [];
    for (let i = 0; i < 16; i++) { const a = bolaBasica(g, 0.17, i % 2 ? 0x7fe7ff : 0xffb35c, 0, 0, 2.2, 0.9); a.userData = { off: i / 16, caliente: i % 2 }; g.userData.aire.push(a); }
    etiqueta(g, 'SALE CALIENTE', 2.8, 11.8, 1.6, 5.4); guia(g, 3.6, 11.4, 1.6, 2.6, 9.6, 1.4, 0xffb35c);
    etiqueta(g, 'ENTRA FRESCO', -2.6, 5.2, 2.0, 5.28); guia(g, -3.3, 5.5, 2.0, -1.8, 3.2, 1.6, 0x7fe7ff);
    textoAt(g, 'AIRE ACONDICIONADO', 0.4, 14.8, 0.6, 9.2, '#7fe7ff', 240); },
  g => { corteMonticulo(g);
    for (const [jx, jy] of [[-2.6, 2.2], [0.6, 1.7], [3.6, 2.4], [-1.0, 4.3], [2.4, 4.6]]) {
      const jardin = bola(g, 1.15, 0x5d8a48, jx, jy, 0.15); jardin.scale.set(1.25, 0.72, 0.5);
      for (let i = 0; i < 7; i++) { const s = bola(g, 0.24, i % 2 ? 0xf7f1de : 0xd8e8b8, jx + entre(rngE, -0.9, 0.9), jy + entre(rngE, -0.4, 0.55), 0.62); s.scale.y = 0.75; } }
    for (let i = 0; i < 5; i++) { const tm = termita(g, 0.95); tm.position.set(-3.6 + i * 1.9, 0.55, 1.5); tm.rotation.y = entre(rngE, -0.7, 0.7); }
    textoAt(g, 'GRANJAS DE HONGOS', 0.4, 13.6, 0.6, 9.0, '#7fe7a0', 260); etiqueta(g, 'PARA TODAS', 0.6, 7.0, 1.6, 5.4); },
  g => { g.userData.estelas = [];
    for (let i = 0; i < 26; i++) { const e = bolaBasica(g, 0.15, [0xe77fb1, 0x2ec4b6, 0xffd23f][i % 3], 0, 0, 2.6, 0.85); e.userData.off = i / 26; g.userData.estelas.push(e); }
    textoAt(g, 'MILLONES…\nSIN JEFE', 0.2, 14.4, 0.6, 8.8, '#e7b8ff', 255); etiqueta(g, 'SIGUEN OLORES', 0.6, 3.0, 3.8, 5.4); },
  g => { const grieta = caja(g, 0.55, 4.6, 0.3, 0x4e3018, 3.1, 4.6, 2.9); grieta.rotation.z = 0.22;
    g.userData.reparadoras = [];
    for (let i = 0; i < 6; i++) { const tm = termita(g, 1.05); bola(tm, 0.22, 0xa86a3e, 0.72, 0.62, 0); tm.userData = { ...tm.userData, fase: i * 1.15, bx: 1.9 + (i % 3) * 1.15, by: 2.6 + Math.floor(i / 3) * 2.3 }; g.userData.reparadoras.push(tm); }
    textoAt(g, 'SE REPARA\nEN HORAS', 0.2, 14.2, 0.6, 8.8, '#7fe7a0', 255); etiqueta(g, 'DURA DÉCADAS', -2.1, 8.6, 2.4, 5.28); guia(g, -2.2, 8.3, 2.4, -0.6, 7.2, 1.8); },
  g => { for (let i = 0; i < 6; i++) { const hormiga = new THREE.Group(); hormiga.position.set(-3.8 + i * 1.55, 0.1, 3.2 - (i % 2) * 0.9); hormiga.rotation.y = -0.4 + (i % 3) * 0.3; g.add(hormiga);
      bola(hormiga, 0.42, 0xb0503a, -0.5, 0.42, 0).scale.set(1.35, 0.9, 0.85); bola(hormiga, 0.3, 0xc96044, 0.25, 0.5, 0); bola(hormiga, 0.34, 0xb0503a, 0.85, 0.58, 0);
      for (let p = 0; p < 3; p++) for (const sz of [-1, 1]) { const pata = cil(hormiga, 0.04, 0.035, 0.7, 0x8a3a28, 0.35 - p * 0.3, 0.22, sz * 0.36, 5); pata.rotation.x = sz * 0.8; }
      const hoja = bola(hormiga, 0.62, 0x3fae6a, 0.95, 1.35, 0); hoja.scale.set(1, 1.25, 0.22); hoja.rotation.z = 0.4;
      (g.userData.hormigas = g.userData.hormigas || []).push({ m: hormiga, y0: 0.1, fase: i * 1.1 }); }
    textoAt(g, '¿Y LAS HORMIGAS\nGRANJERAS?', 0.2, 14.2, 0.6, 8.8, '#7fe7ff', 250); etiqueta(g, 'QUÍMICA Y EQUIPO', 1.1, 6.8, 2.6, 5.4); },
], [[0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.reina) { const s = 1 + Math.sin(t * 2.6) * 0.05; g.userData.reina.scale.set(s, 2 - s, s); }
  if (g.userData.huevos) g.userData.huevos.forEach(h => { h.position.y += Math.sin(t * 3 + h.userData.fase) * 0.0022; });
  if (g.userData.obreras) g.userData.obreras.forEach(tm => { const fr = (t * 0.07 + tm.userData.off) % 1; tm.position.set(-4.2 + fr * 9.2, 1.15 + fr * 2.2 + Math.abs(Math.sin(t * 9 + tm.userData.off * 18)) * 0.05, 2.1); tm.rotation.z = 0.24; });
  if (g.userData.aire) g.userData.aire.forEach(a => { const fr = (t * 0.18 + a.userData.off) % 1;
    if (a.userData.caliente) a.position.set(1.2 + Math.sin(fr * 9) * 0.7, 9.8 + fr * 4.6, 2.2);
    else a.position.set(-4.6 + fr * 4.4, 6.4 - fr * 3.4 + Math.sin(fr * 7) * 0.4, 2.4); });
  if (g.userData.estelas) g.userData.estelas.forEach(e => { const fr = (t * 0.1 + e.userData.off) % 1; const a = fr * 6.28; e.position.set(1.2 + Math.cos(a) * (3.4 + Math.sin(fr * 18.8) * 0.8), 5.6 + Math.sin(a) * 3.6, 2.6); });
  if (g.userData.reparadoras) g.userData.reparadoras.forEach(tm => { tm.position.set(tm.userData.bx + Math.sin(t * 2.6 + tm.userData.fase) * 0.3, tm.userData.by + Math.abs(Math.sin(t * 6 + tm.userData.fase)) * 0.08, 3.3); tm.rotation.y = -0.8 + Math.sin(t * 2 + tm.userData.fase) * 0.3; });
  if (g.userData.hormigas) g.userData.hormigas.forEach(h => { h.m.position.y = h.y0 + Math.abs(Math.sin(t * 7 + h.fase)) * 0.07; h.m.rotation.z = Math.sin(t * 5 + h.fase) * 0.05; }); });
const PLANOS = [
  { p0: [0, 9.2, 11], p1: [0, 8.7, 8], l0: [0.6, 6.4, -16], l1: [0.6, 6.4, -16] },
  { p0: [-4.5, 8.4, 8], p1: [-5, 8, 5.5], l0: [0.6, 5.8, -16], l1: [0.6, 5.8, -16] },
  { p0: [4.5, 7.8, 8], p1: [5, 7.4, 5.5], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [0, 10.2, 13], p1: [0, 9.7, 10], l0: [0.6, 7.2, -16], l1: [0.6, 7.2, -16] },
  { p0: [-4, 8.6, 9], p1: [-4.5, 8.2, 6.5], l0: [0.6, 6.0, -16], l1: [0.6, 6.0, -16] },
  { p0: [0, 9.6, 12], p1: [0, 9.1, 9], l0: [0.6, 6.8, -16], l1: [0.6, 6.8, -16] },
  { p0: [4, 9, 10], p1: [4.5, 8.6, 7.5], l0: [0.2, 6.4, -16], l1: [0.2, 6.4, -16] },
  { p0: [0, 9.2, 11], p1: [0, 8.7, 8], l0: [0.6, 6.4, -16], l1: [0.6, 6.4, -16] },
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
