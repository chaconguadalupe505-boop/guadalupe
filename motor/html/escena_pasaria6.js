// ¿Qué Pasaría Si…? · ¿Qué pasaría si la Luna desapareciera esta noche? (tanda 60 n.º 4, lote 1)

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

// ¿QUÉ PASARÍA SI…? · ESCENARIO: la Luna desaparece (medidor de fases)
scene.fog = new THREE.Fog(0x1c2a44, 60, 280);
FND.cielo(scene, { arriba: '#0a1430', medio: '#274a7a', abajo: '#7a6a8a', nubes: 16, noche: true, semilla: 71 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x24382e, ancho: 360, alto: 56, y: 15, z: -95, semilla: 72 });
FND.suelo(scene, { color: 0x1e5a96, manchas: ['#2e7fc2', '#155a96', '#7ec3ee'], radio: 88, x: 0, z: -30, y: -0.06, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -46, 46), entre(rngE, 14, 24), entre(rngE, -62, -34), entre(rngE, 1.3, 2.4), entre(rngE, 0.5, 1.1), true);
// playa de arena con palmeras, rocas, cerca y cartel
const playa = cil(entorno, 15, 17, 0.7, 0xe8d8a8, -3, 0.1, -13, 26); playa.scale.z = 0.55;
const propsP = [
  ['arbol', { h: 8, semilla: 5, hojas: ['#2a5a34', '#35703e'] }, -9.5, -19], ['arbol', { h: 6.5, semilla: 9, hojas: ['#2a5a34', '#35703e'] }, 10.5, -21],
  ['arbusto', { r: 1.5, hojas: ['#2a5a34', '#35703e'] }, -7, -11], ['arbusto', { r: 1.2 }, 8, -10.5],
  ['roca', { r: 1.2, semilla: 4 }, -11.5, -14], ['roca', { r: 0.9, semilla: 13 }, 11, -12.5],
  ['cerca', { n: 6 }, -9, -26], ['cartel', { texto: 'PLAYA', semilla: 8 }, -6.4, -17.5], ['tronco', {}, 7.6, -8.5],
];
for (const [tipo, opts, px, pz] of propsP) { const p = FND.prop(tipo, opts); p.position.set(px, 0.35, pz); entorno.add(p); }
// olas que respiran en la orilla
const olas = [];
for (let i = 0; i < 22; i++) { const e = bola(entorno, entre(rngE, 0.6, 1.4), i % 3 ? 0xbfe3f2 : 0xffffff, entre(rngE, -16, 16), 0.12, entre(rngE, -22, -6)); e.scale.set(1.9, 0.15, 0.65); e.userData.fase = rngE() * 6.28; olas.push(e); }
reg((t, b) => { const amp = b === 0 ? 1 : 0.35; olas.forEach(e => { e.position.y = 0.12 + Math.sin(t * 1.6 + e.userData.fase) * 0.09 * amp; e.scale.x = 1.9 + Math.sin(t * 1.2 + e.userData.fase) * 0.3 * amp; }); });
FND.particulas(scene, { n: 90, color: 0xffffff, size: 0.38, centro: [0, 12, -18], dims: [48, 20, 26], vel: 0.3, opacidad: 0.55, semilla: 77 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#14241c', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
// la Luna protagonista (desaparece en el beat 0, vuelve gigante en el 7)
const luna = new THREE.Group(); luna.position.set(4.6, 12.6, -26); scene.add(luna);
bola(luna, 3.3, 0xf2ead8, 0, 0, 0);
for (const [cx, cy, cr] of [[-1.1, 0.9, 0.62], [1.2, 1.4, 0.45], [0.5, -1.2, 0.75], [-1.6, -0.7, 0.4], [1.7, -0.4, 0.5]]) {
  const c = bola(luna, cr, 0xd8cdb2, cx, cy, 3.0); c.scale.z = 0.35; }
const haloLuna = bola(luna, 4.2, 0xfff2c8, 0, 0, -0.6); haloLuna.material.transparent = true; haloLuna.material.opacity = 0.22;
reg((t, b, k) => {
  if (b === 0) { const fr = popK(k, 0.35, 0.4); luna.scale.setScalar(Math.max(0.001, 1 - fr)); luna.position.x = 4.6; luna.position.y = 12.6 + fr * 2; }
  else if (b === 7) { luna.scale.setScalar(0.4 + popK(k, 0, 0.6) * 1.15); luna.position.set(3.6, 11.6, -24); }
  else luna.scale.setScalar(0.001);
  luna.rotation.z = Math.sin(t * 0.4) * 0.04;
});
// personaje en pijama con linterna, mirando el cielo
const CFG = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#6a3a1e', estiloPelo: 'despeinado', ropa: '#7ec3ee', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS = ['sorpresa', 'preocupada', 'preocupada', 'normal', 'sorpresa', 'normal', 'preocupada', 'sorpresa'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-1.2, 0.35, -14); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.18);
const linterna = new THREE.Group(); linterna.position.set(1.15, 2.6, 0.7); persGrupo.add(linterna);
cil(linterna, 0.2, 0.26, 0.85, 0xd2483d, 0, 0, 0, 10).rotation.z = -0.9;
bolaBasica(linterna, 0.24, 0xffe98a, 0.45, 0.32, 0);
const hazL = plano(linterna, 3.4, 1.5, 0xffe98a, 2.0, 0.95, -0.1, 0.22); hazL.rotation.z = 0.62;
FND.sombra(scene, { x: -1.2, z: -13, r: 2.0, op: 0.35, y: 0.42 });
const CHARX = [-1.2, -1.2, -2.6, -1.2, -1.2, -2.8, -2.8, 1.8];
reg((t, b) => {
  persGrupo.position.x = CHARX[b];
  persGrupo.rotation.z = Math.sin(t * 1.6) * 0.03 + (b === 6 ? Math.sin(t * 3.2) * 0.05 : 0);
  const salto = (b === 0) ? Math.abs(Math.sin(t * 5)) * 0.2 : 0;
  animarChar(pers, TEX_P, t, b, PIE * 1.18 + salto);
  linterna.rotation.z = Math.sin(t * 1.9) * 0.16;
});
const med = medidor(3.85, -14.5, ['CALMA', 'MAREA', 'OSCURIDAD', 'CORAL', 'GIRO', 'EJE', 'CAOS'], 0x7ec3ee);
const NIVEL = [0.85, 0.3, 0.62, 0.55, 0.48, 0.4, 0.95, 0.7];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 6) * 0.012); });
function tortuga(padre, x, y, z, s, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cap = bola(g, 0.62, col, 0, 0.3, 0); cap.scale.set(1.15, 0.55, 0.9);
  bola(g, 0.3, 0x7a9a52, 0.78, 0.32, 0); bola(g, 0.08, 0x14181c, 0.95, 0.44, 0.18); bola(g, 0.08, 0x14181c, 0.95, 0.44, -0.18);
  for (const [lx, lz] of [[0.45, 0.55], [0.45, -0.55], [-0.45, 0.55], [-0.45, -0.55]]) { const a = bola(g, 0.24, 0x7a9a52, lx, 0.14, lz); a.scale.set(1.2, 0.4, 0.7); }
  g.userData = { x0: x, fase: x * 2.1 }; return g;
}
crearBeats([
  g => { textoAt(g, '¡ADIÓS,\nLUNA!', -1.4, 10.4, 1, 8.6, '#f2ead8', 270);
    const x1 = caja(g, 3.4, 0.4, 0.25, 0xd2483d, 4.6, 12.6, 6.2); x1.rotation.z = 0.75; const x2 = caja(g, 3.4, 0.4, 0.25, 0xd2483d, 4.6, 12.6, 6.2); x2.rotation.z = -0.75; },
  g => { textoAt(g, 'MAREAS\nPEQUEÑAS', -0.6, 10.2, 1, 8.8, '#7fe7ff', 240);
    g.userData.olasB = []; for (let i = 0; i < 4; i++) { const o = bola(g, 1.5 - i * 0.28, 0x2e7fc2, -3.4 + i * 2.1, 1.0, 2.6); o.scale.set(1.25, 0.4 - i * 0.06, 0.6); o.userData = { y0: 1.0, fase: i * 1.2 }; g.userData.olasB.push(o); }
    etiqueta(g, 'SOL: 1/3', 3.4, 4.6, 1.6, 4.8); },
  g => { textoAt(g, 'SIN BRÚJULA', -0.4, 10.4, 1, 9.2, '#f2ead8', 250);
    g.userData.tortugas = [tortuga(g, -3.6, 0.5, 3.2, 1.15, 0x4e7a3e), tortuga(g, -1.2, 0.5, 4.2, 0.9, 0x5d8a48), tortuga(g, 1.6, 0.5, 3.4, 1.0, 0x3d6630), tortuga(g, 3.8, 0.5, 4.4, 0.8, 0x4e7a3e)]; },
  g => { textoAt(g, 'CORALES\nDESORDENADOS', -0.4, 10.6, 1, 9.4, '#e88bb0', 220);
    for (let i = 0; i < 7; i++) { const cx = -4.4 + i * 1.45; cil(g, 0.16, 0.26, 1.5 + (i % 3) * 0.5, i % 2 ? 0xe88bb0 : 0xf2762e, cx, 1.1, 2.6, 7);
      bola(g, 0.34, i % 2 ? 0xf2a03d : 0xe88bb0, cx, 2.0 + (i % 3) * 0.5, 2.6); }
    g.userData.huevos = []; const rngH = rngSemilla(85);
    for (let i = 0; i < 26; i++) { const h = bolaBasica(g, 0.11, 0xffc9dd, entre(rngH, -5, 5), entre(rngH, 2.4, 5.6), 3.0, 0.9); h.userData = { y0: h.position.y, fase: rngH() * 6.28 }; g.userData.huevos.push(h); } },
  g => { const tie = new THREE.Group(); tie.position.set(-2.9, 5.6, 1); g.add(tie); g.userData.tierra = tie;
    bola(tie, 2.15, 0x2e96c2, 0, 0, 0);
    for (let i = 0; i < 9; i++) { const a = i * 0.75; const m = bola(tie, 0.62, i % 2 ? 0x4e9a4d : 0xc9b06a, Math.cos(a) * 1.95, Math.sin(a * 1.7) * 1.2, Math.sin(a) * 0.9); m.scale.y = 0.55; }
    const fle = new THREE.Mesh(new THREE.TorusGeometry(3.1, 0.13, 8, 40, 4.2), TOON(0xf2c53d)); fle.rotation.x = 1.25; tie.add(fle);
    const punta = cono(tie, 0.42, 1.05, 0xf2c53d, 3.0, 0.7, 0.4); punta.rotation.z = -1.9;
    textoAt(g, 'DÍAS MÁS\nCORTOS', 2.6, 9.6, 1, 7.6, '#ffd23f', 230); },
  g => { g.userData.trompo = new THREE.Group(); const tr = g.userData.trompo; tr.position.set(1.0, 2.2, 0.8); tr.rotation.z = 0.41; tr.scale.setScalar(0.68); g.add(tr);
    const tie = bola(tr, 2.3, 0x2e96c2, 0, 1.6, 0);
    for (let i = 0; i < 8; i++) { const a = i * 0.85; const m = bola(tr, 0.66, i % 2 ? 0x4e9a4d : 0xc9b06a, Math.cos(a) * 2.1, 1.6 + Math.sin(a * 1.6) * 1.25, Math.sin(a) * 0.95); m.scale.y = 0.55; }
    cil(tr, 0.09, 0.09, 6.4, 0xf2c53d, 0, 1.6, 0.3, 7);
    bola(tr, 0.85, 0xf2ead8, 3.6, 3.4, 0); bola(tr, 0.3, 0xd8cdb2, 3.3, 3.7, 0.72).scale.z = 0.4;
    textoAt(g, 'EJE FIRME', 0.2, 9.9, 1, 8.6, '#7fe7a0', 250); },
  g => { g.userData.trompo = new THREE.Group(); const tr = g.userData.trompo; tr.position.set(1.0, 2.1, 0.8); tr.scale.setScalar(0.68); g.add(tr);
    bola(tr, 2.3, 0x2e96c2, 0, 1.6, 0);
    for (let i = 0; i < 8; i++) { const a = i * 0.85; const m = bola(tr, 0.66, i % 2 ? 0x4e9a4d : 0xc9b06a, Math.cos(a) * 2.1, 1.6 + Math.sin(a * 1.6) * 1.25, Math.sin(a) * 0.95); m.scale.y = 0.55; }
    cil(tr, 0.09, 0.09, 6.4, 0xd2483d, 0, 1.6, 0.3, 7);
    bolaBasica(g, 1.05, 0xffd23f, -4.4, 8.6, 1); bola(g, 0.8, 0xffffff, 4.6, 8.4, 1).scale.y = 0.8;
    textoAt(g, '¡ESTACIONES\nLOCAS!', 0.2, 10.7, 1, 9.0, '#ff8a5c', 240); },
  g => { textoAt(g, '¿Y SI SE\nACERCA?', -1.6, 9.8, 1, 8.4, '#f2ead8', 250);
    etiqueta(g, 'ANCLA DEL CIELO', 0.6, 0.6, 3.4, 7.0); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.olasB) g.userData.olasB.forEach(o => { o.position.y = o.userData.y0 + Math.sin(t * 2.2 + o.userData.fase) * 0.14; });
  if (g.userData.tortugas) g.userData.tortugas.forEach(tr => { tr.position.x = tr.userData.x0 + Math.sin(t * 0.8 + tr.userData.fase) * 0.55; tr.rotation.y = Math.sin(t * 0.8 + tr.userData.fase) * 0.7; tr.position.y = 0.5 + Math.abs(Math.sin(t * 3 + tr.userData.fase)) * 0.07; });
  if (g.userData.huevos) g.userData.huevos.forEach(h => { h.position.y = h.userData.y0 + Math.sin(t * 1.8 + h.userData.fase) * 0.3; });
  if (g.userData.tierra) g.userData.tierra.rotation.y = t * 0.55;
  if (g.userData.trompo) g.userData.trompo.rotation.z = b === 6 ? Math.sin(t * 1.5) * 0.55 : 0.41 + Math.sin(t * 1.2) * 0.03;
});
const PLANOS = [
  { p0: [0, 6.8, 17], p1: [0, 6.3, 14], l0: [0.6, 5.0, -14], l1: [0.6, 4.6, -14] },
  { p0: [2.6, 5.8, 12], p1: [2.2, 5.4, 10], l0: [-0.3, 4.0, -14], l1: [-0.3, 4.0, -14] },
  { p0: [-3.4, 4.0, 8], p1: [-3, 3.7, 6], l0: [-0.5, 2.6, -14], l1: [-0.5, 2.6, -14] },
  { p0: [0.4, 6.2, 16], p1: [0.4, 5.7, 13], l0: [0.2, 4.4, -14], l1: [0.2, 3.8, -14] },
  { p0: [-2.8, 5.6, 10], p1: [-2.4, 5.3, 8], l0: [-0.7, 3.8, -14], l1: [-0.7, 3.8, -14] },
  { p0: [2.8, 6.0, 9], p1: [2.4, 5.7, 7], l0: [-0.6, 4.2, -14], l1: [-0.6, 4.2, -14] },
  { p0: [0, 7.6, 18], p1: [0, 7.1, 15], l0: [0.2, 5.2, -14], l1: [0.2, 4.8, -14] },
  { p0: [0, 7.0, 17], p1: [0, 6.5, 14], l0: [0.4, 5.0, -14], l1: [0.4, 4.6, -14] },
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
