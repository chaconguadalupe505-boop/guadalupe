// lote 6 tanda 60 n.º 4 · laboratorio4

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

// LABORATORIO · TÉCNICO: clonación de Dolly, disección por piezas (célula -> óvulo -> embrión -> cordero)
scene.fog = new THREE.Fog(0xd8ecf4, 70, 300);
FND.cielo(scene, { arriba: '#7ec3ee', medio: '#c8e8f4', abajo: '#f7f1de', nubes: 14, semilla: 21 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x8ab87a, ancho: 380, alto: 52, y: 13, z: -100, semilla: 22 });
FND.suelo(scene, { color: 0xa8c898, manchas: ['#96b884', '#bcd8aa', '#86a874'], radio: 90, x: 0, z: -26, y: -0.02, rep: 12, semilla: 23 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(24);
for (let i = 0; i < 9; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 15, 26), entre(rngE, -64, -40), entre(rngE, 1.1, 2.3), entre(rngE, 0.5, 1.1));
// edificio del instituto al fondo + prado con ovejas lejanas
const inst = new THREE.Group(); inst.position.set(-13.5, 0, -27); inst.rotation.y = 0.3; entorno.add(inst);
caja(inst, 11, 5.2, 5, 0xf2e8d8, 0, 2.6, 0); const tjI = cono(inst, 8.2, 2.4, 0x8a5a44, 0, 6.4, 0, 4); tjI.rotation.y = Math.PI / 4; tjI.scale.z = 0.55;
for (let i = 0; i < 5; i++) caja(inst, 1.1, 1.5, 0.12, 0xbfe3f2, -4 + i * 2, 3.1, 2.56);
const puI = FND.prop('puerta', {}); puI.position.set(0, 0, 2.56); puI.scale.setScalar(0.9); inst.add(puI);
for (const [tx, tz] of [[13, -26], [17, -19], [-18, -17], [10, -31]]) { const p = FND.prop('arbol', { h: 6.5, semilla: tx }); p.position.set(tx, 0, tz); entorno.add(p); }
const cerca = FND.prop('cerca', { n: 9 }); cerca.position.set(9, 0, -12); entorno.add(cerca);
FND.pasto(scene, { n: 200, cx: 0, cz: -16, rx: 26, rz: 15, colores: [0x7fae60, 0x96c474, 0x6e9a52], semilla: 25 });
FND.particulas(scene, { n: 45, color: 0xfff2b0, size: 0.36, centro: [0, 7, -15], dims: [36, 13, 20], vel: 0.28, opacidad: 0.4, semilla: 26 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#33512c', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 10 });
// oveja chibi: lana de bolas, cara oscura, patas
function oveja(s = 1, lana = 0xf7f3e8) {
  const g = new THREE.Group();
  const cu = bola(g, 1.05, lana, 0, 1.35, 0); cu.scale.set(1.3, 0.92, 0.9);
  for (let i = 0; i < 14; i++) { const a = rngSemilla(i * 3 + 1)() * 6.28; bola(g, 0.42, i % 2 ? lana : 0xefe6d2, Math.cos(a) * 1.05, 1.45 + Math.sin(a * 2) * 0.55, Math.sin(a) * 0.62); }
  bola(g, 0.52, 0x4a3a30, 1.55, 1.55, 0); bola(g, 0.42, lana, 1.35, 2.05, 0);
  bola(g, 0.1, 0xffffff, 1.92, 1.72, 0.24); bola(g, 0.1, 0xffffff, 1.92, 1.72, -0.24);
  bola(g, 0.055, 0x14181c, 1.99, 1.72, 0.26); bola(g, 0.055, 0x14181c, 1.99, 1.72, -0.26);
  for (const sz of [-1, 1]) { const oreja = bola(g, 0.2, 0x4a3a30, 1.3, 1.85, sz * 0.55); oreja.scale.set(0.7, 0.45, 1.1); }
  bola(g, 0.13, 0xe8a0b0, 2.02, 1.35, 0);
  for (const [lx, lz] of [[0.75, 0.42], [0.75, -0.42], [-0.75, 0.42], [-0.75, -0.42]]) cil(g, 0.13, 0.15, 0.95, 0x4a3a30, lx, 0.48, lz, 8);
  const cola = bola(g, 0.34, lana, -1.42, 1.6, 0); g.userData.cola = cola;
  g.scale.setScalar(s);
  reg(t => { g.position.y += Math.abs(Math.sin(t * 3.2 + s * 9)) * 0.0022; cola.rotation.z = Math.sin(t * 6 + s * 5) * 0.35; });
  return g;
}
const ovejasFondo = [];
for (const [ox, oz, os] of [[-9, -20, 0.8], [11, -22, 0.9], [14.5, -16, 0.7], [-15, -14, 0.65]]) { const o = oveja(os); o.position.set(ox, 0, oz); o.rotation.y = entre(rngE, -0.8, 0.8); scene.add(o); ovejasFondo.push(o); }
// mesa de laboratorio con probetas (primer plano medio)
const mesa = new THREE.Group(); mesa.position.set(4.6, 0, -10.5); mesa.rotation.y = -0.25; scene.add(mesa);
caja(mesa, 4.6, 0.28, 1.9, 0xe8eef2, 0, 1.85, 0);
for (const [lx, lz] of [[-2, 0.75], [2, 0.75], [-2, -0.75], [2, -0.75]]) cil(mesa, 0.1, 0.1, 1.85, 0x8a939c, lx, 0.92, lz, 8);
const burbujasLab = [];
for (let i = 0; i < 4; i++) { const col = [0x2ec4b6, 0xe77fb1, 0xf2a03d, 0x7ec3ee][i];
  cil(mesa, 0.3, 0.34, 1.15, 0xd8f0f8, -1.6 + i * 1.05, 2.55, 0, 12); cil(mesa, 0.25, 0.29, 0.7, col, -1.6 + i * 1.05, 2.35, 0, 12);
  const b = bolaBasica(mesa, 0.09, 0xffffff, -1.6 + i * 1.05, 2.3, 0.15, 0.85); b.userData = { off: i * 0.27, bx: -1.6 + i * 1.05 }; burbujasLab.push(b); }
reg(t => { burbujasLab.forEach(b => { const fr = (t * 0.5 + b.userData.off) % 1; b.position.y = 2.15 + fr * 0.85; b.position.x = b.userData.bx + Math.sin(t * 4 + b.userData.off * 9) * 0.08; }); });
presentador({ piel: '#e8a878', iris: '#2e5a8a', pelo: '#6e4525', estiloPelo: 'despeinado', ropa: '#2ec4b6', acento: '#37424e', camisa: '#f7f1de', bata: true, gafas: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'preocupada', 'feliz', 'feliz', 'feliz']);
function celula(padre, x, y, z, r, color = 0xf4b8d0, nucleo = 0x9b59d0) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  const m = bola(g, r, color, 0, 0, 0); m.material.transparent = true; m.material.opacity = 0.82; m.scale.z = 0.75;
  const n = bola(g, r * 0.42, nucleo, 0, 0, r * 0.35); n.scale.z = 0.7;
  for (let i = 0; i < 7; i++) bolaBasica(g, r * 0.09, 0xffffff, Math.cos(i * 0.9) * r * 0.62, Math.sin(i * 1.3) * r * 0.55, r * 0.55, 0.8);
  g.userData.nucleo = n;
  reg(t => { const s = 1 + Math.sin(t * 2.4 + x) * 0.045; g.scale.set(s, s, s); });
  return g;
}
crearBeats([
  g => { const adulta = oveja(1.25); adulta.position.set(3.4, 0, 2.6); adulta.rotation.y = -0.35; g.add(adulta);
    const dolly = oveja(0.72); dolly.position.set(0.9, 0, 4.2); dolly.rotation.y = 0.3; g.add(dolly);
    const c = celula(g, -2.9, 5.6, 1.4, 1.25); guia(g, -2.2, 4.7, 1.6, -1.2, 2.4, 2.8, 0xe77fb1);
    textoAt(g, '1996', 0.4, 11.2, 0.6, 7.8, '#ffd23f', 340); etiqueta(g, '1 CÉLULA', -2.2, 8.3, 1.4, 4.62); },
  g => { const adulta = oveja(1.5); adulta.position.set(2.8, 0, 2.8); adulta.rotation.y = -0.2; g.add(adulta);
    const lupa = new THREE.Group(); lupa.position.set(3.6, 1.3, 4.4); g.add(lupa);
    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.13, 8, 30), TOON(0x37424e)); lupa.add(aro);
    const mango = cil(lupa, 0.13, 0.15, 1.7, 0x8a5a2e, 0.85, -1.15, 0, 8); mango.rotation.z = 0.65;
    celula(g, 3.6, 1.3, 4.45, 0.72);
    etiqueta(g, 'ROSLIN, ESCOCIA', -0.5, 8.6, 1, 5.4); guia(g, -2.6, 8.2, 1, -5.5, 5.4, -3);
    textoAt(g, 'CÉLULA DE UBRE', 0.8, 11.1, 0.6, 8.6, '#e7b8ff', 260); },
  g => { const ovulo = celula(g, 2.3, 5.4, 1.2, 1.9, 0xbfe3f2, 0xbfe3f2); ovulo.userData.nucleo.visible = false;
    const nuc = bola(g, 0.85, 0x9b59d0, -2.6, 5.4, 1.6); nuc.scale.z = 0.75; g.userData.nuc = nuc;
    for (let i = 0; i < 6; i++) bolaBasica(g, 0.13, 0xd8b8ff, -2.6 + Math.cos(i) * 0.5, 5.4 + Math.sin(i * 2) * 0.45, 2.2, 0.9);
    guia(g, -1.5, 5.4, 1.8, 0.2, 5.4, 1.8, 0xf2a03d);
    etiqueta(g, 'SIN NÚCLEO', 2.3, 9.0, 1.2, 5.04); etiqueta(g, 'NÚCLEO ADULTO', -1.9, 8.2, 1.4, 5.4);
    textoAt(g, 'EL INTERCAMBIO', 0, 11.5, 0.6, 8.8, '#7fe7ff', 260); },
  g => { const c = celula(g, 0.2, 5.2, 1.2, 1.85, 0xf4b8d0, 0x9b59d0);
    for (const sx of [-1, 1]) { cil(g, 0.16, 0.16, 2.6, 0x8a939c, sx * 3.1, 5.2, 1.2, 8).rotation.z = Math.PI / 2; bolaBasica(g, 0.3, 0xffd23f, sx * 1.85, 5.2, 1.4); }
    g.userData.rayos = [];
    for (const sx of [-1, 1]) { let px = sx * 1.85, py = 5.2; const pts = [[sx * 1.3, 6.0], [sx * 1.05, 4.7], [sx * 0.55, 5.5]];
      for (const [nx, ny] of pts) { const r = guia(g, px, py, 1.7, nx, ny, 1.7, 0xfff3a0); g.userData.rayos.push(r); px = nx; py = ny; } }
    textoAt(g, '¡DESCARGA!', 0, 11.2, 0.6, 8.8, '#ffd23f', 300); etiqueta(g, 'SE DIVIDE', 0.9, 2.2, 2.2, 5.4);
    celula(g, -3.3, 2.6, 2.0, 0.62); celula(g, -2.1, 2.6, 2.0, 0.62); celula(g, 3.4, 2.6, 2.0, 0.62); celula(g, 4.5, 2.6, 2.0, 0.62); },
  g => { const bc = barrasContador(g, 0.2, 1.6, 1.6, 5, 0x2ec4b6, 0.95, 5.2); g.userData.bc = bc;
    textoAt(g, '277 → 29 → 1', 0, 11.3, 0.6, 9.0, '#ff8a5c', 280);
    etiqueta(g, 'INTENTOS', -2.4, 7.4, 1.4, 4.2); etiqueta(g, 'EMBRIONES', 0.7, 8.2, 1.4, 4.4); etiqueta(g, '¡DOLLY!', 2.8, 7.4, 1.4, 3.8);
    const dolly = oveja(0.66); dolly.position.set(3.9, 0, 3.4); dolly.rotation.y = -0.4; g.add(dolly); },
  g => { const dolly = oveja(1.05); dolly.position.set(2.4, 0, 3.4); dolly.rotation.y = -0.25; g.add(dolly);
    const madre = oveja(1.35, 0xe8e0cc); madre.position.set(-0.6, 0, 1.4); madre.rotation.y = 0.35; g.add(madre);
    const cal = caja(g, 3.8, 3.2, 0.16, 0xffffff, 3.6, 7.0, 0.8); caja(g, 3.8, 0.85, 0.18, 0xd2483d, 3.6, 8.2, 0.82);
    textoAt(g, '5 JULIO\n1996', 3.6, 6.6, 1.0, 3.3, '#37424e', 210);
    textoAt(g, '¡NACIÓ DOLLY!', -0.8, 11.4, 0.6, 8.8, '#7fe7a0', 280); },
  g => { const dolly = oveja(1.2); dolly.position.set(2.2, 0, 3.2); dolly.rotation.y = -0.3; g.add(dolly);
    g.userData.notas = [];
    for (let i = 0; i < 5; i++) { const n = new THREE.Group(); n.position.set(-3.4 + i * 1.7, 6.4 + (i % 2) * 1.1, 1.4); g.add(n);
      bola(n, 0.34, 0x37424e, 0, 0, 0).scale.set(1.25, 0.85, 0.6); cil(n, 0.07, 0.07, 1.25, 0x37424e, 0.38, 0.6, 0, 6);
      const band = caja(n, 0.55, 0.34, 0.06, 0xe77fb1, 0.62, 1.05, 0); band.rotation.z = -0.4;
      n.userData = { y0: n.position.y, fase: i * 1.2 }; g.userData.notas.push(n); }
    textoAt(g, 'DOLLY PARTON', 0, 11.3, 0.6, 9.0, '#e7b8ff', 280); etiqueta(g, 'GUIÑO MUSICAL', 1.1, 4.9, 2.4, 5.4); },
  g => { const libro = new THREE.Group(); libro.position.set(-0.4, 4.6, 2.2); libro.rotation.y = 0.25; g.add(libro);
    caja(libro, 3.4, 4.4, 0.5, 0x2c5a96, 0, 0, 0); caja(libro, 3.0, 4.0, 0.56, 0xf7f1de, 0.12, 0, 0.02);
    g.userData.adn = [];
    for (let i = 0; i < 9; i++) { const y = -1.5 + i * 0.38; const a = i * 0.85;
      const b1 = bolaBasica(libro, 0.17, 0x2ec4b6, Math.cos(a) * 0.75, y, 0.45); const b2 = bolaBasica(libro, 0.17, 0xe77fb1, -Math.cos(a) * 0.75, y, 0.45);
      const barra = caja(libro, 1.5, 0.09, 0.09, 0xffd23f, 0, y, 0.42); barra.rotation.y = -a; g.userData.adn.push(barra); }
    etiqueta(g, 'EL MANUAL', -1.7, 8.2, 1.4, 5.18);
    const mamut = new THREE.Group(); mamut.position.set(3.4, 0, 4.0); mamut.scale.setScalar(0.85); g.add(mamut);
    const cuM = bola(mamut, 1.25, 0x8a6a52, 0, 1.9, 0); cuM.scale.set(1.35, 1.0, 0.85); bola(mamut, 0.85, 0x7a5c44, 1.75, 2.15, 0);
    const trompa = cil(mamut, 0.2, 0.3, 1.9, 0x7a5c44, 2.45, 1.25, 0, 9); trompa.rotation.z = 0.25;
    for (const sz of [-1, 1]) { const col = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.13, 7, 18, 2.2), TOON(0xf7f1de)); col.position.set(2.2, 1.7, sz * 0.55); col.rotation.z = -0.6; mamut.add(col); }
    for (const [lx, lz] of [[0.9, 0.55], [0.9, -0.55], [-0.9, 0.55], [-0.9, -0.55]]) cil(mamut, 0.3, 0.34, 1.5, 0x7a5c44, lx, 0.75, lz, 9);
    textoAt(g, '¿Y UN MAMUT?', 0.6, 11.4, 0.6, 8.8, '#7fe7ff', 290); },
], [[0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.nuc) g.userData.nuc.position.x = -2.6 + popK(k, 0.15, 0.7) * 4.9;
  if (g.userData.rayos) g.userData.rayos.forEach((r, i) => { r.visible = Math.sin(t * 11 + i * 1.7) > -0.4; });
  if (g.userData.bc) setBarras(g.userData.bc, 0.25 + popK(k, 0, 0.8) * 0.75, t);
  if (g.userData.notas) g.userData.notas.forEach(n => { n.position.y = n.userData.y0 + Math.sin(t * 2.6 + n.userData.fase) * 0.28; n.rotation.z = Math.sin(t * 2.2 + n.userData.fase) * 0.16; });
  if (g.userData.adn) g.userData.adn.forEach((barra, i) => { barra.rotation.y = -i * 0.85 - t * 1.6; }); });
