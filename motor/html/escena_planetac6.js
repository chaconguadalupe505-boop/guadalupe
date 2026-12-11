// Planeta Curioso 60 · El axolote que regenera su corazón y su cerebro (tanda 60 n.º 4, lote 1)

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

// PLANETA CURIOSO 60 · SISTEMA: el axolote de Xochimilco (regeneración en ciclo)
scene.fog = new THREE.Fog(0xcfe8d8, 80, 320);
FND.cielo(scene, { arriba: '#3a9ad9', medio: '#a8e0d8', abajo: '#ffe9b0', nubes: 18, semilla: 71 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x4a7a52, ancho: 380, alto: 58, y: 16, z: -100, semilla: 72 });
FND.suelo(scene, { color: 0x2e96a8, manchas: ['#3aabbe', '#1e7a8e', '#7fd0d8'], radio: 100, x: 0, z: -30, y: -0.35, rep: 13, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
bola(entorno, 3.5, 0xffd23f, 26, 22, -60);
const haloS = bola(entorno, 5.6, 0xffe98a, 26, 22, -61); haloS.material.transparent = true; haloS.material.opacity = 0.3;
for (let i = 0; i < 12; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 15, 26), entre(rngE, -66, -38), entre(rngE, 1.2, 2.5), entre(rngE, 0.6, 1.4));
// chinampas verdes con ahuejotes y cultivos
function chinampa(x, z, w, semilla) {
  const g = new THREE.Group(); g.position.set(x, 0, z); entorno.add(g);
  const isla = cil(g, w, w + 0.7, 0.85, 0x4e8a3e, 0, 0.05, 0, 22); isla.scale.z = 0.55;
  const tierra = cil(g, w - 0.5, w - 0.5, 0.3, 0x6a4a32, 0, 0.55, 0, 22); tierra.scale.z = 0.55;
  const rngC = rngSemilla(semilla);
  for (let i = 0; i < 12; i++) { const p = FND.prop(i % 3 ? 'planta' : 'flor', i % 3 ? { h: 1.15, hojas: 0x4e9a4d, maceta: 0x8a6a44 } : { color: [0xe88bb0, 0xf2a03d, 0xd2483d][i % 3] });
    p.position.set(entre(rngC, -w + 1.4, w - 1.4), 0.65, entre(rngC, -w * 0.32, w * 0.32)); p.scale.setScalar(0.9); g.add(p); }
  for (const ax of [-w + 1.6, w - 1.6]) { const arb = FND.prop('arbol', { h: 7.5, semilla: semilla + ax, hojas: ['#3d7030', '#4e8a3e', '#5d9a4d'] }); arb.position.set(ax, 0.6, -0.6); g.add(arb); }
  return g;
}
chinampa(-11, -24, 7.5, 81); chinampa(11.5, -25, 8, 83); chinampa(0, -31, 9, 85);
const orilla = cil(entorno, 12, 13, 0.7, 0x5d9a4d, -2, -0.05, -13.5, 24); orilla.scale.z = 0.5;
for (let i = 0; i < 20; i++) { const p = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xffffff, 0xd2483d][i % 4] }); p.position.set(entre(rngE, -11, 9), 0.3, entre(rngE, -17, -10)); p.scale.setScalar(1.2); entorno.add(p); }
// nenúfares que flotan
const nenufares = [];
for (let i = 0; i < 16; i++) { const n = cil(entorno, entre(rngE, 0.55, 1.0), entre(rngE, 0.55, 1.0), 0.1, i % 3 ? 0x3f9e4d : 0x57b84a, entre(rngE, -16, 16), -0.18, entre(rngE, -26, -8), 14);
  if (i % 3 === 0) bola(entorno, 0.24, 0xe88bb0, n.position.x, 0.02, n.position.z);
  n.userData.fase = rngE() * 6.28; nenufares.push(n); }
