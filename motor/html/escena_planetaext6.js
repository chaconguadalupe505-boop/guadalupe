// Planeta Extremo · El desierto de Atacama (tanda 60 n.º 4, lote 1)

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

// PLANETA EXTREMO · SISTEMA: Atacama (Andes+Humboldt -> camanchaca -> atrapanieblas -> flor)
scene.fog = new THREE.Fog(0xf2ddb0, 85, 320);
FND.cielo(scene, { arriba: '#2e7ac2', medio: '#8fd0e8', abajo: '#ffe9b0', nubes: 12, semilla: 71 });
FND.capaLejana(scene, { tema: 'colinas', color: 0xb08954, ancho: 380, alto: 60, y: 16, z: -100, semilla: 72 });
FND.suelo(scene, { color: 0xd8a860, manchas: ['#c99850', '#e8c078', '#b8843e'], radio: 100, x: 0, z: -30, y: -0.05, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
bola(entorno, 3.8, 0xffd23f, -27, 23, -60);
const haloS = bola(entorno, 6.0, 0xffe98a, -27, 23, -61); haloS.material.transparent = true; haloS.material.opacity = 0.3;
// cordillera de los Andes al fondo, con nieve
for (let i = 0; i < 9; i++) { const mx = -34 + i * 8.5 + entre(rngE, -1.5, 1.5), mh = entre(rngE, 11, 19);
  const m = cono(entorno, entre(rngE, 6.5, 9), mh, i % 2 ? 0x8a6a52 : 0x9a7a5a, mx, mh / 2 - 0.5, -52 - (i % 3) * 5, 7);
  const nieve = cono(entorno, 2.4, mh * 0.32, 0xffffff, mx, mh - mh * 0.16 - 0.5, -52 - (i % 3) * 5, 7); }
// salar blanco + lomas ocres
const salar = cil(entorno, 13, 14, 0.35, 0xf7f1de, 9, 0.12, -24, 26); salar.scale.z = 0.55;
for (let i = 0; i < 34; i++) { const m = bola(entorno, entre(rngE, 0.35, 1.0), i % 3 ? 0xc99850 : 0xe8c078, entre(rngE, -20, 20), 0.18, -17 + entre(rngE, -9, 8)); m.scale.y = 0.32; }
for (const [rx, rz, rr2] of [[-13, -24, 2.0], [14, -13, 1.7], [-16, -14, 1.5], [6, -28, 2.2]]) { const p = FND.prop('roca', { r: rr2, semilla: rx * 3 }); p.position.set(rx, 0, rz); entorno.add(p); }
// cactus columnares con flores
function cactus(padre, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.42, 0.5, 3.4, 0x3f7a34, 0, 1.7, 0, 12); bola(g, 0.42, 0x3f7a34, 0, 3.4, 0);
  for (const sx of [-1, 1]) { cil(g, 0.26, 0.3, 1.5, 0x35703e, sx * 0.85, 2.2, 0, 10); const br = cil(g, 0.24, 0.26, 0.9, 0x35703e, sx * 0.55, 1.55, 0, 10); br.rotation.z = Math.PI / 2; bola(g, 0.26, 0x35703e, sx * 0.85, 2.95, 0); }
  bola(g, 0.22, 0xe88bb0, 0, 3.9, 0.2); bola(g, 0.16, 0xf2a03d, 0.85, 3.3, 0.15);
  g.userData.fase = x * 1.7; return g;
}
const cactusAnim = [cactus(entorno, -8.5, -15, 1.15), cactus(entorno, 9.5, -16, 1.0), cactus(entorno, -13, -19, 0.85), cactus(entorno, 13.5, -20, 0.9), cactus(entorno, 4.5, -11.5, 0.7), cactus(entorno, -4.8, -24, 0.95)];
reg(t => { cactusAnim.forEach(c => { c.rotation.z = Math.sin(t * 0.9 + c.userData.fase) * 0.02; }); });
FND.pasto(scene, { n: 130, cx: 0, cz: -17, rx: 19, rz: 9, colores: [0xb8a052, 0xa8903e, 0xc9b06a], semilla: 76 });
FND.particulas(scene, { n: 70, color: 0xffe9b0, size: 0.4, centro: [0, 6, -16], dims: [42, 12, 24], vel: 0.45, opacidad: 0.45, semilla: 77 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#5a4a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// zorro culpeo que recorre el salar
const zorro = new THREE.Group(); scene.add(zorro);
{
  const cu = bola(zorro, 0.62, 0xc97e4e, 0, 0.72, 0); cu.scale.set(1.45, 0.72, 0.68);
  bola(zorro, 0.42, 0xd88a52, 1.0, 1.05, 0);
  const hoc = cono(zorro, 0.24, 0.62, 0xe8c9a0, 1.5, 0.95, 0); hoc.rotation.z = -Math.PI / 2;
  bola(zorro, 0.09, 0x14181c, 1.78, 1.02, 0); bola(zorro, 0.09, 0x14181c, 1.18, 1.2, 0.3); bola(zorro, 0.09, 0x14181c, 1.18, 1.2, -0.3);
  for (const sz of [-1, 1]) cono(zorro, 0.17, 0.5, 0xc97e4e, 0.82, 1.55, sz * 0.26);
  const cola = cono(zorro, 0.34, 1.5, 0xb86a3a, -1.35, 0.85, 0); cola.rotation.z = Math.PI / 2 + 0.35;
  bola(zorro, 0.3, 0xf2ead8, -1.95, 0.62, 0);
  for (const [lx, lz] of [[0.6, 0.32], [0.6, -0.32], [-0.6, 0.32], [-0.6, -0.32]]) cil(zorro, 0.11, 0.13, 0.75, 0xa85f32, lx, 0.36, lz, 7);
}
reg(t => { const a = t * 0.16; zorro.position.set(Math.cos(a) * 8.5, Math.abs(Math.sin(t * 5)) * 0.06, -16.5 + Math.sin(a) * 3.4); zorro.rotation.y = -a - Math.PI / 2 + Math.PI; zorro.rotation.z = Math.sin(t * 5) * 0.04; });
// niebla camanchaca que entra desde la costa (flujo blanco bajo)
flujo(52, { x: -6, y0: 1.2, y1: 5.2, z: -17, rx: 15, rz: 5, color: 0xffffff, r: 0.42, vel: 0.12, op: 0.38, semilla: 79 });
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'gorra', ropa: '#b5502f', chaleco: '#5a7a3a', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'sorpresa', 'normal', 'normal', 'feliz', 'feliz', 'sorpresa', 'normal']);
// flechas del ciclo alrededor del centro (se quedan)
flechaArco(0, 6.2, -13.4, 6.6, 2.5, 1.35, 2, 0.1);
flechaArco(0, 6.2, -13.4, 6.6, 1.1, 0.15, 3, 0.4);
flechaArco(0, 6.2, -13.4, 6.6, -0.1, -1.15, 4, 0.7);
flechaArco(0, 6.2, -13.4, 6.6, -1.4, -2.5, 6, 0.25);
flechaArco(0, 6.2, -13.4, 6.6, 2.75, 3.6, 6, 0.55);
function atrapaniebla(padre, x, y, z, s) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  caja(g, 0.18, 3.6, 0.18, 0x8a6a44, -1.7, 1.8, 0); caja(g, 0.18, 3.6, 0.18, 0x8a6a44, 1.7, 1.8, 0);
  const malla = plano(g, 3.4, 2.7, 0xdfe9f2, 0, 2.15, 0, 0.5);
  for (let i = 0; i < 7; i++) caja(g, 0.045, 2.7, 0.045, 0xffffff, -1.5 + i * 0.5, 2.15, 0.03);
  for (let i = 0; i < 5; i++) caja(g, 3.4, 0.045, 0.045, 0xffffff, 0, 1.0 + i * 0.58, 0.03);
  const canal = caja(g, 3.6, 0.22, 0.4, 0x5a6a72, 0, 0.72, 0.1); canal.rotation.z = 0.06;
  return g;
}
crearBeats([
  g => { textoAt(g, 'AÑOS SIN\nLLUVIA', 0, 13.2, 1, 9.4, '#ffffff', 260);
    etiqueta(g, 'ATACAMA', 4.4, 2.6, 2.5, 5.4);
    g.userData.solcito = bolaBasica(g, 1.15, 0xffd23f, -4.6, 9.8, 1); },
  g => { textoAt(g, '15 MM\nAL AÑO', 0, 13.4, 1, 9.0, '#7fe7ff', 270);
    caja(g, 1.5, 4.6, 0.3, 0xf7f1de, 3.6, 3.4, 1.4); const agua = caja(g, 1.05, 0.4, 0.36, 0x2e96c2, 3.6, 1.35, 1.4); g.userData.agua = agua;
    for (let i = 0; i < 5; i++) caja(g, 1.5, 0.09, 0.36, 0x37424e, 3.6, 1.9 + i * 0.85, 1.4);
    etiqueta(g, '¡CASI NADA!', -4.0, 5.2, 1.4, 6.0); },
  g => { etiqueta(g, 'LOS ANDES', 3.8, 10.6, 1, 5.8); guia(g, 3.3, 10.7, 1, 5.5, 8.2, 1);
    etiqueta(g, 'HUMBOLDT', -4.2, 7.6, 1, 5.8); guia(g, -3.6, 7.7, 1, -6.2, 5.6, 1);
    for (let i = 0; i < 3; i++) racimoNube(g, -6.5 + i * 1.2, 5.4 + i * 0.8, 1.2, 0.85, 0.25);
    const x1 = caja(g, 3.0, 0.36, 0.25, 0xd2483d, -5.6, 5.9, 2.2); x1.rotation.z = 0.7; const x2 = caja(g, 3.0, 0.36, 0.25, 0xd2483d, -5.6, 5.9, 2.2); x2.rotation.z = -0.7;
    textoAt(g, 'SIN NUBES', 0.4, 13.6, 1, 8.8, '#ffffff', 260); },
  g => { textoAt(g, 'CAMANCHACA', 0, 13.4, 1, 9.6, '#ffffff', 250);
    g.userData.niebla = []; const rngN = rngSemilla(83);
    for (let i = 0; i < 18; i++) { const n = bola(g, entre(rngN, 0.9, 1.7), 0xffffff, entre(rngN, -7, 7), entre(rngN, 2.2, 5.2), entre(rngN, 0.5, 3)); n.scale.y = 0.45; n.material.transparent = true; n.material.opacity = 0.62; n.userData = { x0: n.position.x, fase: rngN() * 6.28 }; g.userData.niebla.push(n); }
    etiqueta(g, 'RÍO DE NUBES', 3.9, 7.8, 1.4, 6.4); },
  g => { atrapaniebla(g, -2.6, 0.2, 3.2, 1.25); atrapaniebla(g, 2.8, 0.2, 2.2, 1.05);
    etiqueta(g, 'ATRAPANIEBLAS', 0.2, 8.6, 1.6, 7.4);
    const estanque = cil(g, 1.5, 1.7, 1.1, 0x2e96c2, 4.9, 0.75, 3.8, 18); g.userData.estanque = estanque;
    g.userData.gotas = []; const rngG = rngSemilla(85);
    for (let i = 0; i < 20; i++) { const d = bolaBasica(g, 0.12, 0x7ec3ee, entre(rngG, -4.4, 4.6), 4.6, entre(rngG, 2.4, 3.6), 0.9); d.scale.y = 1.6; d.userData = { off: rngG(), bx: d.position.x }; g.userData.gotas.push(d); } },
  g => { textoAt(g, 'AGUA QUE\nDA VIDA', 0, 13.2, 1, 9.0, '#7fe7a0', 250);
    for (const [hx, hz, col] of [[-4.4, 3.4, 0xf2e3c2], [-1.6, 4.4, 0xf7d8b0], [3.9, 3.6, 0xe8c9d8]]) {
      caja(g, 2.0, 1.5, 1.7, col, hx, 0.95, hz); const te = cono(g, 1.7, 1.0, 0xb0503a, hx, 2.2, hz, 4); te.rotation.y = Math.PI / 4;
      plano(g, 0.55, 0.6, 0xffd98a, hx - 0.4, 1.0, hz + 0.87); plano(g, 0.55, 0.6, 0xffd98a, hx + 0.45, 1.0, hz + 0.87); }
    for (let i = 0; i < 6; i++) { const p = FND.prop('planta', { h: 1.2, hojas: 0x4e9a4d, maceta: 0x8a6a44 }); p.position.set(1.2 + i * 0.95, 0.2, 5.2); g.add(p); } },
  g => { textoAt(g, '¡EL DESIERTO\nFLORECE!', 0, 13.6, 1, 9.6, '#e88bb0', 250);
    g.userData.flores = []; const rngF = rngSemilla(87);
    for (let i = 0; i < 46; i++) { const p = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xffffff, 0xd2483d, 0x9a6ad9][i % 5] });
      p.position.set(entre(rngF, -7.5, 7.5), 0.15, entre(rngF, 0.5, 6)); p.scale.setScalar(entre(rngF, 1.1, 1.9)); p.userData.fase = rngF() * 6.28; g.add(p); g.userData.flores.push(p); } },
  g => { textoAt(g, '¿EL MÁS\nFRÍO?', 0, 13.4, 1, 8.8, '#7fe7ff', 270);
    caja(g, 1.1, 4.8, 0.3, 0xf7f1de, 4.2, 3.6, 1.6); const merc = caja(g, 0.62, 1, 0.36, 0x2e96c2, 4.2, 1.7, 1.6); g.userData.merc = merc;
    bola(g, 0.72, 0x2e96c2, 4.2, 1.15, 1.6);
    g.userData.copos = []; const rngC = rngSemilla(89);
    for (let i = 0; i < 24; i++) { const c = bolaBasica(g, 0.13, 0xffffff, entre(rngC, -6.5, 6.5), entre(rngC, 3, 10), 2.2, 0.95); c.userData = { off: rngC(), bx: c.position.x }; g.userData.copos.push(c); }
    etiqueta(g, 'PACIENCIA', -4.2, 3.4, 2.2, 5.8); },
], [[0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.solcito) g.userData.solcito.scale.setScalar(1 + Math.sin(t * 3) * 0.1);
  if (g.userData.agua) g.userData.agua.position.y = 1.35 + Math.sin(t * 2.4) * 0.05;
  if (g.userData.niebla) g.userData.niebla.forEach(n => { n.position.x = n.userData.x0 + Math.sin(t * 0.5 + n.userData.fase) * 1.1; });
  if (g.userData.gotas) g.userData.gotas.forEach(d => { const fr = (t * 0.6 + d.userData.off) % 1; d.position.y = 4.7 - fr * 3.6; d.position.x = d.userData.bx + Math.sin(t * 2 + d.userData.off * 9) * 0.1; });
  if (g.userData.flores) g.userData.flores.forEach(p => { p.rotation.z = Math.sin(t * 1.9 + p.userData.fase) * 0.09; });
  if (g.userData.merc) { const h = 0.5 + (1 - popK(k, 0, 0.7)) * 2.6; g.userData.merc.scale.y = h; g.userData.merc.position.y = 1.25 + h / 2; }
  if (g.userData.copos) g.userData.copos.forEach(c => { const fr = (t * 0.22 + c.userData.off) % 1; c.position.y = 10.5 - fr * 8.5; c.position.x = c.userData.bx + Math.sin(t * 1.6 + c.userData.off * 12) * 0.4; });
});
const PLANOS = [
  { p0: [2, 8.5, 12], p1: [0, 8, 10], l0: [0, 5.4, -17], l1: [0, 5.4, -17] },
  { p0: [-5, 7.5, 10], p1: [-6, 7, 8], l0: [-1, 5.2, -17], l1: [-1, 5.2, -17] },
  { p0: [4, 7, 9], p1: [5, 6.6, 7], l0: [0, 5.6, -17], l1: [0, 5.6, -17] },
  { p0: [0, 8, 9], p1: [0, 7.6, 6.5], l0: [0, 5.2, -17], l1: [0, 5.2, -17] },
  { p0: [-4, 6, 9], p1: [-3, 5.7, 6.5], l0: [0, 4.4, -16], l1: [0, 4.4, -16] },
  { p0: [4.5, 7, 7], p1: [3.8, 6.6, 4.5], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
  { p0: [-3, 6.5, 10], p1: [-2, 6.1, 7.5], l0: [0, 5.0, -16], l1: [0, 5.0, -16] },
  { p0: [0, 11, 24], p1: [0, 10.4, 21], l0: [0, 5.6, -17], l1: [0, 5.6, -17] },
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
