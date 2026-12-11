// Zona Futura · Paneles solares en el espacio (tanda 60 n.º 4, lote 1)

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

// ZONA FUTURA · TÉCNICO: planta solar espacial (entero -> piezas etiquetadas -> entero)
scene.fog = new THREE.Fog(0x0a1830, 70, 300);
FND.cielo(scene, { arriba: '#050d24', medio: '#123a6e', abajo: '#f2a03d', nubes: 10, noche: true, semilla: 71 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
// la Tierra abajo, con continentes y luces de ciudades
const tierra = bola(entorno, 17, 0x2e7fc2, 0, -19.5, -34);
for (let i = 0; i < 26; i++) { const a = entre(rngE, -1.1, 1.1), e = entre(rngE, 0.5, 1.25);
  const m = bola(entorno, entre(rngE, 1.2, 2.8), i % 3 ? 0x4e9a4d : 0xc9b06a, Math.sin(a) * 16.4 * Math.cos(e - 0.9), -19.5 + Math.sin(e) * 16.4, -34 + Math.cos(a) * 7);
  m.scale.y = 0.45; }
for (let i = 0; i < 60; i++) bolaBasica(entorno, 0.13, 0xffd98a, entre(rngE, -15, 15), entre(rngE, -6.5, -2.6), -25 + entre(rngE, -2, 2), 0.9);
const atmo = bola(entorno, 17.7, 0x7ec3ee, 0, -19.5, -35); atmo.material.transparent = true; atmo.material.opacity = 0.16;
// Sol protagonista a la izquierda con rayos
const solG = new THREE.Group(); solG.position.set(-15, 13, -30); entorno.add(solG);
bolaBasica(solG, 3.1, 0xffd23f, 0, 0, 0); bolaBasica(solG, 4.3, 0xffe98a, 0, 0, -0.4, 0.35);
for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; const r = caja(solG, 0.5, 2.0, 0.3, 0xf2a03d, Math.cos(a) * 4.6, Math.sin(a) * 4.6, 0); r.rotation.z = a - Math.PI / 2; }
reg(t => { solG.rotation.z = t * 0.12; });
for (let i = 0; i < 9; i++) racimoNube(entorno, entre(rngE, -34, 34), entre(rngE, -1, 3.5), entre(rngE, -44, -30), entre(rngE, 1.2, 2.2), entre(rngE, 0.5, 1.2));
FND.particulas(scene, { n: 110, color: 0xffffff, size: 0.4, centro: [0, 11, -18], dims: [52, 24, 26], vel: 0.35, opacidad: 0.6, semilla: 75 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#0c1c30', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// ---------- la planta solar: bus + paneles + espejos + transmisor ----------
const planta = new THREE.Group(); planta.position.set(0, 8.6, -14); scene.add(planta);
function panelSolar(padre, x, y, w, h, ry) {
  const g = new THREE.Group(); g.position.set(x, y, 0); g.rotation.y = ry; padre.add(g);
  caja(g, w, h, 0.16, 0x2c4a9e, 0, 0, 0);
  for (let i = 0; i < 5; i++) caja(g, 0.09, h - 0.2, 0.2, 0x7ec3ee, -w / 2 + (i + 0.5) * w / 5, 0, 0.02);
  for (let i = 0; i < 3; i++) caja(g, w - 0.2, 0.09, 0.2, 0x7ec3ee, 0, -h / 2 + (i + 0.5) * h / 3, 0.02);
  caja(g, w + 0.3, 0.28, 0.3, 0xf2c53d, 0, h / 2 + 0.1, 0); caja(g, w + 0.3, 0.28, 0.3, 0xf2c53d, 0, -h / 2 - 0.1, 0);
  return g;
}
const panI = panelSolar(planta, -5.6, 0.6, 6.4, 3.6, 0.22);
const panD = panelSolar(planta, 5.6, 0.6, 6.4, 3.6, -0.22);
caja(planta, 5.2, 0.34, 0.34, 0x8a939c, -2.6, 0.6, -0.3); caja(planta, 5.2, 0.34, 0.34, 0x8a939c, 2.6, 0.6, -0.3);
caja(planta, 2.5, 3.1, 2.0, 0xf4f7fa, 0, 0.4, 0);
caja(planta, 2.7, 0.55, 2.15, 0xf2762e, 0, 2.15, 0); caja(planta, 2.7, 0.5, 2.15, 0x37424e, 0, -1.35, 0);
for (let i = 0; i < 4; i++) plano(planta, 0.44, 0.55, 0xffd98a, -0.85 + i * 0.57, 0.9, 1.02);
const espejo = cil(planta, 1.4, 1.4, 0.22, 0xdfe9f2, -2.2, 3.5, -0.7, 26); espejo.rotation.x = 1.05; espejo.rotation.z = 0.4;
const espejo2 = cil(planta, 1.4, 1.4, 0.22, 0xc9dcee, 2.2, 3.5, -0.7, 26); espejo2.rotation.x = 1.05; espejo2.rotation.z = -0.4;
const transmisor = cono(planta, 1.35, 1.5, 0xf2c53d, 0, -2.35, 0, 20); transmisor.rotation.x = Math.PI;
bolaBasica(planta, 0.3, 0x7fe7ff, 0, -3.15, 0);
const luzPlanta = bolaBasica(planta, 0.2, 0xff5a4d, 0, 2.75, 0);
reg(t => { planta.position.y = 8.6 + Math.sin(t * 0.8) * 0.22; planta.rotation.z = Math.sin(t * 0.5) * 0.02;
  panI.rotation.y = 0.22 + Math.sin(t * 0.6) * 0.06; panD.rotation.y = -0.22 - Math.sin(t * 0.6) * 0.06;
  luzPlanta.material.transparent = true; luzPlanta.material.opacity = Math.sin(t * 5) > 0 ? 1 : 0.25; });
// haz de microondas hacia la rectena (visible en beats 3-5 y 7)
const haz = new THREE.Group(); haz.position.set(0, 5.3, -14); scene.add(haz);
const conoHaz = new THREE.Mesh(new THREE.ConeGeometry(3.4, 7.6, 22, 1, true), new THREE.MeshBasicMaterial({ color: 0x7fe7ff, transparent: true, opacity: 0.2, side: THREE.DoubleSide, depthWrite: false }));
conoHaz.position.y = -3.8; haz.add(conoHaz);
const anillosHaz = [];
for (let i = 0; i < 4; i++) { const an = anillo(haz, 0.8 + i * 0.65, 0.07, 0x7fe7ff, 0, -1 - i * 1.7, 0); an.material.transparent = true; an.material.opacity = 0.75; an.userData.off = i / 4; anillosHaz.push(an); }
reg((t, b) => { haz.visible = (b === 3 || b === 4 || b === 5 || b === 7);
  anillosHaz.forEach(an => { const fr = (t * 0.7 + an.userData.off) % 1; an.position.y = -0.6 - fr * 6.8; const s = 0.55 + fr * 1.5; an.scale.set(s, s, 1); an.material.opacity = 0.85 - fr * 0.5; }); });
// rectena + pueblito en la superficie (abajo)
const sueloG = new THREE.Group(); sueloG.position.set(0, -2.2, -14); scene.add(sueloG);
cil(sueloG, 6.4, 7.2, 0.8, 0x3f7a4d, 0, -0.4, 0, 26);
for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) { const p = caja(sueloG, 0.95, 0.16, 0.95, 0xdfe9f2, -2.6 + i * 1.3, 0.35 + Math.sin(i + j) * 0.05, -1.4 + j * 1.3); p.rotation.x = -0.35; }
for (const [hx, hz, col] of [[-4.6, 1.8, 0xf2e3c2], [4.6, 1.6, 0xf7d8b0], [3.4, -2.6, 0xe8c9d8], [-3.8, -2.8, 0xc9e0f2]]) {
  caja(sueloG, 1.7, 1.3, 1.5, col, hx, 0.65, hz);
  const te = cono(sueloG, 1.45, 0.9, 0xb0503a, hx, 1.75, hz, 4); te.rotation.y = Math.PI / 4;
  plano(sueloG, 0.5, 0.55, 0xffd98a, hx - 0.35, 0.7, hz + 0.77); plano(sueloG, 0.5, 0.55, 0xffd98a, hx + 0.4, 0.7, hz + 0.77);
}
for (const [fx, fz] of [[-5.6, 0.4], [5.6, 0.2]]) { const f = FND.prop('farol', { h: 2.4 }); f.position.set(fx, 0, fz); sueloG.add(f); }
presentador({ piel: '#8a5a3a', iris: '#3a2a20', pelo: '#2c4a9e', estiloPelo: 'despeinado', ropa: '#f2c53d', chaleco: '#37424e', camisa: '#f7f1de', gafas: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'preocupada', 'feliz']);
crearBeats([
  g => { textoAt(g, 'SOL CASI\n24 HORAS', 0.6, 14.6, 1, 9.2, '#ffd23f', 250);
    for (let i = 0; i < 5; i++) guia(g, -8.6, 12.6 - i * 1.15, 0.6, -4.6, 10.2 - i * 0.75, 0.6, 0xffd23f);
    etiqueta(g, 'SIN NUBES', 4.3, 5.2, 1, 5.2); },
  g => { textoAt(g, '36 000 KM', 0.6, 14.8, 1, 9.0, '#7fe7ff', 260);
    const orb = new THREE.Mesh(new THREE.TorusGeometry(10.6, 0.1, 8, 60), TOON(0x7ec3ee)); orb.position.set(0, 8.6, -1.5); orb.rotation.x = 1.25; g.add(orb); g.userData.orb = orb;
    etiqueta(g, 'ÓRBITA FIJA', -4.2, 3.4, 1, 5.8); guia(g, -3.6, 3.6, 1, -1.4, 6.4, 1); },
  g => { etiqueta(g, 'ESPEJOS', -4.4, 13.2, 1, 5.0); guia(g, -3.8, 13.0, 1, -2.0, 11.7, 1);
    etiqueta(g, 'PANELES', 4.4, 12.6, 1, 5.0); guia(g, 3.9, 12.5, 1, 5.4, 10.6, 1);
    g.userData.chispas = []; const rngS = rngSemilla(83);
    for (let i = 0; i < 16; i++) { const s = bolaBasica(g, 0.13, 0xffe98a, entre(rngS, -8, 8), entre(rngS, 8.6, 11.4), 1.2, 0.95); s.userData = { y0: s.position.y, fase: rngS() * 6.28 }; g.userData.chispas.push(s); } },
  g => { textoAt(g, 'MICROONDAS', 0.6, 14.8, 1, 9.4, '#7fe7ff', 250);
    etiqueta(g, 'SIN CABLE', 4.5, 6.4, 1, 5.2); guia(g, 4.0, 6.6, 1, 1.2, 4.6, 1); },
  g => { etiqueta(g, 'RECTENA', -4.5, 2.2, 2.2, 5.0); guia(g, -3.9, 2.4, 2.2, -1.6, -0.6, 1.4);
    textoAt(g, '¡ELECTRICIDAD!', 0.6, 14.8, 1, 9.4, '#ffd23f', 240);
    g.userData.rayitos = []; for (let i = 0; i < 7; i++) { const r = bolaBasica(g, 0.16, 0xffd23f, -3 + i, 0.4, 2.4, 0.95); r.userData = { fase: i * 0.9 }; g.userData.rayitos.push(r); } },
  g => { textoAt(g, 'CALTECH\n2023', 0.6, 14.6, 1, 9.0, '#7fe7a0', 270);
    const mini = new THREE.Group(); mini.position.set(4.4, 5.6, 1.6); mini.scale.setScalar(0.55); g.add(mini); g.userData.mini = mini;
    caja(mini, 2.2, 1.6, 1.6, 0xf4f7fa, 0, 0, 0); caja(mini, 4.6, 1.7, 0.14, 0x2c4a9e, -3.4, 0.2, 0); caja(mini, 4.6, 1.7, 0.14, 0x2c4a9e, 3.4, 0.2, 0);
    bolaBasica(mini, 0.34, 0x7fe7a0, 0, -1.3, 0.6);
    etiqueta(g, '¡LO LOGRÓ!', -4.3, 4.6, 1.6, 5.4); },
  g => { textoAt(g, '¿EL PRECIO?', 0.6, 14.8, 1, 9.2, '#ff8a5c', 260);
    const coh = new THREE.Group(); coh.position.set(-4.6, 3.2, 1.4); coh.rotation.z = 0.35; g.add(coh); g.userData.coh = coh;
    cil(coh, 0.62, 0.75, 3.6, 0xf4f7fa, 0, 1.8, 0, 14); cono(coh, 0.62, 1.2, 0xd2483d, 0, 4.2, 0, 14);
    for (const sx of [-1, 1]) caja(coh, 0.7, 1.2, 0.14, 0xd2483d, sx * 0.85, 0.5, 0);
    const llama = cono(coh, 0.5, 1.6, 0xf2762e, 0, -0.9, 0, 12); llama.rotation.x = Math.PI; g.userData.llama = llama;
    g.userData.monedas = []; for (let i = 0; i < 6; i++) { const m = cil(g, 0.52, 0.52, 0.14, 0xf2c53d, 3.4 + (i % 3) * 1.25, 3.4 + Math.floor(i / 3) * 1.3, 1.6, 18); m.rotation.x = Math.PI / 2; m.userData = { y0: m.position.y, fase: i * 1.1 }; g.userData.monedas.push(m); } },
  g => { textoAt(g, '¿CONFIARÍAS?', 0.6, 14.8, 1, 9.6, '#ffd23f', 250);
    etiqueta(g, 'SOL EN TU ENCHUFE', 0.4, 1.4, 3.2, 7.6); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.orb) g.userData.orb.rotation.z = t * 0.25;
  if (g.userData.chispas) g.userData.chispas.forEach(s => { s.position.y = s.userData.y0 + Math.sin(t * 3 + s.userData.fase) * 0.22; });
  if (g.userData.rayitos) g.userData.rayitos.forEach(r => { r.position.y = 0.4 + Math.abs(Math.sin(t * 3.2 + r.userData.fase)) * 0.7; });
  if (g.userData.mini) { g.userData.mini.position.y = 5.6 + Math.sin(t * 1.6) * 0.3; g.userData.mini.rotation.z = Math.sin(t * 0.9) * 0.08; }
  if (g.userData.coh) g.userData.coh.position.y = 3.2 + Math.sin(t * 1.8) * 0.35;
  if (g.userData.llama) g.userData.llama.scale.y = 1 + Math.sin(t * 11) * 0.25;
  if (g.userData.monedas) g.userData.monedas.forEach(m => { m.position.y = m.userData.y0 + Math.sin(t * 2.4 + m.userData.fase) * 0.18; m.rotation.y = t * 2 + m.userData.fase; });
});
const PLANOS = [
  { p0: [1, 8.6, 11], p1: [0, 8.2, 8], l0: [0.4, 7.6, -14], l1: [0.4, 7.6, -14] },
  { p0: [-6.5, 9.5, 7], p1: [-5.5, 9.1, 4.5], l0: [0, 8.2, -14], l1: [0, 8.2, -14] },
  { p0: [6, 10.5, 6], p1: [5, 10.1, 3.5], l0: [0.4, 9.2, -14], l1: [0.4, 9.2, -14] },
  { p0: [0, 7.6, 12], p1: [0, 7.2, 9], l0: [0.4, 6.4, -14], l1: [0.4, 6.4, -14] },
  { p0: [-5.5, 5.6, 8], p1: [-4.5, 5.2, 5.5], l0: [0.2, 3.6, -14], l1: [0.2, 3.6, -14] },
  { p0: [5.5, 9, 7], p1: [4.5, 8.6, 4.5], l0: [0.4, 8.0, -14], l1: [0.4, 8.0, -14] },
  { p0: [-6, 8, 6], p1: [-5, 7.6, 3.5], l0: [0.2, 7.2, -14], l1: [0.2, 7.2, -14] },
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
