// ¿Sabías Que? 60 · Las vacas tienen mejores amigas (tanda 60 n.º 4, lote 1)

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

// ¿SABÍAS QUE? 60 · MOTION: las vacas tienen mejores amigas (tipografía + granja)
fondoMotion({ base: '#14281a', patron: '#1f3d28', acento: '#57b84a', semilla: 71 });
presentador({ piel: '#e8a878', iris: '#3a2a20', pelo: '#7a3a1e', estiloPelo: 'mono', lazoPelo: true, ropa: '#d2483d', delantal: '#f7f1de', camisa: '#f7f1de', brazos: 'palmas' },
  ['sorpresa', 'feliz', 'normal', 'preocupada', 'feliz', 'sorpresa', 'feliz', 'sorpresa']);
function vaca(padre, x, y, z, s, manchas, ry) {
  const g = new THREE.Group(); g.position.set(x, y + 1.05, z); g.scale.setScalar(s * 1.12); g.rotation.y = ry || 0; padre.add(g);
  const cu = bola(g, 1.05, 0xf7f1de, 0, 1.35, 0); cu.scale.set(1.5, 0.88, 0.82);
  for (const [mx, my, mz, mr] of manchas) { const m = bola(g, mr, 0x4a3428, mx, my, mz); m.scale.set(1.15, 0.8, 0.4); }
  const cabeza = bola(g, 0.72, 0xf7f1de, 1.85, 1.75, 0); cabeza.scale.set(1, 0.95, 0.85);
  const hocico = bola(g, 0.5, 0xf2b8c8, 2.42, 1.42, 0); hocico.scale.set(0.75, 0.72, 0.9);
  bola(g, 0.1, 0xb86a82, 2.72, 1.48, 0.24); bola(g, 0.1, 0xb86a82, 2.72, 1.48, -0.24);
  bola(g, 0.13, 0x2a1e26, 2.18, 2.0, 0.52); bola(g, 0.13, 0x2a1e26, 2.18, 2.0, -0.52);
  bolaBasica(g, 0.045, 0xffffff, 2.26, 2.09, 0.62);
  for (const sz of [-1, 1]) { const cuerno = cono(g, 0.14, 0.62, 0xe8dcc2, 1.62, 2.5, sz * 0.48); cuerno.rotation.x = sz * 0.55;
    const oreja = bola(g, 0.3, 0xf2b8c8, 1.55, 2.05, sz * 0.78); oreja.scale.set(0.65, 0.5, 1); }
  bola(g, 0.42, 0x4a3428, 1.7, 2.32, 0).scale.set(1, 0.55, 0.9);
  const ubre = bola(g, 0.55, 0xf2b8c8, -0.95, 0.62, 0); ubre.scale.set(1, 0.78, 0.9);
  for (const [lx, lz] of [[0.95, 0.5], [0.95, -0.5], [-1.0, 0.5], [-1.0, -0.5]]) {
    cil(g, 0.21, 0.25, 1.15, 0xf2ead8, lx, 0.58, lz, 9);
    caja(g, 0.48, 0.24, 0.42, 0x4a3428, lx + 0.06, 0.12, lz); }
  const cola = cil(g, 0.09, 0.13, 1.5, 0xf2ead8, -1.72, 1.25, 0, 7); cola.rotation.z = 0.24;
  bola(g, 0.24, 0x4a3428, -1.92, 0.48, 0).scale.y = 1.35;
  const cencerro = bola(g, 0.24, 0xf2c53d, 1.62, 0.92, 0); cencerro.scale.y = 1.15;
  g.userData = { cola, cabeza, y0: y + 1.05, fase: x * 1.9 + z }; return g;
}
const MANCHAS1 = [[-0.5, 1.7, 0.78, 0.55], [0.65, 1.25, 0.82, 0.42], [-1.15, 1.3, -0.78, 0.48], [0.2, 1.95, -0.7, 0.4]];
const MANCHAS2 = [[0.45, 1.75, 0.78, 0.5], [-0.75, 1.35, 0.82, 0.44], [1.0, 1.3, -0.78, 0.4], [-0.25, 2.0, -0.68, 0.46]];
function corazonMini(padre, x, y, z, s, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 0.8, col, -0.4, 0.32, 0); bola(g, 0.8, col, 0.4, 0.32, 0);
  const punta = cono(g, 0.96, 1.6, col, 0, -0.58, 0); punta.rotation.z = Math.PI; punta.scale.z = 0.62;
  g.userData = { y0: y, s0: s, fase: x * 2.1 }; return g;
}
function pastoMini(padre, semilla, y) {
  const rngP = rngSemilla(semilla);
  for (let i = 0; i < 26; i++) { const h = bola(padre, entre(rngP, 0.3, 0.62), i % 3 ? 0x3f9e4d : 0x57b84a, entre(rngP, -6.4, 7.2), y, entre(rngP, 0.6, 3.2)); h.scale.y = 0.38; }
  for (let i = 0; i < 9; i++) { const p = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xffffff][i % 3] }); p.position.set(entre(rngP, -6, 7), y - 0.1, entre(rngP, 0.8, 3)); p.scale.setScalar(1.05); padre.add(p); }
}
crearBeats([
  g => { textoAt(g, '¿MEJORES\nAMIGAS?', 0.6, 12.6, 1.5, 9.4, '#ffffff', 270);
    g.userData.vacas = [vaca(g, -1.6, 1.6, 1.5, 1.12, MANCHAS1, 0.12), vaca(g, 3.6, 1.6, 1.1, 1.0, MANCHAS2, Math.PI - 0.15)];
    g.userData.corazon = corazonMini(g, 1.0, 7.6, 1.9, 0.95, 0xe86a98);
    pastoMini(g, 81, 1.55); },
  g => { textoAt(g, 'PASTAN\nJUNTAS', 0.6, 12.8, 1.5, 9.2, '#7fe7a0', 270);
    g.userData.vacas = [vaca(g, -2.2, 1.6, 1.7, 1.05, MANCHAS1, 0.3), vaca(g, 2.9, 1.6, 1.3, 0.98, MANCHAS2, -0.25)];
    g.userData.vacas.forEach(v => { v.userData.cabeza.position.y = 1.15; });
    etiqueta(g, 'TODO EL DÍA', 0.6, 6.4, 2.0, 6.4); pastoMini(g, 83, 1.55); },
  g => { textoAt(g, 'RECUERDAN\nCARAS', 0.6, 12.8, 1.5, 9.2, '#ffd23f', 265);
    g.userData.vacas = [vaca(g, -3.4, 1.7, 1.5, 1.0, MANCHAS1, 0.35)];
    for (let i = 0; i < 3; i++) { const burb = new THREE.Group(); burb.position.set(1.1 + i * 2.5, 7.9 - (i % 2) * 0.7, 1.7); g.add(burb);
      bola(burb, 1.05, 0xffffff, 0, 0, 0).scale.set(1.1, 0.95, 0.5);
      bola(burb, 0.55, 0xf7f1de, 0, 0.05, 0.42); bola(burb, 0.34, 0xf2b8c8, 0.3, -0.22, 0.72).scale.set(0.8, 0.7, 0.6);
      bola(burb, 0.3, [0x4a3428, 0x8a5a32, 0x2a2a2e][i], -0.28, 0.42, 0.66).scale.set(1, 0.7, 0.5);
      bola(burb, 0.09, 0x2a1e26, 0.22, 0.28, 0.88);
      burb.userData = { y0: burb.position.y, fase: i * 1.4 }; (g.userData.burbujas = g.userData.burbujas || []).push(burb); }
    pastoMini(g, 85, 1.65); },
  g => { textoAt(g, 'SEPARADAS:\n¡NERVIOS!', 0.6, 12.8, 1.5, 9.4, '#ff8a5c', 255);
    g.userData.vacas = [vaca(g, -3.9, 1.6, 1.6, 1.02, MANCHAS1, 0.2), vaca(g, 4.9, 1.6, 1.2, 0.95, MANCHAS2, Math.PI - 0.2)];
    const cerca = FND.prop('cerca', { n: 5 }); cerca.position.set(0.5, 1.55, 2.1); cerca.scale.setScalar(1.25); g.add(cerca);
    let px = -3.4, py = 8.9; const pts = [[-2.2, 8.9], [-1.8, 10.3], [-1.4, 7.8], [-1.0, 8.9], [0.2, 8.9], [0.6, 10.5], [1.0, 7.7], [1.4, 8.9], [2.8, 8.9]];
    for (const [nx, ny] of pts) { guia(g, px, py, 1.9, nx, ny, 1.9, 0xd2483d); px = nx; py = ny; }
    pastoMini(g, 87, 1.55); },
  g => { textoAt(g, 'JUNTAS:\nCALMA', 0.6, 12.8, 1.5, 9.2, '#7fe7a0', 275);
    g.userData.vacas = [vaca(g, -1.7, 1.15, 1.6, 1.1, MANCHAS1, 0.1), vaca(g, 3.4, 1.15, 1.2, 1.0, MANCHAS2, Math.PI - 0.12)];
    g.userData.corazones = [corazonMini(g, 0.9, 7.4, 1.9, 0.8, 0xe86a98), corazonMini(g, -2.6, 6.6, 1.9, 0.55, 0xe88bb0), corazonMini(g, 4.3, 6.8, 1.9, 0.55, 0xd2483d)];
    etiqueta(g, 'A DESCANSAR', 0.6, 5.2, 2.1, 6.6); pastoMini(g, 89, 1.1); },
  g => { textoAt(g, 'EL PULSO\nBAJA', 0.6, 12.8, 1.5, 9.2, '#7fe7ff', 270);
    g.userData.corazon = corazonMini(g, -3.3, 7.6, 1.8, 1.25, 0xd2483d);
    let px = -1.2, py = 7.6; const pts = [[0.2, 7.6], [0.7, 8.7], [1.2, 6.7], [1.7, 7.6], [3.4, 7.6], [3.9, 8.5], [4.4, 6.9], [4.9, 7.6], [6.2, 7.6]];
    for (const [nx, ny] of pts) { guia(g, px, py, 1.9, nx, ny, 1.9, 0x2ec4b6); px = nx; py = ny; }
    g.userData.barras = barrasContador(g, 1.1, 1.3, 1.7, 8, 0x2ec4b6, 0.72, 3.4);
    etiqueta(g, 'MEDIDO', -3.6, 4.3, 2.0, 4.8); },
  g => { textoAt(g, 'MÁS LECHE\nCON AMIGAS', 0.6, 12.8, 1.5, 9.6, '#ffd23f', 250);
    g.userData.vacas = [vaca(g, -3.2, 1.6, 1.5, 1.05, MANCHAS2, 0.15), vaca(g, 1.9, 1.6, 1.1, 0.95, MANCHAS1, -0.1)];
    const cubo = FND.prop('cubo', { color: 0xdfe9f2 }); cubo.position.set(4.9, 1.55, 2.2); cubo.scale.setScalar(1.7); g.add(cubo);
    const leche = cil(g, 0.72, 0.72, 0.18, 0xffffff, 4.9, 3.35, 2.2, 16); g.userData.leche = leche;
    const granero = new THREE.Group(); granero.position.set(5.3, 5.2, 0.6); granero.scale.setScalar(0.85); g.add(granero);
    caja(granero, 3.6, 2.9, 2.6, 0xb0503a, 0, 1.45, 0); const te = cono(granero, 2.9, 1.7, 0x7a3a2a, 0, 3.75, 0, 4); te.rotation.y = Math.PI / 4; te.scale.z = 0.78;
    caja(granero, 1.5, 2.0, 0.2, 0x8a3a2a, 0, 1.0, 1.35); caja(granero, 1.1, 1.1, 0.2, 0xf7f1de, 0, 2.6, 1.35);
    pastoMini(g, 91, 1.55); },
  g => { textoAt(g, 'LA AMISTAD\nSE MUGE', 0.6, 12.8, 1.5, 9.6, '#e88bb0', 255);
    const oveja = new THREE.Group(); oveja.position.set(2.4, 1.7, 1.6); oveja.scale.setScalar(1.25); g.add(oveja); g.userData.oveja = oveja;
    const rngO = rngSemilla(93);
    for (let i = 0; i < 22; i++) bola(oveja, entre(rngO, 0.42, 0.68), 0xffffff, entre(rngO, -1.15, 1.15), 1.25 + entre(rngO, -0.45, 0.55), entre(rngO, -0.55, 0.55));
    bola(oveja, 0.5, 0x4a4a52, 1.65, 1.5, 0).scale.set(1.05, 0.95, 0.85);
    bola(oveja, 0.11, 0xffffff, 1.92, 1.66, 0.34); bola(oveja, 0.11, 0xffffff, 1.92, 1.66, -0.34);
    bola(oveja, 0.06, 0x14181c, 1.99, 1.66, 0.4); bola(oveja, 0.06, 0x14181c, 1.99, 1.66, -0.4);
    for (const sz of [-1, 1]) bola(oveja, 0.26, 0x4a4a52, 1.35, 1.72, sz * 0.52).scale.set(0.6, 0.45, 1);
    for (const [lx, lz] of [[0.8, 0.42], [0.8, -0.42], [-0.8, 0.42], [-0.8, -0.42]]) cil(oveja, 0.13, 0.15, 0.95, 0x4a4a52, lx, 0.48, lz, 8);
    const foto = new THREE.Group(); foto.position.set(-3.4, 6.9, 1.7); foto.rotation.z = -0.07; g.add(foto); g.userData.foto = foto;
    caja(foto, 3.5, 4.3, 0.2, 0xf7f1de, 0, 0, 0); caja(foto, 3.0, 3.2, 0.24, 0x8fd0e8, 0, 0.35, 0.02);
    bola(foto, 0.62, 0xf6c89f, 0, 0.75, 0.22); bola(foto, 0.66, 0x7a3a1e, 0, 1.18, 0.18).scale.set(1, 0.62, 0.7);
    caja(foto, 1.5, 1.25, 0.3, 0xd2483d, 0, -0.65, 0.2);
    etiqueta(g, '¿RECONOCEN CARAS?', 0.6, 4.5, 2.0, 8.0); pastoMini(g, 95, 1.65); },
], [[0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.vacas) g.userData.vacas.forEach(v => { v.position.y = v.userData.y0 + Math.abs(Math.sin(t * (b === 3 ? 4.4 : 2.2) + v.userData.fase)) * (b === 3 ? 0.12 : 0.05);
    v.userData.cola.rotation.x = Math.sin(t * 3.1 + v.userData.fase) * 0.55;
    if (b !== 1) v.userData.cabeza.position.y = 1.75 + Math.sin(t * 1.7 + v.userData.fase) * 0.07; });
  if (g.userData.corazon) { const s = g.userData.corazon.userData.s0 * (1 + Math.max(0, Math.sin(t * (b === 5 ? 3.2 : 4.6))) * 0.14); g.userData.corazon.scale.setScalar(s); g.userData.corazon.position.y = g.userData.corazon.userData.y0 + Math.sin(t * 1.9) * 0.16; }
  if (g.userData.corazones) g.userData.corazones.forEach(c => { c.position.y = c.userData.y0 + Math.sin(t * 2.3 + c.userData.fase) * 0.3; c.rotation.z = Math.sin(t * 1.7 + c.userData.fase) * 0.13; });
  if (g.userData.burbujas) g.userData.burbujas.forEach(bu => { bu.position.y = bu.userData.y0 + Math.sin(t * 1.8 + bu.userData.fase) * 0.22; });
  if (g.userData.barras) setBarras(g.userData.barras, 1 - popK(k, 0.1, 0.7) * 0.55, t);
  if (g.userData.leche) g.userData.leche.position.y = 3.35 + Math.sin(t * 2.8) * 0.05;
  if (g.userData.oveja) { g.userData.oveja.position.y = 1.7 + Math.abs(Math.sin(t * 2.8)) * 0.14; g.userData.oveja.rotation.y = Math.sin(t * 0.9) * 0.28; }
  if (g.userData.foto) g.userData.foto.rotation.z = -0.07 + Math.sin(t * 1.3) * 0.04;
});
const PLANOS = [
  { p0: [0, 7.6, 7], p1: [0, 7.3, 4.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [2.2, 7.2, 6], p1: [1.8, 7, 3.5], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [-2.2, 7.4, 6], p1: [-1.8, 7.1, 3.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [0, 7.8, 7.5], p1: [0, 7.5, 5], l0: [0.4, 7.4, -12], l1: [0.4, 7.4, -12] },
  { p0: [1.8, 7.4, 7], p1: [1.4, 7.1, 4.5], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [-1.8, 7.2, 6.5], p1: [-1.4, 7, 4], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [0, 7.6, 7], p1: [0, 7.3, 4.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [0, 7.8, 9], p1: [0, 7.5, 6.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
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