reg(t => { nenufares.forEach(n => { n.position.y = -0.18 + Math.sin(t * 1.4 + n.userData.fase) * 0.07; n.rotation.y = Math.sin(t * 0.5 + n.userData.fase) * 0.2; }); });
// trajinera de colores cruzando el canal
const trajinera = new THREE.Group(); scene.add(trajinera);
{
  caja(trajinera, 6.4, 0.75, 2.3, 0xd2483d, 0, 0.4, 0);
  caja(trajinera, 6.7, 0.28, 2.55, 0xf2c53d, 0, 0.88, 0);
  for (const px of [-2.7, 2.7]) for (const pz of [-0.95, 0.95]) cil(trajinera, 0.11, 0.11, 2.3, 0x8a6a44, px, 2.0, pz, 8);
  const techo = caja(trajinera, 6.6, 0.3, 2.9, 0x2ec4b6, 0, 3.25, 0); techo.rotation.z = 0.03;
  for (let i = 0; i < 8; i++) bola(trajinera, 0.3, [0xe88bb0, 0xf2a03d, 0xffffff, 0xd2483d][i % 4], -2.9 + i * 0.83, 3.55, 1.25);
  for (let i = 0; i < 4; i++) caja(trajinera, 0.85, 0.85, 0.85, [0x3d7bd9, 0xf2762e, 0x57b84a, 0xe86a98][i], -2.1 + i * 1.4, 1.45, 0);
}
reg(t => { const a = t * 0.11 + 1.2; trajinera.position.set(Math.cos(a) * 13, Math.sin(t * 1.3) * 0.1, -21 + Math.sin(a) * 3.4); trajinera.rotation.y = -a + Math.PI / 2; trajinera.rotation.z = Math.sin(t * 1.1) * 0.025; });
const peces = [];
for (let i = 0; i < 7; i++) { const p = pez([0xf2a03d, 0xe88bb0, 0x7ec3ee, 0xf2c53d][i % 4], entre(rngE, 0.5, 0.85), 0x37424e, 0xf7f1de);
  p.userData = { cx: entre(rngE, -5, 5), cy: entre(rngE, 0.7, 1.8), cz: -16 + entre(rngE, -3, 3), rx: entre(rngE, 5, 9), rz: entre(rngE, 1.6, 3), vel: (i % 2 ? -1 : 1) * entre(rngE, 0.2, 0.34), fase: rngE() * 6.28 };
  scene.add(p); peces.push(p); }
