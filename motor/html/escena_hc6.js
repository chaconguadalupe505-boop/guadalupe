// HC Misterios · El avión que desapareció con 239 personas (tanda 60 n.º 4, lote 1)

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

// HC MISTERIOS · TÉCNICO: el vuelo MH370 (avión por piezas, ruta, satélite, búsqueda)
scene.fog = new THREE.Fog(0x16283e, 70, 300);
FND.cielo(scene, { arriba: '#081426', medio: '#1e3a5e', abajo: '#c97e5a', nubes: 20, noche: true, semilla: 71 });
FND.capaLejana(scene, { tema: 'mar', color: 0x1e4a72, ancho: 380, alto: 58, y: 15, z: -100, semilla: 72 });
FND.suelo(scene, { color: 0x174a7a, manchas: ['#22669e', '#103a63', '#4a96c9'], radio: 100, x: 0, z: -30, y: -0.4, rep: 13, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
bola(entorno, 2.6, 0xf2ead8, 26, 20, -58);
const haloL = bola(entorno, 3.8, 0xfff2c8, 26, 20, -59); haloL.material.transparent = true; haloL.material.opacity = 0.22;
for (let i = 0; i < 14; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 3, 15), entre(rngE, -64, -34), entre(rngE, 1.4, 2.8), entre(rngE, 0.6, 1.4), true);
const espumas = [];
for (let i = 0; i < 26; i++) { const e = bola(entorno, entre(rngE, 0.5, 1.3), i % 3 ? 0x9fc6e8 : 0xffffff, entre(rngE, -28, 28), -0.25, entre(rngE, -36, -5)); e.scale.set(1.8, 0.15, 0.65); e.userData.fase = rngE() * 6.28; espumas.push(e); }
reg(t => { espumas.forEach(e => { e.position.y = -0.25 + Math.sin(t * 1.5 + e.userData.fase) * 0.08; e.scale.x = 1.8 + Math.sin(t * 1.1 + e.userData.fase) * 0.28; }); });
FND.particulas(scene, { n: 80, color: 0xffffff, size: 0.38, centro: [0, 11, -18], dims: [48, 22, 26], vel: 0.35, opacidad: 0.5, semilla: 75 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#0e1e30', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// ---------- el avión protagonista ----------
const avion = new THREE.Group(); avion.position.set(0, 7.6, -14); scene.add(avion);
{
  const fus = cil(avion, 1.05, 1.05, 8.6, 0xf4f7fa, 0, 0, 0, 20); fus.rotation.z = Math.PI / 2;
  const nariz = bola(avion, 1.05, 0xf4f7fa, 4.3, 0, 0); nariz.scale.set(1.25, 1, 1);
  const colaCono = cono(avion, 1.0, 2.2, 0xdfe9f2, -5.2, 0.25, 0, 16); colaCono.rotation.z = Math.PI / 2 + 0.22;
  caja(avion, 8.8, 0.42, 2.14, 0x2c5a96, -0.2, -0.62, 0);
  for (let i = 0; i < 11; i++) plano(avion, 0.42, 0.5, 0xffd98a, -3.4 + i * 0.72, 0.42, 1.06);
  plano(avion, 1.15, 0.62, 0x37424e, 4.55, 0.48, 0.78);
  const ala = caja(avion, 2.5, 0.2, 7.6, 0xdfe9f2, -0.4, -0.55, 0); ala.rotation.y = 0.16;
  for (const sz of [-1, 1]) { const punta = caja(avion, 0.9, 0.85, 0.16, 0xd2483d, -1.15, -0.15, sz * 3.75); punta.rotation.x = sz * 0.2;
    const motor = cil(avion, 0.52, 0.58, 1.7, 0x8a939c, 0.55, -1.25, sz * 2.15, 14); motor.rotation.z = Math.PI / 2;
    const boca = cil(avion, 0.44, 0.44, 0.14, 0x2e2a26, 1.42, -1.25, sz * 2.15, 14); boca.rotation.z = Math.PI / 2; }
  const deriva = caja(avion, 1.9, 2.5, 0.18, 0xd2483d, -4.9, 1.65, 0); deriva.rotation.z = 0.32;
  const raya = caja(avion, 1.5, 0.5, 0.22, 0xf2c53d, -5.05, 1.9, 0); raya.rotation.z = 0.32;
  caja(avion, 1.5, 0.16, 3.6, 0xdfe9f2, -5.1, 0.55, 0);
}
const luzAvion = bolaBasica(avion, 0.2, 0xff5a4d, -0.4, 1.25, 0);
const luzAla = bolaBasica(avion, 0.17, 0x7fe7a0, -1.15, -0.15, 3.85);
const AVIONY = [7.6, 8.2, 7.8, 8.6, 7.4, 9.6, 10.2, 8.4];
reg((t, b, k) => { const y0 = AVIONY[b], y1 = AVIONY[Math.min(7, b + 1)];
  avion.position.y = y0 + (y1 - y0) * k * 0.5 + Math.sin(t * 1.3) * 0.14;
  avion.rotation.z = b === 2 ? -0.24 + Math.sin(t * 0.9) * 0.05 : Math.sin(t * 0.8) * 0.035;
  avion.rotation.y = b === 2 ? 0.55 : (b === 1 ? -0.18 : 0.12);
  luzAvion.material.transparent = true; luzAvion.material.opacity = (b >= 2 && b <= 5) ? 0.15 : (Math.sin(t * 5) > 0 ? 1 : 0.25);
  luzAla.material.transparent = true; luzAla.material.opacity = Math.sin(t * 5 + 2) > 0 ? 1 : 0.3; });
// estela de ruta punteada
const ruta = [];
for (let i = 0; i < 22; i++) { const p = bolaBasica(scene, 0.17, 0xffd23f, -11 + i * 0.52, 6.4 + Math.sin(i * 0.42) * 0.85, -15.5, 0.85); p.userData.fase = i * 0.55; ruta.push(p); }
reg((t, b) => { ruta.forEach(p => { p.visible = (b === 1 || b === 2 || b === 3); p.material.opacity = 0.45 + 0.45 * (0.5 + 0.5 * Math.sin(t * 3.4 - p.userData.fase)); }); });
presentador({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'despeinado', ropa: '#37424e', chaleco: '#8a6a44', camisa: '#f7f1de', gafas: true, brazos: 'lupa', prop: 'lupa' },
  ['preocupada', 'normal', 'sorpresa', 'preocupada', 'normal', 'preocupada', 'normal', 'normal']);
function ciudad(padre, x, y, z, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  const rngC = rngSemilla(Math.abs(x * 7) + 3);
  for (let i = 0; i < 7; i++) { const h = entre(rngC, 1.6, 4.2); caja(g, 0.95, h, 0.95, col, -2.1 + i * 0.72, h / 2, entre(rngC, -0.5, 0.5));
    for (let v = 0; v < 4; v++) plano(g, 0.24, 0.3, 0xffd98a, -2.1 + i * 0.72 + entre(rngC, -0.22, 0.22), entre(rngC, 0.5, h - 0.3), 0.52); }
  return g;
}
crearBeats([
  g => { textoAt(g, '239 PERSONAS', 0.4, 13.6, 1, 9.6, '#ffffff', 260);
    etiqueta(g, '«BUENAS NOCHES»', 0.2, 3.2, 1.6, 7.4); },
  g => { ciudad(g, -4.6, 0.4, 1.6, 0x5a7a9e); ciudad(g, 4.8, 0.4, 1.2, 0x9e6a5a);
    etiqueta(g, 'KUALA LUMPUR', -4.4, 5.6, 1.8, 6.6); etiqueta(g, 'PEKÍN', 4.8, 5.6, 1.6, 4.2);
    textoAt(g, 'MH370', 0.4, 13.8, 1, 7.6, '#ffd23f', 300); },
  g => { textoAt(g, '¡GIRÓ Y CALLÓ!', 0.4, 13.8, 1, 9.6, '#ff8a5c', 250);
    const fle = new THREE.Mesh(new THREE.TorusGeometry(4.6, 0.15, 8, 44, 3.6), TOON(0xf2762e)); fle.position.set(0, 7.8, 1.6); fle.rotation.z = 0.7; g.add(fle); g.userData.flecha = fle;
    const punta = cono(g, 0.5, 1.25, 0xf2762e, -4.35, 6.2, 1.6); punta.rotation.z = 2.4;
    etiqueta(g, 'SIN SEÑAL', 4.5, 4.2, 1.6, 5.4);
    const x1 = caja(g, 2.2, 0.34, 0.22, 0xd2483d, 4.5, 6.4, 2.0); x1.rotation.z = 0.75; const x2 = caja(g, 2.2, 0.34, 0.22, 0xd2483d, 4.5, 6.4, 2.0); x2.rotation.z = -0.75; },
  g => { const radar = new THREE.Group(); radar.position.set(-4.4, 0.6, 2.0); g.add(radar);
    cil(radar, 0.5, 0.8, 2.6, 0x8a939c, 0, 1.3, 0, 12);
    const plato = cil(radar, 2.0, 2.0, 0.3, 0xdfe9f2, 0, 3.4, 0, 24); plato.rotation.x = 1.05;
    const barrido = plano(g, 5.6, 2.6, 0x7fe7a0, -1.4, 6.2, 1.2, 0.16); barrido.rotation.z = 0.5; g.userData.barrido = barrido;
    etiqueta(g, 'RADAR MILITAR', -3.9, 8.8, 1.6, 6.8);
    textoAt(g, 'RUMBO AL ÍNDICO', 1.2, 13.6, 1, 9.4, '#7fe7ff', 230); },
  g => { const sat = new THREE.Group(); sat.position.set(3.9, 12.2, 1.4); g.add(sat); g.userData.sat = sat;
    caja(sat, 1.5, 1.5, 1.5, 0xdfe9f2, 0, 0, 0); caja(sat, 3.6, 1.25, 0.14, 0x2c4a9e, -2.6, 0.2, 0); caja(sat, 3.6, 1.25, 0.14, 0x2c4a9e, 2.6, 0.2, 0);
    const dish = cono(sat, 0.95, 0.6, 0xf4f7fa, 0, -1.15, 0.3, 18); dish.rotation.x = Math.PI;
    bolaBasica(sat, 0.2, 0xffd23f, 0, 1.05, 0);
    etiqueta(g, 'SATÉLITE', 3.9, 9.9, 1.6, 5.0);
    g.userData.pulsos = []; for (let i = 0; i < 4; i++) { const an = anillo(g, 1.2 + i * 1.15, 0.08, 0xffd23f, -1.2, 6.4, 1.6); an.rotation.x = 0; an.userData.off = i / 4; g.userData.pulsos.push(an); }
    textoAt(g, 'PULSOS\nAUTOMÁTICOS', -3.3, 12.6, 1, 7.8, '#ffd23f', 220); },
  g => { const barco = new THREE.Group(); barco.position.set(-2.6, 0.5, 2.2); g.add(barco); g.userData.barco = barco;
    const casco = caja(barco, 5.6, 1.2, 2.0, 0xd2483d, 0, 0.6, 0); casco.rotation.z = 0.02;
    caja(barco, 2.2, 1.5, 1.7, 0xf4f7fa, -0.8, 1.9, 0); caja(barco, 0.22, 2.6, 0.22, 0x37424e, 1.4, 2.6, 0);
    for (let i = 0; i < 4; i++) plano(barco, 0.4, 0.45, 0xffd98a, -1.6 + i * 0.55, 2.05, 0.87);
    const sonar = new THREE.Mesh(new THREE.ConeGeometry(2.6, 5.2, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fe7ff, transparent: true, opacity: 0.18, side: THREE.DoubleSide, depthWrite: false }));
    sonar.position.set(1.2, -2.2, 0); barco.add(sonar);
    textoAt(g, 'LA MAYOR\nBÚSQUEDA', 2.9, 12.4, 1, 8.2, '#ffffff', 240);
    etiqueta(g, 'FONDO DEL ÍNDICO', 3.4, 3.4, 1.8, 7.2); },
  g => { const arena = cil(g, 7.5, 8.5, 0.6, 0xe8d8a8, 0, 0.5, 2.4, 24); arena.scale.z = 0.5;
    const pieza = new THREE.Group(); pieza.position.set(-0.6, 1.5, 3.2); pieza.rotation.set(-0.4, 0.5, 0.18); g.add(pieza); g.userData.pieza = pieza;
    caja(pieza, 4.6, 0.24, 1.9, 0xdfe9f2, 0, 0, 0); caja(pieza, 4.6, 0.3, 0.5, 0x2c5a96, 0, -0.05, 0.75);
    for (let i = 0; i < 6; i++) caja(pieza, 0.14, 0.3, 1.9, 0x9fc6e8, -1.9 + i * 0.76, 0.02, 0);
    etiqueta(g, 'ISLA REUNIÓN', -3.9, 5.4, 2.0, 6.4); guia(g, -3.3, 5.5, 2.0, -1.6, 2.4, 2.6);
    textoAt(g, 'RESTOS EN\nLAS PLAYAS', 2.7, 11.6, 1, 8.2, '#ffd23f', 230); },
  g => { textoAt(g, '¿ALGÚN DÍA?', 0.4, 13.8, 1, 9.2, '#ffffff', 260);
    etiqueta(g, 'EL MISTERIO SIGUE', 0.2, 3.4, 1.8, 7.6);
    g.userData.velas = []; for (let i = 0; i < 7; i++) { const v = new THREE.Group(); v.position.set(-4.2 + i * 1.4, 0.7, 2.8); g.add(v);
      cil(v, 0.24, 0.28, 0.95, 0xf7f1de, 0, 0.48, 0, 10); const llama = bolaBasica(v, 0.17, 0xffb35c, 0, 1.18, 0, 0.95); llama.scale.y = 1.7;
      v.userData = { llama, fase: i * 1.15 }; g.userData.velas.push(v); } },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.flecha) g.userData.flecha.rotation.z = 0.7 + Math.sin(t * 1.4) * 0.14;
  if (g.userData.barrido) { g.userData.barrido.rotation.z = 0.5 + Math.sin(t * 1.7) * 0.55; g.userData.barrido.material.opacity = 0.12 + 0.08 * (0.5 + 0.5 * Math.sin(t * 3.4)); }
  if (g.userData.sat) { g.userData.sat.position.y = 12.2 + Math.sin(t * 1.1) * 0.24; g.userData.sat.rotation.z = Math.sin(t * 0.7) * 0.06; }
  if (g.userData.pulsos) g.userData.pulsos.forEach(an => { const fr = (t * 0.45 + an.userData.off) % 1; const s = 0.5 + fr * 1.9; an.scale.set(s, s, 1); an.material.transparent = true; an.material.opacity = 0.9 - fr * 0.65; });
  if (g.userData.barco) { g.userData.barco.position.y = 0.5 + Math.sin(t * 1.4) * 0.14; g.userData.barco.rotation.z = Math.sin(t * 1.1) * 0.03; }
  if (g.userData.pieza) g.userData.pieza.rotation.y = 0.5 + Math.sin(t * 0.8) * 0.1;
  if (g.userData.velas) g.userData.velas.forEach(v => { v.userData.llama.scale.y = 1.7 + Math.sin(t * 6 + v.userData.fase) * 0.35; v.userData.llama.position.x = Math.sin(t * 4 + v.userData.fase) * 0.05; });
});
const PLANOS = [
  { p0: [1, 8.6, 8], p1: [0, 8.2, 5], l0: [0.4, 7.4, -14], l1: [0.4, 7.4, -14] },
  { p0: [-6.5, 8.5, 4], p1: [-5.5, 8.1, 1.5], l0: [0, 7.2, -14], l1: [0, 7.2, -14] },
  { p0: [6, 9, 3], p1: [5, 8.6, 0.5], l0: [0.2, 7.6, -14], l1: [0.2, 7.6, -14] },
  { p0: [0, 8, 9], p1: [0, 7.6, 6], l0: [0.4, 6.8, -14], l1: [0.4, 6.8, -14] },
  { p0: [-5.5, 9.5, 4], p1: [-4.5, 9.1, 1.5], l0: [0.4, 8.2, -14], l1: [0.4, 8.2, -14] },
  { p0: [5.5, 7.5, 4], p1: [4.5, 7.1, 1.5], l0: [0.2, 6.2, -14], l1: [0.2, 6.2, -14] },
  { p0: [-5, 7, 3], p1: [-4, 6.6, 0.5], l0: [0.2, 6.4, -14], l1: [0.2, 6.4, -14] },
  { p0: [0, 9.5, 15], p1: [0, 9, 12], l0: [0.4, 7.2, -14], l1: [0.4, 7.2, -14] },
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
