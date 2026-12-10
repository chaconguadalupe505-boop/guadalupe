// Zona Futura · El ascensor que sube al espacio sin cohete (tanda 60 n.º 3, lote 1)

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

// ZONA FUTURA · TÉCNICO: ascensor espacial (entero -> piezas con etiqueta+guía -> entero)
scene.fog = new THREE.Fog(0xbfe0f4, 80, 320);
FND.cielo(scene, { arriba: '#0d2a5e', medio: '#3f8ad9', abajo: '#ffe9b0', nubes: 22, noche: true, semilla: 71 });
FND.capaLejana(scene, { tema: 'mar', color: 0x2e7fc2, ancho: 360, alto: 60, y: 16, z: -98, semilla: 72 });
FND.suelo(scene, { color: 0x1e6fb8, manchas: ['#2e8bd9', '#155a96', '#7ec3ee'], radio: 95, x: 0, z: -28, y: -0.05, rep: 13, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
for (let i = 0; i < 16; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 4, 26), entre(rngE, -66, -34), entre(rngE, 1.1, 2.6), entre(rngE, 0.7, 1.8));
bola(entorno, 3.4, 0xffd23f, -26, 22, -58);
const haloZ = bola(entorno, 5.6, 0xffe98a, -26, 22, -59); haloZ.material.transparent = true; haloZ.material.opacity = 0.32;
// espuma de olas que respira
const espumas = [];
for (let i = 0; i < 26; i++) { const e = bola(entorno, entre(rngE, 0.5, 1.3), i % 3 ? 0xbfe3f2 : 0xffffff, entre(rngE, -26, 26), 0.06, entre(rngE, -34, -4)); e.scale.set(1.7, 0.16, 0.7); e.userData.fase = rngE() * 6.28; espumas.push(e); }
reg(t => { espumas.forEach(e => { e.position.y = 0.06 + Math.sin(t * 1.5 + e.userData.fase) * 0.07; e.scale.x = 1.7 + Math.sin(t * 1.1 + e.userData.fase) * 0.25; }); });
FND.particulas(scene, { n: 70, color: 0xffffff, size: 0.4, centro: [0, 11, -16], dims: [44, 22, 26], vel: 0.4, opacidad: 0.45, semilla: 75 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#1c3a4a', x: 0, y: 10, z: 7, ancho: 36, alto: 32, semilla: 6 });
// ---------- plataforma oceánica + cinta + cabina + contrapeso ----------
const base = new THREE.Group(); base.position.set(0, 0, -14); scene.add(base);
{
  for (const [px, pz] of [[-4.2, -2.6], [4.2, -2.6], [-4.2, 2.6], [4.2, 2.6]]) cil(base, 0.42, 0.55, 2.6, 0x5a6a72, px, -0.6, pz, 10);
  cil(base, 5.6, 6.0, 0.75, 0x8a939c, 0, 0.75, 0, 28);
  anillo(base, 5.65, 0.16, 0xf2c53d, 0, 1.14, 0);
  cil(base, 4.9, 4.9, 0.22, 0x6e7a84, 0, 1.2, 0, 28);
  // edificios de control con ventanas encendidas
  for (const [bx, bz, bw, bh, col] of [[-3.4, -1.8, 2.4, 2.2, 0xf4f7fa], [-3.2, 1.6, 1.9, 1.5, 0xf2762e], [3.9, -2.2, 1.7, 1.3, 0x3d7bd9]]) {
    caja(base, bw, bh, 1.8, col, bx, 1.3 + bh / 2, bz);
    caja(base, bw + 0.25, 0.22, 2.0, 0x37424e, bx, 1.42 + bh, bz);
    for (let vi = 0; vi < 4; vi++) plano(base, 0.42, 0.5, 0xffd98a, bx - bw / 2 + 0.45 + vi * (bw - 0.8) / 3, 1.9 + (vi % 2) * 0.75, bz + 0.92);
  }
  // contenedores, grúa, faroles, banderines
  caja(base, 2.2, 1.05, 1.1, 0xd2483d, 3.6, 1.85, 1.9); caja(base, 2.2, 1.05, 1.1, 0x2ec4b6, 3.6, 2.92, 1.9);
  caja(base, 0.3, 4.6, 0.3, 0xf2a03d, -4.6, 3.5, 0.4); const brazo = caja(base, 4.4, 0.28, 0.28, 0xf2a03d, -2.7, 5.7, 0.4); brazo.rotation.z = 0.1;
  cil(base, 0.045, 0.045, 1.9, 0x37424e, -0.9, 4.7, 0.4, 6); caja(base, 0.9, 0.8, 0.9, 0x8a6a44, -0.9, 3.35, 0.4);
  for (const [fx, fz] of [[-5, 3.4], [5, 3.4], [-5, -3.6], [5, -3.6]]) { const f = FND.prop('farol', { h: 2.6 }); f.position.set(fx, 1.1, fz); base.add(f); }
  const band = FND.prop('banderines', { ancho: 9, alto: 3.2 }); band.position.set(0, 1.2, 4.6); base.add(band);
  const cartE = FND.prop('cartel', { texto: 'ECUADOR', semilla: 8, ancho: 4.6, alto: 1.3, h: 1.6 }); cartE.position.set(-3.6, 1.2, 3.4); base.add(cartE);
  // antena láser (disco) apuntando a la cinta
  const dish = cono(base, 1.25, 0.7, 0xf4f7fa, -1.7, 2.5, -0.6, 20); dish.rotation.z = -0.7; dish.rotation.x = 0.4;
  cil(base, 0.16, 0.22, 1.3, 0x5a6a72, -1.9, 1.75, -0.6, 8);
  bolaBasica(base, 0.22, 0xff5a4d, -1.25, 2.85, -0.35);
  // ancla de la cinta
  cil(base, 1.05, 1.35, 1.5, 0x37424e, 1.6, 1.95, 0, 16);
  anillo(base, 1.12, 0.14, 0xf2c53d, 1.6, 2.55, 0);
}
// la CINTA: segmentos alternos hasta el contrapeso
const cinta = new THREE.Group(); cinta.position.set(1.6, 0, -14); scene.add(cinta);
for (let i = 0; i < 12; i++) caja(cinta, 0.62, 1.85, 0.14, i % 2 ? 0xdfe9f2 : 0x9fc6e8, 0, 3.4 + i * 1.86, 0);
const brilloCinta = plano(cinta, 1.5, 22.5, 0x9fe7ff, 0, 13.6, 0.12, 0.16);
reg(t => { brilloCinta.material.opacity = 0.11 + 0.08 * (0.5 + 0.5 * Math.sin(t * 2.2)); });
// cabina trepadora
const cabina = new THREE.Group(); cabina.position.set(1.6, 3.6, -14); scene.add(cabina);
{
  caja(cabina, 2.3, 2.7, 1.7, 0xf4f7fa, 0, 0, 0);
  caja(cabina, 2.45, 0.5, 1.85, 0xf2762e, 0, -1.15, 0); caja(cabina, 2.45, 0.42, 1.85, 0xf2762e, 0, 1.28, 0);
  plano(cabina, 1.7, 1.05, 0x7ec3ee, 0, 0.45, 0.87); plano(cabina, 1.7, 0.16, 0xffffff, 0, 0.82, 0.88);
  for (const [wx, wy] of [[-0.62, 1.05], [0.62, 1.05], [-0.62, -1.05], [0.62, -1.05]]) { const r = cil(cabina, 0.42, 0.42, 0.3, 0x2e2a26, wx, wy, -0.55, 14); r.rotation.x = Math.PI / 2; bola(cabina, 0.16, 0xf2c53d, wx, wy, -0.38); }
  caja(cabina, 2.9, 0.12, 1.15, 0x2c4a9e, -2.35, 0.9, 0); caja(cabina, 2.9, 0.12, 1.15, 0x2c4a9e, 2.35, 0.9, 0);
  for (let i = 0; i < 4; i++) { caja(cabina, 0.08, 0.16, 1.18, 0x7ec3ee, -3.4 + i * 0.72, 0.92, 0); caja(cabina, 0.08, 0.16, 1.18, 0x7ec3ee, 1.35 + i * 0.72, 0.92, 0); }
}
const luzCab = bolaBasica(cabina, 0.2, 0xff5a4d, 0, 1.72, 0);
const CABY = [3.8, 3.8, 7.5, 10.5, 13, 16, 13.5, 18.5];
reg((t, b, k) => { const y0 = CABY[b], y1 = CABY[Math.min(7, b + 1)]; cabina.position.y = y0 + (y1 - y0) * k * 0.55 + Math.sin(t * 1.6) * 0.09; cabina.rotation.z = Math.sin(t * 0.9) * 0.02; luzCab.material.opacity = Math.sin(t * 5) > 0 ? 1 : 0.25; luzCab.material.transparent = true; });
// contrapeso: estación anillo girando
const estacion = new THREE.Group(); estacion.position.set(1.6, 25.6, -14); scene.add(estacion);
{
  const an = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.42, 10, 36), TOON(0xf4f7fa)); estacion.add(an);
  const an2 = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.16, 8, 36), TOON(0xf2762e)); an2.position.z = 0.42; estacion.add(an2);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; plano(estacion, 0.55, 0.4, 0xffd98a, Math.cos(a) * 2.6, Math.sin(a) * 2.6, 0.45); }
  const mod = cil(estacion, 0.75, 0.75, 3.4, 0xdfe9f2, 0, 0, 0, 14); mod.rotation.z = Math.PI / 2;
  caja(estacion, 3.4, 0.12, 1.3, 0x2c4a9e, -4.4, 0, 0); caja(estacion, 3.4, 0.12, 1.3, 0x2c4a9e, 4.4, 0, 0);
  bolaBasica(estacion, 0.24, 0xff5a4d, 0, 3.15, 0);
}
reg(t => { estacion.rotation.z = t * 0.22; estacion.position.y = 25.6 + Math.sin(t * 0.7) * 0.18; });
// satélites orbitando la cinta alta
const sats = [];
for (let i = 0; i < 3; i++) { const s = new THREE.Group(); caja(s, 0.8, 0.8, 0.8, 0xdfe9f2, 0, 0, 0); caja(s, 2.2, 0.08, 0.7, 0x2c4a9e, 0, 0.15, 0); bolaBasica(s, 0.14, 0xffd23f, 0, 0.55, 0); scene.add(s); sats.push(s); }
reg(t => { sats.forEach((s, i) => { const a = t * (0.16 + i * 0.05) + i * 2.2; s.position.set(1.6 + Math.cos(a) * (6.5 + i * 2), 19 + i * 2.6 + Math.sin(t * 0.8 + i) * 0.4, -14 + Math.sin(a) * 3.2); s.rotation.y = -a; }); });
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'coleta', ropa: '#f2762e', acento: '#f7f1de', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'normal', 'preocupada', 'feliz']);
crearBeats([
  g => { etiqueta(g, 'SIN COHETE', 3.1, 6.6, 0.6, 5.2); guia(g, 2.7, 6.7, 0.6, 1.8, 4.8, 0.6);
    const coh = new THREE.Group(); coh.position.set(4.3, 1.3, 2.6); coh.rotation.z = 0.5; g.add(coh);
    cil(coh, 0.42, 0.5, 2.4, 0xf4f7fa, 0, 1.2, 0, 12); cono(coh, 0.42, 0.8, 0xd2483d, 0, 2.8, 0, 12);
    for (const sx of [-1, 1]) caja(coh, 0.5, 0.8, 0.12, 0xd2483d, sx * 0.55, 0.35, 0);
    const x1 = caja(g, 2.6, 0.34, 0.2, 0xd2483d, 4.3, 3.1, 3.3); x1.rotation.z = 0.75; const x2 = caja(g, 2.6, 0.34, 0.2, 0xd2483d, 4.3, 3.1, 3.3); x2.rotation.z = -0.75; },
  g => { etiqueta(g, 'EN EL ECUADOR', -2.4, 6.9, 0.6, 6.4); guia(g, -1.8, 6.8, 0.6, -0.2, 2.6, 0.6);
    g.userData.anillos = [anillo(g, 6.4, 0.12, 0xffffff, 0, 0.12, 0), anillo(g, 7.6, 0.1, 0xbfe3f2, 0, 0.1, 0)]; },
  g => { textoAt(g, '36 000 KM', 0.6, 17.4, 0.2, 8.6, '#ffd23f', 240); etiqueta(g, 'LA CINTA', 3.6, 11.0, 0.4, 4.8); guia(g, 3.2, 11.2, 0.4, 1.9, 12.4, 0.4); },
  g => { etiqueta(g, 'CONTRAPESO', 3.7, 21.4, 0.4, 5.8); guia(g, 3.3, 21.7, 0.4, 2.2, 24.4, 0.4);
    const an = new THREE.Mesh(new THREE.TorusGeometry(3.5, 0.13, 8, 40), TOON(0xf2c53d)); an.position.set(1.6, 25.6, 0.4); g.add(an); g.userData.pulso = an; },
  g => { etiqueta(g, 'LUZ LÁSER', -2.9, 15.6, 0.4, 5.2); guia(g, -2.3, 15.5, 0.4, 0.6, 13.9, 0.4);
    const haz = plano(g, 0.85, 11.5, 0xffe98a, 0.1, 8.2, 0.55, 0.5); haz.rotation.z = 0.16; g.userData.haz = haz;
    const haz2 = plano(g, 0.34, 11.5, 0xffffff, 0.1, 8.2, 0.6, 0.75); haz2.rotation.z = 0.16; },
  g => { textoAt(g, 'VARIOS DÍAS', 0.4, 20.4, 0.2, 8.4, '#7fe7ff', 230); etiqueta(g, 'CARGA SEMANAL', 3.3, 12.4, 0.4, 6.4); guia(g, 2.8, 12.6, 0.4, 2.0, 15.2, 0.4);
    for (const [cx, cy, col] of [[4.3, 16.6, 0xd2483d], [4.3, 17.8, 0x2ec4b6], [-2.9, 17.2, 0xf2c53d]]) caja(g, 1.15, 1.05, 1.05, col, cx, cy, 0.6); },
  g => { etiqueta(g, '¿AGUANTA?', -3.0, 16.9, 0.4, 5.0); guia(g, -2.4, 16.8, 0.4, 0.4, 14.8, 0.4);
    const tubo = cil(g, 0.78, 0.78, 3.8, 0x5a6a7a, 3.6, 12.6, 0.2, 6); tubo.rotation.z = 0.35; const tubo2 = cil(g, 0.5, 0.5, 3.9, 0x9fc6e8, 3.6, 12.6, 0.25, 6); tubo2.rotation.z = 0.35;
    const rngN = rngSemilla(81); g.userData.basura = [];
    for (let i = 0; i < 9; i++) { const p = caja(g, entre(rngN, 0.4, 1.0), 0.22, 0.6, i % 2 ? 0x9aa0a6 : 0xd2483d, entre(rngN, -4.5, 5), entre(rngN, 9, 18), entre(rngN, -0.5, 1.5)); p.rotation.set(rngN() * 3, rngN() * 3, rngN() * 3); p.userData = { y0: p.position.y, fase: rngN() * 6.28 }; g.userData.basura.push(p); } },
  g => { textoAt(g, '¿SUBIRÍAS?', 0.5, 21.3, 0.5, 8.8, '#ffd23f', 250); etiqueta(g, 'UN PISO MÁS', -3.2, 8.4, 0.6, 6.0); guia(g, -2.5, 8.6, 0.6, 0.8, 11.8, 0.6);
    const rngS = rngSemilla(83); for (let i = 0; i < 22; i++) bolaBasica(g, 0.13 + rngS() * 0.12, 0xffffff, entre(rngS, -7, 7), entre(rngS, 14, 27), entre(rngS, -2, 2)); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b]; if (g.userData.anillos) g.userData.anillos.forEach((a, j) => { const s = 1 + Math.sin(t * 2.2 - j) * 0.05; a.scale.set(s, s, 1); });
  if (g.userData.pulso) g.userData.pulso.scale.setScalar(1 + Math.sin(t * 3.4) * 0.07);
  if (g.userData.haz) g.userData.haz.material.opacity = 0.38 + 0.2 * (0.5 + 0.5 * Math.sin(t * 6));
  if (g.userData.basura) g.userData.basura.forEach(p => { p.position.y = p.userData.y0 + Math.sin(t * 1.3 + p.userData.fase) * 0.35; p.rotation.y += 0.004; }); });
