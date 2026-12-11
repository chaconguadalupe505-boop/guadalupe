// lote 6 tanda 60 n.º 4 · ovnis4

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

// OVNIS · TÉCNICO: luces de Phoenix, disección del caso por piezas etiquetadas
scene.fog = new THREE.Fog(0x1a2440, 55, 270);
FND.cielo(scene, { arriba: '#0d1730', medio: '#2c3a66', abajo: '#c86a4a', nubes: 12, noche: true, semilla: 91 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x3a3050, ancho: 380, alto: 54, y: 13, z: -100, semilla: 92 });
FND.suelo(scene, { color: 0x8a6248, manchas: ['#77543c', '#9c7252', '#66462f'], radio: 90, x: 0, z: -26, y: -0.02, rep: 12, semilla: 93 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(94);
const luna = FND.prop('luna', {}); luna.position.set(-25, 22, -58); luna.scale.setScalar(1.7); entorno.add(luna);
for (let i = 0; i < 7; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 17, 27), entre(rngE, -64, -44), entre(rngE, 1.2, 2.3), entre(rngE, 0.5, 1.1), true);
FND.particulas(scene, { n: 110, color: 0xffffff, size: 0.3, centro: [0, 16, -32], dims: [76, 24, 32], vel: 0.1, opacidad: 0.8, semilla: 95 });
// ciudad de Phoenix al fondo con luces
for (let i = 0; i < 11; i++) { const hx = -27 + i * 5.4 + entre(rngE, -0.8, 0.8); const hh = entre(rngE, 3.5, 8.5);
  caja(entorno, 4.2, hh, 3.6, [0x2e3350, 0x3a3350, 0x2c3a4e][i % 3], hx, hh / 2, -31);
  for (let v = 0; v < 8; v++) caja(entorno, 0.5, 0.68, 0.1, rngE() < 0.65 ? 0xffe9a0 : 0x1c2440, hx - 1.3 + (v % 3) * 1.3, 1.4 + Math.floor(v / 3) * 1.9, -29.15); }
// cactus saguaro y rocas del desierto
function cactus(padre, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.42, 0.5, 4.6, 0x2e7a4a, 0, 2.3, 0, 12); bola(g, 0.42, 0x2e7a4a, 0, 4.6, 0);
  for (const sx of [-1, 1]) { const brazo = cil(g, 0.26, 0.3, 1.5, 0x358a52, sx * 0.95, 3.3, 0, 10); const codo = cil(g, 0.26, 0.28, 1.0, 0x358a52, sx * 0.62, 2.75, 0, 10); codo.rotation.z = Math.PI / 2; bola(g, 0.27, 0x358a52, sx * 0.95, 4.05, 0); }
  bola(g, 0.2, 0xe77fb1, 0, 5.05, 0);
  reg(t => { g.rotation.z = Math.sin(t * 0.9 + x) * 0.014; });
  return g;
}
cactus(entorno, -9.5, -13, 1.05); cactus(entorno, 10.5, -14, 1.2); cactus(entorno, -14.5, -19, 0.9); cactus(entorno, 15, -20, 0.95); cactus(entorno, -6.5, -9.5, 0.65); cactus(entorno, 7, -9, 0.6);
for (let i = 0; i < 12; i++) { const p = FND.prop('roca', { r: entre(rngE, 0.5, 1.3), semilla: i * 5 }); p.position.set(entre(rngE, -16, 16), 0, entre(rngE, -24, -9)); entorno.add(p); }
for (let i = 0; i < 14; i++) { const p = bola(entorno, entre(rngE, 0.35, 0.7), i % 2 ? 0x5a6e3a : 0x6e7a44, entre(rngE, -15, 15), 0.3, entre(rngE, -23, -9)); p.scale.y = 0.6; }
FND.marcoFrente(scene, { tema: 'ramas', color: '#1c1812', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 14 });
// luces misteriosas reutilizables
function luzOvni(padre, x, y, z, r = 0.42, color = 0xffd9a0) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  bolaBasica(g, r, 0xffffff, 0, 0, 0.1);
  const haloL = bolaBasica(g, r * 2.1, color, 0, 0, 0, 0.4);
  g.userData = { haloL, fase: x * 1.7 + y };
  reg(t => { const s = 1 + Math.sin(t * 2.6 + g.userData.fase) * 0.18; haloL.scale.set(s, s, s); });
  return g;
}
function formacionV(padre, cx, cy, z, escala = 1, conAla = true) {
  const g = new THREE.Group(); g.position.set(cx, cy, z); g.scale.setScalar(escala); padre.add(g);
  if (conAla) { const ala = caja(g, 13.5, 0.32, 3.4, 0x141c30, 0, 0.55, -0.5); ala.rotation.z = 0.0;
    const alaI = caja(g, 7.4, 0.3, 3.0, 0x141c30, -3.6, 0.1, -0.5); alaI.rotation.z = 0.24;
    const alaD = caja(g, 7.4, 0.3, 3.0, 0x141c30, 3.6, 0.1, -0.5); alaD.rotation.z = -0.24; }
  const luces = [];
  for (let i = 0; i < 7; i++) { const dx = (i - 3) * 2.05; const dy = -Math.abs(i - 3) * 0.72; luces.push(luzOvni(g, dx, dy, 0.3, 0.4)); }
  g.userData.luces = luces;
  reg(t => { g.position.x = cx + Math.sin(t * 0.32) * 1.1; g.position.y = cy + Math.sin(t * 0.8) * 0.22; g.rotation.z = Math.sin(t * 0.5) * 0.02; });
  return g;
}
presentador({ piel: '#c97e4e', iris: '#2e2a20', pelo: '#14100e', estiloPelo: 'fedora', ropa: '#37424e', acento: '#2ec4b6', camisa: '#f7f1de', chaleco: '#2c3542', brazos: 'senala' },
  ['sorpresa', 'sorpresa', 'sorpresa', 'normal', 'feliz', 'normal', 'preocupada', 'sorpresa']);
