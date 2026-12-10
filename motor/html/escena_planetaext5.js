// Planeta Extremo · Socotra, la isla de los árboles paraguas (tanda 60 n.º 3, lote 1)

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

// PLANETA EXTREMO · SISTEMA: Socotra, el ciclo niebla -> drago -> sombra -> vida
scene.fog = new THREE.Fog(0xd8e8d8, 85, 320);
FND.cielo(scene, { arriba: '#2e7a9e', medio: '#8fd0d8', abajo: '#ffe9b0', nubes: 20, semilla: 71 });
FND.capaLejana(scene, { tema: 'mar', color: 0x2e8a9e, ancho: 380, alto: 58, y: 15, z: -100, semilla: 72 });
FND.suelo(scene, { color: 0x1e7a96, manchas: ['#2e96b0', '#155e78', '#7fd0d8'], radio: 100, x: 0, z: -30, y: -0.25, rep: 13, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
bola(entorno, 3.6, 0xffd23f, 27, 23, -60);
const haloS = bola(entorno, 5.8, 0xffe98a, 27, 23, -61); haloS.material.transparent = true; haloS.material.opacity = 0.3;
for (let i = 0; i < 12; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 15, 27), entre(rngE, -68, -40), entre(rngE, 1.2, 2.6), entre(rngE, 0.6, 1.5));
// la isla: meseta rocosa con suelo ocre texturizado
const isla = cil(entorno, 21, 24, 1.6, 0xb08954, 0, 0.35, -18, 30); isla.scale.z = 0.62;
const sueloIsla = cil(entorno, 20.4, 20.4, 0.35, 0xc9a86a, 0, 1.25, -18, 30); sueloIsla.scale.z = 0.62;
for (let i = 0; i < 30; i++) { const m = bola(entorno, entre(rngE, 0.3, 0.9), i % 3 ? 0xa8905a : 0x8a9a52, entre(rngE, -18, 18), 1.45, -18 + entre(rngE, -9, 9)); m.scale.y = 0.35; }
for (const [rx, rz, rr2] of [[-13, -24, 2.2], [12, -25, 2.6], [-16, -14, 1.6], [15, -13, 1.8], [7, -27, 1.9]]) { const p = FND.prop('roca', { r: rr2, semilla: rx * 3 }); p.position.set(rx, 1.3, rz); entorno.add(p); }
for (let i = 0; i < 14; i++) { const p = FND.prop(i % 3 ? 'arbusto' : 'flor', i % 3 ? { r: entre(rngE, 0.7, 1.3), hojas: ['#5a7a3a', '#6e8a44'], flores: 0xe88bb0 } : { color: 0xf2a03d }); p.position.set(entre(rngE, -17, 17), 1.4, -18 + entre(rngE, -9, 8)); entorno.add(p); }
FND.pasto(scene, { n: 200, cx: 0, cz: -18, rx: 18, rz: 9, colores: [0x7a9a4d, 0x8aaa55, 0x5d8438], semilla: 76 });
FND.particulas(scene, { n: 65, color: 0xfff2b0, size: 0.4, centro: [0, 7, -16], dims: [42, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 77 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#3a4a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// drago paraguas: tronco grueso + ramas + copa plana que atrapa niebla
const copas = [];
function drago(x, z, s, semilla) {
  const g = new THREE.Group(); g.position.set(x, 1.4, z); g.scale.setScalar(s); scene.add(g);
  const rngD = rngSemilla(semilla);
  cil(g, 0.55, 0.95, 3.4, 0x8a6a4a, 0, 1.7, 0, 12);
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; const r = cil(g, 0.13, 0.24, 2.5, 0x7a5c3e, Math.cos(a) * 1.15, 4.1, Math.sin(a) * 1.15, 7); r.rotation.z = Math.cos(a) * 0.85; r.rotation.x = -Math.sin(a) * 0.85; }
  const copa = new THREE.Group(); copa.position.y = 5.15; g.add(copa);
  const disco = bola(copa, 3.1, 0x3f7a34, 0, 0, 0); disco.scale.set(1, 0.24, 1);
  for (let i = 0; i < 16; i++) { const a = rngD() * 6.28, rr2 = 1 + rngD() * 2.1; const h = bola(copa, entre(rngD, 0.5, 0.95), i % 3 ? 0x4e8f3a : 0x5da244, Math.cos(a) * rr2, 0.22 + rngD() * 0.3, Math.sin(a) * rr2); h.scale.y = 0.5; }
  for (let i = 0; i < 8; i++) bola(copa, 0.17, 0xd2483d, Math.cos(i * 0.8) * 2.4, -0.35, Math.sin(i * 0.8) * 2.4);
  copa.userData.fase = rngD() * 6.28; copas.push(copa);
  FND.sombra(scene, { x, z: z + 0.6, r: 3.1 * s, op: 0.3, y: 1.48 });
  return g;
}
drago(0, -17, 1.25, 11); drago(-8.5, -20, 0.95, 12); drago(8.5, -21, 1.05, 13);
drago(-13.5, -15, 0.75, 14); drago(13.5, -16, 0.8, 15); drago(-4.5, -24, 0.85, 16); drago(5, -25, 0.9, 17);
reg(t => { copas.forEach(c => { c.rotation.z = Math.sin(t * 0.8 + c.userData.fase) * 0.025; c.position.y = 5.15 + Math.sin(t * 1.1 + c.userData.fase) * 0.05; }); });
// árbol botella + aloe
for (const [bx, bz, s] of [[-11, -12.5, 1], [11.5, -12, 0.85], [3.5, -11.5, 0.7]]) {
  const g = new THREE.Group(); g.position.set(bx, 1.4, bz); g.scale.setScalar(s); scene.add(g);
  const tronco = bola(g, 1.05, 0xc9b8a0, 0, 1.7, 0); tronco.scale.set(0.85, 1.7, 0.85);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; const r = cil(g, 0.09, 0.16, 1.5, 0xa89078, Math.cos(a) * 0.7, 3.9, Math.sin(a) * 0.7, 6); r.rotation.z = Math.cos(a) * 0.8; r.rotation.x = -Math.sin(a) * 0.8; bola(g, 0.34, 0xe88bb0, Math.cos(a) * 1.25, 4.55, Math.sin(a) * 1.25); }
}
for (let i = 0; i < 8; i++) { const p = FND.prop('planta', { h: 1.1, hojas: 0x4e9a7a, maceta: 0x8a6a44 }); p.position.set(entre(rngE, -15, 15), 1.35, -18 + entre(rngE, -7, 7)); p.scale.setScalar(0.8); scene.add(p); }
// lagartos y aves del sistema
const lagartos = [];
for (let i = 0; i < 4; i++) { const g = new THREE.Group(); const col = [0x57b84a, 0x2ec4b6, 0xf2c53d, 0x7a9a4d][i];
  const cu = bola(g, 0.42, col, 0, 0.28, 0); cu.scale.set(1.5, 0.55, 0.7);
  bola(g, 0.3, col, 0.72, 0.4, 0); bola(g, 0.09, 0x14181c, 0.88, 0.52, 0.2); bola(g, 0.09, 0x14181c, 0.88, 0.52, -0.2);
  const cola = cono(g, 0.2, 1.3, col, -1.15, 0.25, 0); cola.rotation.z = Math.PI / 2 + 0.25;
  for (const [lx, lz] of [[0.4, 0.4], [0.4, -0.4], [-0.4, 0.4], [-0.4, -0.4]]) cil(g, 0.08, 0.1, 0.4, col, lx, 0.12, lz, 6);
  g.userData = { cx: entre(rngE, -9, 9), cz: -15 + entre(rngE, -3, 3), fase: i * 1.7, vel: 0.25 + i * 0.05 };
  scene.add(g); lagartos.push(g); }
reg(t => { lagartos.forEach(g => { const u = g.userData; const a = t * u.vel + u.fase; g.position.set(u.cx + Math.cos(a) * 2.6, 1.5 + Math.abs(Math.sin(t * 6 + u.fase)) * 0.05, u.cz + Math.sin(a) * 1.4); g.rotation.y = -a - Math.PI / 2 + Math.PI; g.rotation.z = Math.sin(t * 6 + u.fase) * 0.06; }); });
const aves = [];
for (let i = 0; i < 5; i++) { const g = new THREE.Group(); const col = [0xf4f7fa, 0xf2c53d, 0xe88bb0, 0x7ec3ee, 0xf2762e][i];
  const cu = bola(g, 0.34, col, 0, 0, 0); cu.scale.set(1.4, 0.75, 0.7); bola(g, 0.24, col, 0.5, 0.18, 0); cono(g, 0.11, 0.4, 0xf2a03d, 0.85, 0.15, 0).rotation.z = -Math.PI / 2;
  const a1 = caja(g, 0.55, 0.07, 1.15, col, -0.05, 0.15, 0.75); const a2 = caja(g, 0.55, 0.07, 1.15, col, -0.05, 0.15, -0.75);
  g.userData = { a1, a2, fase: i * 1.3, r: 10 + i * 2.2, h: 11 + i * 1.1, vel: 0.14 + i * 0.02 };
  scene.add(g); aves.push(g); }
reg(t => { aves.forEach(g => { const u = g.userData; const a = t * u.vel + u.fase; g.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 1.3 + u.fase) * 0.5, -18 + Math.sin(a) * u.r * 0.45); g.rotation.y = -a; const f = Math.sin(t * 9 + u.fase * 3) * 0.65; u.a1.rotation.x = f; u.a2.rotation.x = -f; }); });
// niebla que entra a las copas (flujo blanco suave)
flujo(46, { x: 0, y0: 6.5, y1: 11, z: -18, rx: 13, rz: 5, color: 0xffffff, r: 0.3, vel: 0.14, op: 0.4, semilla: 79 });
presentador({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#b5502f', estiloPelo: 'largo', ropa: '#5a7a3a', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'sorpresa', 'preocupada', 'feliz']);
// flechas del ciclo alrededor del drago central (se quedan)
flechaArco(0, 6.4, -13.2, 6.8, 2.5, 1.35, 3, 0.1);
flechaArco(0, 6.4, -13.2, 6.8, 1.1, 0.15, 4, 0.4);
flechaArco(0, 6.4, -13.2, 6.8, -0.1, -1.15, 5, 0.7);
flechaArco(0, 6.4, -13.2, 6.8, -1.4, -2.5, 7, 0.25);
flechaArco(0, 6.4, -13.2, 6.8, 2.75, 3.6, 7, 0.55);
crearBeats([
  g => { textoAt(g, 'SOCOTRA', 0, 13.4, 1, 9.2, '#ffffff', 280); etiqueta(g, 'OTRO PLANETA', 4.2, 2.4, 2.5, 6.2); },
  g => { etiqueta(g, 'AISLADA', -4.6, 9.2, 1, 5.2); guia(g, -4.0, 9.3, 1, -2.0, 6.6, 1);
    const cont = bola(g, 4.2, 0x7a9a6a, -16.5, 3.4, -8); cont.scale.set(1.5, 0.55, 0.8);
    const x1 = caja(g, 5.2, 0.4, 0.25, 0xd2483d, -9.5, 6.4, 0.5); x1.rotation.z = 0.6; const x2 = caja(g, 5.2, 0.4, 0.25, 0xd2483d, -9.5, 6.4, 0.5); x2.rotation.z = -0.6;
    textoAt(g, 'MILLONES\nDE AÑOS', 3.4, 12.2, 1, 7.6, '#ffd23f', 220); },
  g => { textoAt(g, '1 DE 3', 0, 13.6, 1, 8.2, '#7fe7a0', 320); etiqueta(g, 'SOLO AQUÍ', 4.3, 9.4, 1, 5.6); guia(g, 3.8, 9.5, 1, 2.2, 7.9, 1);
    for (let i = 0; i < 6; i++) { const p = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xffffff][i % 3] }); p.position.set(-6 + i * 2.3, 1.4, 4.5); p.scale.setScalar(1.5); g.add(p); } },
  g => { etiqueta(g, 'BEBE NIEBLA', -4.4, 11.2, 1, 6.0); guia(g, -3.7, 11.3, 1, -1.5, 9.0, 1);
    g.userData.gotas = []; const rngG = rngSemilla(83);
    for (let i = 0; i < 18; i++) { const d = bolaBasica(g, 0.13, 0x7ec3ee, entre(rngG, -3.4, 3.4), 7.6, entre(rngG, -1, 2.5), 0.9); d.scale.y = 1.6; d.userData = { off: rngG(), bx: d.position.x }; g.userData.gotas.push(d); } },
  g => { etiqueta(g, 'SOMBRA VIVA', 4.4, 6.0, 1.5, 5.8); guia(g, 3.8, 6.1, 1.5, 1.9, 3.6, 1.5);
    const discoS = cil(g, 3.6, 3.6, 0.12, 0x3f6634, 0, 1.52, 1, 26); discoS.scale.z = 0.7; },
  g => { etiqueta(g, 'SANGRE DE DRAGÓN', -3.6, 11.8, 1, 7.6); guia(g, -2.8, 11.7, 1, -0.6, 6.0, 1);
    g.userData.resina = []; for (let i = 0; i < 7; i++) { const d = bolaBasica(g, 0.2, 0xc22e2e, -0.75 + (i % 3) * 0.5, 5.2 - i * 0.42, 1.35, 0.95); d.scale.y = 1.5; d.userData = { off: i / 7 }; g.userData.resina.push(d); }
    const cubo = FND.prop('cubo', { color: 0xc22e2e }); cubo.position.set(1.9, 1.4, 2.6); cubo.scale.setScalar(1.25); g.add(cubo); },
  g => { etiqueta(g, '¡LAS CABRAS!', 4.4, 10.0, 1, 5.8); g.userData.cabras = [];
    for (const [cx, cz, s] of [[-4.6, 3.6, 1], [-2.2, 4.6, 0.8], [3.8, 4.2, 0.9]]) { const cab = new THREE.Group(); cab.position.set(cx, 1.4, cz); cab.scale.setScalar(s); g.add(cab);
      const cu = bola(cab, 0.85, 0xf2ead8, 0, 1.05, 0); cu.scale.set(1.35, 0.8, 0.75);
      bola(cab, 0.42, 0xe8dcc2, 1.25, 1.5, 0); bola(cab, 0.1, 0x14181c, 1.5, 1.62, 0.28); bola(cab, 0.1, 0x14181c, 1.5, 1.62, -0.28);
      for (const sz of [-1, 1]) { const cuerno = cono(cab, 0.13, 0.75, 0x8a6a44, 1.05, 2.05, sz * 0.3); cuerno.rotation.z = 0.7; const oreja = bola(cab, 0.22, 0xe8dcc2, 1.0, 1.75, sz * 0.48); oreja.scale.set(0.6, 1.1, 0.35); }
      caja(cab, 0.3, 0.55, 0.3, 0xe8dcc2, 1.42, 1.05, 0);
      for (const [lx, lz] of [[0.7, 0.35], [0.7, -0.35], [-0.7, 0.35], [-0.7, -0.35]]) cil(cab, 0.11, 0.13, 0.95, 0xe8dcc2, lx, 0.48, lz, 7);
      const colaC = cono(cab, 0.16, 0.7, 0xf2ead8, -1.25, 1.45, 0); colaC.rotation.z = -0.8;
      cab.userData = { y0: 1.4, fase: cx }; g.userData.cabras.push(cab); }
    textoAt(g, 'SIGLOS', -3.8, 12.8, 1, 6.8, '#ff8a5c', 260); },
  g => { textoAt(g, 'EL CICLO\nSE CIERRA', 0, 15.0, 1, 9.4, '#ffd23f', 240); etiqueta(g, '¿LA MÁS RARA?', 4.6, 3.2, 2.5, 6.2); },
], [[0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.gotas) g.userData.gotas.forEach(d => { const fr = (t * 0.55 + d.userData.off) % 1; d.position.y = 7.9 - fr * 5.6; d.position.x = d.userData.bx + Math.sin(t * 2 + d.userData.off * 9) * 0.12; });
  if (g.userData.resina) g.userData.resina.forEach(d => { const fr = (t * 0.3 + d.userData.off) % 1; d.position.y = 5.6 - fr * 3.4; });
  if (g.userData.cabras) g.userData.cabras.forEach(c => { c.position.y = c.userData.y0 + Math.abs(Math.sin(t * 2.6 + c.userData.fase)) * 0.09; c.rotation.y = Math.sin(t * 0.9 + c.userData.fase) * 0.4; c.rotation.x = Math.max(0, Math.sin(t * 1.7 + c.userData.fase)) * 0.13; });
});
const PLANOS = [
  { p0: [2, 8.5, 12], p1: [0, 8, 10], l0: [0, 5.2, -17], l1: [0, 5.2, -17] },
  { p0: [-5, 7.5, 10], p1: [-6, 7, 8], l0: [-2, 5, -17], l1: [-2, 5, -17] },
  { p0: [4, 6.5, 9], p1: [5, 6, 7], l0: [1, 5.4, -17], l1: [1, 5.4, -17] },
  { p0: [0, 9.5, 9], p1: [0, 9, 6.5], l0: [0, 6.8, -17], l1: [0, 6.8, -17] },
  { p0: [-4.5, 5.5, 9], p1: [-3.5, 5.2, 6.5], l0: [0, 4.2, -16], l1: [0, 4.2, -16] },
  { p0: [4.5, 7, 7], p1: [3.8, 6.6, 4.5], l0: [0, 5.6, -16], l1: [0, 5.6, -16] },
  { p0: [-3, 6, 10], p1: [-2, 5.6, 7.5], l0: [0, 4.6, -16], l1: [0, 4.6, -16] },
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
