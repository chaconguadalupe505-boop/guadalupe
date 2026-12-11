// Autos en 60 · Cómo ve el mundo un auto que se maneja solo (tanda 60 n.º 4, lote 4)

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


// AUTOS EN 60 · TÉCNICO: cómo ve un auto autónomo (pieza etiquetada por beat)
scene.fog = new THREE.Fog(0x2a3a5e, 70, 300);
FND.cielo(scene, { arriba: '#16264d', medio: '#3d5a96', abajo: '#ffb37a', nubes: 16, noche: true, semilla: 41 });
FND.capaLejana(scene, { tema: 'ciudad', color: 0x24365e, ancho: 380, alto: 66, y: 18, z: -98, semilla: 42 });
FND.suelo(scene, { color: 0x39424e, manchas: ['#2e3642', '#46525f', '#55636f'], radio: 95, x: 0, z: -28, y: -0.05, rep: 13, semilla: 43 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(44);
for (let i = 0; i < 12; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 15, 26), entre(rngE, -64, -38), entre(rngE, 1.1, 2.3), entre(rngE, 0.5, 1.2), true);
bola(entorno, 2.6, 0xffc98a, -25, 19, -58);
// edificios con ventanas encendidas (medio) + faroles y árboles (frente)
for (const [bx, bz, bw, bh, col] of [[-13,-24,6,13,0x4a5a78],[-7.5,-27,5,17,0x5a6a8c],[8,-26,5.5,15,0x46587a],[14,-23,6,11,0x54688e],[-17,-19,5,9,0x3d4e6e],[17.5,-18,5,10,0x42557a]]) {
  caja(entorno, bw, bh, 4, col, bx, bh/2, bz); caja(entorno, bw+0.4, 0.4, 4.4, 0x2c3a52, bx, bh+0.2, bz);
  for (let vi = 0; vi < 18; vi++) plano(entorno, 0.62, 0.8, rngE() < 0.72 ? 0xffd98a : 0x9fc6e8, bx-bw/2+0.8+(vi%4)*(bw-1.6)/3, 1.6+Math.floor(vi/4)*(bh-2.6)/4, bz+2.05);
}
for (const [fx, fz] of [[-7,-9],[7,-9],[-8.5,-17],[8.5,-17]]) { const f = FND.prop('farol', { h: 3.4 }); f.position.set(fx, 0, fz); entorno.add(f); }
for (const [ax, az, ah] of [[-10,-13,6.5],[10.5,-14,7.5],[-12,-20,8],[12.5,-21,7]]) { const a = FND.prop('arbol', { h: ah, semilla: ax*2, hojas: ['#2e5a3a','#3a6e46'] }); a.position.set(ax, 0, az); entorno.add(a); }
// calle con líneas y paso de cebra
caja(entorno, 15, 0.1, 34, 0x2e3642, 0, 0.05, -16);
for (let i = 0; i < 7; i++) caja(entorno, 0.34, 0.13, 2.1, 0xf7f1de, 0, 0.09, -4-i*4.4);
for (let i = 0; i < 6; i++) caja(entorno, 1.5, 0.13, 0.85, 0xf2f7fa, -5.4+i*2.15, 0.09, -8.6);
FND.particulas(scene, { n: 55, color: 0xffe9b0, size: 0.38, centro: [0, 8, -16], dims: [40, 15, 24], vel: 0.35, opacidad: 0.45, semilla: 45 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#1c2a3a', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// el AUTO protagonista
const auto = new THREE.Group(); auto.position.set(0.4, 0, -14); scene.add(auto);
const ruedas = [];
{
  caja(auto, 5.6, 1.25, 2.7, 0x2ec4b6, 0, 1.25, 0);
  const morro = caja(auto, 1.5, 0.8, 2.5, 0x25a89a, 3.1, 1.05, 0); morro.rotation.z = -0.1;
  caja(auto, 3.1, 1.35, 2.45, 0x1d7a70, -0.3, 2.45, 0);
  caja(auto, 2.85, 1.05, 2.52, 0xbfe3f2, -0.3, 2.5, 0);
  caja(auto, 0.24, 1.1, 2.54, 0x1d7a70, -0.3, 2.5, 0);
  caja(auto, 5.7, 0.34, 2.8, 0x37424e, 0, 0.62, 0);
  plano(auto, 0.7, 0.42, 0xfff3a0, 3.86, 1.25, 0.8); plano(auto, 0.7, 0.42, 0xfff3a0, 3.86, 1.25, -0.8);
  plano(auto, 0.55, 0.4, 0xff5a4d, -2.86, 1.35, 0.85); plano(auto, 0.55, 0.4, 0xff5a4d, -2.86, 1.35, -0.85);
  for (const [wx, wz] of [[-1.95,1.35],[2.15,1.35],[-1.95,-1.35],[2.15,-1.35]]) {
    const r = cil(auto, 0.78, 0.78, 0.42, 0x22262c, wx, 0.78, wz, 18); r.rotation.x = Math.PI/2; ruedas.push(r);
    const tap = cil(auto, 0.4, 0.4, 0.46, 0xdfe9f2, wx, 0.78, wz, 12); tap.rotation.x = Math.PI/2; ruedas.push(tap);
  }
  // cámaras en esquinas + radar frontal
  for (const [cx, cz] of [[1.35,1.25],[1.35,-1.25],[-1.95,1.25],[-1.95,-1.25]]) { bola(auto, 0.24, 0x37424e, cx, 3.05, cz); bolaBasica(auto, 0.11, 0x7fe7ff, cx+0.12, 3.12, cz+(cz>0?0.16:-0.16)); }
  caja(auto, 0.5, 0.55, 1.1, 0x37424e, 3.55, 0.85, 0);
}
const lidar = new THREE.Group(); lidar.position.set(-0.3, 3.35, 0); auto.add(lidar);
cil(lidar, 0.16, 0.22, 0.4, 0x37424e, 0, 0, 0, 10);
const lidarCabeza = cil(lidar, 0.52, 0.52, 0.62, 0xf2c53d, 0, 0.5, 0, 18);
bolaBasica(lidar, 0.16, 0xff5a4d, 0.5, 0.5, 0);
const hazLidar = plano(auto, 9.5, 0.34, 0x7fe7ff, 3.6, 3.85, 0, 0.4); hazLidar.rotation.y = 0;
reg(t => { lidar.rotation.y = t * 3.4; auto.position.y = Math.sin(t*2.1)*0.045; auto.position.x = 0.4 + Math.sin(t*0.55)*0.5; ruedas.forEach(r => { r.rotation.y = t*2.2; }); hazLidar.material.opacity = 0.26+0.18*(0.5+0.5*Math.sin(t*6)); });
// peatón chibi cruzando (reacciona: se detiene y saluda)
const TEX_PE = ['normal','sorpresa','feliz'].map(c => texAnim({ piel:'#8a5a3a', iris:'#2e1c12', pelo:'#14100e', estiloPelo:'corto', ropa:'#e2483d', acento:'#f7f1de', camisa:'#f7f1de', brazos:'palmas', cara:c }));
const peatonG = new THREE.Group(); peatonG.position.set(4.6, 0, -10.5); scene.add(peatonG);
const peaton = persona(peatonG, TEX_PE[0][0], 0, 0, 0, 0.92);
reg((t,b) => { peatonG.position.x = b < 5 ? 4.6 - Math.min(2.6, t*0.14 % 3.4) : 2.1 + Math.sin(t*1.8)*0.16; animarChar(peaton, TEX_PE, t, b===5?2:(b===6?1:0), PIE*0.92 + Math.abs(Math.sin(t*4.2))*0.07); });
presentador({ piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'gorra', ropa: '#2e6ad9', acento: '#f2c53d', camisa: '#f7f1de', chaleco: '#f2762e', brazos: 'senala' },
  ['sorpresa','normal','sorpresa','normal','normal','feliz','preocupada','feliz']);
crearBeats([
  g => { textoAt(g, 'SIN\nCONDUCTOR', 0.4, 9.6, 1, 9.0, '#ffd23f', 250);
    const vol = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.17, 8, 30), TOON(0x37424e)); vol.position.set(-3.9, 5.6, 1.6); g.add(vol);
    caja(g, 2.2, 0.24, 0.2, 0x37424e, -3.9, 5.6, 1.6); bola(g, 0.34, 0xf2c53d, -3.9, 5.6, 1.7);
    const x1 = caja(g, 3.4, 0.4, 0.24, 0xd2483d, -3.9, 5.6, 2.0); x1.rotation.z = 0.75; const x2 = caja(g, 3.4, 0.4, 0.24, 0xd2483d, -3.9, 5.6, 2.0); x2.rotation.z = -0.75;
    etiqueta(g, 'VE 360°', 3.9, 5.9, 1.2, 4.8); guia(g, 3.4, 6.0, 1.2, 1.2, 4.4, 1.2); },
  g => { etiqueta(g, 'EL LÁIDAR', -3.6, 8.6, 1, 5.6); guia(g, -2.9, 8.5, 1, -0.2, 4.3, 1);
    textoAt(g, 'PULSOS\nDE LUZ', 3.2, 9.8, 1, 6.6, '#7fe7ff', 230);
    g.userData.pulsos = []; for (let i=0;i<3;i++){ const an = anillo(g, 1.6+i*1.5, 0.09, 0x7fe7ff, 0.1, 4.0, 0.8); g.userData.pulsos.push(an); } },
  g => { textoAt(g, 'MILLONES\nDE PUNTOS', 0.4, 10.2, 1, 9.0, '#7fe7a0', 240);
    const rngP = rngSemilla(51); g.userData.puntos = [];
    for (let i=0;i<130;i++){ const px = entre(rngP,-6,6.8), py = 0.4+Math.pow(rngP(),1.6)*5.6; const p = bolaBasica(g, 0.09+rngP()*0.08, [0x7fe7ff,0xffd23f,0x7fe7a0,0xffffff][i%4], px, py, entre(rngP,-1,2.2), 0.95); p.userData.fase = rngP()*6.28; g.userData.puntos.push(p); }
    etiqueta(g, 'EN 3D', 4.3, 3.4, 1.4, 4.2); },
  g => { etiqueta(g, 'LAS CÁMARAS', 3.5, 9.2, 1, 6.4); guia(g, 2.9, 9.1, 1, 1.3, 4.2, 1);
    const sem = new THREE.Group(); sem.position.set(-4.4, 0, 1.4); g.add(sem);
    cil(sem, 0.14, 0.18, 5.6, 0x37424e, 0, 2.8, 0, 10); caja(sem, 1.15, 3.0, 0.7, 0x22262c, 0, 6.6, 0);
    g.userData.luces = [bolaBasica(sem,0.4,0xff5a4d,0,7.55,0.42), bolaBasica(sem,0.4,0xffd23f,0,6.6,0.42), bolaBasica(sem,0.4,0x57d95a,0,5.65,0.42)];
    const sen = new THREE.Group(); sen.position.set(4.6, 0, 0.6); g.add(sen);
    cil(sen, 0.12, 0.15, 4.2, 0x8a939c, 0, 2.1, 0, 8);
    const rombo = caja(sen, 1.9, 1.9, 0.16, 0xf2c53d, 0, 5.1, 0); rombo.rotation.z = Math.PI/4;
    textoAt(sen, '30', 0, 5.1, 0.2, 1.7, '#22262c', 300); },
  g => { etiqueta(g, 'EL RADAR', -3.8, 8.8, 1, 5.4); guia(g, -3.1, 8.7, 1, 2.6, 2.2, 1);
    textoAt(g, 'VE EN\nLA NIEBLA', 3.6, 10.0, 1, 6.8, '#ffffff', 230);
    g.userData.ondas = []; for (let i=0;i<3;i++){ const an = new THREE.Mesh(new THREE.TorusGeometry(1.1+i*1.15, 0.11, 8, 30, 1.9), TOON(0xf2762e)); an.position.set(3.9, 1.6, 1.0); an.rotation.z = -0.95; g.add(an); g.userData.ondas.push(an); }
    const niebla = bola(g, 3.4, 0xdfe9f2, 4.6, 2.6, -0.6); niebla.scale.set(1.3,0.62,0.8); niebla.material.transparent = true; niebla.material.opacity = 0.4; },
  g => { textoAt(g, 'DECIDE\nSOLO', 0.4, 10.4, 1, 8.6, '#ffd23f', 260);
    etiqueta(g, 'MAPA VIVO', -4.0, 7.6, 1, 5.8); guia(g, -3.3, 7.5, 1, -0.4, 4.6, 1);
    g.userData.ruta = []; let px=-5.6, py=1.2; for (const [nx,ny] of [[-3,1.8],[-0.6,1.5],[1.6,2.6],[3.8,3.4],[5.8,4.6]]) { guia(g, px, py, 1.6, nx, ny, 1.6, 0x57d95a); px=nx; py=ny; }
    const freno = FND.prop('cartel', { texto: '¡FRENA!', semilla: 53 }); freno.scale.setScalar(0.72); freno.position.set(4.5, 0, 2.2); g.add(freno); },
  g => { textoAt(g, '¿Y LA\nNIEVE?', 0.4, 10.2, 1, 8.4, '#bfe3f2', 260);
    for (const [cx,cz] of [[-4.4,2.2],[-2.6,3.0],[4.4,2.4]]) { const conoO = cono(g, 0.62, 1.5, 0xf2762e, cx, 0.75, cz, 14); caja(g, 1.05, 0.34, 1.05, 0xffffff, cx, 0.85, cz); caja(g, 1.3, 0.16, 1.3, 0xd2483d, cx, 0.08, cz); }
    const rngN = rngSemilla(57); g.userData.copos = [];
    for (let i=0;i<70;i++){ const c = bolaBasica(g, 0.09+rngN()*0.09, 0xffffff, entre(rngN,-6.5,6.5), entre(rngN,0.5,9), entre(rngN,0,3), 0.95); c.userData={off:rngN(),bx:c.position.x}; g.userData.copos.push(c); }
    etiqueta(g, '¡OBRAS!', 4.2, 6.4, 1, 4.8); },
  g => { textoAt(g, '¿TE SUBIRÍAS?', 0.4, 10.0, 1, 9.4, '#ffd23f', 240);
    etiqueta(g, 'SIN VOLANTE', -4.1, 6.6, 1, 6.0); guia(g, -3.4, 6.5, 1, -0.8, 4.2, 1);
    const rngS = rngSemilla(59); for (let i=0;i<24;i++) bolaBasica(g, 0.11+rngS()*0.1, 0xffffff, entre(rngS,-7,7), entre(rngS,7,12), entre(rngS,-1,2)); },
], [[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.pulsos) g.userData.pulsos.forEach((a,j)=>{ const s=1+Math.sin(t*3.6-j*1.2)*0.16; a.scale.set(s,s,1); });
  if (g.userData.puntos) g.userData.puntos.forEach(p=>{ p.position.y += Math.sin(t*2.6+p.userData.fase)*0.0035; });
  if (g.userData.luces) g.userData.luces.forEach((l,j)=>{ const act = Math.floor(t*0.9)%3===j; l.material.opacity = act?1:0.22; l.material.transparent = true; l.scale.setScalar(act?1.25:0.9); });
  if (g.userData.ondas) g.userData.ondas.forEach((a,j)=>{ const s=1+Math.sin(t*4-j*1.1)*0.13; a.scale.set(s,s,1); });
  if (g.userData.copos) g.userData.copos.forEach(c=>{ const fr=(t*0.32+c.userData.off)%1; c.position.y=9.2-fr*8.8; c.position.x=c.userData.bx+Math.sin(t*1.7+c.userData.off*9)*0.35; });
});

const PLANOS = [
  { p0: [1, 7.0, 7], p1: [0, 6.6, 4.5], l0: [0.4, 4.6, -14], l1: [0.4, 4.6, -14] },
  { p0: [-6.5, 5.5, 2], p1: [-5.8, 5.2, 0], l0: [0.2, 3.8, -14], l1: [0.2, 3.8, -14] },
  { p0: [5.5, 6.5, 2], p1: [4.8, 6.2, 0], l0: [0, 4.8, -14], l1: [0, 4.8, -14] },
  { p0: [-5, 6.8, 3], p1: [-4.4, 6.5, 1], l0: [0.4, 5.0, -14], l1: [0.4, 5.0, -14] },
  { p0: [6, 5.2, 1], p1: [5.3, 5, -1], l0: [0, 4.0, -14], l1: [0, 4.0, -14] },
  { p0: [-4, 7.8, 5], p1: [-3.4, 7.5, 3], l0: [0.4, 5.2, -14], l1: [0.4, 5.2, -14] },
  { p0: [4.5, 5.6, 3], p1: [4, 5.3, 1], l0: [0, 4.2, -14], l1: [0, 4.2, -14] },
  { p0: [0, 8.2, 13], p1: [0, 7.8, 10.5], l0: [0.4, 4.8, -14], l1: [0.4, 4.8, -14] },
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
