// Planeta Curioso 60 · El pez loro que fabrica las playas de arena blanca (tanda 60 n.º 3, lote 1)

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

// PLANETA CURIOSO · SISTEMA: pez loro (coral -> pico -> tritura -> arena -> playa)
scene.fog = new THREE.Fog(0x1e7a9e, 60, 250);
FND.cielo(scene, { arriba: '#8fd8ee', medio: '#2e96c2', abajo: '#0e5a7a', nubes: 0, semilla: 71 });
FND.suelo(scene, { color: 0xe8d8a8, manchas: ['#d8c28a', '#f4e8c2', '#b8d8c2'], radio: 92, x: 0, z: -26, y: -0.05, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
const sup = plano(entorno, 95, 48, 0xd8f6ff, 0, 16.8, -20, 0.45); sup.rotation.x = Math.PI / 2;
for (let i = 0; i < 6; i++) { const r = plano(entorno, 2.4 + (i % 3), 18, 0xe8fbff, -15 + i * 6, 8.5, -25 - (i % 2) * 4, 0.12); r.rotation.z = 0.3; }
bolaBasica(entorno, 2.7, 0xfff3a0, 14, 15.6, -40, 0.85);
// arrecife de coral (izquierda/centro): ramas, abanicos, cerebros
function coral(x, z, s, semilla) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); scene.add(g);
  const rngC = rngSemilla(semilla); const cols = [0xe77fb1, 0xf2762e, 0xd2483d, 0x9a6ae0, 0xf2c53d, 0x2ec4b6];
  bola(g, 1.5, 0x8a7a6a, 0, 0.35, 0).scale.set(1.4, 0.5, 1);
  for (let i = 0; i < 9; i++) { const a = rngC() * 6.28, rr2 = rngC() * 1.5; const col = cols[i % cols.length];
    if (i % 3 === 0) { const ab = bola(g, 0.85, col, Math.cos(a) * rr2, 1.25, Math.sin(a) * rr2); ab.scale.set(1, 1.25, 0.18); ab.rotation.y = rngC() * 3; }
    else if (i % 3 === 1) { for (let r2 = 0; r2 < 4; r2++) { const rama = cil(g, 0.09, 0.16, 1.5, col, Math.cos(a) * rr2 + entre(rngC, -0.3, 0.3), 1.05, Math.sin(a) * rr2, 6); rama.rotation.z = entre(rngC, -0.55, 0.55); rama.rotation.x = entre(rngC, -0.4, 0.4); bola(g, 0.15, 0xffffff, rama.position.x + entre(rngC, -0.4, 0.4), 1.85, rama.position.z); } }
    else { const ce = bola(g, 0.72, col, Math.cos(a) * rr2, 0.62, Math.sin(a) * rr2); ce.scale.y = 0.72;
      for (let v = 0; v < 3; v++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.5 - v * 0.13, 0.05, 6, 20), TOON(0xffffff)); an.rotation.x = Math.PI / 2; an.position.set(ce.position.x, 0.95 + v * 0.16, ce.position.z); g.add(an); } } }
  for (let i = 0; i < 6; i++) { const al = bola(g, 0.6, 0x3f9e4d, entre(rngC, -1.7, 1.7), 0.75, entre(rngC, -1, 1)); al.scale.set(0.35, 1.5, 0.14); al.rotation.z = entre(rngC, -0.5, 0.5); }
  return g;
}
coral(-7.5, -18, 1.5, 11); coral(-2, -21, 1.8, 12); coral(3.5, -19, 1.35, 13); coral(-12.5, -15, 1.1, 14); coral(8, -23, 1.6, 15); coral(-5, -13.5, 0.95, 16);
for (const [rx, rz, rr2] of [[-14, -22, 2.2], [12, -18, 2.0], [0, -26, 2.5]]) { const p = FND.prop('roca', { r: rr2, color: 0x7a8a8a, semilla: rx }); p.position.set(rx, 0, rz); entorno.add(p); }
// playa a la derecha: montículo, palmera, sombrilla
const playa = new THREE.Group(); playa.position.set(9.6, 0, -14.5); scene.add(playa);
{
  const mont = bola(playa, 5.2, 0xf4e3b2, 0, -0.6, 0); mont.scale.set(1.25, 0.52, 0.95);
  const mont2 = bola(playa, 3.4, 0xeed9a0, -2.6, -0.5, 1.6); mont2.scale.set(1.3, 0.45, 0.9);
  let px = 1.6, py = 1.6;
  for (let i = 0; i < 5; i++) { const seg = cil(playa, 0.2 - i * 0.02, 0.24 - i * 0.02, 1.5, 0x8a6a44, px, py + 0.7, -0.6, 8); seg.rotation.z = -0.22; px += 0.34; py += 1.42; }
  const copaP = new THREE.Group(); copaP.position.set(px + 0.2, py + 0.5, -0.6); playa.add(copaP); playa.userData.copa = copaP;
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; const hoja = bola(copaP, 1.5, i % 2 ? 0x3f9e4d : 0x57b84a, Math.cos(a) * 1.6, 0.25 - Math.abs(Math.sin(a)) * 0.3, Math.sin(a) * 1.6); hoja.scale.set(1.5, 0.16, 0.42); hoja.rotation.y = -a; hoja.rotation.z = Math.cos(a) * -0.42; }
  bola(playa, 0.34, 0x6e4a2e, px - 0.1, py + 0.05, -0.35); bola(playa, 0.3, 0x6e4a2e, px + 0.45, py, -0.85);
  const somb = cono(playa, 2.0, 0.75, 0xd2483d, -1.8, 3.6, 1.8, 14); cil(playa, 0.07, 0.09, 2.6, 0x8a6a44, -1.8, 2.3, 1.8, 7);
  const concha = bola(playa, 0.42, 0xe88bb0, -3.4, 1.15, 2.6); concha.scale.set(1, 0.55, 0.8);
  const estrella = new THREE.Group(); estrella.position.set(-0.6, 1.35, 3.1); estrella.rotation.x = -Math.PI / 2 + 0.25; playa.add(estrella);
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; const brazoE = cono(estrella, 0.2, 0.85, 0xf2762e, Math.cos(a) * 0.42, Math.sin(a) * 0.42, 0, 7); brazoE.rotation.z = a - Math.PI / 2; }
  bola(estrella, 0.3, 0xf28a3d, 0, 0, 0.08);
}
reg(t => { playa.userData.copa.rotation.z = Math.sin(t * 0.9) * 0.045; playa.userData.copa.rotation.x = Math.cos(t * 0.7) * 0.03; });
// PEZ LORO protagonista (turquesa, pico blanco)
const loro = new THREE.Group(); loro.scale.setScalar(1.18); scene.add(loro);
{
  const cu = bola(loro, 1.25, 0x1eb8a6, 0, 0, 0); cu.scale.set(1.45, 0.82, 0.55);
  const panza = bola(loro, 1.05, 0x7fe7d8, 0.15, -0.42, 0); panza.scale.set(1.3, 0.55, 0.48);
  for (let i = 0; i < 4; i++) { const fr = bola(loro, 1.18 - i * 0.1, [0x149a8a, 0x2ec4b6, 0xe77fb1, 0xf2c53d][i], -0.5 - i * 0.42, 0.08, 0); fr.scale.set(0.34, 0.78, 0.5); }
  const cola = cono(loro, 0.85, 1.5, 0xe77fb1, -2.35, 0, 0); cola.rotation.z = Math.PI / 2; cola.scale.z = 0.3;
  const aletaD = caja(loro, 1.7, 0.55, 0.1, 0x149a8a, -0.25, 0.95, 0); aletaD.rotation.z = -0.12;
  const aletaP = bola(loro, 0.55, 0xf2c53d, 0.55, -0.35, 0.62); aletaP.scale.set(1.1, 0.55, 0.18); loro.userData.aleta = aletaP;
  bola(loro, 0.62, 0x2ec4b6, 1.55, 0.22, 0).scale.set(0.95, 0.9, 0.72);
  const pico = caja(loro, 0.62, 0.52, 0.62, 0xf7f1de, 2.25, -0.02, 0); pico.rotation.z = -0.15;
  caja(loro, 0.5, 0.14, 0.64, 0xd8c8a8, 2.28, -0.3, 0);
  bola(loro, 0.17, 0x14181c, 1.72, 0.48, 0.5); bola(loro, 0.17, 0x14181c, 1.72, 0.48, -0.5);
  bolaBasica(loro, 0.06, 0xffffff, 1.79, 0.56, 0.6);
  bola(loro, 0.3, 0xe88bb0, 1.35, 0.05, 0.55).scale.set(0.8, 0.6, 0.3);
}
reg(t => { const a = t * 0.34; loro.position.set(Math.cos(a) * 4.3 + 1.6, 7.3 + Math.sin(t * 1.5) * 0.6, -16.2 + Math.sin(a) * 2.0); loro.rotation.y = -a - Math.PI / 2 + Math.PI; loro.rotation.z = Math.sin(t * 2.6) * 0.08; loro.userData.aleta.rotation.x = Math.sin(t * 7) * 0.55; });
// peces acompañantes + tortuga
const peces = [];
for (let i = 0; i < 8; i++) { const p = pez([0xf2c53d, 0xe77fb1, 0x7ec3ee, 0xf2762e][i % 4], 0.5 + (i % 3) * 0.15, 0x37424e); scene.add(p);
  peces.push({ p, prm: { cx: entre(rngE, -7, 5), cy: 3 + (i % 4) * 2.2, cz: -17 + entre(rngE, -3, 3), rx: 4.5 + (i % 3) * 2, rz: 1.7, vel: (i % 2 ? -1 : 1) * (0.36 + i * 0.03), fase: i * 1.5 } }); }
