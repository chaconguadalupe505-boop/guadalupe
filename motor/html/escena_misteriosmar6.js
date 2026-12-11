// Misterios del Mar · El Bloop (tanda 60 n.º 4, lote 1)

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

// MISTERIOS DEL MAR · SISTEMA: el Bloop (hidrófonos -> anillos -> ballena -> hielo)
scene.fog = new THREE.Fog(0x0e3a5e, 55, 260);
FND.cielo(scene, { arriba: '#7ec3ee', medio: '#2e7fc2', abajo: '#0a2a4a', nubes: 8, semilla: 71 });
FND.suelo(scene, { color: 0xc9b88a, manchas: ['#b8a678', '#d8c89a', '#a89468'], radio: 95, x: 0, z: -30, y: -0.3, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
// superficie del agua arriba con rayos de luz
const superficie = plano(entorno, 90, 46, 0x7ec3ee, 0, 17.5, -26, 0.5); superficie.rotation.x = Math.PI / 2;
const rayosLuz = [];
for (let i = 0; i < 7; i++) { const r = plano(entorno, 2.6, 19, 0xbfe9ff, -18 + i * 6, 8.5, -30 - (i % 3) * 4, 0.13); r.rotation.z = 0.24; r.userData.fase = i * 1.3; rayosLuz.push(r); }
reg(t => { rayosLuz.forEach(r => { r.material.opacity = 0.09 + 0.07 * (0.5 + 0.5 * Math.sin(t * 1.1 + r.userData.fase)); }); });
// rocas, corales y algas del fondo
for (const [rx, rz, rr2] of [[-14, -24, 2.6], [13, -25, 3.0], [-17, -15, 1.8], [16, -14, 2.0], [7, -29, 2.4]]) { const p = FND.prop('roca', { r: rr2, semilla: rx * 3 }); p.position.set(rx, -0.2, rz); entorno.add(p); }
const algas = [];
for (let i = 0; i < 26; i++) { const ax = entre(rngE, -19, 19), az = -17 + entre(rngE, -9, 8);
  const a = cil(entorno, 0.09, 0.2, entre(rngE, 2.2, 4.4), i % 3 ? 0x2e7a4d : 0x3f9e6a, ax, 1.4, az, 6);
  a.userData = { fase: rngE() * 6.28 }; algas.push(a);
  if (i % 4 === 0) bola(entorno, 0.34, 0xe88bb0, ax + 0.4, 0.25, az + 0.4); }
reg(t => { algas.forEach(a => { a.rotation.z = Math.sin(t * 1.15 + a.userData.fase) * 0.13; a.rotation.x = Math.cos(t * 0.9 + a.userData.fase) * 0.08; }); });
for (let i = 0; i < 12; i++) { const cx = entre(rngE, -18, 18), cz = -17 + entre(rngE, -8, 7);
  cil(entorno, 0.14, 0.24, entre(rngE, 0.9, 1.8), i % 2 ? 0xf2762e : 0xe88bb0, cx, 0.5, cz, 7);
  bola(entorno, 0.3, i % 2 ? 0xf2a03d : 0xf2a8c8, cx, 1.25, cz); }
flujo(80, { x: 0, y0: 0, y1: 15, z: -17, rx: 17, rz: 8, color: 0xbfe9ff, r: 0.13, vel: 0.2, op: 0.6, semilla: 79 });
FND.particulas(scene, { n: 60, color: 0xbfe9ff, size: 0.36, centro: [0, 7, -16], dims: [40, 14, 22], vel: 0.35, opacidad: 0.45, semilla: 77 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#0e2e3a', x: 0, y: 8, z: 7, ancho: 36, alto: 30, semilla: 6 });
// peces en órbita + ballena azul protagonista
const peces = [];
for (let i = 0; i < 9; i++) { const p = pez([0xf2a03d, 0x7ec3ee, 0xe88bb0, 0x2ec4b6, 0xf2c53d][i % 5], entre(rngE, 0.55, 0.95), 0x37424e, 0xf7f1de);
  p.userData = { cx: entre(rngE, -6, 6), cy: entre(rngE, 3.5, 10), cz: -17 + entre(rngE, -4, 3), rx: entre(rngE, 6, 11), rz: entre(rngE, 2, 3.6), vel: (i % 2 ? -1 : 1) * entre(rngE, 0.16, 0.3), fase: rngE() * 6.28 };
  scene.add(p); peces.push(p); }
reg(t => { peces.forEach(p => nadar(p, p.userData, t)); });
const ballena = new THREE.Group(); scene.add(ballena);
{
  const cu = bola(ballena, 2.0, 0x4a7ab0, 0, 0, 0); cu.scale.set(2.5, 0.95, 0.85);
  const panza = bola(ballena, 1.85, 0xdfe9f2, 0.5, -0.75, 0); panza.scale.set(2.2, 0.7, 0.75);
  for (let i = 0; i < 6; i++) { const linea = caja(ballena, 3.4, 0.07, 1.5, 0x9fc6e8, 1.6, -1.15 + i * 0.2, 0); linea.rotation.z = 0.06; }
  const cola = caja(ballena, 1.7, 0.18, 3.1, 0x3d6a9e, -5.6, 0.35, 0); cola.rotation.z = 0.3;
  for (const sz of [-1, 1]) { const aleta = caja(ballena, 1.9, 0.16, 0.75, 0x3d6a9e, 1.6, -1.15, sz * 1.75); aleta.rotation.x = sz * 0.55; aleta.rotation.y = -sz * 0.4; }
  bola(ballena, 0.17, 0x14181c, 3.9, 0.25, 1.32); bola(ballena, 0.17, 0x14181c, 3.9, 0.25, -1.32);
  bolaBasica(ballena, 0.06, 0xffffff, 3.98, 0.36, 1.44);
}
reg((t, b) => { const a = t * 0.13 + 2.2;
  ballena.position.set(Math.cos(a) * 9.5, (b === 3 ? 7.2 : 10.5) + Math.sin(t * 0.9) * 0.4, -19 + Math.sin(a) * 3.2);
  ballena.rotation.y = -a - Math.PI / 2 + Math.PI; ballena.rotation.z = Math.sin(t * 1.1) * 0.05;
  ballena.scale.setScalar(b === 3 ? 1.12 : 0.82); });
// anillos de sonido gigantes desde el fondo (el Bloop)
const anillosSonido = [];
for (let i = 0; i < 5; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(2.2, 0.14, 8, 44), new THREE.MeshBasicMaterial({ color: 0x7fe7ff, transparent: true, opacity: 0.8 }));
  an.position.set(0, 4.6, -15.5); an.userData.off = i / 5; scene.add(an); anillosSonido.push(an); }
reg((t, b) => { anillosSonido.forEach(an => { an.visible = (b === 0 || b === 2 || b === 4 || b === 6);
  const fr = (t * 0.32 + an.userData.off) % 1; const s = 0.6 + fr * 3.4; an.scale.set(s, s * 0.82, 1); an.material.opacity = 0.85 - fr * 0.7; }); });
presentador({ piel: '#e8a878', iris: '#2e5a8a', pelo: '#14100e', estiloPelo: 'capucha', ropa: '#1e5a7a', acento: '#f2c53d', camisa: '#f7f1de', gafas: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'feliz']);
flechaArco(0, 6.4, -13.6, 6.8, 2.5, 1.35, 1, 0.1, 0x2ec4b6);
flechaArco(0, 6.4, -13.6, 6.8, 1.1, 0.15, 2, 0.4, 0x2ec4b6);
flechaArco(0, 6.4, -13.6, 6.8, -0.1, -1.15, 5, 0.7, 0x2ec4b6);
flechaArco(0, 6.4, -13.6, 6.8, -1.4, -2.5, 6, 0.25, 0x2ec4b6);
flechaArco(0, 6.4, -13.6, 6.8, 2.75, 3.6, 7, 0.55, 0x2ec4b6);
function hidro(padre, x, y, z, s) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.14, 0.14, 3.4, 0x37424e, 0, 1.7, 0, 8);
  const boya = bola(g, 0.85, 0xf2762e, 0, 3.7, 0); boya.scale.y = 0.82;
  caja(g, 1.15, 0.3, 1.15, 0xf7f1de, 0, 3.7, 0);
  const micro = cil(g, 0.34, 0.42, 1.15, 0xdfe9f2, 0, 0.55, 0, 12);
  anillo(g, 0.55, 0.09, 0xf2c53d, 0, 0.55, 0).rotation.x = 0;
  bolaBasica(g, 0.18, 0x7fe7a0, 0, 4.55, 0);
  g.userData = { y0: y, fase: x * 1.6 }; return g;
}
crearBeats([
  g => { textoAt(g, '¡BLOOP!', 0, 13.6, 1, 9.2, '#7fe7ff', 320);
    etiqueta(g, '1997', 4.4, 3.0, 2.4, 4.0); },
  g => { g.userData.hidros = [hidro(g, -4.4, 2.2, 2.4, 1.15), hidro(g, 0.2, 1.4, 3.2, 1.3), hidro(g, 4.6, 2.6, 2.0, 1.0)];
    etiqueta(g, 'HIDRÓFONOS', 0.2, 10.8, 1.6, 6.8);
    textoAt(g, 'MICRÓFONOS\nDEL OCÉANO', 0, 13.8, 1, 9.2, '#ffffff', 225); },
  g => { textoAt(g, '4 800 KM', 0, 13.8, 1, 9.4, '#ffd23f', 290);
    etiqueta(g, 'MEDIO OCÉANO', 0.2, 2.2, 2.6, 6.8);
    for (const [hx, hz] of [[-5.4, 2.6], [5.4, 2.6]]) hidro(g, hx, 3.4, hz, 0.8); },
  g => { textoAt(g, 'NI LA BALLENA\nAZUL', 0, 14.0, 1, 9.4, '#7ec3ee', 240);
    etiqueta(g, 'LA MÁS GRANDE', 3.9, 3.2, 2.4, 6.4);
    g.userData.notas = []; for (let i = 0; i < 5; i++) { const n = textoAt(g, '♪', -4 + i * 2, 10.6 + (i % 2), 1.8, 1.5, '#bfe9ff', 300); n.userData = { y0: n.position.y, fase: i * 1.25 }; g.userData.notas.push(n); } },
  g => { const silueta = new THREE.Group(); silueta.position.set(0.4, 6.8, 1.2); g.add(silueta); g.userData.silueta = silueta;
    const cu = bola(silueta, 1.9, 0x10263e, 0, 0, 0); cu.scale.set(2.1, 0.95, 0.8);
    const cuello = cil(silueta, 0.42, 0.62, 2.8, 0x10263e, 3.3, 1.5, 0, 10); cuello.rotation.z = -0.5;
    bola(silueta, 0.62, 0x10263e, 4.35, 2.75, 0);
    bolaBasica(silueta, 0.14, 0xffd23f, 4.6, 2.9, 0.5); bolaBasica(silueta, 0.14, 0xffd23f, 4.6, 2.9, -0.5);
    const cola = cono(silueta, 0.75, 2.6, 0x10263e, -4.3, 0.5, 0); cola.rotation.z = Math.PI / 2 + 0.4;
    textoAt(g, '¿UN MONSTRUO?', 0, 14.0, 1, 9.6, '#ffffff', 250); },
  g => { for (let i = 0; i < 5; i++) { const ice = bola(g, 1.5 - (i % 3) * 0.3, 0xeaf6ff, -5.6 + i * 2.8, 11.6 + (i % 2) * 0.7, 1.2); ice.scale.set(1.25, 0.55, 0.8); }
    etiqueta(g, 'HIELO DEL SUR', 0.2, 8.8, 1.8, 6.8);
    textoAt(g, 'CADA AÑO,\nDEL SUR', 0, 14.2, 1, 9.0, '#bfe9ff', 235); },
  g => { const ice = new THREE.Group(); ice.position.set(0.2, 9.8, 1.4); g.add(ice); g.userData.iceberg = ice;
    const mitad1 = bola(ice, 2.5, 0xeaf6ff, -1.7, 0, 0); mitad1.scale.set(1.15, 0.72, 0.85); mitad1.rotation.z = 0.1;
    const mitad2 = bola(ice, 2.3, 0xd8ecf6, 1.9, -0.4, 0); mitad2.scale.set(1.1, 0.68, 0.85); mitad2.rotation.z = -0.14;
    bola(ice, 1.1, 0xffffff, -0.2, 1.15, 0.3).scale.y = 0.6;
    let px = -0.4, py = 1.7; const pts = [[0.15, 0.9], [-0.25, 0.15], [0.3, -0.65], [-0.1, -1.5]];
    for (const [nx, ny] of pts) { guia(ice, px, py, 1.75, nx, ny, 1.75, 0x2e96c2); px = nx; py = ny; }
    textoAt(g, 'ERA EL HIELO', 0, 14.4, 1, 9.6, '#7fe7ff', 260);
    etiqueta(g, '2012', 4.5, 4.6, 2.2, 4.0); },
  g => { textoAt(g, '¿QUÉ MÁS\nSUENA?', 0, 13.8, 1, 9.2, '#ffffff', 260);
    g.userData.notas = []; for (let i = 0; i < 7; i++) { const n = textoAt(g, i % 2 ? '♫' : '♪', -5 + i * 1.7, 6.4 + (i % 3) * 1.5, 1.8, 1.7, ['#7fe7ff', '#ffd23f', '#e88bb0'][i % 3], 300); n.userData = { y0: n.position.y, fase: i * 1.1 }; g.userData.notas.push(n); }
    etiqueta(g, 'PLANETA VIVO', 0.2, 2.4, 2.6, 6.6); },
], [[0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.hidros) g.userData.hidros.forEach(h => { h.position.y = h.userData.y0 + Math.sin(t * 1.5 + h.userData.fase) * 0.22; h.rotation.z = Math.sin(t * 1.2 + h.userData.fase) * 0.06; });
  if (g.userData.notas) g.userData.notas.forEach(n => { n.position.y = n.userData.y0 + Math.sin(t * 2.2 + n.userData.fase) * 0.4; n.rotation.z = Math.sin(t * 1.8 + n.userData.fase) * 0.16; });
  if (g.userData.silueta) { g.userData.silueta.position.y = 6.8 + Math.sin(t * 0.95) * 0.35; g.userData.silueta.rotation.y = Math.sin(t * 0.6) * 0.22; }
  if (g.userData.iceberg) { g.userData.iceberg.position.y = 9.8 + Math.sin(t * 1.05) * 0.28; g.userData.iceberg.rotation.z = Math.sin(t * 0.8) * 0.035; }
});
const PLANOS = [
  { p0: [2, 8, 12], p1: [0, 7.6, 10], l0: [0, 6.2, -16], l1: [0, 6.2, -16] },
  { p0: [-5, 7.5, 10], p1: [-6, 7.1, 8], l0: [-1, 5.8, -16], l1: [-1, 5.8, -16] },
  { p0: [4, 8, 9], p1: [5, 7.6, 7], l0: [0, 6.4, -16], l1: [0, 6.4, -16] },
  { p0: [0, 8.5, 9], p1: [0, 8.1, 6.5], l0: [0, 6.8, -16], l1: [0, 6.8, -16] },
  { p0: [-4, 7.5, 9], p1: [-3, 7.1, 6.5], l0: [0, 6.2, -16], l1: [0, 6.2, -16] },
  { p0: [4.5, 8.5, 7], p1: [3.8, 8.1, 4.5], l0: [0, 7.0, -16], l1: [0, 7.0, -16] },
  { p0: [-3, 8, 10], p1: [-2, 7.6, 7.5], l0: [0, 6.8, -16], l1: [0, 6.8, -16] },
  { p0: [0, 11, 24], p1: [0, 10.4, 21], l0: [0, 6.4, -16], l1: [0, 6.4, -16] },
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
