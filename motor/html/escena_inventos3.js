// ================= TANDA 60 N.º 3 · estilos aprobados (muestras 2026-12-09) =================
// ADN: ESCENARIO fases+medidor · SISTEMA ciclo eslabón a eslabón · TÉCNICO disección
// con etiqueta y guía · MOTION tipografía cinética. Movimiento continuo, sin lageeos.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cajaB(padre, w, h, d, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), BASICO(color, { transparent: op < 1, opacity: op }));
  m.position.set(x, y, z); padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bolaB(padre, r, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), BASICO(color, { transparent: op < 1, opacity: op }));
  m.position.set(x, y, z); padre.add(m); return m;
}
function cono(padre, r, h, color, x, y, z, seg = 12) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function anillo(padre, r, tube, color, x, y, z, arco = Math.PI * 2) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 32, arco), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// texto gigante motion-graphics (patrón muestra_silencio)
function planoTexto(txt, w, { size = 200, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n');
  const cw = 1024;
  let fs = size;
  const mc = lienzo(8, 8).getContext('2d');
  mc.font = '900 ' + fs + 'px Arial, sans-serif';
  let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
  if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max);
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 34); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    const y = 18 + lh * (i + 0.5);
    if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.9)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); }
    x.fillStyle = color; x.fillText(ln, cw / 2, y);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