reg(t => { peces.forEach(o => nadar(o.p, o.prm, t)); });
const tortuga = new THREE.Group(); scene.add(tortuga);
{
  const cap = bola(tortuga, 1.25, 0x4e7a3a, 0, 0, 0); cap.scale.set(1.3, 0.55, 1);
  for (let i = 0; i < 5; i++) { const m = bola(tortuga, 0.42, 0x6e9a4d, -0.8 + (i % 3) * 0.8, 0.52, (i < 3 ? -0.45 : 0.45)); m.scale.y = 0.35; }
  bola(tortuga, 0.42, 0x8aaa6a, 1.75, 0.05, 0); bola(tortuga, 0.1, 0x14181c, 1.98, 0.2, 0.28); bola(tortuga, 0.1, 0x14181c, 1.98, 0.2, -0.28);
  tortuga.userData.aletas = [];
  for (const [ax, az] of [[0.9, 1.15], [0.9, -1.15], [-0.95, 1.05], [-0.95, -1.05]]) { const al = bola(tortuga, 0.62, 0x8aaa6a, ax, -0.15, az); al.scale.set(1.25, 0.22, 0.55); tortuga.userData.aletas.push(al); }
}
reg(t => { const a = t * 0.17 + 2; tortuga.position.set(Math.cos(a) * 9, 10.8 + Math.sin(t * 0.9) * 0.5, -19 + Math.sin(a) * 3); tortuga.rotation.y = -a - Math.PI / 2 + Math.PI; tortuga.userData.aletas.forEach((al, i) => { al.rotation.x = Math.sin(t * 2.4 + i * 1.6) * 0.4; }); });
flujo(65, { x: 0, y0: 0.4, y1: 15, z: -17, rx: 14, rz: 5, color: 0xd8f6ff, r: 0.13, vel: 0.28, op: 0.6, semilla: 79 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#0e4a3a', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 6 });
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'despeinado', ropa: '#1e8a9e', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz']);
flechaArco(-1, 6.6, -12.8, 7.2, 2.45, 1.3, 1, 0.1, 0xf2a03d);
flechaArco(-1, 6.6, -12.8, 7.2, 1.05, 0.1, 2, 0.4, 0xf2a03d);
flechaArco(-1, 6.6, -12.8, 7.2, -0.15, -1.2, 3, 0.7, 0xf2a03d);
flechaArco(-1, 6.6, -12.8, 7.2, -1.45, -2.45, 5, 0.25, 0xf2a03d);
flechaArco(-1, 6.6, -12.8, 7.2, 2.7, 3.55, 7, 0.55, 0xf2a03d);
crearBeats([
  g => { textoAt(g, '¿DE DÓNDE SALE\nLA ARENA?', -0.6, 14.6, 1, 10.2, '#ffffff', 230); etiqueta(g, 'PLAYA BLANCA', 4.7, 6.0, 2, 6.0); },
  g => { etiqueta(g, 'PICO DURO', -4.6, 12.0, 1, 5.4); guia(g, -4.0, 11.9, 1, -1.4, 8.6, 1);
    g.userData.migas = []; const rngM = rngSemilla(83); for (let i = 0; i < 16; i++) { const m = bolaBasica(g, 0.12, i % 2 ? 0xf7f1de : 0xe88bb0, entre(rngM, -5, 2), entre(rngM, 3.5, 7), entre(rngM, 0.5, 2.5), 0.9); m.userData = { y0: m.position.y, fase: rngM() * 6.28 }; g.userData.migas.push(m); } },
  g => { etiqueta(g, 'TRITURA EN LA GARGANTA', 3.0, 13.2, 1, 9.2);
    g.userData.engranes = []; for (const [ex, ey, col] of [[-4.6, 8.6, 0xf2c53d], [-2.7, 7.6, 0xf2762e], [-4.4, 6.2, 0x2ec4b6]]) { const en = new THREE.Group(); en.position.set(ex, ey, 1.6); g.add(en);
      const discoE = cil(en, 0.95, 0.95, 0.34, col, 0, 0, 0, 18); discoE.rotation.x = Math.PI / 2;
      for (let d = 0; d < 8; d++) { const a = d / 8 * 6.28; caja(en, 0.34, 0.42, 0.34, col, Math.cos(a) * 1.08, Math.sin(a) * 1.08, 0); }
      bola(en, 0.3, 0x37424e, 0, 0, 0.2); g.userData.engranes.push(en); }
    textoAt(g, 'POLVO FINO', 3.4, 6.4, 1.5, 7.4, '#ffffff', 250); },
  g => { etiqueta(g, 'ARENA LIMPIA', -4.5, 11.4, 1, 6.0); g.userData.arena = [];
    const rngA = rngSemilla(87); for (let i = 0; i < 22; i++) { const m = bolaBasica(g, 0.11, 0xf4e3b2, entre(rngA, 1.5, 6.5), 6, entre(rngA, 0.5, 3), 0.95); m.userData = { off: rngA(), bx: m.position.x }; g.userData.arena.push(m); }
    const mont = bola(g, 2.2, 0xf4e3b2, 4.2, 0.1, 2.2); mont.scale.set(1.4, 0.5, 1); g.userData.mont = mont; },
  g => { textoAt(g, 'CIENTOS DE KG\nAL AÑO', -0.6, 14.4, 1, 9.8, '#ffd23f', 240);
    g.userData.barras = barrasContador(g, 4.6, 1.2, 2.2, 6, 0xf2c53d, 0.66, 4.8); },
  g => { etiqueta(g, 'LIMPIA EL ARRECIFE', -3.8, 12.6, 1, 8.0); guia(g, -3.0, 12.5, 1, -1.1, 9.0, 1);
    for (let i = 0; i < 5; i++) { const br = bolaBasica(g, 0.2, 0x7fe7a0, -6.5 + i * 2.6, 4.6 + (i % 2) * 1.6, 2.2, 0.85); br.userData = { fase: i }; (g.userData.brillos = g.userData.brillos || []).push(br); } },
  g => { const luna = FND.prop('luna', { r: 1.9 }); luna.position.set(6.8, 13.4, -2); g.add(luna);
    const burb = bolaBasica(g, 3.1, 0xbfeef6, -1, 6.6, 1.2, 0.22); burb.scale.set(1.25, 0.85, 0.8); g.userData.burb = burb;
    etiqueta(g, 'PIJAMA DE MOCO', -4.3, 11.8, 1, 6.8);
    const rngS = rngSemilla(89); for (let i = 0; i < 20; i++) bolaBasica(g, 0.11, 0xffffff, entre(rngS, -9, 9), entre(rngS, 9, 15.5), entre(rngS, -2, 1), 0.9); },
  g => { textoAt(g, 'GRACIAS,\nPEZ LORO', -0.6, 15.0, 1, 9.4, '#ffd23f', 250); etiqueta(g, '¿Y LAS ISLAS?', 4.6, 6.8, 2, 6.2); },
], [[0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.migas) g.userData.migas.forEach(m => { m.position.y = m.userData.y0 + Math.sin(t * 2.6 + m.userData.fase) * 0.3; });
  if (g.userData.engranes) g.userData.engranes.forEach((en, i) => { en.rotation.z = t * (i % 2 ? -1.6 : 1.6); });
  if (g.userData.arena) g.userData.arena.forEach(m => { const fr = (t * 0.4 + m.userData.off) % 1; m.position.y = 6.4 - fr * 5.6; m.position.x = m.userData.bx + Math.sin(t * 2 + m.userData.off * 8) * 0.2; });
  if (g.userData.mont) { const s = 0.75 + popK(k, 0, 0.7) * 0.45; g.userData.mont.scale.set(1.4 * s, 0.5 * s, s); }
  if (g.userData.barras) setBarras(g.userData.barras, popK(k, 0, 0.75), t);
  if (g.userData.brillos) g.userData.brillos.forEach(br => { const s = 1 + Math.sin(t * 4 + br.userData.fase * 1.7) * 0.45; br.scale.setScalar(s); });
  if (g.userData.burb) { const s = 1 + Math.sin(t * 1.8) * 0.045; g.userData.burb.scale.set(1.25 * s, 0.85 * s, 0.8); }
});
const PLANOS = [
  { p0: [2, 8, 11], p1: [0, 7.6, 8.5], l0: [0.5, 6.2, -17], l1: [0.5, 6.2, -17] },
  { p0: [-4.5, 7.5, 7], p1: [-3.8, 7.2, 4.5], l0: [-1, 6.2, -16.5], l1: [-1, 6.2, -16.5] },
  { p0: [4, 8.5, 8], p1: [3.2, 8.2, 5.5], l0: [-0.5, 7, -17], l1: [-0.5, 7, -17] },
  { p0: [0, 6.5, 10], p1: [0, 6.2, 7.5], l0: [1, 5.2, -16.5], l1: [1, 5.2, -16.5] },
  { p0: [-3.5, 8, 10], p1: [-2.8, 7.6, 7.5], l0: [0.5, 6.6, -17], l1: [0.5, 6.6, -17] },
  { p0: [4.5, 7, 8], p1: [3.8, 6.7, 5.5], l0: [-0.5, 6, -17], l1: [-0.5, 6, -17] },
  { p0: [0, 8.5, 9], p1: [0, 8.1, 6.5], l0: [-0.5, 7, -17], l1: [-0.5, 7, -17] },
  { p0: [0, 10.5, 23], p1: [0, 10, 20], l0: [0.5, 6.6, -17], l1: [0.5, 6.6, -17] },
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
