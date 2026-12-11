// lote 6 tanda 60 n.º 4 · islas4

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

// ISLAS · SISTEMA: isla de los Faisanes, condominio España-Francia (flechas de turno + contadores)
scene.fog = new THREE.Fog(0xcfe4ee, 70, 300);
FND.cielo(scene, { arriba: '#3f8ad9', medio: '#8fc8e8', abajo: '#ffe9b0', nubes: 22, semilla: 41 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x5a8a5e, ancho: 380, alto: 58, y: 15, z: -100, semilla: 42 });
FND.suelo(scene, { color: 0x2e8ab0, manchas: ['#3fa0c4', '#227494', '#7ec3ee'], radio: 95, x: 0, z: -28, y: -0.2, rep: 12, semilla: 43 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(44);
bola(entorno, 3.2, 0xffd23f, 26, 22, -58); const halo = bola(entorno, 5.2, 0xffe98a, 26, 22, -59); halo.material.transparent = true; halo.material.opacity = 0.3;
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 14, 26), entre(rngE, -66, -38), entre(rngE, 1.2, 2.5), entre(rngE, 0.6, 1.4));
// riberas con casas: Irún (izquierda) y Hendaya (derecha)
for (const lado of [-1, 1]) {
  const rib = cil(entorno, 15, 17, 1.5, 0x6e9a52, lado * 21, 0.3, -22, 24); rib.scale.z = 0.75;
  for (let i = 0; i < 7; i++) { const hx = lado * (15 + (i % 4) * 3.4), hz = -27 + Math.floor(i / 4) * 6 + entre(rngE, -1, 1);
    caja(entorno, 2.6, 2.2 + (i % 3) * 0.5, 2.4, [0xf2e3c2, 0xf6d8b8, 0xe8f0f6][i % 3], hx, 2.0, hz);
    const tj = cono(entorno, 2.2, 1.3, lado < 0 ? 0xb0503a : 0x4a6a8a, hx, 3.9 + (i % 3) * 0.5, hz, 4); tj.rotation.y = Math.PI / 4; tj.scale.z = 0.8;
    caja(entorno, 0.55, 0.75, 0.1, 0xffe9a0, hx - 0.6, 2.2, hz + 1.25); caja(entorno, 0.55, 0.75, 0.1, 0xffe9a0, hx + 0.6, 2.2, hz + 1.25); }
  for (let i = 0; i < 5; i++) { const p = FND.prop('arbol', { h: entre(rngE, 4.5, 6.5), semilla: lado * 10 + i }); p.position.set(lado * entre(rngE, 13, 27), 1.0, entre(rngE, -30, -15)); entorno.add(p); }
}
// la isla central alargada con árboles y piedra conmemorativa
const isla = cil(entorno, 8.6, 9.6, 1.7, 0x7aa854, 0, 0.55, -16, 28); isla.scale.z = 0.52;
const arena = cil(entorno, 9.3, 10.2, 0.7, 0xe8d8a8, 0, 0.05, -16, 28); arena.scale.z = 0.54;
for (const [tx, tz, th] of [[-5.5, -18, 5.5], [-3, -14.5, 4.5], [3.4, -18.5, 6], [5.8, -15, 4.8], [0.5, -19.5, 5], [-6.8, -15.5, 4]]) { const p = FND.prop('arbol', { h: th, semilla: tx * 7 }); p.position.set(tx, 1.35, tz); entorno.add(p); }
for (let i = 0; i < 12; i++) { const p = FND.prop(i % 2 ? 'arbusto' : 'flor', i % 2 ? { r: 0.8 } : { color: 0xe77fb1 }); p.position.set(entre(rngE, -7.5, 7.5), 1.4, -16 + entre(rngE, -3, 3)); entorno.add(p); }
const piedra = caja(entorno, 1.1, 2.3, 0.7, 0xb8bcc2, 0, 2.5, -15.2); piedra.rotation.z = 0.03;
caja(entorno, 1.5, 0.35, 1.0, 0x8a939c, 0, 1.5, -15.2);
const espumas = [];
for (let i = 0; i < 22; i++) { const e = bola(entorno, entre(rngE, 0.5, 1.2), i % 3 ? 0xbfe3f2 : 0xffffff, entre(rngE, -24, 24), 0.05, entre(rngE, -30, -6)); e.scale.set(1.8, 0.15, 0.65); e.userData.fase = rngE() * 6.28; espumas.push(e); }
reg(t => { espumas.forEach(e => { e.position.y = 0.05 + Math.sin(t * 1.6 + e.userData.fase) * 0.06; e.scale.x = 1.8 + Math.sin(t * 1.2 + e.userData.fase) * 0.3; }); });
const aves = [];
for (let i = 0; i < 5; i++) { const g = new THREE.Group(); const col = [0xffffff, 0xf2c53d, 0x7ec3ee][i % 3];
  const cu = bola(g, 0.32, col, 0, 0, 0); cu.scale.set(1.4, 0.75, 0.7); bola(g, 0.22, col, 0.48, 0.16, 0); cono(g, 0.1, 0.38, 0xf2a03d, 0.82, 0.13, 0).rotation.z = -Math.PI / 2;
  const a1 = caja(g, 0.5, 0.07, 1.1, col, -0.05, 0.14, 0.72); const a2 = caja(g, 0.5, 0.07, 1.1, col, -0.05, 0.14, -0.72);
  g.userData = { a1, a2, fase: i * 1.4, r: 11 + i * 2, h: 10.5 + i, vel: 0.15 + i * 0.02 }; scene.add(g); aves.push(g); }
