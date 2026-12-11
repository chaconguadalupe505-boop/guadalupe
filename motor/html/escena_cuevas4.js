// lote 6 tanda 60 n.º 4 · cuevas4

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

// CUEVAS · SISTEMA: Altamira, ciclo descubrimiento->duda->prueba->protección (flechas + contadores)
scene.fog = new THREE.Fog(0x2a2118, 48, 220);
FND.cielo(scene, { arriba: '#241a12', medio: '#4a3826', abajo: '#8a6a44', nubes: 6, semilla: 71 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x3a2c1e, ancho: 360, alto: 58, y: 15, z: -98, semilla: 72 });
FND.suelo(scene, { color: 0x6e5638, manchas: ['#5d4830', '#7d6440', '#4e3a26'], radio: 88, x: 0, z: -26, y: -0.02, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
// paredes y techo de la cueva con rocas en capas
for (let i = 0; i < 30; i++) { const lado = i % 2 ? -1 : 1; const p = FND.prop('roca', { r: entre(rngE, 1.6, 3.4), semilla: i * 3 }); p.position.set(lado * entre(rngE, 11, 19), entre(rngE, 0, 3), entre(rngE, -30, -8)); entorno.add(p); }
for (let i = 0; i < 12; i++) { const p = FND.prop('roca', { r: entre(rngE, 2.2, 4.2), semilla: i * 7 }); p.position.set(entre(rngE, -17, 17), entre(rngE, 11, 16), entre(rngE, -32, -20)); entorno.add(p); }
const estalactitas = [];
for (let i = 0; i < 18; i++) { const x = entre(rngE, -15, 15), z = entre(rngE, -28, -11); const h = entre(rngE, 2.2, 4.6);
  const e = cono(entorno, entre(rngE, 0.4, 0.8), h, i % 2 ? 0x8a7452 : 0x9a8462, x, 13.5 - h / 2, z, 9); e.rotation.x = Math.PI; estalactitas.push(e);
  if (i % 3 === 0) { const gota = bolaBasica(entorno, 0.11, 0xbfe3f2, x, 13.5 - h, z, 0.9); gota.userData = { off: rngE(), y0: 13.5 - h }; } }
for (let i = 0; i < 10; i++) { const e = cono(entorno, entre(rngE, 0.5, 0.95), entre(rngE, 1.4, 2.8), 0x8a7452, entre(rngE, -14, 14), 0.9, entre(rngE, -26, -10), 9); }
for (let i = 0; i < 14; i++) { const p = bola(entorno, entre(rngE, 0.3, 0.8), i % 2 ? 0x7d6440 : 0x5d4830, entre(rngE, -13, 13), 0.18, entre(rngE, -24, -8)); p.scale.y = 0.5; }
// antorchas con llama viva a los lados
const llamas = [];
for (const sx of [-1, 1]) { const g = new THREE.Group(); g.position.set(sx * 7.6, 0, -11.5); scene.add(g);
  cil(g, 0.14, 0.2, 3.4, 0x5a4030, 0, 1.7, 0, 8); cil(g, 0.42, 0.26, 0.7, 0x37424e, 0, 3.6, 0, 10);
  const f1 = cono(g, 0.5, 1.5, 0xf2762e, 0, 4.6, 0, 10); const f2 = cono(g, 0.28, 1.0, 0xffd23f, 0, 4.5, 0.12, 10);
  llamas.push({ f1, f2, fase: sx }); }
reg(t => { llamas.forEach(l => { const s = 1 + Math.sin(t * 8 + l.fase * 3) * 0.18; l.f1.scale.set(s, 1 + Math.sin(t * 10 + l.fase) * 0.22, s); l.f1.rotation.z = Math.sin(t * 5 + l.fase) * 0.09; l.f2.scale.set(2 - s, 1 + Math.cos(t * 9) * 0.2, 2 - s); }); });
FND.particulas(scene, { n: 60, color: 0xffd9a0, size: 0.34, centro: [0, 6, -14], dims: [32, 12, 18], vel: 0.3, opacidad: 0.5, semilla: 75 });
flujo(36, { x: 0, y0: 0.3, y1: 9, z: -15, rx: 11, rz: 5, color: 0xf2a03d, r: 0.09, vel: 0.24, op: 0.65, semilla: 76 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#1c140d', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 12 });
// bisonte pintado (silueta plana ocre con joroba y cuernos)
function bisonte(padre, x, y, z, s = 1, color = 0xa85a30) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cu = bola(g, 1.15, color, 0, 0, 0); cu.scale.set(1.45, 0.95, 0.32);
  bola(g, 0.72, color, 0.85, 0.45, 0).scale.z = 0.34;
  bola(g, 0.58, 0x6e3a1e, 1.55, -0.15, 0).scale.z = 0.36;
  bola(g, 0.34, 0x5d3018, 1.95, -0.55, 0).scale.z = 0.4;
  bolaBasica(g, 0.09, 0x1c140d, 1.72, 0.08, 0.24);
  for (const sz of [-1, 1]) { const cuerno = new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.08, 6, 14, 2.4), TOON(0xe8dcc2)); cuerno.position.set(1.5, 0.28, sz * 0.18); cuerno.rotation.z = 0.8; g.add(cuerno); }
  for (const lx of [0.95, 0.55, -0.95, -1.3]) { const pata = cil(g, 0.13, 0.11, 1.15, 0x6e3a1e, lx, -1.25, 0, 7); pata.rotation.z = lx > 0 ? 0.18 : -0.12; }
  const cola = cil(g, 0.07, 0.05, 1.15, 0x5d3018, -1.72, -0.45, 0, 6); cola.rotation.z = 0.35; bola(g, 0.16, 0x3a2010, -1.92, -1.0, 0);
  reg(t => { g.position.y = y + Math.sin(t * 1.5 + x * 2) * 0.05; cola.rotation.z = 0.35 + Math.sin(t * 3 + x) * 0.22; });
  return g;
}
// techo pintado inclinado con bisontes (fondo protagonista)
const techo = new THREE.Group(); techo.position.set(0, 9.6, -18.5); techo.rotation.x = 0.38; scene.add(techo);
caja(techo, 17, 6.4, 0.5, 0x9a7c54, 0, 0, -0.4);
for (let i = 0; i < 20; i++) { const p = bola(techo, entre(rngE, 0.4, 0.95), i % 2 ? 0x8a6c46 : 0xa8895e, entre(rngE, -8, 8), entre(rngE, -2.9, 2.9), -0.05); p.scale.z = 0.35; }
bisonte(techo, -4.6, 0.7, 0.35, 1.05); bisonte(techo, 0.2, -0.9, 0.35, 1.2, 0xb86434); bisonte(techo, 5.0, 0.9, 0.35, 0.95, 0x9a5028);
bisonte(techo, -1.8, 1.9, 0.35, 0.7, 0x8a4a26); bisonte(techo, 3.2, -2.0, 0.35, 0.75, 0xa85a30);
presentador({ piel: '#d99a63', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'trenzas', ropa: '#b0503a', acento: '#ffd23f', camisa: '#f7f1de', chaleco: '#6e4a30', brazos: 'senala' },
  ['sorpresa', 'normal', 'feliz', 'preocupada', 'feliz', 'normal', 'normal', 'sorpresa']);
flechaArco(0, 5.6, -12.4, 6.2, 2.55, 1.4, 3, 0.1, 0xf2a03d);
flechaArco(0, 5.6, -12.4, 6.2, 1.15, 0.2, 4, 0.4, 0xe77fb1);
flechaArco(0, 5.6, -12.4, 6.2, -0.05, -1.2, 5, 0.7, 0x2ec4b6);
flechaArco(0, 5.6, -12.4, 6.2, -1.45, -2.55, 7, 0.25, 0xffd23f);
flechaArco(0, 5.6, -12.4, 6.2, 2.8, 3.65, 7, 0.55, 0xf2762e);
crearBeats([
  g => { textoAt(g, '36.000 AÑOS', 1.7, 4.3, 2.6, 9.0, '#ffd23f', 300); etiqueta(g, 'ALTAMIRA', 0.7, 5.6, 2.2, 5.32); },
  g => { const placa1 = caja(g, 4.4, 3.4, 0.35, 0x9a7c54, -2.7, 6.6, 1.2); bisonte(g, -2.7, 6.7, 1.55, 0.78, 0x6e4a30);
    const placa2 = caja(g, 4.4, 3.4, 0.35, 0xa8895e, 2.7, 6.6, 1.2); bisonte(g, 2.7, 6.7, 1.55, 0.82, 0xb86434);
    etiqueta(g, 'MÁS ANTIGUAS', -2.0, 9.3, 1.4, 5.28); etiqueta(g, 'LOS BISONTES', 2.7, 9.3, 1.4, 5.4);
    textoAt(g, '36.000 · 15.000', 0.4, 10.9, 0.8, 9.0, '#7fe7ff', 265); },
  g => { const ninaTex = texAnim({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'trenzas', ropa: '#d2483d', acento: '#f7f1de', vestido: true, cara: 'sorpresa', brazos: 'senala' });
    const nina = persona(g, ninaTex[0], 2.2, 0, 4.4, 0.92); g.userData.nina = { m: nina, tex: ninaTex };
    const padreTex = texAnim({ piel: '#e8a878', iris: '#3a2a20', pelo: '#2e2a26', estiloPelo: 'corto', ropa: '#37424e', acento: '#f7f1de', barba: true, cara: 'sorpresa' });
    const padre = persona(g, padreTex[0], 4.1, 0, 3.2, 1.15); g.userData.padre = { m: padre, tex: padreTex };
    textoAt(g, '«¡MIRA, PAPÁ,\nBUEYES!»', -0.9, 8.6, 1.2, 8.4, '#ffd23f', 245);
    etiqueta(g, 'MARÍA, 8 AÑOS', 2.6, 5.9, 2.4, 5.4); guia(g, 2.2, 5.6, 2.4, 1.9, 3.9, 2.6); },
  g => { for (let i = 0; i < 3; i++) { const sabioTex = texAnim({ piel: ['#f6c89f', '#e8a878', '#c97e4e'][i], iris: '#3a2a20', pelo: '#b0b0b0', estiloPelo: i === 1 ? 'calvo' : 'corto', ropa: ['#37424e', '#5d4030', '#2c4a5e'][i], acento: '#f7f1de', barba: i !== 1, gafas: true, cara: 'feliz' });
      const s = persona(g, sabioTex[0], -1.6 + i * 2.1, 0, 1.8 - (i % 2) * 0.7, 1.02); (g.userData.sabios = g.userData.sabios || []).push({ m: s, tex: sabioTex, fase: i * 1.3 }); }
    const cart = FND.prop('cartel', { texto: '¡FALSO!', semilla: 79, ancho: 5.0, alto: 1.5, h: 2.4 }); cart.scale.setScalar(0.85); cart.position.set(3.9, 0, 3.2); g.add(cart);
    textoAt(g, 'SE RIERON…', -0.6, 9.8, 1, 8.4, '#ff8a5c', 285); },
  g => { const placa = caja(g, 5.2, 3.8, 0.35, 0x9a7c54, 2.4, 6.4, 1.0); bisonte(g, 2.4, 6.5, 1.35, 0.85, 0xa85a30);
    const check = new THREE.Group(); check.position.set(-3.2, 7.4, 1.6); g.add(check);
    const c1 = caja(check, 1.5, 0.42, 0.25, 0x3fae6a, -0.55, -0.35, 0); c1.rotation.z = -0.75;
    const c2 = caja(check, 2.7, 0.42, 0.25, 0x3fae6a, 0.65, 0.25, 0); c2.rotation.z = 0.85;
    g.userData.check = check;
    textoAt(g, '¡AUTÉNTICAS!', 0.4, 10.5, 0.8, 9.0, '#7fe7a0', 285); etiqueta(g, 'GEMELAS EN FRANCIA', 0.6, 3.2, 2.6, 5.4); },
  g => { for (const [cx, col, nom] of [[-3.4, 0x2e2a26, 'CARBÓN'], [-0.6, 0xb86434, 'OCRE'], [2.2, 0xf2c53d, 'GRASA']]) {
      cil(g, 0.95, 0.7, 0.75, 0x8a7452, cx, 1.5, 2.6, 14); bola(g, 0.72, col, cx, 1.95, 2.6).scale.y = 0.45; etiqueta(g, nom, cx, 3.4, 2.8, 4.0); }
    const mano = bola(g, 0.62, 0xf2c9a0, 3.9, 6.8, 1.8); mano.scale.set(0.85, 1.15, 0.45); g.userData.mano = mano;
    for (let i = 0; i < 4; i++) { const dedo = cil(g, 0.13, 0.15, 0.85, 0xf2c9a0, 3.55 + i * 0.26, 7.75, 1.8, 7); dedo.rotation.z = (i - 1.5) * 0.14; }
    bisonte(g, 0.4, 7.6, 0.9, 1.0, 0xb86434);
    textoAt(g, 'PINTABAN CON…', 0.4, 10.7, 0.8, 8.8, '#ffd23f', 275); },
  g => { const puertaG = new THREE.Group(); puertaG.position.set(2.2, 0, 1.6); g.add(puertaG);
    caja(puertaG, 4.6, 5.6, 0.5, 0x9a7c54, 0, 2.8, -0.4); const pu = FND.prop('puerta', {}); pu.position.set(0, 0, 0.1); pu.scale.setScalar(1.25); puertaG.add(pu);
    etiqueta(g, 'LA NEOCUEVA', 2.2, 6.6, 1.8, 4.84);
    const nube = bola(g, 0.95, 0xe8eef2, -3.2, 6.4, 1.8); nube.material.transparent = true; nube.material.opacity = 0.8; nube.scale.set(1.4, 0.75, 0.7); g.userData.nube = nube;
    const x1 = caja(g, 2.4, 0.32, 0.2, 0xd2483d, -3.2, 6.4, 2.4); x1.rotation.z = 0.7; const x2 = caja(g, 2.4, 0.32, 0.2, 0xd2483d, -3.2, 6.4, 2.4); x2.rotation.z = -0.7;
    etiqueta(g, 'ALIENTO DAÑA', -2.5, 8.7, 1.8, 5.28);
    textoAt(g, 'RÉPLICA EXACTA', 0.4, 10.6, 0.8, 9.0, '#7fe7ff', 275); },
  g => { const placa = caja(g, 8.6, 5.2, 0.4, 0x9a7c54, 0.4, 6.8, 0.6);
    g.userData.manos = [];
    for (let i = 0; i < 6; i++) { const hx = -2.9 + (i % 3) * 3.1, hy = 8.1 - Math.floor(i / 3) * 2.7; const col = [0xb86434, 0x8a4a26, 0xd2483d][i % 3];
      const palma = bola(g, 0.72, col, hx, hy, 0.95); palma.scale.set(0.85, 1.1, 0.3);
      for (let j = 0; j < 4; j++) { const dedo = cil(g, 0.15, 0.17, 0.95, col, hx - 0.42 + j * 0.28, hy + 1.05, 0.95, 7); dedo.rotation.z = (j - 1.5) * 0.16; dedo.scale.z = 0.4; }
      g.userData.manos.push(palma); }
    textoAt(g, '¿MANOS DE\n40.000 AÑOS?', 0, 12.3, 0.8, 8.8, '#e7b8ff', 240); },
], [[0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.nina) animarChar(g.userData.nina.m, [g.userData.nina.tex], t, 0, PIE * 0.92 + Math.abs(Math.sin(t * 4.6)) * 0.14);
  if (g.userData.padre) animarChar(g.userData.padre.m, [g.userData.padre.tex], t, 0, PIE * 1.15);
  if (g.userData.sabios) g.userData.sabios.forEach(s => { s.m.position.y = PIE * 1.02 + Math.abs(Math.sin(t * 5 + s.fase)) * 0.09; s.m.rotation.z = Math.sin(t * 4 + s.fase) * 0.05; });
  if (g.userData.check) { const s = 1 + Math.sin(t * 3) * 0.09; g.userData.check.scale.set(s, s, s); }
  if (g.userData.mano) g.userData.mano.position.x = 3.9 + Math.sin(t * 1.8) * 0.45;
  if (g.userData.nube) { g.userData.nube.position.x = -3.2 + Math.sin(t * 1.2) * 0.3; }
  if (g.userData.manos) g.userData.manos.forEach((m, i) => { const s = 1 + Math.sin(t * 2.4 + i * 1.1) * 0.06; m.scale.set(0.85 * s, 1.1 * s, 0.3); }); });
const PLANOS = [
  { p0: [0, 6.8, 9], p1: [0, 6.3, 6], l0: [0, 5.0, -15], l1: [0, 5.0, -15] },
  { p0: [-4, 7.4, 7], p1: [-4.5, 7, 4.5], l0: [0.3, 5.2, -15], l1: [0.3, 5.2, -15] },
  { p0: [3.5, 6.4, 7], p1: [3, 6, 4.5], l0: [0, 4.4, -15], l1: [0, 4.4, -15] },
  { p0: [-3.5, 6.6, 8], p1: [-3, 6.2, 5.5], l0: [0.3, 4.6, -15], l1: [0.3, 4.6, -15] },
  { p0: [0, 7.6, 10], p1: [0, 7.1, 7], l0: [0, 5.2, -15], l1: [0, 5.2, -15] },
  { p0: [4, 7, 7], p1: [4.5, 6.6, 4.5], l0: [-0.3, 5.0, -15], l1: [-0.3, 5.0, -15] },
  { p0: [-4, 7.2, 8], p1: [-3.5, 6.8, 5.5], l0: [0.3, 5.2, -15], l1: [0.3, 5.2, -15] },
  { p0: [0, 7.4, 10], p1: [0, 6.9, 7], l0: [0, 5.4, -15], l1: [0, 5.4, -15] },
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
