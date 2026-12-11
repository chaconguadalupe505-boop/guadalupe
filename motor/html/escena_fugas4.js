// lote 6 tanda 60 n.º 4 · fugas4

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

// FUGAS · ESCENARIO: globo casero sobre el Muro de Berlín (medidor de altitud)
scene.fog = new THREE.Fog(0x1c2a44, 55, 260);
FND.cielo(scene, { arriba: '#101c33', medio: '#2c4470', abajo: '#c86a4a', nubes: 16, noche: true, semilla: 81 });
FND.capaLejana(scene, { tema: 'ciudad', color: 0x2a3850, ancho: 380, alto: 56, y: 14, z: -100, semilla: 82 });
FND.suelo(scene, { color: 0x3a4a3e, manchas: ['#2f3f33', '#46584a', '#26332a'], radio: 90, x: 0, z: -26, y: -0.02, rep: 12, semilla: 83 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(84);
const luna = FND.prop('luna', {}); luna.position.set(24, 21, -56); luna.scale.setScalar(1.6); entorno.add(luna);
for (let i = 0; i < 8; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 16, 27), entre(rngE, -64, -42), entre(rngE, 1.2, 2.4), entre(rngE, 0.6, 1.3), true);
FND.particulas(scene, { n: 90, color: 0xffffff, size: 0.3, centro: [0, 15, -30], dims: [70, 22, 30], vel: 0.12, opacidad: 0.75, semilla: 85 });
// el Muro: hormigón con grafiti, alambre y torres de vigilancia
const muro = new THREE.Group(); muro.position.set(0, 0, -19); scene.add(muro);
caja(muro, 46, 4.6, 0.7, 0xb8bcc0, 0, 2.3, 0);
caja(muro, 46, 0.5, 1.05, 0x9aa0a4, 0, 4.85, 0);
const grafCols = [0xd2483d, 0xf2c53d, 0x2ec4b6, 0xe77fb1, 0x3d7bd9, 0xf2762e];
for (let i = 0; i < 26; i++) { const g1 = caja(muro, entre(rngE, 1.0, 2.6), entre(rngE, 0.7, 1.8), 0.08, grafCols[i % 6], entre(rngE, -21, 21), entre(rngE, 0.8, 3.9), 0.42); g1.rotation.z = entre(rngE, -0.25, 0.25); }
for (let i = 0; i < 34; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.045, 6, 14), TOON(0x6e767e)); an.position.set(-21 + i * 1.28, 5.55, 0); an.rotation.y = 0.5; muro.add(an); }
const focos = [];
for (const tx of [-14, 14]) { const torre = new THREE.Group(); torre.position.set(tx, 0, -22.5); scene.add(torre);
  cil(torre, 1.1, 1.5, 7.5, 0x8a9094, 0, 3.75, 0, 10);
  caja(torre, 3.4, 2.2, 3.0, 0xaab0b4, 0, 8.6, 0); caja(torre, 3.0, 1.0, 0.14, 0xffe9a0, 0, 8.9, 1.55);
  const tj = cono(torre, 2.9, 1.2, 0x4a5560, 0, 10.3, 0, 4); tj.rotation.y = Math.PI / 4;
  const foco = bolaBasica(torre, 0.34, 0xfff3a0, 0, 7.4, 1.4); focos.push(foco); }
reg(t => { focos.forEach((f, i) => { f.position.x = Math.sin(t * 0.7 + i * 2.4) * 1.6; }); });
// casas con ventanas encendidas a ambos lados
for (let i = 0; i < 8; i++) { const hx = -24 + i * 6.8 + entre(rngE, -1, 1); if (Math.abs(hx) < 5) continue;
  const hh = entre(rngE, 4.5, 7.5); caja(entorno, 4.6, hh, 4, [0x4a4258, 0x584a42, 0x42505e][i % 3], hx, hh / 2, -30);
  for (let v = 0; v < 6; v++) caja(entorno, 0.62, 0.85, 0.1, rngE() < 0.6 ? 0xffe9a0 : 0x2a3850, hx - 1.4 + (v % 3) * 1.4, 1.6 + Math.floor(v / 3) * 2.1, -27.95); }