reg(t => { aves.forEach(g => { const u = g.userData; const a = t * u.vel + u.fase; g.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 1.3 + u.fase) * 0.5, -17 + Math.sin(a) * u.r * 0.42); g.rotation.y = -a; const f = Math.sin(t * 9 + u.fase * 3) * 0.65; u.a1.rotation.x = f; u.a2.rotation.x = -f; }); });
FND.particulas(scene, { n: 50, color: 0xfff2b0, size: 0.38, centro: [0, 7, -15], dims: [38, 13, 20], vel: 0.3, opacidad: 0.45, semilla: 45 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#2e4a26', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 8 });
// banderas que se turnan sobre la isla
function bandera(colores, x) {
  const g = new THREE.Group(); g.position.set(x, 1.4, -13.6); scene.add(g);
  cil(g, 0.07, 0.09, 5.6, 0x8a939c, 0, 2.8, 0, 8); bolaBasica(g, 0.16, 0xffd23f, 0, 5.7, 0);
  const tela = new THREE.Group(); tela.position.set(0.08, 4.85, 0); g.add(tela);
  colores.forEach((c, i) => { const f = caja(tela, 2.3, 1.35 / colores.length, 0.06, c, 1.18, 0.55 - i * (1.35 / colores.length), 0); f.userData.i = i; });
  g.userData.tela = tela; return g;
}
const bandES = bandera([0xd2483d, 0xffd23f, 0xffd23f, 0xd2483d], -2.6);
const bandFR = bandera([0x2c4a96], 2.6);
{ const t = bandFR.userData.tela; caja(t, 0.76, 1.35, 0.07, 0xffffff, 1.18, 0.22, 0.01); caja(t, 0.76, 1.35, 0.07, 0xd2483d, 1.94, 0.22, 0.01); }
reg((t, b) => { const turnoES = [1, 1, 0, 0, 1, 0, 1, 1][b];
  bandES.position.y = 1.4 + (turnoES ? 0.9 : 0) + Math.sin(t * 1.5) * 0.05;
  bandFR.position.y = 1.4 + (turnoES ? 0 : 0.9) + Math.cos(t * 1.5) * 0.05;
  bandES.userData.tela.rotation.y = Math.sin(t * 2.4) * 0.16; bandFR.userData.tela.rotation.y = Math.sin(t * 2.4 + 1.5) * 0.16; });
presentador({ piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', ropa: '#2e8ab0', acento: '#ffd23f', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'feliz', 'normal', 'preocupada', 'feliz', 'feliz']);
flechaArco(0, 6.2, -12.6, 6.4, 2.55, 1.4, 3, 0.1, 0xd2483d);
flechaArco(0, 6.2, -12.6, 6.4, 1.15, 0.2, 4, 0.4, 0x2c4a96);
flechaArco(0, 6.2, -12.6, 6.4, -0.05, -1.2, 5, 0.7, 0xd2483d);
flechaArco(0, 6.2, -12.6, 6.4, -1.45, -2.55, 7, 0.25, 0x2c4a96);
flechaArco(0, 6.2, -12.6, 6.4, 2.8, 3.65, 7, 0.55, 0xf2a03d);
crearBeats([
  g => { textoAt(g, '6 MESES\nESPAÑA · FRANCIA', 0, 11.6, 0.6, 9.2, '#ffffff', 230); etiqueta(g, 'ISLA FAISANES', 0.7, 2.6, 3.2, 5.4); },
  g => { textoAt(g, '200 METROS', 0, 11.4, 0.6, 8.8, '#ffd23f', 280); etiqueta(g, 'RÍO BIDASOA', -2.6, 4.4, 2, 4.84); guia(g, -3.2, 4.2, 2, -1.5, 1.6, 2);
    etiqueta(g, 'IRÚN', -2.6, 7.6, -4, 4.4); etiqueta(g, 'HENDAYA', 2.8, 7.6, -4, 5.2); },
  g => { const perg = caja(g, 4.6, 3.2, 0.14, 0xf7ecc8, 1.4, 6.4, 2.2); perg.rotation.z = -0.04;
    cil(g, 0.22, 0.22, 3.3, 0xd8c49a, -0.9, 6.4, 2.25, 10); cil(g, 0.22, 0.22, 3.3, 0xd8c49a, 3.7, 6.4, 2.25, 10);
    for (let i = 0; i < 4; i++) caja(g, 3.4 - i * 0.4, 0.16, 0.05, 0x8a6a44, 1.4, 7.3 - i * 0.55, 2.32);
    bola(g, 0.42, 0xd2483d, 2.9, 5.25, 2.35).scale.z = 0.4;
    textoAt(g, '1659', 0, 11.3, 0.6, 7.6, '#ffd23f', 320); etiqueta(g, 'TRATADO 1659', 0.7, 2.7, 2.4, 5.28); },
  g => { textoAt(g, '¡A TURNOS!', 0, 11.4, 0.6, 8.8, '#7fe7a0', 280);
    const coche = new THREE.Group(); coche.position.set(2.0, 0.4, 4.6); coche.rotation.y = 0.25; g.add(coche); g.userData.coche = coche;
    caja(coche, 3.8, 0.95, 1.9, 0xf2a03d, 0, 0.95, 0); caja(coche, 2.0, 0.85, 1.7, 0xd2483d, -0.15, 1.8, 0); caja(coche, 1.6, 0.6, 1.74, 0xbfe3f2, -0.15, 1.82, 0);
    for (const [wx, wz] of [[-1.3, 0.95], [1.3, 0.95], [-1.3, -0.95], [1.3, -0.95]]) { const r = cil(coche, 0.5, 0.5, 0.26, 0x2e2a26, wx, 0.5, wz, 14); r.rotation.x = Math.PI / 2; }
    etiqueta(g, 'COCHE FAMILIAR', 0.7, 3.6, 3.6, 5.4); },
  g => { const cal1 = caja(g, 3.6, 3.0, 0.16, 0xffffff, -1.6, 6.6, 2.4); caja(g, 3.6, 0.8, 0.18, 0xd2483d, -1.6, 7.7, 2.42);
    const cal2 = caja(g, 3.6, 3.0, 0.16, 0xffffff, 3.0, 6.6, 2.4); caja(g, 3.6, 0.8, 0.18, 0x2c4a96, 3.0, 7.7, 2.42);
    textoAt(g, 'FEB–JUL', -1.6, 6.4, 2.6, 3.2, '#37424e', 200); textoAt(g, 'AGO–ENE', 3.0, 6.4, 2.6, 3.2, '#37424e', 200);
    textoAt(g, 'ESPAÑA', -1.6, 9.9, 2.2, 4.2, '#ffd23f', 230); textoAt(g, 'FRANCIA', 3.0, 9.9, 2.2, 4.2, '#7ec3ee', 230);
    etiqueta(g, 'EL TESTIGO', 0.7, 2.8, 2.6, 5.18); },
  g => { for (let i = 0; i < 9; i++) { const p = FND.prop('cerca', { n: 3 }); p.position.set(-6.4 + i * 1.6, 1.35, 3.0); p.scale.setScalar(0.9); g.add(p); }
    const cart = FND.prop('cartel', { texto: 'CERRADA', semilla: 47, ancho: 6.4, alto: 1.5, h: 2.2 }); cart.scale.setScalar(0.85); cart.position.set(0, 1.2, 4.2); g.add(cart);
    textoAt(g, '0 VECINOS', 0, 11.3, 0.6, 8.6, '#ff8a5c', 300); },
  g => { textoAt(g, '+350 AÑOS', 0, 11.4, 0.6, 8.8, '#7fe7a0', 300); etiqueta(g, 'EL MÁS ANTIGUO', 0.7, 8.7, 1, 5.4); guia(g, 0, 8.4, 1, 0, 4.2, 1.4);
    for (let i = 0; i < 10; i++) bolaBasica(g, 0.14, 0xffd23f, Math.cos(i * 0.63) * 3.6, 5.6 + Math.sin(i * 0.63) * 1.8, 1.6, 0.9); },
  g => { textoAt(g, '¿UNA ISLA QUE\nAPARECIÓ DEL MAR?', 0, 11.2, 0.6, 9.0, '#7fe7ff', 230);
    const nueva = cil(g, 2.6, 3.4, 1.6, 0x8a7a5a, 3.8, 0.6, 3.2, 18); nueva.scale.z = 0.7; g.userData.nueva = nueva;
    const humo = bola(g, 0.9, 0xe8eef2, 3.8, 2.6, 3.2); humo.material.transparent = true; humo.material.opacity = 0.75; g.userData.humo = humo; },
], [[0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16], [0, 0, -16]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.coche) { g.userData.coche.position.x = Math.sin(t * 0.9) * 1.6; g.userData.coche.rotation.y = 0.25 + Math.cos(t * 0.9) * 0.3; }
  if (g.userData.nueva) g.userData.nueva.position.y = 0.6 + Math.sin(t * 1.4) * 0.22;
  if (g.userData.humo) { g.userData.humo.position.y = 2.6 + Math.sin(t * 1.1) * 0.3; const s = 1 + Math.sin(t * 2) * 0.15; g.userData.humo.scale.set(s, s, s); } });
const PLANOS = [
  { p0: [0, 7.6, 10], p1: [0, 7.1, 7], l0: [0, 4.6, -16], l1: [0, 4.6, -16] },
  { p0: [-4.5, 6.4, 6], p1: [-5, 6, 3.5], l0: [-0.5, 3.8, -16], l1: [-0.5, 3.8, -16] },
  { p0: [4, 6.8, 6], p1: [4.5, 6.4, 3.5], l0: [0, 4.2, -16], l1: [0, 4.2, -16] },
  { p0: [0, 8.6, 11], p1: [0, 8.1, 8], l0: [0, 4.8, -16], l1: [0, 4.8, -16] },
  { p0: [-3.5, 6.2, 7], p1: [-3, 5.8, 4.5], l0: [0.3, 4.2, -16], l1: [0.3, 4.2, -16] },
  { p0: [3.5, 5.8, 7], p1: [3, 5.4, 4.5], l0: [0, 3.8, -16], l1: [0, 3.8, -16] },
  { p0: [0, 8.2, 12], p1: [0, 7.7, 9], l0: [0, 4.8, -16], l1: [0, 4.8, -16] },
  { p0: [0, 7.6, 10], p1: [0, 7.1, 7], l0: [0, 4.6, -16], l1: [0, 4.6, -16] },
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
