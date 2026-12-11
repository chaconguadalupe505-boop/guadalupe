// Récords y Extremos · El hombre que sobrevivió a dos bombas atómicas (tanda 60 n.º 4, lote 1)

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

// RÉCORDS Y EXTREMOS · MOTION: Tsutomu Yamaguchi (tipografía, timeline, paloma de paz)
fondoMotion({ base: '#241a14', patron: '#3a2a1e', acento: '#f2a03d', semilla: 71 });
presentador({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#6a6a72', estiloPelo: 'despeinado', ropa: '#37424e', camisa: '#f7f1de', corbata: '#8a2e2e', gafas: true, brazos: 'gesto' },
  ['preocupada', 'normal', 'preocupada', 'normal', 'preocupada', 'sorpresa', 'feliz', 'normal']);
function ciudadSilueta(padre, x, y, z, col, semilla) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  const rngC = rngSemilla(semilla);
  for (let i = 0; i < 9; i++) { const h = entre(rngC, 1.8, 4.6); caja(g, 1.05, h, 0.8, col, -3.4 + i * 0.86, h / 2, entre(rngC, -0.4, 0.4));
    for (let v = 0; v < 5; v++) plano(g, 0.26, 0.34, 0xffd98a, -3.4 + i * 0.86 + entre(rngC, -0.26, 0.26), entre(rngC, 0.5, h - 0.3), 0.46); }
  return g;
}
function solNaciente(padre, x, y, z, s) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bolaBasica(g, 1.5, 0xfff3d8, 0, 0, 0); bolaBasica(g, 2.1, 0xffd98a, 0, 0, -0.3, 0.4);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; const r = caja(g, 0.34, 1.3, 0.2, 0xf2a03d, Math.cos(a) * 2.5, Math.sin(a) * 2.5, 0); r.rotation.z = a - Math.PI / 2; }
  g.userData = { y0: y }; return g;
}
function paloma(padre, x, y, z, s) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cu = bola(g, 0.62, 0xffffff, 0, 0, 0); cu.scale.set(1.45, 0.78, 0.7);
  bola(g, 0.36, 0xffffff, 0.92, 0.34, 0);
  const pico = cono(g, 0.13, 0.42, 0xf2a03d, 1.32, 0.3, 0); pico.rotation.z = -Math.PI / 2;
  bola(g, 0.07, 0x14181c, 1.02, 0.46, 0.26); bola(g, 0.07, 0x14181c, 1.02, 0.46, -0.26);
  const a1 = caja(g, 1.15, 0.12, 1.7, 0xf2f7fb, -0.15, 0.32, 0.95); const a2 = caja(g, 1.15, 0.12, 1.7, 0xe8eef4, -0.15, 0.32, -0.95);
  const cola = caja(g, 1.15, 0.12, 0.95, 0xe8eef4, -1.15, 0.08, 0); cola.rotation.z = 0.22;
  const rama = cil(g, 0.05, 0.05, 0.85, 0x4e8a3e, 1.55, 0.12, 0, 6); rama.rotation.z = 1.1;
  bola(g, 0.17, 0x5da244, 1.85, 0.3, 0.1).scale.set(1.3, 0.55, 0.6); bola(g, 0.15, 0x4e8a3e, 1.72, 0.02, -0.12).scale.set(1.3, 0.55, 0.6);
  g.userData = { a1, a2, x0: x, y0: y, fase: x * 1.7 }; return g;
}
const TEX_YAMA = texAnim({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#2a2a2e', estiloPelo: 'despeinado', ropa: '#4a5a6a', camisa: '#f7f1de', corbata: '#37424e', cara: 'normal' });
const TEX_YAMA_VIEJO = texAnim({ piel: '#f2c9a0', iris: '#3a2a20', pelo: '#d8d8dc', estiloPelo: 'despeinado', ropa: '#5a4a3a', camisa: '#f7f1de', cara: 'feliz' });
crearBeats([
  g => { textoAt(g, 'DOS BOMBAS\nATÓMICAS', 0.6, 12.6, 1.5, 9.6, '#ffffff', 255);
    g.userData.soles = [solNaciente(g, -3.4, 7.6, 1.4, 1.0), solNaciente(g, 4.2, 7.6, 1.4, 1.0)];
    ciudadSilueta(g, -3.2, 1.2, 1.2, 0x4a3a30, 81); ciudadSilueta(g, 4.4, 1.2, 1.2, 0x3a3a44, 83);
    etiqueta(g, 'Y SOBREVIVIÓ', 0.6, 4.4, 1.9, 6.6); },
  g => { textoAt(g, 'TSUTOMU\nYAMAGUCHI', 0.6, 12.8, 1.5, 9.4, '#ffd23f', 250);
    const yama = persona(g, TEX_YAMA[0], 2.6, 1.3, 1.5, 1.25); g.userData.yama = yama;
    ciudadSilueta(g, -3.6, 1.2, 1.1, 0x4a3a30, 85);
    etiqueta(g, 'HIROSHIMA', -3.4, 7.4, 1.6, 6.0);
    const maletin = caja(g, 1.35, 1.0, 0.5, 0x8a5a32, 4.6, 2.2, 1.9); caja(g, 0.7, 0.16, 0.2, 0x6a4226, 4.6, 2.85, 1.9); },
  g => { textoAt(g, '6 DE AGOSTO', 0.6, 12.8, 1.5, 9.6, '#ff8a5c', 270);
    textoAt(g, '1945', 0.6, 10.1, 1.5, 6.4, '#ffffff', 280);
    g.userData.soles = [solNaciente(g, 0.6, 6.4, 1.4, 1.55)];
    ciudadSilueta(g, 0.6, 1.1, 1.1, 0x4a3a30, 87);
    etiqueta(g, 'PERO VIVIÓ', 0.6, 4.2, 2.0, 6.2); },
  g => { textoAt(g, 'VOLVIÓ A\nNAGASAKI', 0.6, 12.8, 1.5, 9.2, '#7fe7ff', 255);
    const tren = new THREE.Group(); tren.position.set(0.6, 3.4, 1.5); g.add(tren); g.userData.tren = tren;
    caja(tren, 7.6, 1.9, 1.8, 0x3d6a4a, 0, 1.35, 0); caja(tren, 7.9, 0.4, 2.0, 0x2e4a36, 0, 2.5, 0);
    for (let i = 0; i < 7; i++) plano(tren, 0.72, 0.85, 0xffd98a, -3.1 + i * 1.05, 1.55, 0.92);
    for (const wx of [-3.0, -1.9, 1.9, 3.0]) { const r = cil(tren, 0.52, 0.52, 0.3, 0x2e2a26, wx, 0.52, 0.85, 14); r.rotation.x = Math.PI / 2; }
    caja(g, 11.5, 0.18, 0.3, 0x8a939c, 0.6, 2.6, 2.4); caja(g, 11.5, 0.18, 0.3, 0x8a939c, 0.6, 2.6, 1.1);
    for (let i = 0; i < 9; i++) caja(g, 0.5, 0.14, 1.9, 0x6a4a32, -4.6 + i * 1.3, 2.48, 1.75);
    g.userData.vapor = []; for (let i = 0; i < 6; i++) { const v = bola(g, 0.42, 0xffffff, 3.6 + i * 0.5, 6.6 + i * 0.35, 1.6); v.material.transparent = true; v.material.opacity = 0.55; v.userData = { x0: v.position.x, y0: v.position.y, fase: i * 0.9 }; g.userData.vapor.push(v); } },
  g => { textoAt(g, '9 DE AGOSTO', 0.6, 12.8, 1.5, 9.6, '#ff8a5c', 270);
    textoAt(g, 'LA SEGUNDA', 0.6, 10.1, 1.5, 8.8, '#ffffff', 250);
    g.userData.soles = [solNaciente(g, 0.6, 6.4, 1.4, 1.55)];
    ciudadSilueta(g, 0.6, 1.1, 1.1, 0x3a3a44, 89);
    etiqueta(g, 'OTRA VEZ CERCA', 0.6, 4.2, 2.0, 7.2); },
  g => { textoAt(g, 'ÚNICO\nRECONOCIDO', 0.6, 12.8, 1.5, 9.4, '#ffd23f', 255);
    const doc = new THREE.Group(); doc.position.set(0.6, 5.6, 1.5); doc.rotation.z = -0.04; g.add(doc); g.userData.doc = doc;
    caja(doc, 5.6, 4.2, 0.22, 0xf7f1de, 0, 0, 0);
    for (let i = 0; i < 5; i++) caja(doc, 4.3 - (i % 2) * 0.9, 0.3, 0.26, 0x9aa0a6, -0.3 + (i % 2) * 0.45, 1.35 - i * 0.62, 0.02);
    const sello = cil(doc, 0.78, 0.78, 0.3, 0xd2483d, 1.75, -1.35, 0.1, 20); sello.rotation.x = Math.PI / 2;
    textoAt(doc, '印', 1.75, -1.35, 0.32, 1.0, '#ffffff', 320);
    const cinta1 = caja(doc, 0.55, 1.7, 0.14, 0xd2483d, -2.1, -2.4, 0); cinta1.rotation.z = 0.18;
    const cinta2 = caja(doc, 0.55, 1.7, 0.14, 0x3d7bd9, -1.45, -2.4, 0); cinta2.rotation.z = -0.18;
    const medalla = cil(doc, 0.72, 0.72, 0.26, 0xf2c53d, -1.78, -1.55, 0.12, 20); medalla.rotation.x = Math.PI / 2;
    etiqueta(g, 'POR JAPÓN', 0.6, 1.6, 1.9, 6.0); },
  g => { textoAt(g, '93 AÑOS', 0.6, 12.8, 1.5, 9.2, '#7fe7a0', 300);
    const yama = persona(g, TEX_YAMA_VIEJO[0], 0.2, 1.2, 1.5, 1.2); g.userData.yama = yama;
    g.userData.palomas = [paloma(g, 2.6, 8.6, 1.7, 1.15), paloma(g, 4.6, 6.8, 1.5, 0.9), paloma(g, 0.8, 10.0, 1.6, 0.8)];
    etiqueta(g, 'MENSAJE DE PAZ', 2.2, 2.4, 1.9, 6.2); },
  g => { textoAt(g, 'RESISTENCIA\nY MEMORIA', 0.6, 12.8, 1.5, 9.6, '#ffffff', 245);
    g.userData.palomas = [paloma(g, 0.6, 8.2, 1.6, 1.5)];
    g.userData.barras = barrasContador(g, 0.9, 1.3, 1.7, 8, 0xf2a03d, 0.72, 3.6);
    etiqueta(g, '¿QUIÉN VIVIÓ MÁS?', 0.6, 6.0, 1.9, 7.6); },
], [[0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.soles) g.userData.soles.forEach((s, i) => { s.rotation.z = t * (i ? -0.16 : 0.16); s.position.y = s.userData.y0 + Math.sin(t * 1.2 + i * 2) * 0.18; });
  if (g.userData.yama) animarChar(g.userData.yama, [b === 6 ? TEX_YAMA_VIEJO : TEX_YAMA], t, 0, 1.3 + PIE * 1.25);
  if (g.userData.tren) { g.userData.tren.position.x = 0.6 + Math.sin(t * 0.85) * 1.15; g.userData.tren.position.y = 3.4 + Math.abs(Math.sin(t * 7)) * 0.045; }
  if (g.userData.vapor) g.userData.vapor.forEach(v => { const fr = (t * 0.4 + v.userData.fase * 0.16) % 1; v.position.y = v.userData.y0 + fr * 1.7; v.position.x = v.userData.x0 - fr * 1.3; v.scale.setScalar(0.7 + fr * 0.9); v.material.opacity = 0.55 - fr * 0.4; });
  if (g.userData.doc) { g.userData.doc.rotation.z = -0.04 + Math.sin(t * 1.25) * 0.035; g.userData.doc.position.y = 5.6 + Math.sin(t * 1.5) * 0.16; }
  if (g.userData.palomas) g.userData.palomas.forEach(p => { const u = p.userData; p.position.x = u.x0 + Math.sin(t * 0.75 + u.fase) * 0.85; p.position.y = u.y0 + Math.sin(t * 1.9 + u.fase) * 0.42; const f = Math.sin(t * 8.5 + u.fase) * 0.62; u.a1.rotation.x = f; u.a2.rotation.x = -f; p.rotation.y = Math.cos(t * 0.75 + u.fase) * 0.4; });
  if (g.userData.barras) setBarras(g.userData.barras, popK(k, 0, 0.8), t);
});
const PLANOS = [
  { p0: [0, 7.6, 7], p1: [0, 7.3, 4.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [2.2, 7.2, 6], p1: [1.8, 7, 3.5], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [-2.2, 7.4, 6], p1: [-1.8, 7.1, 3.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [0, 7.8, 7.5], p1: [0, 7.5, 5], l0: [0.4, 7.4, -12], l1: [0.4, 7.4, -12] },
  { p0: [1.8, 7.4, 7], p1: [1.4, 7.1, 4.5], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [-1.8, 7.2, 6.5], p1: [-1.4, 7, 4], l0: [0.4, 7.0, -12], l1: [0.4, 7.0, -12] },
  { p0: [0, 7.6, 7], p1: [0, 7.3, 4.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
  { p0: [0, 7.8, 9], p1: [0, 7.5, 6.5], l0: [0.4, 7.2, -12], l1: [0.4, 7.2, -12] },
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