for (const [tx, tz] of [[-10, -13], [11, -12.5], [-16, -15], [17, -15.5]]) { const p = FND.prop('arbol', { h: 6, semilla: tx, hojas: ['#22392a', '#2c4a36'] }); p.position.set(tx, 0, tz); entorno.add(p); }
FND.marcoFrente(scene, { tema: 'ramas', color: '#141e18', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 13 });
// globo casero de parches de colores + cesta + quemador
function globo(s = 1) {
  const g = new THREE.Group();
  const telaCols = [0xd2483d, 0xf2c53d, 0x2ec4b6, 0xe8eef2, 0xf2762e, 0x3d7bd9];
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; const seg = bola(g, 2.55, telaCols[i % 6], Math.cos(a) * 0.55, 5.6, Math.sin(a) * 0.55); seg.scale.set(0.62, 1.18, 0.62); }
  bola(g, 1.5, 0xe8eef2, 0, 8.15, 0).scale.y = 0.55;
  const boca = cil(g, 0.85, 1.25, 1.0, 0x8a5a44, 0, 2.85, 0, 14);
  const llama = cono(g, 0.42, 1.35, 0xf2762e, 0, 2.35, 0, 10); const llama2 = cono(g, 0.24, 0.9, 0xffd23f, 0, 2.3, 0.1, 10);
  caja(g, 0.7, 0.55, 0.7, 0x37424e, 0, 1.55, 0);
  for (const [cx, cz] of [[-0.85, -0.65], [0.85, -0.65], [-0.85, 0.65], [0.85, 0.65]]) guia(g, cx, 1.15, cz, cx * 0.55, 2.6, cz * 0.55, 0xd8c49a);
  const cesta = caja(g, 2.1, 1.25, 1.6, 0xb8874e, 0, 0.55, 0);
  for (let i = 0; i < 4; i++) caja(g, 2.16, 0.16, 1.66, 0x9a6a38, 0, 0.12 + i * 0.32, 0);
  g.scale.setScalar(s); g.userData = { llama, llama2 };
  reg(t => { const f = 1 + Math.sin(t * 9 + s * 7) * 0.2; llama.scale.set(f, 1 + Math.sin(t * 11) * 0.25, f); llama2.scale.set(2 - f, 1 + Math.cos(t * 10) * 0.2, 2 - f); g.rotation.z = Math.sin(t * 0.8 + s * 5) * 0.035; });
  return g;
}
const globoViaje = globo(0.84); scene.add(globoViaje);
// familia chibi dentro de la cesta (padre + niña asomando)
const CFG = { piel: '#e8a878', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'corto', ropa: '#5d4030', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' };
const CARAS = ['sorpresa', 'preocupada', 'normal', 'preocupada', 'normal', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], -0.42, 0, 0.15, 1.08);
const ninaTex = texAnim({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#b5502f', estiloPelo: 'trenzas', ropa: '#e77fb1', acento: '#f7f1de', vestido: true, cara: 'sorpresa', brazos: 'senala' });
const nina = persona(persGrupo, ninaTex[0], 0.55, 0, 0.2, 0.8);
const GLOBO_POS = [[0.8, 5.2, -15.5], [-2.4, 0.4, -12.5], [-2.8, 0.3, -12], [-3.2, 0.2, -12.5], [-2.6, 0.3, -12], [0.8, 8.6, -16.5], [2.2, 0.3, -12.8], [-2.4, 0.4, -12.5]];
reg((t, b) => { const p = GLOBO_POS[b]; const vuelo = (b === 0 || b === 5);
  globoViaje.position.set(p[0] + (vuelo ? Math.sin(t * 0.35) * 1.6 : 0), p[1] + (vuelo ? Math.sin(t * 0.9) * 0.35 : 0), p[2]);
  globoViaje.visible = b !== 3;
  persGrupo.position.copy(globoViaje.position).add(new THREE.Vector3(0, 0.75, 0.1));
  animarChar(pers, TEX_P, t, b, PIE * 1.08); animarChar(nina, [ninaTex], t, 0, PIE * 0.8 + Math.abs(Math.sin(t * 3.6)) * 0.08); });
const med = medidor(4.6, -14.5, ['SUELO', 'MURO', 'NUBES', '2.000 m', '¡LIBRES!'], 0xf2762e);
const NIVEL = [0.72, 0.08, 0.2, 0.3, 0.45, 1, 0.12, 0.35];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 4) * 0.01); });
crearBeats([
  g => { textoAt(g, '8 PERSONAS\nEN UN GLOBO', 0, 15.6, 0.6, 9.0, '#ffd23f', 245); etiqueta(g, 'SOBRE EL MURO', 1.3, 2.4, 3.4, 5.4); },
  g => { const cart = FND.prop('cartel', { texto: 'PROHIBIDO', semilla: 87, ancho: 6.2, alto: 1.5, h: 2.6 }); cart.scale.setScalar(0.9); cart.position.set(1.8, 0, 2.6); g.add(cart);
    textoAt(g, '1979', 0.6, 11.6, 0.6, 7.6, '#ff8a5c', 340);
    const guardiaTex = texAnim({ piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'oficial', ropa: '#3a4a3e', acento: '#d2483d', cara: 'preocupada' });
    const guardia = persona(g, guardiaTex[0], -1.8, 5.1, -3.4, 0.95); g.userData.guardia = { m: guardia, tex: guardiaTex }; },
  g => { const mesa = FND.prop('mesa', {}); mesa.position.set(1.6, 0, 2.2); mesa.scale.setScalar(1.5); g.add(mesa);
    const tela = caja(g, 3.6, 0.16, 2.2, 0xd2483d, 1.6, 1.85, 2.2); tela.rotation.y = 0.2;
    caja(g, 1.7, 0.18, 2.2, 0xf2c53d, 0.7, 1.9, 2.2).rotation.y = 0.2; caja(g, 1.2, 0.18, 2.2, 0x2ec4b6, 2.7, 1.9, 2.2).rotation.y = 0.2;
    const libros = FND.prop('libros', {}); libros.position.set(-1.4, 0, 2.8); libros.scale.setScalar(1.4); g.add(libros);
    const aguja = cil(g, 0.05, 0.02, 1.5, 0xd8dee6, 1.9, 2.7, 2.6, 6); aguja.rotation.z = 0.8; g.userData.aguja = aguja;
    textoAt(g, 'COSIENDO\nEN SECRETO', 0.4, 10.6, 0.6, 8.6, '#7fe7ff', 250); etiqueta(g, 'SOLO LIBROS', 1.3, 5.6, 2.2, 5.4); },
  g => { const caido = bola(g, 2.7, 0xd2483d, 0.8, 0.85, 1.8); caido.scale.set(1.35, 0.38, 1.0);
    bola(g, 2.0, 0xf2c53d, 2.6, 0.6, 2.8).scale.set(1.2, 0.35, 0.9); bola(g, 1.7, 0x2ec4b6, -1.2, 0.55, 3.0).scale.set(1.2, 0.35, 0.9);
    caja(g, 2.1, 1.1, 1.6, 0xb8874e, 3.9, 0.55, 1.2).rotation.z = 0.35;
    const linterna = bolaBasica(g, 0.3, 0xfff3a0, -3.6, 2.6, 3.4); g.userData.linterna = linterna;
    const haz = cono(g, 1.15, 4.6, 0xffe9a0, -1.6, 2.0, 2.9, 14); haz.material.transparent = true; haz.material.opacity = 0.32; haz.rotation.z = Math.PI / 2 - 0.25; g.userData.haz = haz;
    textoAt(g, '¡EL PRIMER\nINTENTO FALLÓ!', 0.2, 10.4, 0.6, 8.8, '#ff8a5c', 245); etiqueta(g, 'HALLÓ PRUEBAS', 1.3, 5.8, 2.4, 5.4); },
  g => { for (let i = 0; i < 5; i++) { const rollo = cil(g, 0.55, 0.55, 3.1, [0xd2483d, 0xf2c53d, 0x2ec4b6, 0xe8eef2, 0xf2762e][i], -2.6 + i * 1.35, 1.75, 2.4, 14); rollo.rotation.z = 0.16; }
    const cart = FND.prop('cartel', { texto: 'OTRAS TIENDAS', semilla: 89, ancho: 6.4, alto: 1.5, h: 2.4 }); cart.scale.setScalar(0.85); cart.position.set(0.4, 0, 4.6); g.add(cart);
    textoAt(g, 'UN GLOBO\nMÁS GRANDE', 0.2, 10.6, 0.6, 8.6, '#ffd23f', 255); etiqueta(g, 'SIN SOSPECHAS', 1.3, 6.2, 2.2, 5.4); },
  g => { textoAt(g, '2.000 m · 28 MIN', 0, 17.8, 0.6, 9.2, '#7fe7a0', 265); etiqueta(g, '16 · 9 · 1979', 1.3, 3.0, 3.6, 5.4); },
  g => { for (const [tx, tz, s] of [[-4.5, 0.5, 1.1], [5.2, 0.2, 1.25], [-6.5, -2.5, 1.4], [7.2, -3, 1.35], [0.5, -4.5, 1.2]]) { const p = FND.prop('arbol', { h: 6.5 * s, semilla: tx * 3, hojas: ['#2c5a36', '#3a6e48'] }); p.position.set(tx, 0, tz); g.add(p); }
    textoAt(g, '¡LIBRES!', 0.4, 11.4, 0.6, 8.8, '#7fe7a0', 320); etiqueta(g, 'EN EL BOSQUE', 1.3, 6.4, 2.4, 5.4); },
  g => { const tierra = caja(g, 10.5, 3.4, 0.6, 0x6e4a30, 0.4, 1.7, 1.4);
    const tunel = cil(g, 1.05, 1.05, 9.6, 0x241a12, 0.4, 1.55, 1.75, 16); tunel.rotation.z = Math.PI / 2; tunel.scale.z = 0.4;
    for (let i = 0; i < 7; i++) { const arco = new THREE.Mesh(new THREE.TorusGeometry(1.12, 0.11, 7, 18), TOON(0x8a6a44)); arco.position.set(-3.9 + i * 1.45, 1.55, 1.85); arco.rotation.y = Math.PI / 2; g.add(arco); }
    textoAt(g, '¿Y EL TÚNEL\nBAJO EL MURO?', 0.2, 10.8, 0.6, 8.8, '#7fe7ff', 250); etiqueta(g, 'GANÓ LA TELA', 1.3, 5.2, 2.6, 5.28); },
], [[0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.guardia) animarChar(g.userData.guardia.m, [g.userData.guardia.tex], t, 0, PIE * 0.95);
  if (g.userData.aguja) { g.userData.aguja.position.y = 2.7 + Math.abs(Math.sin(t * 3.4)) * 0.4; g.userData.aguja.rotation.z = 0.8 + Math.sin(t * 3.4) * 0.35; }
  if (g.userData.linterna) { g.userData.linterna.position.x = -3.6 + Math.sin(t * 1.3) * 0.7; g.userData.haz.position.x = -1.6 + Math.sin(t * 1.3) * 0.7; g.userData.haz.rotation.z = Math.PI / 2 - 0.25 + Math.sin(t * 1.3) * 0.12; } });
