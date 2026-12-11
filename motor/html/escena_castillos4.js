// lote 6 tanda 60 n.º 4 · castillos4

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

// CASTILLOS · TÉCNICO: Himeji, disección por piezas etiquetadas (entero -> piezas -> entero)
scene.fog = new THREE.Fog(0xd8e8f2, 75, 320);
FND.cielo(scene, { arriba: '#4a90d9', medio: '#a8d4f0', abajo: '#ffe9c8', nubes: 20, semilla: 51 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x6a8aa8, ancho: 380, alto: 60, y: 16, z: -102, semilla: 52 });
FND.suelo(scene, { color: 0x6e9a52, manchas: ['#5d8a44', '#7fae60', '#4e7a3a'], radio: 90, x: 0, z: -26, y: -0.02, rep: 12, semilla: 53 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(54);
bola(entorno, 3.0, 0xffd23f, -27, 23, -60); const halo = bola(entorno, 5.0, 0xffe98a, -27, 23, -61); halo.material.transparent = true; halo.material.opacity = 0.3;
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 15, 27), entre(rngE, -66, -40), entre(rngE, 1.1, 2.4), entre(rngE, 0.5, 1.2));
// foso con agua y puente
const foso = cil(entorno, 15.5, 15.5, 0.35, 0x3f8ab0, 0, 0.12, -17, 32); foso.scale.z = 0.62;
for (let i = 0; i < 16; i++) { const e = bola(entorno, entre(rngE, 0.4, 0.9), 0xbfe3f2, entre(rngE, -13, 13), 0.32, -17 + entre(rngE, -7, 7)); e.scale.set(1.7, 0.14, 0.6); e.userData.fase = rngE() * 6.28; }
const puente = caja(entorno, 2.6, 0.35, 8.5, 0x9a6a44, 0, 0.55, -6.5);
for (const sx of [-1.25, 1.25]) for (let i = 0; i < 5; i++) cil(entorno, 0.09, 0.09, 0.9, 0x7a5230, sx, 1.05, -10 + i * 1.9, 7);
// cerezos en flor y pinos
const petalos = [];
for (const [tx, tz, s] of [[-10.5, -13, 1.15], [10.5, -14, 1.05], [-13, -20, 0.9], [13.5, -21, 0.95], [-8, -8.5, 0.8], [8.5, -9, 0.85]]) {
  const g = new THREE.Group(); g.position.set(tx, 0, tz); g.scale.setScalar(s); entorno.add(g);
  const tr = cil(g, 0.28, 0.5, 3.4, 0x5a4030, 0, 1.7, 0, 9); tr.rotation.z = 0.12;
  for (let i = 0; i < 7; i++) { const c = bola(g, entre(rngE, 0.9, 1.5), i % 2 ? 0xf4b8d0 : 0xf8cfe0, entre(rngE, -1.7, 1.7), 4.1 + entre(rngE, -0.5, 0.9), entre(rngE, -1, 1)); c.scale.y = 0.68; }
}
for (const [tx, tz] of [[-16, -26], [16, -27], [-19, -18], [19, -17]]) { const p = FND.prop('arbol', { h: 7, semilla: tx, hojas: ['#2e5a3a', '#3a6e48'] }); p.position.set(tx, 0, tz); entorno.add(p); }
flujo(60, { x: 0, y0: 1, y1: 12, z: -14, rx: 13, rz: 5, color: 0xf8cfe0, r: 0.11, vel: 0.16, op: 0.8, semilla: 55, cae: true });
FND.particulas(scene, { n: 45, color: 0xfff2b0, size: 0.36, centro: [0, 8, -15], dims: [38, 15, 20], vel: 0.28, opacidad: 0.4, semilla: 56 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#4a2e3a', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 9 });
// castillo Himeji: base de piedra, pisos blancos decrecientes, tejados grises
function tejado(padre, w, y, z) {
  const t = cono(padre, w * 0.72, w * 0.30, 0x4a5560, 0, y, z, 4); t.rotation.y = Math.PI / 4; t.scale.z = 0.72;
  caja(padre, w * 0.34, 0.22, 0.3, 0x37424e, 0, y + w * 0.16, z);
  for (const sx of [-1, 1]) { const orn = cono(padre, 0.16, 0.65, 0xd8dee6, sx * w * 0.17, y + w * 0.24, z, 6); orn.rotation.z = -sx * 0.5; }
  return t;
}
function piso(padre, w, h, y, z, ventanas = 3) {
  caja(padre, w, h, w * 0.72, 0xf7f3e8, 0, y, z);
  caja(padre, w + 0.18, 0.2, w * 0.72 + 0.18, 0xe2dcc8, 0, y - h / 2 + 0.1, z);
  for (let i = 0; i < ventanas; i++) { const vx = ventanas === 1 ? 0 : (i / (ventanas - 1) - 0.5) * w * 0.62; caja(padre, 0.5, 0.72, 0.1, 0x2e3a44, vx, y + 0.12, z + w * 0.36 + 0.04); caja(padre, 0.62, 0.12, 0.12, 0x8a939c, vx, y + 0.54, z + w * 0.36 + 0.04); }
}
const castillo = new THREE.Group(); castillo.position.set(0, 0, -17); scene.add(castillo);
const base = cil(castillo, 7.6, 9.4, 3.6, 0x9aa0a4, 0, 1.8, 0, 4); base.rotation.y = Math.PI / 4; base.scale.z = 0.78;
for (let i = 0; i < 26; i++) { const p = bola(castillo, entre(rngE, 0.35, 0.7), i % 2 ? 0x8a9094 : 0xaab0b4, entre(rngE, -5.6, 5.6), entre(rngE, 0.5, 3.2), 4.35 - Math.abs(entre(rngE, -1, 1)) * 0.4); p.scale.z = 0.45; }
piso(castillo, 8.6, 2.1, 4.65, 0, 4); tejado(castillo, 9.8, 6.35, 0);
piso(castillo, 7.2, 1.9, 7.35, 0, 4); tejado(castillo, 8.3, 8.9, 0);
piso(castillo, 5.9, 1.8, 9.85, 0, 3); tejado(castillo, 6.9, 11.3, 0);
piso(castillo, 4.7, 1.7, 12.25, 0, 3); tejado(castillo, 5.6, 13.6, 0);
piso(castillo, 3.6, 1.7, 14.5, 0, 2); tejado(castillo, 4.6, 15.95, 0);
for (const sx of [-1, 1]) { const tor = new THREE.Group(); tor.position.set(sx * 6.4, 0, 2.6); castillo.add(tor);
  const b2 = cil(tor, 1.9, 2.5, 2.6, 0x9aa0a4, 0, 1.3, 0, 4); b2.rotation.y = Math.PI / 4;
  piso(tor, 3.1, 1.7, 3.45, 0, 2); tejado(tor, 3.9, 4.85, 0); piso(tor, 2.5, 1.5, 5.75, 0, 2); tejado(tor, 3.2, 6.95, 0); }
reg(t => { castillo.rotation.y = Math.sin(t * 0.22) * 0.045; });
presentador({ piel: '#f6c89f', iris: '#2e2a20', pelo: '#14100e', estiloPelo: 'mono', ropa: '#b0503a', acento: '#f7f1de', camisa: '#f7f1de', vestido: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'preocupada', 'feliz', 'feliz']);
crearBeats([
  g => { textoAt(g, 'LA GARZA\nBLANCA', 0, 19.6, 0.6, 8.8, '#ffffff', 260); etiqueta(g, 'NUNCA TOMADO', 0.7, 2.2, 6.5, 5.28); },
  g => { guia(g, 5.6, 0.4, 3.4, 5.6, 16.6, 3.4, 0xffd23f); guia(g, 4.9, 16.6, 3.4, 6.3, 16.6, 3.4, 0xffd23f); guia(g, 4.9, 0.4, 3.4, 6.3, 0.4, 3.4, 0xffd23f);
    textoAt(g, '46 METROS', 0, 19.8, 0.6, 9.0, '#ffd23f', 290);
    for (let i = 0; i < 5; i++) { textoAt(g, String(i + 1), -5.4, 4.7 + i * 2.45, 3.6, 1.5, '#7fe7ff', 300); }
    etiqueta(g, '+1 ESCONDIDO', 2.8, 12.6, 4.2, 5.28); guia(g, 1.8, 12.4, 4.2, 0.6, 12.2, 4.2); },
  g => { const placa = caja(g, 4.8, 4.2, 0.35, 0xf7f3e8, -2.6, 8.2, 6.0); placa.rotation.y = 0.15;
    etiqueta(g, 'YESO ANTIFUEGO', -2.6, 10.0, 4.8, 5.4); guia(g, -3.4, 9.5, 4.8, -3.4, 8.6, 4.8);
    const llama = cono(g, 0.85, 2.4, 0xf2762e, 1.6, 6.2, 5.2, 10); g.userData.llama = llama;
    const llama2 = cono(g, 0.5, 1.6, 0xffd23f, 1.6, 6.0, 5.45, 10); g.userData.llama2 = llama2;
    const x1 = caja(g, 2.6, 0.34, 0.2, 0xd2483d, 1.6, 6.2, 5.8); x1.rotation.z = 0.75; const x2 = caja(g, 2.6, 0.34, 0.2, 0xd2483d, 1.6, 6.2, 5.8); x2.rotation.z = -0.75;
    textoAt(g, 'BLANCO Y\nBLINDADO', 0.6, 13.6, 6.8, 8.2, '#ffffff', 240); },
  g => { const sueloL = caja(g, 9.6, 0.3, 6.4, 0xd8c49a, 0.6, 7.3, 6.2);
    const pts = [[-4.2, 7.6], [3.4, 7.6], [3.4, 5.9], [-3.2, 5.9], [-3.2, 4.3], [2.2, 4.3], [2.2, 2.9]];
    let px = pts[0][0], pz = pts[0][1];
    for (let i = 1; i < pts.length; i++) { const [nx, nz] = pts[i]; const seg = caja(g, Math.abs(nx - px) + 0.55, 0.85, Math.abs(nz - pz) + 0.55, 0xf7f3e8, (px + nx) / 2 + 0.6, 7.85, (pz + nz) / 2 + 1.0); px = nx; pz = nz; }
    const flecha = cono(g, 0.5, 1.3, 0xd2483d, -3.6, 8.8, 8.6, 10); flecha.rotation.z = -Math.PI / 2; g.userData.flechaL = flecha;
    textoAt(g, 'EL LABERINTO', 0, 12.6, 6.8, 9.0, '#ffd23f', 270); etiqueta(g, 'SE PIERDE', 0.7, 8.9, 4.5, 5.4); },
  g => { const placa = caja(g, 7.6, 4.6, 0.4, 0xf7f3e8, 0.6, 8.6, 6.0);
    const circ = cil(g, 0.62, 0.62, 0.2, 0x2e3a44, -1.9, 9.0, 6.25, 20); circ.rotation.x = Math.PI / 2;
    const tri = cono(g, 0.78, 1.35, 0x2e3a44, 0.6, 9.0, 6.25, 3); tri.rotation.x = 0; tri.scale.z = 0.25;
    caja(g, 1.05, 1.05, 0.2, 0x2e3a44, 3.1, 9.0, 6.25);
    etiqueta(g, 'CÍRCULO', -1.8, 5.6, 5.2, 4.2); etiqueta(g, 'TRIÁNGULO', 0.7, 5.6, 5.2, 5.0); etiqueta(g, 'CUADRADO', 2.5, 5.6, 5.2, 4.8);
    textoAt(g, 'TRONERAS', 0, 12.4, 6.8, 8.8, '#7fe7ff', 300);
    g.userData.dardos = []; for (let i = 0; i < 3; i++) { const d = cil(g, 0.05, 0.05, 1.5, 0x8a5a2e, -1.9 + i * 2.5, 9.0, 7.4, 6); d.rotation.x = Math.PI / 2; const punta = cono(g, 0.14, 0.4, 0xd8dee6, -1.9 + i * 2.5, 9.0, 8.3, 8); punta.rotation.x = Math.PI / 2; g.userData.dardos.push(d, punta); } },
  g => { caja(g, 4.6, 4.4, 0.5, 0xf7f3e8, 0, 6.6, 4.6); const pu = FND.prop('puerta', {}); pu.position.set(0, 4.4, 4.95); pu.scale.setScalar(1.05); g.add(pu);
    caja(g, 5.2, 0.55, 1.1, 0x8a6a44, 0, 9.0, 4.9);
    g.userData.piedras = []; for (let i = 0; i < 4; i++) { const p = bola(g, 0.52, 0x8a9094, -1.6 + i * 1.05, 9.7, 5.0); p.userData.off = i * 0.27; g.add ? null : null; g.userData.piedras.push(p); }
    etiqueta(g, 'TRAMPA ARRIBA', 0.7, 12.2, 2, 5.4);
    const olla = cil(g, 0.75, 0.6, 1.0, 0x37424e, 3.6, 8.6, 5.0, 14); olla.rotation.z = 0.7;
    const chorro = cil(g, 0.16, 0.3, 2.6, 0xf2a03d, 4.15, 6.9, 5.0, 10); chorro.rotation.z = 0.18; },
  g => { textoAt(g, '¡INTACTO!', 0, 19.7, 0.6, 8.8, '#7fe7a0', 300);
    etiqueta(g, 'TERREMOTOS ✕', -2.6, 10.6, 4.5, 5.28); etiqueta(g, 'BOMBARDEOS ✕', 2.8, 8.2, 4.5, 5.28);
    const cart = FND.prop('cartel', { texto: 'PATRIMONIO', semilla: 59, ancho: 6.6, alto: 1.5, h: 2.2 }); cart.scale.setScalar(0.6); cart.position.set(1.6, 0.2, 8.5); g.add(cart); },
  g => { textoAt(g, '¿UN CASTILLO\nEN EL MAR?', 0, 19.4, 0.6, 9.0, '#7fe7ff', 250);
    const isl = cil(g, 2.8, 3.6, 1.4, 0x8a7a5a, 4.6, 0.7, 6.5, 18); isl.scale.z = 0.75;
    caja(g, 1.7, 2.2, 1.5, 0xf2e3c2, 4.6, 2.4, 6.5); const tj = cono(g, 1.6, 1.2, 0x4a5560, 4.6, 4.1, 6.5, 4); tj.rotation.y = Math.PI / 4; },
], [[0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.llama) { const s = 1 + Math.sin(t * 7) * 0.16; g.userData.llama.scale.set(s, 1 + Math.sin(t * 9) * 0.2, s); g.userData.llama2.scale.set(2 - s, 1 + Math.cos(t * 8) * 0.2, 2 - s); }
  if (g.userData.flechaL) { const fr = (t * 0.16) % 1; const pts = [[-4.2, 7.6], [3.4, 7.6], [3.4, 5.9], [-3.2, 5.9], [-3.2, 4.3], [2.2, 4.3]]; const idx = Math.min(4, Math.floor(fr * 5)); const f2 = fr * 5 - idx; g.userData.flechaL.position.set(pts[idx][0] + 0.6 + (pts[idx + 1][0] - pts[idx][0]) * f2, 8.8 + Math.abs(Math.sin(t * 5)) * 0.12, pts[idx][1] + 1.0 + (pts[idx + 1][1] - pts[idx][1]) * f2); }
  if (g.userData.piedras) g.userData.piedras.forEach(p => { const fr = (t * 0.5 + p.userData.off) % 1; p.position.y = 9.7 - fr * fr * 4.6; });
  if (g.userData.dardos) g.userData.dardos.forEach((d, i) => { d.position.z = (i % 2 ? 8.3 : 7.4) + Math.sin(t * 3 + Math.floor(i / 2) * 1.4) * 0.35; }); });
const PLANOS = [
  { p0: [0, 9.5, 13], p1: [0, 9, 10], l0: [0, 7.4, -17], l1: [0, 7.4, -17] },
  { p0: [-5, 9, 10], p1: [-5.5, 8.6, 7], l0: [0.5, 7.6, -17], l1: [0.5, 7.6, -17] },
  { p0: [4.5, 7.5, 8], p1: [5, 7.1, 5.5], l0: [-0.5, 6.2, -17], l1: [-0.5, 6.2, -17] },
  { p0: [0, 11, 11], p1: [0, 10.5, 8], l0: [0, 6.4, -17], l1: [0, 6.4, -17] },
  { p0: [-4, 8, 9], p1: [-4.5, 7.6, 6.5], l0: [0.3, 6.6, -17], l1: [0.3, 6.6, -17] },
  { p0: [4, 7.8, 9], p1: [4.5, 7.4, 6.5], l0: [-0.3, 6.4, -17], l1: [-0.3, 6.4, -17] },
  { p0: [0, 10, 15], p1: [0, 9.5, 12], l0: [0, 7.6, -17], l1: [0, 7.6, -17] },
  { p0: [0, 9.5, 13], p1: [0, 9, 10], l0: [0, 7.4, -17], l1: [0, 7.4, -17] },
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