crearBeats([
  g => { formacionV(g, 0.4, 12.6, 0.5, 1.0, true);
    textoAt(g, '13 · 3 · 1997', 0, 17.6, 0.6, 9.2, '#ffd23f', 290); etiqueta(g, 'MILES LO VIERON', 0.7, 3.0, 3.4, 5.4); },
  g => { formacionV(g, 0.2, 11.8, 0.5, 1.12, true);
    etiqueta(g, 'EN FORMA DE V', -2.6, 7.4, 1.6, 5.4); guia(g, -2.8, 7.7, 1.6, -1.6, 10.6, 1.2);
    etiqueta(g, 'ALA GIGANTE', 2.8, 6.2, 1.6, 5.32); guia(g, 3.4, 6.5, 1.6, 3.8, 9.6, 1.2);
    textoAt(g, 'EN SILENCIO…', 0, 16.6, 0.6, 8.8, '#7fe7ff', 285); },
  g => { formacionV(g, 0.2, 12.2, -0.5, 1.3, true);
    g.userData.estrellas = [];
    for (let i = 0; i < 16; i++) { const e = bolaBasica(g, 0.14, 0xffffff, -7 + i * 0.95, 15.4 + Math.sin(i * 2.3) * 0.8, 0.8, 0.95); e.userData.fase = i * 0.9; g.userData.estrellas.push(e); }
    etiqueta(g, 'TAPABA ESTRELLAS', 0.7, 6.8, 2.0, 5.4); guia(g, 0, 7.2, 2.0, 0.2, 11.4, 1.4);
    textoAt(g, '¿UN OBJETO SÓLIDO?', 0, 17.4, 0.6, 9.0, '#e7b8ff', 265); },
  g => { g.userData.fila = [];
    for (let i = 0; i < 6; i++) { const l = luzOvni(g, -5.4 + i * 2.2, 11.6 - Math.abs(i - 2.5) * 0.35, 0.8, 0.52); l.userData.idx = i; g.userData.fila.push(l); }
    etiqueta(g, 'SOBRE PHOENIX', 0.7, 7.6, 2.0, 5.4); guia(g, 0, 8.0, 2.0, 0, 10.6, 1.4);
    textoAt(g, 'SE ENCENDÍAN\nUNA A UNA', 0, 15.8, 0.6, 8.8, '#ffd9a0', 255); },
  g => { const podio = new THREE.Group(); podio.position.set(1.4, 0, 2.6); g.add(podio);
    caja(podio, 2.0, 2.5, 1.2, 0x6e4a30, 0, 1.25, 0); caja(podio, 2.3, 0.25, 1.45, 0x8a5f3a, 0, 2.6, 0);
    const gobTex = texAnim({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#8a8a8a', estiloPelo: 'corto', ropa: '#2c3a5e', acento: '#d2483d', corbata: '#d2483d', cara: 'feliz', brazos: 'senala' });
    const gob = persona(podio, gobTex[0], 0, 1.5, -0.5, 1.0); g.userData.gob = { m: gob, tex: gobTex };
    const alien = new THREE.Group(); alien.position.set(-2.8, 3.6, 2.2); g.add(alien); g.userData.alien = alien;
    bola(alien, 0.95, 0x7ec86e, 0, 1.15, 0).scale.set(0.95, 1.15, 0.85);
    for (const sx of [-1, 1]) { const ojo = bola(alien, 0.3, 0x14181c, sx * 0.38, 1.3, 0.72); ojo.scale.set(1, 1.45, 0.45); ojo.rotation.z = -sx * 0.4; }
    const cuA = bola(alien, 0.72, 0x5da84e, 0, -0.25, 0); cuA.scale.set(0.85, 1.15, 0.7);
    for (const sx of [-1, 1]) { const br = cil(alien, 0.14, 0.11, 1.35, 0x5da84e, sx * 0.85, -0.2, 0, 8); br.rotation.z = sx * 0.55; }
    formacionV(g, 0.6, 13.4, -1.5, 0.72, false);
    textoAt(g, 'HASTA EL GOBERNADOR', 0.2, 16.9, 0.6, 9.0, '#7fe7a0', 255); etiqueta(g, '«YO LO VI»', 1.1, 6.6, 2.8, 4.9); },
  g => { for (let i = 0; i < 3; i++) { const av = new THREE.Group(); av.position.set(-3.4 + i * 3.4, 12.4 - Math.abs(i - 1) * 0.8, 0.4); av.rotation.y = -0.5; g.add(av);
      const fus = cil(av, 0.42, 0.3, 3.4, 0x8a939c, 0, 0, 0, 12); fus.rotation.z = Math.PI / 2;
      const alaA = caja(av, 1.5, 0.14, 3.4, 0x6e767e, -0.2, 0, 0); const colaA = caja(av, 0.9, 1.1, 0.14, 0x6e767e, -1.6, 0.55, 0);
      luzOvni(av, 1.85, -0.1, 0.5, 0.3, 0xffe9a0); luzOvni(av, -0.2, 0, 1.85, 0.26, 0xff8a8a); luzOvni(av, -0.2, 0, -1.85, 0.26, 0x8affc8);
      (g.userData.aviones = g.userData.aviones || []).push({ m: av, x0: av.position.x, fase: i * 1.6 }); }
    g.userData.bengalas = [];
    for (let i = 0; i < 5; i++) { const b = luzOvni(g, -4.4 + i * 2.2, 7.6, 1.2, 0.4, 0xffb35c); b.userData.off = i * 0.2; g.userData.bengalas.push(b);
      const humo = bola(g, 0.42, 0x9aa4ae, -4.4 + i * 2.2, 8.5, 1.0); humo.material.transparent = true; humo.material.opacity = 0.55; }
    etiqueta(g, 'AVIONES', 0.7, 15.2, 1.2, 5.4); etiqueta(g, 'BENGALAS', 0.7, 4.6, 2.4, 5.32);
    textoAt(g, 'LA EXPLICACIÓN OFICIAL', 0, 17.5, 0.6, 9.2, '#7ec3ee', 240); },
  g => { for (let i = 0; i < 3; i++) { const tex = texAnim({ piel: ['#f6c89f', '#8a5a3a', '#e8a878'][i], iris: '#3a2a20', pelo: ['#b5502f', '#14100e', '#20202a'][i], estiloPelo: ['largo', 'corto', 'gorra'][i], ropa: ['#d2483d', '#2ec4b6', '#f2a03d'][i], acento: '#f7f1de', cara: 'sorpresa', brazos: 'senala' });
      const p = persona(g, tex[0], -2.8 + i * 2.9, 0, 2.4 - (i % 2) * 0.8, 1.0); (g.userData.testigos = g.userData.testigos || []).push({ m: p, tex, fase: i * 1.4 }); }
    formacionV(g, 0.4, 13.2, -1.0, 0.85, true);
    textoAt(g, '¿¿¿???', 0, 17.3, 0.6, 7.6, '#ff8a5c', 340); etiqueta(g, 'NO LO ACEPTAN', 0.9, 5.9, 2.8, 5.4); },
  g => { const esc = new THREE.Group(); esc.position.set(2.0, 0, 1.2); g.add(esc);
    caja(esc, 6.4, 3.6, 3.6, 0xf2e3c2, 0, 1.8, 0); const tjE = cono(esc, 5.0, 1.9, 0xb0503a, 0, 4.55, 0, 4); tjE.rotation.y = Math.PI / 4; tjE.scale.z = 0.62;
    for (let i = 0; i < 4; i++) caja(esc, 0.95, 1.25, 0.12, 0xbfe3f2, -2.2 + i * 1.45, 2.3, 1.86);
    const puE = FND.prop('puerta', {}); puE.position.set(0, 0, 1.86); puE.scale.setScalar(0.85); esc.add(puE);
    const nave = new THREE.Group(); nave.position.set(-3.6, 8.6, 1.4); g.add(nave); g.userData.nave = nave;
    const disco = cil(nave, 2.3, 2.7, 0.62, 0xb8c4cc, 0, 0, 0, 26); const cupula = bola(nave, 1.05, 0x7ec3ee, 0, 0.55, 0); cupula.scale.y = 0.62;
    for (let i = 0; i < 8; i++) luzOvni(nave, Math.cos(i * 0.79) * 2.35, -0.28, Math.sin(i * 0.79) * 2.35, 0.2, 0x7fe7ff);
    textoAt(g, '¿Y LA ESCUELA\nDE ZIMBABUE?', 0.4, 15.9, 0.6, 8.8, '#7fe7ff', 245); etiqueta(g, 'SIN ACUERDO', 0.9, 6.6, 2.8, 4.9); },
], [[0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.estrellas) g.userData.estrellas.forEach(e => { e.visible = Math.sin(t * 3 + e.userData.fase) > -0.75; });
  if (g.userData.fila) g.userData.fila.forEach(l => { const fr = (t * 0.22) % 1; const enc = fr * 7 > l.userData.idx && fr * 7 < l.userData.idx + 5.5; l.visible = enc; });
  if (g.userData.gob) animarChar(g.userData.gob.m, [g.userData.gob.tex], t, 0, 1.5 + PIE * 1.0);
  if (g.userData.alien) { g.userData.alien.position.y = 3.6 + Math.sin(t * 2.2) * 0.22; g.userData.alien.rotation.z = Math.sin(t * 1.8) * 0.07; }
  if (g.userData.aviones) g.userData.aviones.forEach(a => { a.m.position.x = a.x0 + Math.sin(t * 0.55 + a.fase) * 0.8; a.m.position.y += Math.sin(t * 2 + a.fase) * 0.003; });
  if (g.userData.bengalas) g.userData.bengalas.forEach(bn => { const fr = (t * 0.16 + bn.userData.off) % 1; bn.position.y = 8.6 - fr * 2.4; });
  if (g.userData.testigos) g.userData.testigos.forEach(p => { p.m.position.y = PIE * 1.0 + Math.abs(Math.sin(t * 4.2 + p.fase)) * 0.1; p.m.rotation.z = Math.sin(t * 2.6 + p.fase) * 0.05; });
  if (g.userData.nave) { g.userData.nave.position.y = 8.6 + Math.sin(t * 1.4) * 0.3; g.userData.nave.rotation.y = t * 0.5; } });
const PLANOS = [
  { p0: [0, 9.2, 11], p1: [0, 8.7, 8], l0: [0, 7.2, -15], l1: [0, 7.2, -15] },
  { p0: [-4.5, 8.6, 8], p1: [-5, 8.2, 5.5], l0: [0.3, 6.8, -15], l1: [0.3, 6.8, -15] },
  { p0: [4.5, 9, 9], p1: [5, 8.6, 6.5], l0: [-0.3, 7.2, -15], l1: [-0.3, 7.2, -15] },
  { p0: [0, 9.6, 12], p1: [0, 9.1, 9], l0: [0, 7.4, -15], l1: [0, 7.4, -15] },
  { p0: [-4, 8.2, 9], p1: [-4.5, 7.8, 6.5], l0: [0.3, 6.6, -15], l1: [0.3, 6.6, -15] },
  { p0: [4, 9.4, 10], p1: [4.5, 9, 7.5], l0: [-0.3, 7.4, -15], l1: [-0.3, 7.4, -15] },
  { p0: [0, 9.2, 11], p1: [0, 8.7, 8], l0: [0, 7.2, -15], l1: [0, 7.2, -15] },
  { p0: [0, 9.4, 12], p1: [0, 8.9, 9], l0: [0, 7.4, -15], l1: [0, 7.4, -15] },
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