reg(t => { peces.forEach(p => nadar(p, p.userData, t)); });
flujo(55, { x: 0, y0: 0, y1: 5.5, z: -15, rx: 13, rz: 5, color: 0xbfe9ff, r: 0.12, vel: 0.22, op: 0.55, semilla: 79 });
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 6, -15], dims: [40, 12, 22], vel: 0.35, opacidad: 0.45, semilla: 77 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#2e4a26', x: 0, y: 8, z: 8, ancho: 38, alto: 32, semilla: 6 });
// ---------- el axolote protagonista ----------
const axolote = new THREE.Group(); axolote.position.set(1.7, 3.7, -15); axolote.scale.setScalar(1.12); scene.add(axolote);
const branquias = [];
let pataNueva = null, colaAx = null;
{
  const cu = bola(axolote, 1.55, 0xf2b8c8, 0, 0, 0); cu.scale.set(1.55, 0.82, 0.88);
  const panza = bola(axolote, 1.35, 0xfde8ee, 0.35, -0.55, 0); panza.scale.set(1.4, 0.65, 0.78);
  const cabeza = bola(axolote, 1.28, 0xf7c3d4, 2.15, 0.28, 0); cabeza.scale.set(1.05, 0.92, 0.95);
  bola(axolote, 0.19, 0x2a1e26, 2.95, 0.62, 0.78); bola(axolote, 0.19, 0x2a1e26, 2.95, 0.62, -0.78);
  bolaBasica(axolote, 0.065, 0xffffff, 3.05, 0.74, 0.92); bolaBasica(axolote, 0.065, 0xffffff, 3.05, 0.74, -0.64);
  const mej1 = bola(axolote, 0.34, 0xe88bb0, 2.75, 0.05, 1.02); mej1.scale.set(0.8, 0.6, 0.35);
  const mej2 = bola(axolote, 0.34, 0xe88bb0, 2.75, 0.05, -1.02); mej2.scale.set(0.8, 0.6, 0.35);
  for (const sz of [-1, 1]) for (let i = 0; i < 3; i++) {
    const br = new THREE.Group(); br.position.set(1.55, 0.55 + i * 0.42, sz * 1.05); br.rotation.x = sz * (0.5 + i * 0.28); axolote.add(br);
    cil(br, 0.09, 0.13, 1.35, 0xe86a98, 0, 0.62, 0, 7);
    for (let j = 0; j < 5; j++) bola(br, 0.21 - j * 0.022, j % 2 ? 0xf28bb0 : 0xe86a98, (j % 2 ? 0.17 : -0.17), 0.3 + j * 0.26, 0);
    br.userData = { fase: i * 1.1 + (sz > 0 ? 0 : 2.2), rx0: br.rotation.x }; branquias.push(br); }
  colaAx = new THREE.Group(); colaAx.position.set(-2.2, 0.05, 0); axolote.add(colaAx);
  const cola = bola(colaAx, 1.15, 0xf2b8c8, -1.15, 0, 0); cola.scale.set(1.7, 0.62, 0.3);
  const aleta = caja(colaAx, 2.6, 0.95, 0.14, 0xe88bb0, -1.3, 0.42, 0); aleta.rotation.z = 0.12;
  for (const [lx, lz] of [[1.15, 1.05], [1.15, -1.05], [-1.35, -1.0]]) {
    const pata = new THREE.Group(); pata.position.set(lx, -0.85, lz); axolote.add(pata);
    cil(pata, 0.2, 0.26, 0.95, 0xf2b8c8, 0, -0.42, 0, 9);
    for (let d = 0; d < 4; d++) { const dedo = cil(pata, 0.07, 0.09, 0.5, 0xe88bb0, 0.28, -0.95, -0.24 + d * 0.16, 6); dedo.rotation.z = -1.15; }
    pata.userData.fase = lx + lz; branquias.push(pata); }
  pataNueva = new THREE.Group(); pataNueva.position.set(-1.35, -0.85, 1.0); axolote.add(pataNueva);
  cil(pataNueva, 0.2, 0.26, 0.95, 0xf7c3d4, 0, -0.42, 0, 9);
  for (let d = 0; d < 4; d++) { const dedo = cil(pataNueva, 0.07, 0.09, 0.5, 0xe86a98, 0.28, -0.95, -0.24 + d * 0.16, 6); dedo.rotation.z = -1.15; }
}
reg((t, b, k) => {
  axolote.position.y = 3.7 + Math.sin(t * 1.35) * 0.3;
  axolote.rotation.y = Math.sin(t * 0.55) * 0.3;
  axolote.rotation.z = Math.sin(t * 1.1) * 0.045;
  branquias.forEach(br => { if (br.userData.rx0 !== undefined) br.rotation.x = br.userData.rx0 + Math.sin(t * 2.3 + br.userData.fase) * 0.14; else br.rotation.x = Math.sin(t * 2.6 + br.userData.fase) * 0.3; });
  colaAx.rotation.y = Math.sin(t * 2.2) * 0.34;
  const crece = b === 0 ? 0.25 + popK(k, 0.15, 0.65) * 0.85 : 1.1;
  pataNueva.scale.setScalar(crece);
});
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#2a1a12', estiloPelo: 'trenzas', ropa: '#2e7a8a', bata: true, camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'feliz', 'normal', 'sorpresa', 'sorpresa', 'feliz', 'preocupada', 'feliz']);
flechaArco(0, 5.6, -13.4, 6.4, 2.5, 1.35, 2, 0.1, 0xe86a98);
flechaArco(0, 5.6, -13.4, 6.4, 1.1, 0.15, 3, 0.4, 0xe86a98);
flechaArco(0, 5.6, -13.4, 6.4, -0.1, -1.15, 4, 0.7, 0xe86a98);
flechaArco(0, 5.6, -13.4, 6.4, -1.4, -2.5, 5, 0.25, 0xe86a98);
flechaArco(0, 5.6, -13.4, 6.4, 2.75, 3.6, 7, 0.55, 0xe86a98);
function corazonMini(padre, x, y, z, s, col) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 0.8, col, -0.4, 0.32, 0); bola(g, 0.8, col, 0.4, 0.32, 0);
  const punta = cono(g, 0.96, 1.6, col, 0, -0.58, 0); punta.rotation.z = Math.PI; punta.scale.z = 0.62;
  g.userData = { y0: y, s0: s }; return g;
}
crearBeats([
  g => { textoAt(g, '¡LE CRECE\nOTRA VEZ!', 0, 12.6, 1, 9.4, '#e86a98', 255);
    etiqueta(g, 'PATA NUEVA', -4.1, 1.9, 2.6, 6.0); guia(g, -3.5, 2.1, 2.6, -1.7, 1.6, 1.6); },
  g => { etiqueta(g, 'BRANQUIAS DE BEBÉ', 0.2, 10.6, 1.6, 8.2); guia(g, 1.6, 10.4, 1.6, 2.6, 6.6, 1.4);
    textoAt(g, 'NUNCA CRECE', 0, 13.6, 1, 9.2, '#ffffff', 265); },
  g => { textoAt(g, 'SIN CICATRIZ', 0, 13.4, 1, 9.6, '#7fe7a0', 270);
    etiqueta(g, 'COLA NUEVA', -4.3, 6.8, 1.8, 6.0); guia(g, -3.7, 6.9, 1.8, -4.6, 4.4, 1.4);
    g.userData.brillos = []; const rngB = rngSemilla(83);
    for (let i = 0; i < 14; i++) { const s = bolaBasica(g, 0.12, 0xffe98a, entre(rngB, -5, 5), entre(rngB, 2.2, 6.4), 2.4, 0.95); s.userData = { y0: s.position.y, fase: rngB() * 6.28 }; g.userData.brillos.push(s); } },
  g => { textoAt(g, 'CÉLULAS\nJÓVENES', 0, 13.4, 1, 9.2, '#7fe7ff', 260);
    g.userData.celulas = []; const rngC = rngSemilla(85);
    for (let i = 0; i < 16; i++) { const cel = new THREE.Group(); cel.position.set(entre(rngC, -5.6, 5.6), entre(rngC, 6.4, 10.2), 1.8); g.add(cel);
      bola(cel, 0.52, i % 2 ? 0xf2b8c8 : 0x9fe7d8, 0, 0, 0); bola(cel, 0.24, i % 2 ? 0xe86a98 : 0x2ec4b6, 0.08, 0.05, 0.42);
      cel.userData = { y0: cel.position.y, fase: rngC() * 6.28 }; g.userData.celulas.push(cel); } },
  g => { textoAt(g, 'ÓRGANOS\nVITALES', 0, 13.6, 1, 9.2, '#ff8aa8', 260);
    g.userData.corazon = corazonMini(g, 3.9, 8.2, 1.8, 1.15, 0xd2483d);
    etiqueta(g, 'SIN TRASPLANTE', -3.7, 8.4, 1.8, 7.0); },
  g => { textoAt(g, 'CORAZÓN\nY CEREBRO', 0, 13.6, 1, 9.4, '#ffd23f', 255);
    g.userData.corazon = corazonMini(g, -3.9, 8.4, 1.8, 1.1, 0xd2483d);
    const cer = new THREE.Group(); cer.position.set(4.1, 8.6, 1.8); g.add(cer); g.userData.cerebro = cer;
    bola(cer, 1.15, 0xf2a8c8, -0.55, 0.2, 0).scale.set(1, 0.82, 0.8); bola(cer, 1.15, 0xe88bb0, 0.55, 0.2, 0).scale.set(1, 0.82, 0.8);
    bola(cer, 0.85, 0xf7c3d8, 0, 0.68, 0.15).scale.set(1.15, 0.7, 0.8); },
  g => { textoAt(g, 'EN PELIGRO\nCRÍTICO', 0, 13.6, 1, 9.4, '#ff8a5c', 255);
    g.userData.basura = [];
    for (let i = 0; i < 7; i++) { const b = caja(g, 0.85, 0.6, 0.6, [0x9aa0a6, 0xd2483d, 0x3d7bd9, 0xf2c53d][i % 4], -5 + i * 1.65, 1.1 + (i % 2) * 0.5, 3.2); b.rotation.set(i * 0.6, i * 0.9, i * 0.4); b.userData = { y0: b.position.y, fase: i * 1.2 }; g.userData.basura.push(b); }
    etiqueta(g, 'XOCHIMILCO', 3.9, 6.2, 2.0, 6.2);
    const x1 = caja(g, 2.6, 0.36, 0.24, 0xd2483d, -4.3, 7.6, 2.0); x1.rotation.z = 0.72; const x2 = caja(g, 2.6, 0.36, 0.24, 0xd2483d, -4.3, 7.6, 2.0); x2.rotation.z = -0.72; },
  g => { textoAt(g, '¿VOLVER A\nSER JOVEN?', 0, 13.6, 1, 9.4, '#7fe7ff', 255);
    const medusa = new THREE.Group(); medusa.position.set(4.3, 8.2, 1.8); g.add(medusa); g.userData.medusa = medusa;
    const campana = bola(medusa, 1.35, 0xf2a8c8, 0, 0.5, 0); campana.scale.set(1, 0.78, 1); campana.material.transparent = true; campana.material.opacity = 0.85;
    bola(medusa, 0.6, 0xe86a98, 0, 0.75, 0.9).scale.z = 0.5;
    g.userData.tentaculos = [];
    for (let i = 0; i < 7; i++) { const ten = cil(medusa, 0.07, 0.11, 2.3, 0xe88bb0, -0.95 + i * 0.32, -1.0, (i % 2 ? 0.35 : -0.35), 6); ten.userData.fase = i * 0.9; g.userData.tentaculos.push(ten); }
    etiqueta(g, 'BIBLIOTECA VIVA', -3.6, 7.8, 2.0, 7.4); },
], [[0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.brillos) g.userData.brillos.forEach(s => { s.position.y = s.userData.y0 + Math.sin(t * 3 + s.userData.fase) * 0.24; });
  if (g.userData.celulas) g.userData.celulas.forEach(c => { c.position.y = c.userData.y0 + Math.sin(t * 1.9 + c.userData.fase) * 0.3; c.rotation.y = t * 0.8 + c.userData.fase; });
  if (g.userData.corazon) { const s = g.userData.corazon.userData.s0 * (1 + Math.max(0, Math.sin(t * 4.4)) * 0.13); g.userData.corazon.scale.setScalar(s); g.userData.corazon.position.y = g.userData.corazon.userData.y0 + Math.sin(t * 1.8) * 0.16; }
  if (g.userData.cerebro) { g.userData.cerebro.rotation.z = Math.sin(t * 1.4) * 0.06; g.userData.cerebro.position.y = 8.6 + Math.sin(t * 1.7) * 0.18; }
  if (g.userData.basura) g.userData.basura.forEach(b => { b.position.y = b.userData.y0 + Math.sin(t * 1.6 + b.userData.fase) * 0.16; b.rotation.y += 0.005; });
  if (g.userData.medusa) { g.userData.medusa.position.y = 8.2 + Math.sin(t * 1.5) * 0.4; g.userData.medusa.scale.setScalar(1 + Math.sin(t * 2.6) * 0.06); }
  if (g.userData.tentaculos) g.userData.tentaculos.forEach(ten => { ten.rotation.z = Math.sin(t * 2.2 + ten.userData.fase) * 0.22; });
});
const PLANOS = [
  { p0: [2, 7.5, 12], p1: [0, 7.1, 10], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [-5, 7, 10], p1: [-6, 6.6, 8], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
  { p0: [4, 6.5, 9], p1: [5, 6.1, 7], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [0, 8, 9], p1: [0, 7.6, 6.5], l0: [0, 6.0, -16], l1: [0, 6.0, -16] },
  { p0: [-4, 7, 9], p1: [-3, 6.6, 6.5], l0: [0, 5.6, -16], l1: [0, 5.6, -16] },
  { p0: [4.5, 7.5, 7], p1: [3.8, 7.1, 4.5], l0: [0, 6.0, -16], l1: [0, 6.0, -16] },
  { p0: [-3, 7, 10], p1: [-2, 6.6, 7.5], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
  { p0: [0, 10.5, 24], p1: [0, 9.9, 21], l0: [0, 5.6, -16], l1: [0, 5.6, -16] },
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