const PLANOS = [
  { p0: [0, 7.2, 9], p1: [0, 6.7, 6], l0: [0, 4.4, -15], l1: [0, 4.4, -15] },
  { p0: [-4.5, 6.2, 6], p1: [-5, 5.8, 3.5], l0: [0.5, 3.8, -15], l1: [0.5, 3.8, -15] },
  { p0: [4, 7, 7], p1: [4.5, 6.6, 4.5], l0: [0, 4.4, -15], l1: [0, 4.4, -15] },
  { p0: [0, 7.8, 10], p1: [0, 7.3, 7], l0: [0, 4.6, -15], l1: [0, 4.6, -15] },
  { p0: [-3.5, 7.4, 8], p1: [-3, 7, 5.5], l0: [0.3, 4.8, -15], l1: [0.3, 4.8, -15] },
  { p0: [3.5, 6.6, 7], p1: [3, 6.2, 4.5], l0: [0, 4.2, -15], l1: [0, 4.2, -15] },
  { p0: [0, 7.6, 10], p1: [0, 7.1, 7], l0: [0, 4.6, -15], l1: [0, 4.6, -15] },
  { p0: [0, 7.2, 9], p1: [0, 6.7, 6], l0: [0, 4.4, -15], l1: [0, 4.4, -15] },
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