const popK = (k, d = 0, dur = 0.35) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.35) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.16 * Math.sin(p * Math.PI))); };
// registro de animación continua: cada builder deja su movimiento aquí
const ANIM = [];
const TEXTOS_BEAT = [];
function tagBeat(g, m) { if (g && g.userData && g.userData.esBeat) TEXTOS_BEAT.push({ m, idx: g.userData.indice }); }
let _fase = 0;
const faseNueva = () => (_fase += 1.37);
// cartel cinético: entra con pop, flota suave, nunca congelado
function cartelEn(g, txt, x, y, z, w = 8, bg = '#f2a03d', color = '#101820', size = 170) {
  x *= 0.82; if (y > 9.8) y = 9.8 + (y - 9.8) * 0.38;
  const m = planoTexto(txt, w * 0.78, { size, color, bg, trazo: false });
  m.position.set(x, y, z); g.add(m); tagBeat(g, m);
  const f = faseNueva();
  ANIM.push((t, b, k) => { m.scale.setScalar(popS(k, 0.05, 0.4)); m.position.y = y + Math.sin(t * 1.6 + f) * 0.09; m.rotation.z = Math.sin(t * 1.1 + f) * 0.012; });
  return m;
}
function textoEn(g, txt, x, y, z, w = 6, color = '#ffffff', size = 240) {
  x *= 0.88; if (y > 10.2) y = 10.2 + (y - 10.2) * 0.45;
  const m = planoTexto(txt, w * 0.86, { size, color });
  m.position.set(x, y, z); g.add(m); tagBeat(g, m);
  const f = faseNueva();
  ANIM.push((t, b, k) => { m.scale.setScalar(popS(k, 0.12, 0.4)); m.position.y = y + Math.sin(t * 1.8 + f) * 0.1; });
  return m;
}
// etiqueta técnica (cartel FND) + línea guía hasta la pieza
function etiqueta(padre, texto, x, y, z, ancho = 6.5, alto = 1.4) {
  x *= 0.85; if (y > 10) y = 10 + (y - 10) * 0.4;
  const c = FND.prop('cartel', { texto, ancho: ancho * 0.8, alto, h: 0.7, semilla: 40 + texto.length * 3 });
  c.position.set(x, y, z); padre.add(c);
  const f = faseNueva();
  ANIM.push((t, b, k) => { c.scale.setScalar(popS(k, 0.08, 0.4)); c.rotation.z = Math.sin(t * 1.4 + f) * 0.015; });
  return c;
}
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const L = Math.hypot(dx, dy, dz) || 0.001;
  const m = cil(padre, 0.05, 0.05, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L));
  const punto = bolaB(padre, 0.16, color, x2, y2, z2);
  const f = faseNueva();
  ANIM.push(t => { const s = 1 + Math.sin(t * 5 + f) * 0.35; punto.scale.setScalar(s); });
  return m;
}
// flechas de flujo acumulativas (patrón muestra_estanque): aparecen en su beat y se quedan
const flechas = [];
function flechaArco(x, y, z, R, a0, a1, idx, off = 0, color = 0xf2762e) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.15, 8, 30, Math.abs(a1 - a0)), TOON(color));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.42, 1.05, color, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 + (a1 < a0 ? Math.PI : 0);
  const esfera = bolaB(g, 0.3, 0xffd23f, 0, 0, 0.15);
  g.userData = { tipo: 'arco', esfera, R, a0, a1, idx, off };
  flechas.push(g); return g;
}
function flechaRecta(x1, y1, x2, y2, z, idx, off = 0, color = 0xf2762e) {
  const g = new THREE.Group(); scene.add(g);
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy);
  const cuerpo = cil(g, 0.13, 0.13, L * 0.82, color, x1 + dx * 0.41, y1 + dy * 0.41, z, 8);
  cuerpo.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
  const punta = cono(g, 0.4, 1.0, color, x2 - dx / L * 0.3, y2 - dy / L * 0.3, z);
  punta.rotation.z = Math.atan2(dy, dx) - Math.PI / 2;
  const esfera = bolaB(g, 0.28, 0xffd23f, x1, y1, z + 0.15);
  g.userData = { tipo: 'recta', esfera, x1, y1, x2, y2, z, idx, off };
  flechas.push(g); return g;
}
// MEDIDOR visible de fases (patrón muestra_arena)
let MED = null;
function medidorEn(labels, niveles, x, z, titulo, colorBarra = 0xd2483d) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  caja(g, 1.5, 5.6, 0.12, 0xf7f1de, 0, 2.8, -0.18);
  caja(g, 0.2, 5.8, 0.2, 0x7a5230, -0.85, 2.9, 0);
  caja(g, 0.2, 5.8, 0.2, 0x7a5230, 0.85, 2.9, 0);
  const barra = cajaB(g, 0.8, 1, 0.3, colorBarra, 0, 0.5, 0);
  caja(g, 1.7, 0.5, 0.3, 0xf2a03d, 0, 5.75, 0);
  const tit = planoTexto(titulo, 3.4, { size: 200, color: '#ffffff' });
  tit.position.set(0, 6.7, 0.2); g.add(tit);
  labels.forEach((txt, i) => {
    const hy = 0.7 + i * (4.4 / Math.max(1, labels.length - 1));
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.6, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.44); c.position.set(2.0, hy - 0.55, 0); g.add(c);
    caja(g, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
  MED = { barra, niveles };
  return g;
}
// medidor de aguja (velocímetro) y barra de contador
function gaugeEn(g, x, y, z, r, frac, color, txt) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr); tagBeat(g, gr);
  const fondo = cil(gr, r, r, 0.25, 0xf7f1de, 0, 0, -0.1, 28); fondo.rotation.x = Math.PI / 2;
  const arco = anillo(gr, r * 0.82, r * 0.09, color, 0, 0, 0.08, Math.PI); arco.rotation.z = 0;
  for (let i = 0; i <= 6; i++) {
    const a = Math.PI - i * Math.PI / 6;
    caja(gr, 0.09, r * 0.22, 0.1, 0x37424e, Math.cos(a) * r * 0.66, Math.sin(a) * r * 0.66, 0.1).rotation.z = a - Math.PI / 2;
  }
  const aguja = new THREE.Group(); aguja.position.set(0, 0, 0.18); gr.add(aguja);
  cajaB(aguja, r * 0.78, 0.11, 0.08, 0xd2483d, r * 0.34, 0, 0);
  bolaB(gr, r * 0.14, 0x37424e, 0, 0, 0.2);
  if (txt) { const t = planoTexto(txt, r * 1.7, { size: 190, color: '#101820', bg: '#ffd23f', trazo: false }); t.position.set(0, -r * 0.52, 0.15); gr.add(t); }
  const f = faseNueva();
  ANIM.push((t, b, k) => {
    const fr = frac * suave(clamp01(k * 1.7)) * (0.97 + Math.sin(t * 7 + f) * 0.03);
    aguja.rotation.z = Math.PI - fr * Math.PI;
    gr.position.y = y + Math.sin(t * 1.5 + f) * 0.07;
  });
  return gr;
}
function barraEn(g, x, y, z, w, frac, color, txt) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr); tagBeat(g, gr);
  caja(gr, w, 0.62, 0.25, 0x2c343c, 0, 0, -0.05);
  const fill = cajaB(gr, w - 0.16, 0.44, 0.3, color, 0, 0, 0.05);
  for (let i = 1; i < 5; i++) caja(gr, 0.07, 0.62, 0.3, 0xf7f1de, -w / 2 + i * w / 5, 0, 0.06);
  if (txt) { const t = planoTexto(txt, w * 0.92, { size: 200, color: '#ffffff' }); t.position.set(0, 0.85, 0.1); gr.add(t); }
  ANIM.push((t, b, k) => {
    const fr = Math.max(0.02, frac * suave(clamp01(k * 1.7)));
    fill.scale.x = fr; fill.position.x = -(w - 0.16) / 2 + (w - 0.16) * fr / 2;
  });
  return gr;
}
function nodoEn(g, x, y, z, r, color, txt) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  bola(gr, r, color, 0, 0, 0);
  const an = anillo(gr, r * 1.35, 0.07, 0xffd23f, 0, 0, 0.1);
  if (txt) { const t = planoTexto(txt, r * 5.2, { size: 240, color: '#ffffff' }); t.position.set(0, -r - 0.62, 0.2); gr.add(t); }
  const f = faseNueva();
  ANIM.push(t => {
    const s = 1 + Math.sin(t * 2.6 + f) * 0.07; gr.scale.setScalar(s);
    an.rotation.z = t * 0.9 + f; gr.position.y = y + Math.sin(t * 1.7 + f) * 0.08;
  });
  return gr;
}
// flujo de esferas entre dos puntos (agua, datos, energía…)
function flujoEn(g, x1, y1, x2, y2, z, n = 5, color = 0x7ec3ee, r = 0.17, vel = 0.35) {
  const esferas = [];
  for (let i = 0; i < n; i++) esferas.push(bolaB(g, r, color, x1, y1, z, 0.9));
  const f = faseNueva();
  ANIM.push(t => esferas.forEach((e, i) => {
    const fr = (t * vel + i / n + f * 0.01) % 1;
    e.position.set(x1 + (x2 - x1) * fr, y1 + (y2 - y1) * fr + Math.sin(fr * 9 + f) * 0.08, z);
    e.scale.setScalar(0.7 + Math.sin(fr * Math.PI) * 0.5);
  }));
  return esferas;
}
function gotasEn(g, x, y, z, n = 7, color = 0x7ec3ee, alto = 3, ancho = 1.6) {
  const rng = rngSemilla(300 + n * 7 + Math.floor(x * 10));
  const gotas = [];
  for (let i = 0; i < n; i++) {
    const d = bolaB(g, 0.1 + rng() * 0.07, color, x + (rng() - 0.5) * ancho, y, z + (rng() - 0.5) * 0.6, 0.85);
    d.scale.y = 1.6; d.userData = { off: rng(), bx: d.position.x }; gotas.push(d);
  }
  ANIM.push(t => gotas.forEach(d => {
    const fr = (t * 0.55 + d.userData.off) % 1;
    d.position.y = y - fr * alto; d.position.x = d.userData.bx + Math.sin(t * 3 + d.userData.off * 9) * 0.05;
  }));
  return gotas;
}
function burbujasEn(g, x, y, z, n = 8, color = 0xbfe3f2, alto = 2.6, ancho = 1.8) {
  const rng = rngSemilla(400 + n * 11 + Math.floor(z * 10));
  const bs = [];
  for (let i = 0; i < n; i++) {
    const d = bolaB(g, 0.09 + rng() * 0.12, color, x + (rng() - 0.5) * ancho, y, z + (rng() - 0.5) * 0.7, 0.55);
    d.userData = { off: rng(), bx: d.position.x }; bs.push(d);
  }
  ANIM.push(t => bs.forEach(d => {
    const fr = (t * 0.4 + d.userData.off) % 1;
    d.position.y = y + fr * alto; d.position.x = d.userData.bx + Math.sin(t * 2.4 + d.userData.off * 12) * 0.14;
    d.scale.setScalar(0.7 + fr * 0.6);
  }));
  return bs;
}
// ---------- constructores temáticos (detalle + movimiento propio) ----------
function arbolEn(g, x, z, h = 6, semilla = 5, frutos = null) {
  const p = FND.prop('arbol', { h, semilla, ...(frutos ? { frutos } : {}) });
  p.position.set(x, 0, z); g.add(p);
  const f = faseNueva();
  ANIM.push(t => { p.rotation.z = Math.sin(t * 1.1 + f) * 0.02; });
  return p;
}
function pinoEn(g, x, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s); g.add(gr);
  cil(gr, 0.22, 0.34, 1.6, 0x6e4525, 0, 0.8, 0, 8);
  cono(gr, 1.7, 2.6, 0x2e6b3e, 0, 2.6, 0, 10);
  cono(gr, 1.3, 2.2, 0x35784a, 0, 4.1, 0, 10);
  cono(gr, 0.85, 1.8, 0x3f8a54, 0, 5.5, 0, 10);
  bola(gr, 0.3, 0xffffff, 0, 6.35, 0).scale.y = 0.5;
  FND.sombra(gr, { r: 1.6, op: 0.3 });
  const f = faseNueva();
  ANIM.push(t => { gr.rotation.z = Math.sin(t * 1.2 + f) * 0.025; });
  return gr;
}
function poblar(g, lista) {
  for (const [tipo, opts, px, pz, s = 1, ry = 0] of lista) {
    const p = FND.prop(tipo, opts); p.position.set(px, 0, pz);
    p.scale.setScalar(s); p.rotation.y = ry; g.add(p);
  }
}
function solEn(g, x, y, z, r = 3, color = 0xffd23f) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  bolaB(gr, r, color, 0, 0, 0);
  const halo = bolaB(gr, r * 1.55, 0xffe98a, 0, 0, -0.4, 0.32);
  const rayos = new THREE.Group(); gr.add(rayos);
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const rayo = cajaB(rayos, r * 0.16, r * 0.55, 0.1, color, Math.cos(a) * r * 1.45, Math.sin(a) * r * 1.45, -0.2, 0.8);
    rayo.rotation.z = a - Math.PI / 2;
  }
  ANIM.push(t => { rayos.rotation.z = t * 0.25; halo.scale.setScalar(1 + Math.sin(t * 2) * 0.06); });
  return gr;
}
function lunaEn(g, x, y, z, r = 2.2, fondo = 0x2c3a54) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  bolaB(gr, r, 0xf2ecd8, 0, 0, 0);
  bolaB(gr, r * 0.9, fondo, r * 0.45, r * 0.18, 0.35);
  bolaB(gr, r * 1.6, 0xdfe9f2, 0, 0, -0.5, 0.18);
  ANIM.push(t => { gr.position.y = y + Math.sin(t * 0.7) * 0.25; });
  return gr;
}
function montanaEn(g, x, z, s = 1, color = 0x6a7a8a) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s); g.add(gr);
  cono(gr, 4.5, 7, color, 0, 3.5, 0, 7);
  cono(gr, 2.6, 4.4, 0x7a8a9a, 3.2, 2.2, -0.8, 7);
  cono(gr, 1.7, 2.6, 0xffffff, 0, 5.9, 0, 7);
  return gr;
}
function casaEn(g, x, z, s = 1, color = 0xf2e3c2, techo = 0xb5503c, ry = 0) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s); gr.rotation.y = ry; g.add(gr);
  caja(gr, 3.4, 2.6, 3, color, 0, 1.3, 0);
  const tej = cono(gr, 2.9, 1.9, techo, 0, 3.55, 0, 4); tej.rotation.y = Math.PI / 4; tej.scale.z = 0.85;
  caja(gr, 0.85, 1.6, 0.14, 0x6e4525, 0.6, 0.8, 1.55);
  cajaB(gr, 0.85, 0.85, 0.12, 0xffe9a8, -0.9, 1.6, 1.55);
  caja(gr, 0.5, 1.1, 0.5, 0x9a8a7a, 1.1, 3.9, -0.6);
  FND.sombra(gr, { r: 2.6, op: 0.3 });
  const humos = [];
  for (let i = 0; i < 4; i++) humos.push(bolaB(gr, 0.28, 0xffffff, 1.1, 4.6, -0.6, 0.5));
  const f = faseNueva();
  ANIM.push(t => humos.forEach((h, i) => {
    const fr = (t * 0.3 + i / 4 + f * 0.01) % 1;
    h.position.set(1.1 + fr * 1.1, 4.6 + fr * 1.8, -0.6);
    h.scale.setScalar(0.6 + fr * 1.3); h.material.opacity = 0.5 * (1 - fr);
  }));
  return gr;
}
function torreEn(g, x, z, s = 1, color = 0xcbb27f) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s); g.add(gr);
  cil(gr, 1.15, 1.45, 6.4, color, 0, 3.2, 0, 12);
  cil(gr, 1.5, 1.5, 0.55, 0xa8905a, 0, 6.6, 0, 12);
  for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; caja(gr, 0.42, 0.7, 0.42, color, Math.cos(a) * 1.3, 7.2, Math.sin(a) * 1.3); }
  const tej = cono(gr, 1.45, 1.9, 0xb5503c, 0, 8.3, 0, 12);
  cajaB(gr, 0.55, 0.9, 0.12, 0xffe9a8, 0, 4.6, 1.32);
  caja(gr, 0.8, 1.5, 0.14, 0x6e4525, 0, 0.75, 1.42);
  const band = cajaB(gr, 1.15, 0.55, 0.06, 0xd2483d, 0.62, 9.35, 0);
  cil(gr, 0.05, 0.05, 1.3, 0x37424e, 0, 9.35, 0, 6);
  FND.sombra(gr, { r: 2, op: 0.3 });
  const f = faseNueva();
  ANIM.push(t => { band.rotation.y = Math.sin(t * 3 + f) * 0.45; band.scale.x = 1 + Math.sin(t * 5 + f) * 0.08; });
  return gr;
}
function palacioEn(g, x, z, s = 1, color = 0xf2c9a0, ry = 0) {
  const gr = new THREE.Group(); gr.position.set(x, 0, z); gr.scale.setScalar(s); gr.rotation.y = ry; g.add(gr);
  caja(gr, 3.6, 5.6, 3, color, 0, 2.8, 0);
  caja(gr, 3.9, 0.4, 3.3, 0xb5503c, 0, 5.8, 0);
  const tej = cono(gr, 2.7, 1.3, 0x9a4a34, 0, 6.6, 0, 4); tej.rotation.y = Math.PI / 4; tej.scale.z = 0.8;
  for (let piso = 0; piso < 3; piso++) for (let i = -1; i <= 1; i++) {
    caja(gr, 0.62, 1.15, 0.12, 0x2c4a5e, i * 1.15, 1.5 + piso * 1.7, 1.55);
    const arco = cil(gr, 0.31, 0.31, 0.12, 0x2c4a5e, i * 1.15, 2.08 + piso * 1.7, 1.55, 10); arco.rotation.x = Math.PI / 2;
    caja(gr, 0.8, 0.12, 0.2, 0xf7f1de, i * 1.15, 0.9 + piso * 1.7, 1.58);
  }
  caja(gr, 1.0, 1.7, 0.14, 0x4a3220, 0, 0.85, 1.55);
  const flor = FND.prop('flor', { color: 0xe88bb0 }); flor.position.set(-1.15, 3.1, 1.7); flor.scale.setScalar(0.8); gr.add(flor);
  return gr;
}
// acueducto / puente de arcos con canal y agua fluyendo
function puenteArcosEn(g, x, y, z, n = 5, anchoArco = 3.2, alto = 5, color = 0xd9c184) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  const total = n * anchoArco;
  for (let i = 0; i <= n; i++) {
    caja(gr, 0.95, alto, 1.7, color, -total / 2 + i * anchoArco, alto / 2, 0);
    caja(gr, 1.25, 0.5, 1.95, 0xc4ab6d, -total / 2 + i * anchoArco, 0.25, 0);
    caja(gr, 1.15, 0.4, 1.9, 0xc4ab6d, -total / 2 + i * anchoArco, alto - 0.2, 0);
  }
  for (let i = 0; i < n; i++) {
    const cx = -total / 2 + (i + 0.5) * anchoArco;
    const arco = anillo(gr, anchoArco * 0.36, 0.34, color, cx, alto - anchoArco * 0.36, 0, Math.PI);
    caja(gr, anchoArco, alto * 0.2, 1.6, color, cx, alto - alto * 0.1 + 0.05, 0);
    const arco2 = anillo(gr, anchoArco * 0.36, 0.2, 0xbfa96e, cx, alto - anchoArco * 0.36, 0.85, Math.PI);
  }
  caja(gr, total + 1.4, 0.55, 2.1, 0xcbb27f, 0, alto + 0.28, 0);
  cajaB(gr, total + 1.2, 0.22, 1.25, 0x3d8bd9, 0, alto + 0.62, 0);
  caja(gr, total + 1.4, 0.5, 0.3, 0xbfa96e, 0, alto + 0.75, 0.95);
  caja(gr, total + 1.4, 0.5, 0.3, 0xbfa96e, 0, alto + 0.75, -0.95);
  flujoEn(gr, -total / 2, alto + 0.78, total / 2, alto + 0.78, 0, 9, 0xbfe3f2, 0.16, 0.16);
  return gr;
}
function rioEn(g, x, y, z, w = 40, d = 6, color = 0x3d8bd9) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  caja(gr, w, 0.22, d, color, 0, 0, 0);
  cajaB(gr, w, 0.1, d * 0.45, 0x7ec3ee, 0, 0.13, -d * 0.18, 0.75);
  const olas = [];
  const rng = rngSemilla(500 + Math.floor(w));
  for (let i = 0; i < 12; i++) {
    const o = anillo(gr, 0.55 + rng() * 0.5, 0.07, 0xbfe3f2, (rng() - 0.5) * w * 0.9, 0.18, (rng() - 0.5) * d * 0.7, Math.PI);
    o.rotation.x = Math.PI / 2; o.material = BASICO(0xbfe3f2, { transparent: true, opacity: 0.8 });
    o.userData = { bx: o.position.x, off: rng() }; olas.push(o);
  }
  ANIM.push(t => olas.forEach(o => {
    o.position.x = o.userData.bx + Math.sin(t * 0.8 + o.userData.off * 9) * 0.9;
    const s = 1 + Math.sin(t * 2 + o.userData.off * 12) * 0.18; o.scale.set(s, s, 1);
  }));
  return gr;
}
function barcoEn(g, x, y, z, s = 1, color = 0xb5503c, gondola = false) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const casco = caja(gr, 4.6, 0.85, 1.5, color, 0, 0.45, 0);
  const proa = cono(gr, 0.75, 1.7, color, 2.9, 0.5, 0, 4); proa.rotation.z = -Math.PI / 2; proa.scale.z = 1.9;
  const popa = cono(gr, 0.7, 1.4, color, -2.75, 0.5, 0, 4); popa.rotation.z = Math.PI / 2; popa.scale.z = 1.9;
  caja(gr, 4.7, 0.22, 1.65, 0xf7f1de, 0, 0.95, 0);
  if (gondola) {
    caja(gr, 1.6, 0.5, 1.1, 0x8a2432, -0.3, 1.25, 0);
    const ferro = cajaB(gr, 0.16, 1.0, 0.5, 0xd8dee6, 3.55, 1.15, 0); ferro.rotation.z = -0.25;
    const remo = cil(gr, 0.06, 0.06, 3.4, 0x7a5230, -2.2, 1.1, 0.9, 6); remo.rotation.z = 0.9; remo.rotation.x = 0.4;
    ANIM.push(t => { remo.rotation.x = 0.4 + Math.sin(t * 1.8) * 0.22; });
  } else {
    cil(gr, 0.09, 0.11, 3.6, 0x7a5230, 0.2, 2.7, 0, 8);
    const velaGeo = new THREE.BufferGeometry();
    velaGeo.setAttribute('position', new THREE.BufferAttribute(new Float32Array([0.35, 4.3, 0, 0.35, 1.3, 0, 2.5, 1.3, 0]), 3));
    velaGeo.computeVertexNormals();
    const vela = new THREE.Mesh(velaGeo, BASICO(0xffffff, { side: THREE.DoubleSide }));
    gr.add(vela);
    const band = cajaB(gr, 0.95, 0.45, 0.05, 0x2ec4b6, 0.72, 4.45, 0);
    ANIM.push(t => { band.rotation.y = Math.sin(t * 4) * 0.5; vela.rotation.y = Math.sin(t * 1.6) * 0.06; });
  }
  const f = faseNueva();
  ANIM.push(t => { gr.position.y = y + Math.sin(t * 1.7 + f) * 0.13; gr.rotation.z = Math.sin(t * 1.3 + f) * 0.035; gr.rotation.x = Math.sin(t * 1.1 + f) * 0.02; });
  return gr;
}
// animal cuadrúpedo cartoon (lobo, ciervo, castor, guepardo…) mirando a +x
function animalEn(g, o = {}) {
  const color = o.color || 0x8a8f98, panza = o.panza || 0xe8e2d4;
  const gr = new THREE.Group(); g.add(gr);
  const cuerpo = bola(gr, 1, color, 0, 1.25, 0); cuerpo.scale.set(1.45, 0.82, 0.72);
  const pan = bola(gr, 0.92, panza, 0.05, 1.02, 0); pan.scale.set(1.3, 0.62, 0.66);
  if (o.manchas) {
    const rng = rngSemilla(o.semilla || 9);
    for (let i = 0; i < 16; i++) {
      const a = rng() * Math.PI * 2, lado = i % 2 ? 1 : -1;
      const m = bola(gr, 0.13 + rng() * 0.1, o.manchas, Math.cos(a) * 1.25, 1.25 + Math.sin(a) * 0.62, lado * 0.68);
      m.scale.z = 0.35;
    }
  }
  const cabeza = new THREE.Group(); cabeza.position.set(1.55, 1.85, 0); gr.add(cabeza);
  bola(cabeza, 0.62, color, 0, 0, 0);
  const hocico = caja(cabeza, 0.75, 0.42, 0.5, panza, 0.62, -0.16, 0);
  bola(cabeza, 0.14, 0x20242a, 1.02, -0.08, 0);
  bola(cabeza, 0.11, 0x14181c, 0.38, 0.18, 0.5);
  bola(cabeza, 0.11, 0x14181c, 0.38, 0.18, -0.5);
  bolaB(cabeza, 0.04, 0xffffff, 0.45, 0.24, 0.56);
  bolaB(cabeza, 0.04, 0xffffff, 0.45, 0.24, -0.56);
  if (o.orejas === 'redonda') { bola(cabeza, 0.24, color, -0.3, 0.55, 0.38); bola(cabeza, 0.24, color, -0.3, 0.55, -0.38); }
  else { cono(cabeza, 0.2, 0.55, color, -0.28, 0.68, 0.34, 8); cono(cabeza, 0.2, 0.55, color, -0.28, 0.68, -0.34, 8);
    cono(cabeza, 0.1, 0.34, 0xe8a7bb, -0.24, 0.66, 0.4, 8); cono(cabeza, 0.1, 0.34, 0xe8a7bb, -0.24, 0.66, -0.4, 8); }
  if (o.cuernos) for (const lado of [1, -1]) {
    const cu = new THREE.Group(); cu.position.set(-0.25, 0.6, lado * 0.3); cabeza.add(cu);
    const tronco = cil(cu, 0.06, 0.09, 1.15, 0xcbb27f, -0.2, 0.5, lado * 0.22, 6); tronco.rotation.z = 0.42; tronco.rotation.x = lado * -0.4;
    for (let i = 0; i < 3; i++) { const punta = cil(cu, 0.04, 0.06, 0.55, 0xcbb27f, -0.42 + i * 0.14, 0.72 + i * 0.2, lado * (0.4 + i * 0.1), 6); punta.rotation.z = -0.5 + i * 0.35; }
  }
  if (o.dientes) { caja(cabeza, 0.34, 0.3, 0.1, 0xffffff, 0.85, -0.48, 0.12); caja(cabeza, 0.34, 0.3, 0.1, 0xffffff, 0.85, -0.48, -0.12); }
  const patas = [];
  for (const [px, pz] of [[0.95, 0.42], [0.95, -0.42], [-0.95, 0.42], [-0.95, -0.42]]) {
    const pata = new THREE.Group(); pata.position.set(px, 0.95, pz); gr.add(pata);
    cil(pata, 0.17, 0.13, 0.95, color, 0, -0.45, 0, 8);
    bola(pata, 0.17, panza, 0.07, -0.92, 0).scale.set(1.25, 0.55, 1);
    patas.push(pata);
  }
  const cola = new THREE.Group(); cola.position.set(-1.42, 1.55, 0); gr.add(cola);
  if (o.cola === 'plana') { const c = caja(cola, 1.15, 0.14, 0.62, 0x5a4632, -0.55, -0.5, 0); c.rotation.z = 0.5; }
  else if (o.cola === 'corta') { bola(cola, 0.3, panza, -0.25, 0.05, 0); }
  else { const c = cil(cola, 0.09, 0.2, 1.35, color, -0.55, 0.18, 0, 8); c.rotation.z = 1.15; bola(cola, 0.2, panza, -1.12, 0.42, 0); }
  FND.sombra(gr, { r: 1.9, op: 0.3, y: 0.05 });
  const f = faseNueva(), vel = o.vel || 3.2, amp = o.amp === undefined ? 0.5 : o.amp;
  ANIM.push(t => {
    patas.forEach((p, i) => { p.rotation.z = Math.sin(t * vel + f + (i % 2) * Math.PI + (i > 1 ? Math.PI : 0)) * amp; });
    cabeza.rotation.z = Math.sin(t * vel * 0.5 + f) * 0.07;
    cabeza.position.y = 1.85 + Math.abs(Math.sin(t * vel + f)) * 0.07;
    cola.rotation.y = Math.sin(t * 3.4 + f) * 0.4;
    gr.position.y = (o.yBase || 0) + Math.abs(Math.sin(t * vel + f)) * (o.salto || 0.05);
  });
  return gr;
}
function aveEn(g, o = {}) {
  const color = o.color || 0xf2762e, alaC = o.ala || 0xd2483d;
  const gr = new THREE.Group(); g.add(gr);
  const cuerpo = bola(gr, 0.95, color, 0, 1.15, 0); cuerpo.scale.set(1.25, 0.9, 0.78);
  const pecho = bola(gr, 0.78, o.pecho || 0xffe9a8, 0.35, 1.0, 0); pecho.scale.set(1.0, 0.78, 0.7);
  const cabeza = new THREE.Group(); cabeza.position.set(1.15, 1.95, 0); gr.add(cabeza);
  bola(cabeza, 0.52, color, 0, 0, 0);
  const pico = cono(cabeza, 0.2, 0.85, o.pico || 0xf2c53d, 0.72, -0.05, 0, 8); pico.rotation.z = -Math.PI / 2;
  bola(cabeza, 0.1, 0x14181c, 0.3, 0.16, 0.42); bola(cabeza, 0.1, 0x14181c, 0.3, 0.16, -0.42);
  if (o.cresta) for (let i = 0; i < 3; i++) { const cr = cono(cabeza, 0.13, 0.7 - i * 0.12, alaC, -0.25 - i * 0.18, 0.62 + i * 0.06, 0, 8); cr.rotation.z = 0.5 + i * 0.3; }
  const alas = [];
  for (const lado of [1, -1]) {
    const ala = new THREE.Group(); ala.position.set(-0.1, 1.45, lado * 0.55); gr.add(ala);
    const pluma = bola(ala, 0.95, alaC, -0.35, 0, lado * 0.95); pluma.scale.set(1.35, 0.28, 1.05);
    const punta = bola(ala, 0.6, color, -0.85, -0.05, lado * 1.85); punta.scale.set(1.2, 0.2, 0.8);
    alas.push({ ala, lado });
  }
  for (let i = -2; i <= 2; i++) {
    const cola = caja(gr, 1.5, 0.1, 0.3, i % 2 ? alaC : color, -1.55, 1.05 + Math.abs(i) * -0.05, i * 0.3);
    cola.rotation.z = 0.28; cola.rotation.y = i * -0.16;
  }
  cil(gr, 0.06, 0.06, 0.75, 0xf2c53d, 0.35, 0.35, 0.28, 6);
  cil(gr, 0.06, 0.06, 0.75, 0xf2c53d, 0.35, 0.35, -0.28, 6);
  const f = faseNueva(), vel = o.vel || 6;
  ANIM.push(t => {
    alas.forEach(({ ala, lado }) => { ala.rotation.x = lado * Math.sin(t * vel + f) * (o.ampAla === undefined ? 0.55 : o.ampAla); });
    cabeza.rotation.z = Math.sin(t * 2.2 + f) * 0.09;
    gr.position.y = (o.yBase || 0) + Math.sin(t * vel * 0.5 + f) * 0.12;
  });
  return gr;
}
function pezEn(g, o = {}) {
  const gr = new THREE.Group(); g.add(gr);
  const cuerpo = bola(gr, 0.85, o.color || 0xf2a03d, 0, 0, 0); cuerpo.scale.set(1.35, 0.68, 0.42);
  const cola = cono(gr, 0.5, 0.9, o.color || 0xf2a03d, -1.35, 0, 0, 8); cola.rotation.z = Math.PI / 2; cola.scale.z = 0.35;
  caja(gr, 0.55, 0.4, 0.08, o.color || 0xf2a03d, -0.1, 0.55, 0).rotation.z = -0.4;
  bola(gr, 0.11, 0x14181c, 0.82, 0.18, 0.34); bola(gr, 0.11, 0x14181c, 0.82, 0.18, -0.34);
  const f = faseNueva();
  ANIM.push(t => {
    if (o.centro) {
      const a = t * (o.vel || 0.7) + f;
      gr.position.set(o.centro[0] + Math.cos(a) * o.rx, o.centro[1] + Math.sin(t * 1.8 + f) * 0.15, o.centro[2] + Math.sin(a) * o.rz);
      gr.rotation.y = Math.atan2(-Math.cos(a) * o.rz, -Math.sin(a) * o.rx);
    }
    cola.rotation.y = Math.sin(t * 7 + f) * 0.45;
    gr.rotation.z = Math.sin(t * 3 + f) * 0.05;
  });
  return gr;
}
function fuegoEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const llamas = [
    cono(gr, 0.85, 2.2, 0xe85d3d, 0, 1.0, 0, 10),
    cono(gr, 0.6, 1.8, 0xf2762e, 0.25, 0.9, 0.2, 10),
    cono(gr, 0.42, 1.45, 0xffd23f, -0.15, 0.8, 0.1, 10),
    cono(gr, 0.24, 1.0, 0xfff3b0, 0.05, 0.65, 0.25, 8),
  ];
  llamas.forEach(l => { l.material = BASICO(l.material.color.getHex(), { transparent: true, opacity: 0.92 }); });
  const brasas = [];
  for (let i = 0; i < 6; i++) brasas.push(bolaB(gr, 0.09, 0xffb35c, 0, 1.6, 0, 0.9));
  const f = faseNueva();
  ANIM.push(t => {
    llamas.forEach((l, i) => {
      l.scale.set(1 + Math.sin(t * 9 + f + i * 1.7) * 0.14, 1 + Math.sin(t * 11 + f + i * 2.3) * 0.2, 1);
      l.rotation.z = Math.sin(t * 7 + f + i) * 0.09;
    });
    brasas.forEach((br, i) => {
      const fr = (t * 0.6 + i / 6 + f * 0.01) % 1;
      br.position.set(Math.sin(fr * 7 + i * 2) * 0.5, 1.5 + fr * 2.2, Math.cos(fr * 5 + i) * 0.3);
      br.material.opacity = 0.9 * (1 - fr);
    });
  });
  return gr;
}
function huevoEn(g, x, y, z, s = 1, color = 0xf7ead2) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const h = bola(gr, 1, color, 0, 1.05, 0); h.scale.set(0.82, 1.08, 0.82);
  for (let i = 0; i < 6; i++) {
    const seg = caja(gr, 0.34, 0.09, 0.06, 0x8a6a44, -0.55 + i * 0.22, 1.35 + (i % 2 ? 0.14 : -0.05), 0.8);
    seg.rotation.z = i % 2 ? 0.6 : -0.6;
  }
  bola(gr, 0.22, 0xf2c53d, -0.35, 1.6, 0.62); bola(gr, 0.17, 0xe88bb0, 0.42, 0.75, 0.7);
  const f = faseNueva();
  ANIM.push(t => { gr.rotation.z = Math.sin(t * 3.2 + f) * 0.06; gr.position.y = y + Math.abs(Math.sin(t * 3.2 + f)) * 0.05; });
  return gr;
}
function vasijaEn(g, x, y, z, s = 1, color = 0x8a5a3a) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const cuerpo = bola(gr, 1.25, color, 0, 1.15, 0); cuerpo.scale.set(1, 0.92, 1);
  cil(gr, 0.72, 0.95, 0.75, color, 0, 2.25, 0, 16);
  const borde = anillo(gr, 0.78, 0.14, 0x6e4525, 0, 2.62, 0); borde.rotation.x = Math.PI / 2;
  const tapa = cono(gr, 0.85, 0.55, 0x6e4525, 0, 2.95, 0, 16);
  bola(gr, 0.18, 0x4a3220, 0, 3.3, 0);
  for (let i = 0; i < 3; i++) { const banda = anillo(gr, 1.18 - i * 0.14, 0.05, 0x6e4525, 0, 0.75 + i * 0.55, 0); banda.rotation.x = Math.PI / 2; }
  FND.sombra(gr, { r: 1.5, op: 0.32 });
  const f = faseNueva();
  ANIM.push(t => { tapa.position.y = 2.95 + Math.max(0, Math.sin(t * 2.6 + f)) * 0.07; tapa.rotation.z = Math.sin(t * 2.6 + f) * 0.03; });
  return gr;
}
function colEn(g, x, y, z, s = 1, color = 0x7fbf4d) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  bola(gr, 0.95, color, 0, 0.85, 0);
  for (let i = 0; i < 7; i++) {
    const a = i * Math.PI * 2 / 7;
    const hoja = bola(gr, 0.55, i % 2 ? 0x5da244 : 0x93d45e, Math.cos(a) * 0.72, 0.62, Math.sin(a) * 0.72);
    hoja.scale.set(1, 0.75, 1);
  }
  bola(gr, 0.55, 0xd8edb8, 0, 1.25, 0.35).scale.set(1, 0.8, 0.7);
  const f = faseNueva();
  ANIM.push(t => { const sc = s * (1 + Math.sin(t * 2 + f) * 0.03); gr.scale.setScalar(sc); gr.rotation.y = Math.sin(t * 0.9 + f) * 0.15; });
  return gr;
}
function bacteriaEn(g, x, y, z, s = 1, color = 0x2ec4b6) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  bola(gr, 0.8, color, 0, 0, 0);
  bola(gr, 0.42, 0xbfe3f2, 0.2, 0.15, 0.55);
  const rng = rngSemilla(600 + Math.floor(x * 7));
  for (let i = 0; i < 14; i++) {
    const a = rng() * Math.PI * 2, b2 = (rng() - 0.5) * 2.2;
    const dir = new THREE.Vector3(Math.cos(a) * Math.cos(b2), Math.sin(b2), Math.sin(a) * Math.cos(b2));
    const espina = cono(gr, 0.11, 0.55, 0xffd23f, dir.x * 0.95, dir.y * 0.95, dir.z * 0.95, 7);
    espina.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
  }
  const flagelo = anillo(gr, 0.7, 0.06, color, -1.15, -0.2, 0, Math.PI * 1.3);
  const f = faseNueva();
  ANIM.push(t => {
    gr.rotation.y = t * 0.9 + f; gr.rotation.z = Math.sin(t * 1.7 + f) * 0.2;
    gr.position.y = y + Math.sin(t * 2.1 + f) * 0.16;
    flagelo.rotation.z = Math.sin(t * 6 + f) * 0.4;
  });
  return gr;
}
function munecaEn(g, x, y, z, s = 1, vestido = 0xe88bb0, pelo = 0x4a2c1a) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  cil(gr, 0.05, 0.05, 1.1, 0x8a6a44, 0, 2.75, 0, 6); // cuerda
  const falda = cono(gr, 0.85, 1.7, vestido, 0, 0.95, 0, 14);
  cil(gr, 0.34, 0.42, 0.8, vestido, 0, 1.95, 0, 12);
  const cabeza = new THREE.Group(); cabeza.position.set(0, 2.75, 0); gr.add(cabeza);
  bola(cabeza, 0.52, 0xf2d8c2, 0, 0, 0);
  const cab = bola(cabeza, 0.56, pelo, 0, 0.16, -0.12); cab.scale.set(1, 0.92, 1);
  bola(cabeza, 0.3, pelo, -0.5, -0.35, -0.05); bola(cabeza, 0.3, pelo, 0.5, -0.35, -0.05);
  bolaB(cabeza, 0.09, 0x14100e, -0.2, 0.02, 0.48); bolaB(cabeza, 0.09, 0x14100e, 0.2, 0.02, 0.48);
  bola(cabeza, 0.11, 0xe88bb0, -0.34, -0.2, 0.42).scale.z = 0.4;
  bola(cabeza, 0.11, 0xe88bb0, 0.34, -0.2, 0.42).scale.z = 0.4;
  const boca = anillo(cabeza, 0.13, 0.035, 0xb03024, 0, -0.24, 0.48, Math.PI); boca.rotation.z = Math.PI;
  for (const lado of [1, -1]) {
    const brazo = cil(gr, 0.11, 0.09, 1.05, 0xf2d8c2, lado * 0.62, 1.75, 0, 8);
    brazo.rotation.z = lado * 0.65;
    bola(gr, 0.14, 0xf2d8c2, lado * 0.95, 1.32, 0);
    cil(gr, 0.12, 0.1, 0.8, 0xf2d8c2, lado * 0.28, 0.05, 0, 8);
    bola(gr, 0.15, 0x37424e, lado * 0.28, -0.38, 0.08).scale.set(1, 0.6, 1.4);
  }
  const f = faseNueva();
  ANIM.push(t => {
    gr.rotation.z = Math.sin(t * 1.5 + f) * 0.09;
    gr.rotation.y = Math.sin(t * 0.9 + f) * 0.3;
    cabeza.rotation.z = Math.sin(t * 1.1 + f * 2) * 0.14;
    cabeza.rotation.y = Math.sin(t * 0.7 + f) * 0.35;
  });
  return gr;
}
function cuevaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const rng = rngSemilla(700);
  caja(gr, 15, 12, 1.2, 0x4a4238, 0, 5.4, -1.6);
  for (let i = 0; i < 26; i++) {
    const rx = (rng() - 0.5) * 14.5, ry = rng() * 11;
    if (Math.abs(rx) < 3.4 && ry < 7.5) continue;
    const r = bola(gr, 0.9 + rng() * 1.3, [0x5a5044, 0x6a5c4c, 0x453c32, 0x77664f][i % 4], rx, ry, -0.9 + rng() * 0.5);
    r.scale.set(1.2, 0.85, 0.6);
  }
  const boca = cil(gr, 3.1, 3.1, 0.5, 0x14100c, 0, 3.4, -0.7, 24); boca.rotation.x = Math.PI / 2; boca.scale.y = 1; boca.scale.x = 1;
  const boca2 = bola(gr, 3.0, 0x1c1610, 0, 3.2, -0.75); boca2.scale.set(1, 1.15, 0.25);
  for (let i = 0; i < 9; i++) {
    const ex = -3.4 + i * 0.85;
    cono(gr, 0.32, 1.6 + (i % 3) * 0.7, 0x9aa8b8, ex, 7.6 - (i % 2) * 0.3, 0.1, 8).rotation.x = Math.PI;
    cono(gr, 0.3, 1.2 + (i % 4) * 0.4, 0x8a98a8, ex + 0.4, 0.55, 0.3, 8);
  }
  for (const [cx, cz, col] of [[-4.6, 0.6, 0x7fe7ff], [4.8, 0.5, 0xb48be8], [-5.6, 0.2, 0x2ec4b6], [5.8, 0.1, 0x7fe7ff]]) {
    const cr = cono(gr, 0.34, 1.5, col, cx, 0.7, cz, 6);
    cr.material = BASICO(col, { transparent: true, opacity: 0.85 });
    const cr2 = cono(gr, 0.24, 1.0, col, cx + 0.45, 0.45, cz + 0.2, 6);
    cr2.material = BASICO(col, { transparent: true, opacity: 0.7 });
    ANIM.push(t => { cr.material.opacity = 0.65 + Math.sin(t * 2.4 + cx) * 0.25; });
  }
  const charco = cil(gr, 2.2, 2.2, 0.1, 0x2c5a7a, 0.5, 0.06, 1.6, 20); charco.scale.z = 0.55;
  gotasEn(gr, 0, 7.2, 0.4, 6, 0x9fd8f2, 6.4, 4.5);
  return gr;
}
function prensaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  for (const lado of [1, -1]) {
    caja(gr, 0.65, 7.6, 1.1, 0x6e4525, lado * 2.5, 3.8, 0);
    caja(gr, 0.9, 0.6, 1.4, 0x5a3a20, lado * 2.5, 0.3, 0);
  }
  caja(gr, 5.9, 0.85, 1.35, 0x7a5230, 0, 7.55, 0);
  caja(gr, 5.9, 0.7, 1.3, 0x7a5230, 0, 5.1, 0);
  caja(gr, 6.4, 0.55, 2.6, 0x8a6a44, 0, 1.15, 0.3);
  for (const lado of [1, -1]) caja(gr, 0.55, 1.15, 0.55, 0x6e4525, lado * 2.7, 0.55, 0.9);
  const tornillo = new THREE.Group(); tornillo.position.set(0, 6.3, 0); gr.add(tornillo);
  cil(tornillo, 0.42, 0.42, 3.4, 0x9a7a4a, 0, 0, 0, 12);
  for (let i = 0; i < 5; i++) { const rosca = anillo(tornillo, 0.46, 0.09, 0x7a5c34, 0, -1.3 + i * 0.62, 0); rosca.rotation.x = Math.PI / 2; }
  const barra = cil(tornillo, 0.11, 0.11, 5.2, 0x5a3a20, 0, 1.15, 0, 8); barra.rotation.z = Math.PI / 2;
  bola(tornillo, 0.3, 0xb5503c, 2.6, 1.15, 0); bola(tornillo, 0.3, 0xb5503c, -2.6, 1.15, 0);
  const plancha = caja(gr, 3.6, 0.42, 2.2, 0x4a5058, 0, 3.1, 0.25);
  caja(gr, 3.9, 0.35, 2.5, 0x37424e, 0, 1.6, 0.3);
  const papel = cajaB(gr, 3.1, 0.1, 2.0, 0xfdf6df, 0, 1.85, 0.3);
  for (let i = 0; i < 6; i++) caja(gr, 2.6, 0.05, 0.16, 0x37424e, 0, 1.92, -0.45 + i * 0.3);
  FND.sombra(gr, { r: 3.6, op: 0.32 });
  ANIM.push(t => {
    const ciclo = Math.sin(t * 1.5);
    tornillo.rotation.y = t * 1.5;
    tornillo.position.y = 6.3 + ciclo * 0.42;
    plancha.position.y = 3.1 + ciclo * 0.42;
  });
  return gr;
}
function tipoEn(g, letra, x, y, z, s = 1, color = 0x5a6068) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 1.15, 1.5, 0.8, color, 0, 0.75, 0);
  caja(gr, 1.3, 0.28, 0.95, 0x37424e, 0, 0.14, 0);
  const t = planoTexto(letra, 0.95, { size: 420, color: '#ffd23f' });
  t.position.set(0, 0.82, 0.45); gr.add(t);
  const f = faseNueva();
  ANIM.push(t2 => { gr.position.y = y + Math.abs(Math.sin(t2 * 2.4 + f)) * 0.09; gr.rotation.z = Math.sin(t2 * 2.4 + f) * 0.05; });
  return gr;
}
function libroEn(g, x, y, z, s = 1, color = 0x8a2432) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const izq = caja(gr, 2.1, 0.22, 2.9, color, -1.05, 0.12, 0); izq.rotation.z = 0.1;
  const der = caja(gr, 2.1, 0.22, 2.9, color, 1.05, 0.12, 0); der.rotation.z = -0.1;
  const pagI = cajaB(gr, 1.95, 0.14, 2.7, 0xfdf6df, -0.98, 0.3, 0); pagI.rotation.z = 0.1;
  const pagD = cajaB(gr, 1.95, 0.14, 2.7, 0xfdf6df, 0.98, 0.3, 0); pagD.rotation.z = -0.1;
  for (let i = 0; i < 7; i++) {
    caja(gr, 1.6, 0.05, 0.14, 0x8a7a5a, -0.98, 0.4 + Math.abs(i - 3) * 0.008, -1.05 + i * 0.35);
    caja(gr, 1.6, 0.05, 0.14, 0x8a7a5a, 0.98, 0.4 + Math.abs(i - 3) * 0.008, -1.05 + i * 0.35);
  }
  const hoja = new THREE.Group(); hoja.position.set(0, 0.42, 0); gr.add(hoja);
  const hojaM = cajaB(hoja, 1.9, 0.05, 2.65, 0xfff8e2, 0.95, 0, 0);
  const f = faseNueva();
  ANIM.push(t => {
    const fr = (t * 0.32 + f * 0.01) % 1;
    hoja.rotation.z = -Math.sin(fr * Math.PI) * 2.6 * (fr < 0.5 ? fr * 2 : 1) ;
    hoja.visible = fr < 0.92;
  });
  return gr;
}
function engranajeEn(g, x, y, z, r = 1.2, color = 0xf2a03d) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  const disco = cil(gr, r, r, 0.42, color, 0, 0, 0, 20); disco.rotation.x = Math.PI / 2;
  for (let i = 0; i < 8; i++) {
    const a = i * Math.PI / 4;
    const diente = caja(gr, r * 0.34, r * 0.42, 0.42, color, Math.cos(a) * r * 1.08, Math.sin(a) * r * 1.08, 0);
    diente.rotation.z = a;
  }
  const centro = cil(gr, r * 0.34, r * 0.34, 0.55, 0x37424e, 0, 0, 0, 14); centro.rotation.x = Math.PI / 2;
  const f = faseNueva();
  ANIM.push(t => { gr.rotation.z = t * 1.4 + f; });
  return gr;
}
function tarjetaEn(g, x, y, z, s = 1, color = 0x3d7bd9) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 3.4, 2.15, 0.14, color, 0, 0, 0);
  cajaB(gr, 3.4, 0.42, 0.16, 0x20242a, 0, 0.72, 0.02);
  cajaB(gr, 0.85, 0.62, 0.17, 0xf2c53d, -1.05, 0.05, 0.02);
  for (let i = 0; i < 4; i++) cajaB(gr, 0.55, 0.16, 0.17, 0xffffff, -1.15 + i * 0.75, -0.62, 0.02, 0.85);
  const t = planoTexto('TARJETA', 1.9, { size: 210, color: '#ffffff' });
  t.position.set(0.55, 0.08, 0.12); gr.add(t);
  const f = faseNueva();
  ANIM.push(t2 => { gr.position.y = y + Math.sin(t2 * 1.9 + f) * 0.12; gr.rotation.z = Math.sin(t2 * 1.3 + f) * 0.05; gr.rotation.y = Math.sin(t2 * 1.1 + f) * 0.14; });
  return gr;
}
function billeteEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  cajaB(gr, 3.3, 1.7, 0.08, 0x7fbf6a, 0, 0, 0);
  cajaB(gr, 3.05, 1.45, 0.09, 0xa8d88e, 0, 0, 0.01);
  const circ = cil(gr, 0.52, 0.52, 0.1, 0x4e8a38, 0, 0, 0.03, 18); circ.rotation.x = Math.PI / 2;
  const t = planoTexto('$', 0.8, { size: 420, color: '#ffffff' }); t.position.set(0, 0, 0.12); gr.add(t);
  for (const sx of [-1.35, 1.35]) { const n = planoTexto('100', 0.85, { size: 300, color: '#2e5a24' }); n.position.set(sx, 0.45, 0.1); gr.add(n); }
  const f = faseNueva();
  ANIM.push(t2 => { gr.position.y = y + Math.sin(t2 * 2 + f) * 0.13; gr.rotation.z = Math.sin(t2 * 1.6 + f) * 0.07; gr.rotation.y = Math.sin(t2 * 1.2 + f) * 0.2; });
  return gr;
}
function monedaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const m = cil(gr, 0.95, 0.95, 0.22, 0xf2c53d, 0, 0, 0, 24); m.rotation.x = Math.PI / 2;
  const inner = cil(gr, 0.74, 0.74, 0.26, 0xffd83d, 0, 0, 0, 24); inner.rotation.x = Math.PI / 2;
  const t = planoTexto('$', 0.95, { size: 460, color: '#8a6a14' }); t.position.set(0, 0, 0.16); gr.add(t);
  const f = faseNueva();
  ANIM.push(t2 => { gr.rotation.y = t2 * 2.2 + f; gr.position.y = y + Math.abs(Math.sin(t2 * 2.6 + f)) * 0.22; });
  return gr;
}
function candadoEn(g, x, y, z, s = 1, abierto = false) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 1.9, 1.7, 0.7, 0xf2a03d, 0, -0.4, 0);
  caja(gr, 1.65, 1.45, 0.76, 0xffb84d, 0, -0.4, 0.02);
  const arco = anillo(gr, 0.68, 0.17, 0x9aa8b8, abierto ? 0.35 : 0, 0.62, 0, Math.PI);
  if (abierto) arco.rotation.z = -0.55;
  bolaB(gr, 0.24, 0x37424e, 0, -0.22, 0.42);
  cajaB(gr, 0.2, 0.5, 0.1, 0x37424e, 0, -0.62, 0.42);
  const f = faseNueva();
  ANIM.push(t => { gr.position.y = y + Math.sin(t * 1.8 + f) * 0.1; gr.rotation.z = Math.sin(t * 1.4 + f) * 0.05; });
  return gr;
}
function cajeroEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 4.4, 7.2, 2.2, 0x3a6ea8, 0, 3.6, 0);
  caja(gr, 4.7, 0.6, 2.5, 0x2c5484, 0, 7.45, 0);
  caja(gr, 4.7, 0.55, 2.5, 0x2c5484, 0, 0.28, 0);
  const sign = planoTexto('CAJERO 24 h', 4.1, { size: 230, color: '#101820', bg: '#ffd23f', trazo: false });
  sign.position.set(0, 6.75, 1.16); gr.add(sign);
  cajaB(gr, 2.7, 2.0, 0.18, 0x7fe7ff, -0.55, 5.15, 1.12);
  caja(gr, 2.95, 2.25, 0.12, 0x20242a, -0.55, 5.15, 1.05);
  const txtPant = planoTexto('PIN\n****', 2.2, { size: 300, color: '#0b3a4a' });
  txtPant.position.set(-0.55, 5.15, 1.26); gr.add(txtPant);
  caja(gr, 0.95, 0.22, 0.2, 0x20242a, 1.55, 5.7, 1.12);
  const tarj = cajaB(gr, 0.8, 0.5, 0.08, 0xf2c53d, 1.55, 5.95, 1.2);
  for (let f2 = 0; f2 < 4; f2++) for (let c2 = 0; c2 < 3; c2++)
    cajaB(gr, 0.42, 0.34, 0.14, (f2 * 3 + c2) % 4 === 0 ? 0xffd23f : 0xdfe9f2, 1.05 + c2 * 0.55, 4.75 - f2 * 0.52, 1.14);
  caja(gr, 2.9, 0.5, 0.22, 0x20242a, -0.4, 2.55, 1.12);
  const billetes = [];
  for (let i = 0; i < 3; i++) { const b2 = cajaB(gr, 2.3, 0.95, 0.06, i % 2 ? 0xa8d88e : 0x7fbf6a, -0.4, 2.3, 1.25 + i * 0.07); billetes.push(b2); }
  cajaB(gr, 1.15, 0.35, 0.14, 0x39d353, 1.45, 3.35, 1.14);
  const f = faseNueva();
  ANIM.push(t => {
    billetes.forEach((b2, i) => {
      const fr = (t * 0.45 + i / 3 + f * 0.01) % 1;
      b2.position.y = 2.55 - fr * 0.85; b2.rotation.x = fr * 0.5;
      b2.material.opacity = 1; b2.visible = fr < 0.9;
    });
    tarj.position.y = 5.95 + Math.sin(t * 2.2 + f) * 0.1;
    sign.scale.setScalar(1 + Math.sin(t * 2.6 + f) * 0.02);
  });
  FND.sombra(gr, { r: 3.2, op: 0.32 });
  return gr;
}
function paredEn(g, w, h, x, y, z, color = 0x8a7a68, panel = 0x77664f) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  caja(gr, w, h, 0.5, color, 0, 0, 0);
  const rng = rngSemilla(800 + Math.floor(w * 3));
  for (let i = 0; i < Math.floor(w * 1.6); i++) {
    const px = (rng() - 0.5) * (w - 2), py = (rng() - 0.5) * (h - 2);
    caja(gr, 1.1 + rng() * 1.6, 0.7 + rng() * 1.1, 0.18, panel, px, py, 0.3);
  }
  for (let i = 0; i < 4; i++) cajaB(gr, w, 0.14, 0.14, panel, 0, -h / 2 + (i + 1) * h / 5, 0.32);
  return gr;
}
function pistaEn(g, x, y, z, w = 34, d = 9) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  caja(gr, w, 0.24, d, 0xc45a3a, 0, 0, 0);
  caja(gr, w, 0.1, d * 0.92, 0xd06a44, 0, 0.14, 0);
  for (let i = 0; i <= 4; i++) cajaB(gr, w, 0.08, 0.22, 0xffffff, 0, 0.22, -d / 2 + i * d / 4);
  for (let i = 0; i < 9; i++) cajaB(gr, 0.28, 0.08, d, 0xffffff, -w / 2 + 2 + i * (w - 4) / 8, 0.22, 0, 0.55);
  return gr;
}
function metaEn(g, x, y, z, txt = 'META', color = '#d2483d') {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  for (const lado of [1, -1]) {
    cil(gr, 0.16, 0.2, 6.4, 0x37424e, 0, 3.2, lado * 3.4, 10);
    bolaB(gr, 0.3, 0xffd23f, 0, 6.6, lado * 3.4);
  }
  const banner = planoTexto(txt, 4.8, { size: 300, color: '#ffffff', bg: color, trazo: false });
  banner.position.set(0, 5.9, 0); gr.add(banner);
  const banderines = FND.prop('banderines', { semilla: 21 });
  banderines.position.set(0, 4.6, 0); banderines.scale.setScalar(0.85); gr.add(banderines);
  const f = faseNueva();
  ANIM.push(t => { banner.rotation.x = Math.sin(t * 2.4 + f) * 0.05; });
  return gr;
}
function calendarioEn(g, x, y, z, s = 1, dia = '63') {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 3.4, 4.0, 0.22, 0xfdf6df, 0, 0, 0);
  cajaB(gr, 3.4, 0.95, 0.26, 0xd2483d, 0, 1.55, 0.02);
  const t = planoTexto('DÍAS', 2.2, { size: 300, color: '#ffffff' }); t.position.set(0, 1.55, 0.2); gr.add(t);
  for (let f2 = 0; f2 < 4; f2++) for (let c2 = 0; c2 < 5; c2++)
    caja(gr, 0.42, 0.42, 0.1, (f2 * 5 + c2) % 3 ? 0xdfe9f2 : 0xffd9a8, -1.25 + c2 * 0.63, 0.62 - f2 * 0.66, 0.14);
  const circ = anillo(gr, 0.42, 0.07, 0xd2483d, 0.63, -0.7, 0.22);
  const num = planoTexto(dia, 1.7, { size: 420, color: '#d2483d' }); num.position.set(0, -1.72, 0.2); gr.add(num);
  const f = faseNueva();
  ANIM.push(t2 => { gr.rotation.z = Math.sin(t2 * 1.6 + f) * 0.04; circ.scale.setScalar(1 + Math.sin(t2 * 4 + f) * 0.14); });
  return gr;
}
function relojEn(g, x, y, z, r = 1.6) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  const fondo = cil(gr, r, r, 0.3, 0xfdf6df, 0, 0, 0, 26); fondo.rotation.x = Math.PI / 2;
  const borde = anillo(gr, r, r * 0.09, 0x37424e, 0, 0, 0.16);
  for (let i = 0; i < 12; i++) {
    const a = i * Math.PI / 6;
    caja(gr, 0.09, r * 0.16, 0.08, 0x37424e, Math.cos(a) * r * 0.82, Math.sin(a) * r * 0.82, 0.18).rotation.z = a - Math.PI / 2;
  }
  const hora = new THREE.Group(); hora.position.set(0, 0, 0.22); gr.add(hora);
  cajaB(hora, r * 0.55, 0.14, 0.06, 0x20242a, r * 0.24, 0, 0);
  const minuto = new THREE.Group(); minuto.position.set(0, 0, 0.28); gr.add(minuto);
  cajaB(minuto, r * 0.82, 0.1, 0.06, 0xd2483d, r * 0.36, 0, 0);
  bolaB(gr, 0.14, 0x20242a, 0, 0, 0.32);
  const f = faseNueva();
  ANIM.push(t => { minuto.rotation.z = -t * 2.6 - f; hora.rotation.z = -t * 0.45 - f; gr.position.y = y + Math.sin(t * 1.7 + f) * 0.08; });
  return gr;
}
function tiendaEn(g, x, y, z, s = 1, color = 0xf2762e) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const t1 = caja(gr, 3.6, 0.16, 3.0, color, -0.95, 1.35, 0); t1.rotation.z = 0.72;
  const t2 = caja(gr, 3.6, 0.16, 3.0, color, 0.95, 1.35, 0); t2.rotation.z = -0.72;
  const frente = cono(gr, 1.55, 2.5, 0x2c343c, 0, 1.2, 1.45, 3); frente.rotation.y = Math.PI; frente.scale.z = 0.25;
  caja(gr, 3.9, 0.18, 3.4, 0x8a6a44, 0, 0.09, 0);
  const lampara = FND.prop('farol', { h: 1.6, semilla: 31 }); lampara.position.set(2.3, 0, 1.2); gr.add(lampara);
  FND.sombra(gr, { r: 2.6, op: 0.32 });
  return gr;
}
function camaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  caja(gr, 4.2, 0.5, 2.1, 0x6e4525, 0, 0.55, 0);
  cajaB(gr, 4.0, 0.42, 1.95, 0xf2ecd8, 0, 0.98, 0);
  const manta = caja(gr, 2.7, 0.3, 2.05, 0x3d7bd9, 0.55, 1.12, 0);
  cajaB(gr, 1.05, 0.35, 1.5, 0xffffff, -1.45, 1.22, 0);
  caja(gr, 0.3, 1.7, 2.1, 0x5a3a20, -2.15, 0.95, 0);
  const f = faseNueva();
  ANIM.push(t => { manta.scale.y = 1 + Math.sin(t * 1.5 + f) * 0.16; });
  return gr;
}
function fuenteEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  cil(gr, 2.5, 2.8, 0.85, 0xd8dee6, 0, 0.42, 0, 20);
  cil(gr, 2.25, 2.25, 0.25, 0x3d8bd9, 0, 0.88, 0, 20);
  cil(gr, 0.42, 0.6, 2.6, 0xc4cdd8, 0, 1.9, 0, 12);
  cil(gr, 1.15, 0.8, 0.45, 0xd8dee6, 0, 3.25, 0, 16);
  bola(gr, 0.42, 0xf2c53d, 0, 3.95, 0);
  burbujasEn(gr, 0, 3.4, 0, 7, 0xbfe3f2, 0.9, 0.7);
  gotasEn(gr, -1.5, 3.2, 0.4, 5, 0x9fd8f2, 2.3, 0.7);
  gotasEn(gr, 1.5, 3.2, 0.4, 5, 0x9fd8f2, 2.3, 0.7);
  const an = anillo(gr, 1.7, 0.07, 0xbfe3f2, 0, 1.02, 0); an.rotation.x = Math.PI / 2;
  ANIM.push(t => { const sc = 1 + Math.sin(t * 2.6) * 0.12; an.scale.set(sc, sc, 1); });
  return gr;
}
function chinampaEn(g, x, y, z, s = 1, ry = 0) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); gr.rotation.y = ry; g.add(gr);
  caja(gr, 7.5, 0.85, 4.6, 0x5a4632, 0, 0.42, 0);
  caja(gr, 7.3, 0.35, 4.4, 0x69a84f, 0, 0.95, 0);
  const rng = rngSemilla(900 + Math.floor(x * 5));
  for (let f2 = 0; f2 < 3; f2++) for (let i = 0; i < 7; i++) {
    const px = -3 + i * 1.0, pz = -1.4 + f2 * 1.4;
    if (rng() < 0.25) { const fl = FND.prop('flor', { color: [0xe88bb0, 0xf2a03d, 0xd2483d][i % 3] }); fl.position.set(px, 1.1, pz); fl.scale.setScalar(0.85); gr.add(fl); }
    else { cono(gr, 0.34, 0.85, i % 2 ? 0x4e9a3d : 0x7fbf4d, px, 1.5, pz, 8); bola(gr, 0.2, 0xf2c53d, px, 1.95, pz); }
  }
  const arb = FND.prop('arbol', { h: 4.6, semilla: 17 }); arb.position.set(-3.1, 1.1, -1.5); gr.add(arb);
  const arb2 = FND.prop('arbol', { h: 3.8, semilla: 23 }); arb2.position.set(3.2, 1.1, 1.4); gr.add(arb2);
  return gr;
}
function pilotesEn(g, x, y, z, n = 6, alto = 3.4) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); g.add(gr);
  for (let i = 0; i < n; i++) {
    const px = (i - (n - 1) / 2) * 1.05;
    cil(gr, 0.24, 0.3, alto, 0x6e4525, px, alto / 2, (i % 2 ? 0.55 : -0.55), 9);
    cil(gr, 0.24, 0.3, alto, 0x7a5230, px, alto / 2, (i % 2 ? -0.55 : 0.55), 9);
    const brace = caja(gr, 0.16, alto * 0.95, 0.16, 0x5a3a20, px, alto / 2, 0);
    brace.rotation.z = i % 2 ? 0.32 : -0.32;
  }
  caja(gr, n * 1.05 + 0.8, 0.45, 2.0, 0x9aa0a6, 0, alto + 0.22, 0);
  burbujasEn(gr, 0, 0.2, 0.9, 6, 0xbfe3f2, alto * 0.7, n * 0.8);
  return gr;
}
function compuertaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const pivote = new THREE.Group(); pivote.position.set(0, 0, 0); gr.add(pivote);
  caja(pivote, 3.6, 4.6, 0.55, 0xf2a03d, 0, 2.3, 0);
  for (let i = 0; i < 4; i++) caja(pivote, 3.6, 0.34, 0.66, 0xd9822e, 0, 0.7 + i * 1.1, 0);
  for (const lado of [1, -1]) cil(gr, 0.34, 0.34, 0.8, 0x37424e, lado * 1.9, 0.1, 0, 10).rotation.z = Math.PI / 2;
  caja(gr, 4.4, 0.6, 1.5, 0x6a7a8a, 0, -0.25, 0);
  const f = faseNueva();
  ANIM.push((t, b, k) => { pivote.rotation.x = -0.15 - suave(clamp01(k * 1.5)) * 0.75 + Math.sin(t * 1.3 + f) * 0.03; });
  return gr;
}
function presaEn(g, x, y, z, s = 1) {
  const gr = new THREE.Group(); gr.position.set(x, y, z); gr.scale.setScalar(s); g.add(gr);
  const rng = rngSemilla(1000);
  for (let fila = 0; fila < 4; fila++) for (let i = 0; i < 7; i++) {
    const tronco = cil(gr, 0.2, 0.24, 1.5 + rng() * 0.8, fila % 2 ? 0x7a5230 : 0x8a6a44,
      -3 + i * 1.0 + (rng() - 0.5) * 0.3, 0.35 + fila * 0.42, (rng() - 0.5) * 0.7, 8);
    tronco.rotation.z = Math.PI / 2 + (rng() - 0.5) * 0.25;
    tronco.rotation.y = (rng() - 0.5) * 0.4;
  }
  for (let i = 0; i < 8; i++) cono(gr, 0.3, 0.9, 0x5da244, -3.2 + i * 0.9, 2.0, (rng() - 0.5) * 0.8, 8);
  gotasEn(gr, 0, 1.7, 0.9, 6, 0x9fd8f2, 1.5, 5.5);
  return gr;
}
// entorno base 3 capas + ambiente vivo
function entornoBase(o = {}) {
  scene.fog = new THREE.Fog(o.niebla || 0xd8e4ee, 70, 260);
  FND.cielo(scene, { arriba: o.cielo?.[0] || '#3a6ea8', medio: o.cielo?.[1] || '#8fc3e8', abajo: o.cielo?.[2] || '#ffe9b0', nubes: o.nubes ?? 22, noche: !!o.noche, semilla: o.semilla || 71 });
  if (o.capa !== null) FND.capaLejana(scene, { tema: o.capa || 'colinas', color: o.capaColor || 0x6f9a52, ancho: 360, alto: 64, y: 17, z: -95, semilla: (o.semilla || 71) + 1 });
  if (o.suelo !== null) FND.suelo(scene, { color: o.suelo || 0x77a653, manchas: o.manchas || ['#5d9a41', '#8fbf62', '#4e8a38'], radio: 80, x: 0, z: -25, y: -0.02, rep: 10, semilla: (o.semilla || 71) + 2 });
  if (o.sol) solEn(scene, o.sol[0], o.sol[1], o.sol[2], o.sol[3] || 3.1);
  if (o.luna) lunaEn(scene, o.luna[0], o.luna[1], o.luna[2], o.luna[3] || 2.2);
  FND.particulas(scene, { n: o.partN || 65, color: o.partColor || 0xf2dfa0, size: 0.4, centro: [0, 6, -14], dims: [40, 12, 24], vel: 0.3, opacidad: 0.5, semilla: (o.semilla || 71) + 4 });
  if (!o.noche) {
    const rngN = rngSemilla((o.semilla || 71) + 9);
    for (let i = 0; i < 6; i++) {
      const nube = FND.prop('nube', {});
      const nx = -26 + i * 10.5 + rngN() * 4, ny = 13.5 + rngN() * 4.5;
      nube.position.set(nx, ny, -38 - rngN() * 10);
      nube.scale.setScalar(1.5 + rngN() * 1.1);
      scene.add(nube);
      ANIM.push(t => { nube.position.x = nx + Math.sin(t * 0.11 + i * 1.7) * 2.4; });
    }
  }
  if (o.frenteVerde !== false && o.suelo !== null) {
    FND.pasto(scene, { n: 110, cx: 0, cz: -5.2, rx: 17, rz: 2.6, semilla: (o.semilla || 71) + 12, colores: o.pastoFrente || [0x5da244, 0x77b255, 0x4e8f3a] });
    FND.floresCampo(scene, { n: 26, cx: 0, cz: -5.4, rx: 16, rz: 2.4, semilla: (o.semilla || 71) + 13 });
  }
  if (o.marco !== false) FND.marcoFrente(scene, { tema: 'hojas', color: o.marcoColor || '#3a5a34', x: 0, y: 8.5, z: 5, ancho: 36, alto: 31, semilla: 6 });
}
// personaje principal (cabeza grande, texAnim por cara) + sombra que lo sigue
let persGrupo = null, pers = null, TEX_P = null, ESC_P = 1, persSombra = null;
function crearPers(cfg, caras, esc = 1) {
  ESC_P = esc;
  TEX_P = caras.map(c => texAnim({ ...cfg, cara: c }));
  persGrupo = new THREE.Group(); scene.add(persGrupo);
  pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, esc);
  persSombra = FND.sombra(scene, { x: 0, z: -12, r: 1.9 * esc, op: 0.34 });
  return pers;
}
const beatGrupos = [];
const overlayGrupos = [];
function nuevoBeat() { const g = new THREE.Group(); g.userData.esBeat = true; g.userData.indice = beatGrupos.length; scene.add(g); beatGrupos.push(g); return g; }
function nuevoOverlay() { const g = new THREE.Group(); scene.add(g); overlayGrupos.push(g); return g; }
// inventos3 · TÉCNICO: disección de la imprenta, una pieza protagonista por beat
const MODO = 'tecnico';
const PRESENTADOR = true;
entornoBase({ frenteVerde: false, cielo: ['#5a4632', '#8a6a44', '#c9a86a'], capa: null, suelo: 0x8a6a44, manchas: ['#77572f', '#9a7a4a', '#6e4525'], semilla: 321, marcoColor: '#4a3220', partColor: 0xffe9a8 });
const taller = new THREE.Group(); scene.add(taller);
paredEn(taller, 46, 26, 0, 10, -24, 0x9a7a54, 0x85663f);
for (const [wx, wy] of [[-13, 12.5], [13, 12.5], [-13, 5.5], [13, 5.5]]) {
  const vent = FND.prop('ventana', { ancho: 3.4, alto: 4.2 }); vent.position.set(wx, wy, -23.4); taller.add(vent);
}
poblar(taller, [
  ['mesa', {}, -9.5, -15, 1.3], ['mesa', {}, 9.5, -15, 1.3],
  ['silla', {}, -8, -12.5], ['libros', {}, 9.5, -15.6, 1.4], ['libros', {}, -9.5, -15.6, 1.2],
  ['caja', {}, 12.5, -13, 1.2], ['caja', {}, -12.8, -13.5], ['planta', {}, 14.5, -16, 1.2],
  ['farol', { h: 4.6, semilla: 41 }, -14.5, -14], ['farol', { h: 4.6, semilla: 43 }, 14.5, -14],
]);
const prensa = prensaEn(scene, 0, 0, -15.5, 1.12);
for (let i = 0; i < 7; i++) caja(taller, 30, 0.09, 0.85, i % 2 ? 0x77572f : 0x85663f, 0, 0.05, -6.5 - i * 1.7);
caja(taller, 9, 0.12, 5.5, 0x8a2432, 0.5, 0.08, -11.5);
caja(taller, 8.2, 0.14, 4.8, 0xa8323e, 0.5, 0.1, -11.5);
poblar(taller, [['caja', {}, -7.8, -10.6, 1.15], ['libros', {}, 8.2, -10.8, 1.25], ['cubo', { color: 0x3d7bd9 }, 6.6, -10.4], ['planta', {}, -9.6, -11.4, 1.1]]);
// b1 prensa entera + libro a mano que tarda años
{
  const g = nuevoBeat();
  etiqueta(g, 'LA PRENSA DE GUTENBERG', 0, 11.3, -16.5, 10.5, 1.6);
  guia(g, 0, 10.4, -16, 0, 8.6, -15.5);
  libroEn(g, -6.4, 2.2, -12.5, 1.15, 0x5a4632).rotation.x = -0.5;
  relojEn(g, 6.6, 5.4, -13.5, 1.7);
  textoEn(g, '¿AÑOS?', 6.6, 8.2, -13.5, 4.4, '#ffd23f', 300);
  engranajeEn(g, -6.8, 8.6, -14.5, 1.1, 0xf2a03d);
}
// b2 tipo móvil protagonista
{
  const g = nuevoBeat();
  tipoEn(g, 'A', 4.9, 2.6, -12.8, 1.55, 0x5a6068);
  tipoEn(g, 'B', 7.3, 2.2, -13.4, 1.5, 0x6a7078);
  tipoEn(g, 'R', 3.0, 1.9, -13.2, 1.3, 0x4a5058);
  const an = anillo(g, 1.75, 0.12, 0xf2c53d, 4.9, 4.1, -12.6);
  ANIM.push(t => { an.scale.setScalar(1 + Math.sin(t * 4.5) * 0.08); an.rotation.z = t * 0.6; });
  etiqueta(g, 'TIPO MÓVIL DE METAL', 3.6, 9.6, -14.5, 9.5, 1.5);
  guia(g, 4.4, 8.8, -14, 4.9, 6.2, -12.8);
  flujoEn(g, -4.5, 6.5, 3.4, 5.2, -13.6, 5, 0xffd23f, 0.15, 0.4);
  textoEn(g, 'AL REVÉS', -5.4, 8.8, -14, 5.2, '#7fe7ff', 280);
}
// b3 caja de composición línea por línea
{
  const g = nuevoBeat();
  const cajaComp = new THREE.Group(); cajaComp.position.set(4.6, 3.1, -13); cajaComp.rotation.x = -0.95; g.add(cajaComp);
  caja(cajaComp, 6.4, 0.4, 4.6, 0x6e4525, 0, 0, 0);
  const letras = 'GUTENBERGIMPRENTA';
  for (let f2 = 0; f2 < 5; f2++) for (let c2 = 0; c2 < 8; c2++) {
    const tx = -2.7 + c2 * 0.77, tz = -1.7 + f2 * 0.85;
    caja(cajaComp, 0.62, 0.55, 0.62, (f2 + c2) % 3 ? 0x5a6068 : 0x7a8088, tx, 0.42, tz);
    if ((f2 * 8 + c2) % 3 === 0) {
      const lt = planoTexto(letras[(f2 * 8 + c2) % letras.length], 0.5, { size: 420, color: '#ffd23f' });
      lt.position.set(tx, 0.75, tz); lt.rotation.x = -Math.PI / 2; cajaComp.add(lt);
    }
  }
  ANIM.push((t, b, k) => { cajaComp.position.y = 3.1 + Math.sin(t * 1.8) * 0.1; cajaComp.rotation.z = Math.sin(t * 1.2) * 0.02; });
  etiqueta(g, 'MILES DE LETRAS EN ORDEN', 2.8, 9.8, -14.5, 10.5, 1.5);
  guia(g, 3.8, 9.0, -14, 4.6, 5.2, -13);
  textoEn(g, 'LÍNEA\nPOR LÍNEA', -5.6, 6.4, -13.5, 5.4, '#ffffff', 260);
}
// b4 tinta espesa y aceitosa
{
  const g = nuevoBeat();
  const tintero = cil(g, 1.15, 1.35, 1.5, 0x20242a, 4.7, 2.6, -12.8, 16);
  cil(g, 0.95, 0.95, 0.22, 0x101418, 4.7, 3.42, -12.8, 16);
  burbujasEn(g, 4.7, 3.5, -12.8, 6, 0x3a4658, 0.7, 1.3);
  const rodillo = new THREE.Group(); rodillo.position.set(1.8, 4.6, -13.2); g.add(rodillo);
  const tambor = cil(rodillo, 0.75, 0.75, 3.6, 0x2c343c, 0, 0, 0, 16); tambor.rotation.z = Math.PI / 2;
  for (const lado of [1, -1]) { const mango = cil(rodillo, 0.12, 0.12, 1.4, 0x7a5230, lado * 2.3, 0.5, 0, 8); mango.rotation.z = lado * 0.7; }
  ANIM.push(t => { rodillo.position.x = 1.8 + Math.sin(t * 2.2) * 1.1; rodillo.rotation.z = Math.sin(t * 2.2) * 0.12; tambor.rotation.x = t * 3; });
  gotasEn(g, 4.7, 6.2, -12.6, 5, 0x20242a, 2.5, 0.8);
  etiqueta(g, 'TINTA ACEITOSA', 4.2, 9.4, -14.5, 8.5, 1.5);
  guia(g, 4.4, 8.6, -14, 4.7, 4.2, -12.8);
  textoEn(g, 'NO SE\nCORRE', -5.4, 7.2, -13.5, 5.0, '#7fe7ff', 280);
}
// b5 tornillo gigante (heredado del vino)
{
  const g = nuevoBeat();
  engranajeEn(g, -5.8, 7.6, -13.8, 1.5, 0xf2a03d);
  engranajeEn(g, -3.4, 5.6, -13.8, 1.0, 0xd9822e);
  const an = anillo(g, 2.5, 0.13, 0xf2c53d, 0, 7.6, -14.2);
  ANIM.push(t => { an.scale.setScalar(1 + Math.sin(t * 4.5) * 0.07); });
  etiqueta(g, 'EL TORNILLO GIGANTE', 2.6, 11.2, -15, 10, 1.5);
  guia(g, 1.6, 10.4, -14.6, 0.4, 8.8, -15.2);
  const racimo = new THREE.Group(); racimo.position.set(5.7, 5.2, -13); g.add(racimo);
  for (let f2 = 0; f2 < 4; f2++) for (let i = 0; i <= f2; i++)
    bola(racimo, 0.34, 0x7a4fa3, (i - f2 / 2) * 0.62, -f2 * 0.55, 0);
  cono(racimo, 0.5, 0.8, 0x4e9a3d, 0, 0.75, 0, 8).rotation.z = 0.7;
  ANIM.push(t => { racimo.rotation.z = Math.sin(t * 2) * 0.12; });
  textoEn(g, 'COMO EL\nDEL VINO', 5.7, 8.4, -13.5, 4.6, '#d8b4f2', 270);
}
// b6 página perfecta, cientos al día
{
  const g = nuevoBeat();
  const pagina = new THREE.Group(); pagina.position.set(4.8, 4.6, -12.6); g.add(pagina);
  cajaB(pagina, 3.3, 4.4, 0.12, 0xfdf6df, 0, 0, 0);
  for (let i = 0; i < 9; i++) caja(pagina, 2.7, 0.13, 0.06, 0x37424e, 0, 1.7 - i * 0.42, 0.1);
  const cap = planoTexto('B', 0.9, { size: 460, color: '#b03024' }); cap.position.set(-1.05, 1.55, 0.16); pagina.add(cap);
  ANIM.push(t => { pagina.position.y = 4.6 + Math.sin(t * 1.9) * 0.14; pagina.rotation.z = Math.sin(t * 1.4) * 0.04; pagina.rotation.y = Math.sin(t * 1.1) * 0.12; });
  for (let i = 0; i < 6; i++) cajaB(g, 2.6, 0.22, 3.4, i % 2 ? 0xf2ecd8 : 0xfdf6df, -5.6, 1.2 + i * 0.26, -12.8);
  barraEn(g, -3.1, 5.2, -13.4, 5.8, 0.92, 0x39d353, 'CIENTOS AL DÍA');
  etiqueta(g, 'UNA PÁGINA PERFECTA', 3.4, 9.6, -14.5, 10, 1.5);
  guia(g, 4.2, 8.8, -14, 4.8, 7.0, -12.6);
}
// b7 la Biblia: 1200 páginas, 180 copias
{
  const g = nuevoBeat();
  libroEn(g, 3.2, 2.6, -12.6, 1.35, 0x8a2432).rotation.x = -0.55;
  for (const [px, pz, s] of [[-6.2, -13, 1], [-4.4, -12.4, 0.85], [7.4, -13.4, 0.9]]) {
    for (let i = 0; i < 5; i++) caja(g, 1.9 * s, 0.42, 2.6 * s, [0x8a2432, 0x2c4a73, 0x3f6b3a, 0x7a4fa3, 0xb5503c][i], px, 0.9 + i * 0.46, pz, i * 0.14);
  }
  textoEn(g, '1.200\nPÁGINAS', -4.3, 7.6, -13.8, 4.9, '#ffd23f', 290);
  textoEn(g, '180\nCOPIAS', 5.7, 8.2, -13.8, 4.6, '#7fe7ff', 290);
  etiqueta(g, 'LA BIBLIA DE GUTENBERG', 0.6, 11.2, -15.5, 10.5, 1.5);
  guia(g, 1.8, 10.4, -15, 3.2, 4.6, -12.8);
}
// b8 entero otra vez + millones de libros + gancho
{
  const g = nuevoBeat();
  for (let i = 0; i < 7; i++) {
    const lib = libroEn(g, -6.6 + i * 2.2, 8.2 + (i % 3) * 0.8, -16.5, 0.78, [0x8a2432, 0x2c4a73, 0x3f6b3a, 0xf2a03d][i % 4]);
    lib.rotation.x = -0.6;
  }
  casaEn(g, 6.7, -13.5, 1.0, 0xf2e3c2, 0x3d7bd9);
  textoEn(g, '¡MILLONES\nDE LIBROS!', -2.9, 6.6, -13.4, 5.8, '#ffd23f', 300);
  etiqueta(g, '¿IMPRIMIR CASAS?', 3.4, 11.4, -15.5, 9, 1.5);
  guia(g, 4.8, 10.2, -15, 6.6, 5.4, -13.5);
}
crearPers({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#5a4632', estiloPelo: 'calvo', ropa: '#39404d', acento: '#e8b64c', camisa: '#f2efe8', chaleco: '#2c343c', brazos: 'senala' },
  ['sorpresa', 'normal', 'normal', 'feliz', 'sorpresa', 'feliz', 'sorpresa', 'feliz'], 0.95);
const CHARPOS = [[0, -10]]; // presentador anclado a cámara
const PLANOS = [
  { p0: [4, 7.5, 4], p1: [3, 7, 1], l0: [0, 4.6, -15], l1: [0, 4.6, -15] },
  { p0: [7.5, 5.5, -2], p1: [6.5, 5, -4.5], l0: [3.4, 4.2, -14], l1: [3.4, 4.2, -14] },
  { p0: [-4, 8.5, 3], p1: [-3, 8, 0], l0: [1.6, 4.6, -14.5], l1: [1.6, 4.6, -14.5] },
  { p0: [6, 6.5, 2], p1: [5, 6, -1], l0: [2.2, 4.4, -14], l1: [2.2, 4.4, -14] },
  { p0: [-6.5, 9.5, 4], p1: [-5.5, 9, 1], l0: [0, 5.6, -15], l1: [0, 5.6, -15] },
  { p0: [5.5, 5, 3], p1: [4.5, 4.6, 0], l0: [1.4, 4.2, -13.8], l1: [1.4, 4.2, -13.8] },
  { p0: [-3, 7, 6], p1: [-2, 6.5, 3], l0: [0.8, 4.4, -14.5], l1: [0.8, 4.4, -14.5] },
  { p0: [0, 9, 13], p1: [0, 8.5, 10.5], l0: [0, 5, -15.5], l1: [0, 5, -15.5] },
];
// ---- cámara + posar (movimiento continuo en todo beat: sin lageeos) ----
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => {
    g.visible = (MODO === 'sistema') ? (i <= b) : (i === b);
    if (g.visible) g.position.y = Math.sin(t * 1.9 + i * 1.3) * 0.03;
  });
  overlayGrupos.forEach((g, i) => { g.visible = (i === b); });
  for (const tb of TEXTOS_BEAT) tb.m.visible = (MODO !== 'sistema' || b === tb.idx);
  flechas.forEach(g => {
    const u = g.userData;
    g.visible = (MODO === 'sistema') ? (b >= u.idx) : (b === u.idx);
    if (!g.visible) return;
    const fr = (t * 0.42 + u.off) % 1;
    if (u.tipo === 'arco') {
      const th = u.a0 + fr * (u.a1 - u.a0);
      u.esfera.position.set(u.R * Math.cos(th), u.R * Math.sin(th), 0.15);
    } else {
      u.esfera.position.set(u.x1 + (u.x2 - u.x1) * fr, u.y1 + (u.y2 - u.y1) * fr, u.z + 0.15);
    }
    const sc = (b === u.idx) ? 0.55 + 0.45 * suave(clamp01(kBeat * 1.6)) : 1;
    g.scale.setScalar(sc);
  });
  if (MED) {
    const prev = b > 0 ? MED.niveles[b - 1] : MED.niveles[0];
    const nivel = lerp(prev, MED.niveles[b], suave(clamp01(kBeat * 1.5)));
    const alto = 0.35 + nivel * 4.55;
    MED.barra.scale.y = alto;
    MED.barra.position.y = 0.45 + alto / 2;
  }
  for (const fn of ANIM) fn(t, b, kBeat);
  camaraEn(t);
  // personaje: se desplaza suave entre beats + animarChar (gestos, balanceo, parpadeo)
  animarChar(pers, TEX_P, t, b, PIE * ESC_P);
  if (typeof PRESENTADOR !== 'undefined' && PRESENTADOR) {
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
    persGrupo.position.copy(camera.position).addScaledVector(fwd, 12).addScaledVector(right, -2.0).addScaledVector(up2, -3.7);
    persGrupo.rotation.y = Math.atan2(camera.position.x - persGrupo.position.x, camera.position.z - persGrupo.position.z);
    persGrupo.rotation.z = Math.sin(t * 1.6) * 0.02;
    if (persSombra) persSombra.visible = false;
  } else {
    const posA = CHARPOS[Math.max(0, b - 1)], posB = CHARPOS[b];
    const kk = b === 0 ? 1 : suave(clamp01(kBeat * 1.45));
    const px = lerp(posA[0], posB[0], kk) + Math.sin(t * 1.7) * 0.09;
    const pz = lerp(posA[1], posB[1], kk);
    const py = lerp((typeof CHAR_Y !== 'undefined' ? CHAR_Y[Math.max(0, b - 1)] : 0),
                    (typeof CHAR_Y !== 'undefined' ? CHAR_Y[b] : 0), kk) + Math.abs(Math.sin(t * 2.4)) * 0.05;
    persGrupo.position.set(px, py, pz);
    persGrupo.rotation.z = Math.sin(t * 1.5) * 0.03;
    persGrupo.rotation.y = Math.sin(t * 0.8) * 0.12;
    if (persSombra) { persSombra.position.x = px; persSombra.position.z = pz + 0.4; persSombra.visible = py < 1.2; }
  }
  if (typeof EXTRA_POSAR !== 'undefined' && EXTRA_POSAR) EXTRA_POSAR(t, b, kBeat);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