const PLANOS = [
  { p0: [0, 8.6, 10], p1: [0, 8.1, 7], l0: [0, 6.2, -15], l1: [0, 6.2, -15] },
  { p0: [-4, 6.4, 6], p1: [-4.5, 6, 3.5], l0: [0.3, 4.4, -15], l1: [0.3, 4.4, -15] },
  { p0: [4, 6.2, 6], p1: [4.5, 5.8, 3.5], l0: [-0.3, 4.2, -15], l1: [-0.3, 4.2, -15] },
  { p0: [-3.5, 6.6, 7], p1: [-3, 6.2, 4.5], l0: [0.3, 4.4, -15], l1: [0.3, 4.4, -15] },
  { p0: [3.5, 6.8, 7], p1: [3, 6.4, 4.5], l0: [0, 4.6, -15], l1: [0, 4.6, -15] },
  { p0: [0, 11.5, 13], p1: [0, 11, 10], l0: [0, 8.4, -15], l1: [0, 8.4, -15] },
  { p0: [0, 7.2, 9], p1: [0, 6.7, 6], l0: [0.2, 4.8, -15], l1: [0.2, 4.8, -15] },
  { p0: [0, 7.4, 9], p1: [0, 6.9, 6], l0: [0.2, 5.0, -15], l1: [0.2, 5.0, -15] },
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