const PLANOS = [
  { p0: [1, 7.5, 7], p1: [0, 7, 4], l0: [0.9, 6.2, -14], l1: [0.9, 6.2, -14] },
  { p0: [-7.5, 5.5, 2.5], p1: [-6.5, 5, 0], l0: [0, 2.8, -14], l1: [0, 2.8, -14] },
  { p0: [5.5, 13.5, 3], p1: [4.5, 13, 0], l0: [0.8, 13.4, -14], l1: [0.8, 13.4, -14] },
  { p0: [-7, 22, 0], p1: [-6, 21.4, -2.5], l0: [1.6, 23.6, -14], l1: [1.6, 23.6, -14] },
  { p0: [6.5, 12.5, -1], p1: [5.5, 12, -3.5], l0: [0.8, 11.6, -14], l1: [0.8, 11.6, -14] },
  { p0: [-6.5, 16.5, 2], p1: [-5.5, 16, -0.5], l0: [1.0, 15.8, -14], l1: [1.0, 15.8, -14] },
  { p0: [5.5, 11.5, -2], p1: [4.5, 11, -4.5], l0: [0.6, 12.2, -14], l1: [0.6, 12.2, -14] },
  { p0: [0, 12, 17], p1: [0, 11.4, 14], l0: [0.8, 11.5, -14], l1: [0.8, 11.5, -14] },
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
