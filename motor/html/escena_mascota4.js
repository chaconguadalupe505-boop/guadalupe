// lote 6 tanda 60 n.º 4 · mascota4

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

// MASCOTA · SISTEMA: el gato cazador, ciclo instinto->lección->casa (flechas + contadores)
scene.fog = new THREE.Fog(0xf2e2c8, 60, 260);
FND.cielo(scene, { arriba: '#f7d9b0', medio: '#fbe8c8', abajo: '#f2c9a0', nubes: 8, semilla: 101 });
FND.capaLejana(scene, { tema: 'colinas', color: 0xd8b890, ancho: 360, alto: 48, y: 12, z: -98, semilla: 102 });
FND.suelo(scene, { color: 0xc9a06a, manchas: ['#b8905a', '#d8b07a', '#a87f4e'], radio: 88, x: 0, z: -26, y: -0.02, rep: 12, semilla: 103 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(104);
// salón: pared trasera con ventana, cuadros, estantería
const pared = caja(entorno, 34, 17, 0.6, 0xf7e8d0, 0, 8.5, -24);
for (let i = 0; i < 26; i++) { const p = bola(entorno, entre(rngE, 0.25, 0.6), i % 2 ? 0xf2ddba : 0xeed2ac, entre(rngE, -16, 16), entre(rngE, 1, 16), -23.6); p.scale.z = 0.3; }
const vent = FND.prop('ventana', { ancho: 5.2, alto: 6.4 }); vent.position.set(-9.5, 6.4, -23.5); entorno.add(vent);
const solV = bola(entorno, 1.5, 0xffd23f, -10.8, 10.6, -23.9);
for (const [cx, cy, col] of [[6.5, 10.5, 0xe77fb1], [10.5, 9.2, 0x2ec4b6], [-3.5, 11.8, 0xf2a03d]]) {
  caja(entorno, 3.4, 4.2, 0.22, 0x8a5a2e, cx, cy, -23.55); caja(entorno, 2.9, 3.7, 0.24, col, cx, cy, -23.5);
  bola(entorno, 0.75, 0xf7f1de, cx, cy + 0.5, -23.35).scale.z = 0.3; }
const estante = new THREE.Group(); estante.position.set(13.5, 0, -21); estante.rotation.y = -0.35; entorno.add(estante);
caja(estante, 4.4, 8.6, 1.1, 0x9a6a44, 0, 4.3, 0);
for (let n = 0; n < 4; n++) { caja(estante, 4.0, 0.22, 1.2, 0x7d5432, 0, 1.4 + n * 2.0, 0.05);
  for (let i = 0; i < 6; i++) caja(estante, 0.42, 1.35, 0.85, [0xd2483d, 0x3d7bd9, 0x2ec4b6, 0xf2c53d, 0xe77fb1, 0x5a7a3a][(i + n) % 6], -1.55 + i * 0.6, 2.2 + n * 2.0, 0.1); }
// sofá, alfombra, lámpara, rascador
const sofa = new THREE.Group(); sofa.position.set(-7.6, 0, -16.5); sofa.rotation.y = 0.32; entorno.add(sofa);
caja(sofa, 6.8, 1.5, 2.9, 0x3d7bd9, 0, 1.15, 0); caja(sofa, 6.8, 2.6, 0.95, 0x2c5a96, 0, 2.9, -1.05);
for (const sx of [-1, 1]) caja(sofa, 1.05, 2.3, 2.9, 0x2c5a96, sx * 3.25, 2.0, 0);
for (const [cx, col] of [[-1.8, 0xf2c53d], [0.2, 0xe77fb1], [2.0, 0x2ec4b6]]) { const coj = caja(sofa, 1.55, 1.55, 0.5, col, cx, 2.45, -0.45); coj.rotation.z = entre(rngE, -0.18, 0.18); }
const alfombra = cil(entorno, 6.4, 6.4, 0.14, 0xd2483d, 0.5, 0.07, -13.5, 30); alfombra.scale.z = 0.68;
const alf2 = cil(entorno, 4.9, 4.9, 0.16, 0xf2c9a0, 0.5, 0.09, -13.5, 30); alf2.scale.z = 0.68;
const lampara = FND.prop('farol', {}); lampara.position.set(9.8, 0, -15.5); lampara.scale.setScalar(1.35); entorno.add(lampara);
const rascador = new THREE.Group(); rascador.position.set(-12.5, 0, -13); entorno.add(rascador);
cil(rascador, 0.42, 0.48, 4.6, 0xc9a86a, 0, 2.3, 0, 12); caja(rascador, 2.2, 0.35, 2.2, 0x8a6a44, 0, 4.75, 0); caja(rascador, 2.6, 0.3, 2.6, 0x8a6a44, 0, 0.15, 0);
const bolaJuguete = bola(rascador, 0.42, 0xe77fb1, 1.15, 3.6, 0.4); bolaJuguete.userData.fase = 1;
reg(t => { bolaJuguete.position.x = 1.15 + Math.sin(t * 2.2) * 0.35; bolaJuguete.position.y = 3.6 + Math.cos(t * 2.2) * 0.12; });
for (const [px, pz] of [[12.5, -12], [-14, -18]]) { const p = FND.prop('planta', { h: 2.6, hojas: 0x3f9e4d, maceta: 0xb0503a }); p.position.set(px, 0, pz); p.scale.setScalar(1.5); entorno.add(p); }
FND.particulas(scene, { n: 50, color: 0xffe9b0, size: 0.36, centro: [0, 7, -14], dims: [34, 13, 18], vel: 0.26, opacidad: 0.45, semilla: 105 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#5d4030', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 15 });
// gato chibi: cuerpo, cabeza grande, orejas, cola curva que se mueve
function gato(s = 1, pelaje = 0xf29a4e, panza = 0xfbe8c8) {
  const g = new THREE.Group();
  const cu = bola(g, 0.95, pelaje, 0, 0.95, 0); cu.scale.set(1.35, 0.88, 0.85);
  bola(g, 0.78, panza, 0.15, 0.68, 0.28).scale.set(1.15, 0.7, 0.75);
  for (let i = 0; i < 4; i++) { const raya = caja(g, 0.2, 0.75, 0.12, 0xc97a34, -0.75 + i * 0.5, 1.62, 0.42); raya.rotation.z = 0.25; }
  const cabeza = new THREE.Group(); cabeza.position.set(1.35, 1.55, 0); g.add(cabeza);
  bola(cabeza, 0.78, pelaje, 0, 0, 0).scale.set(0.95, 0.92, 0.9);
  for (const sz of [-1, 1]) { const oreja = cono(cabeza, 0.3, 0.62, pelaje, -0.18, 0.78, sz * 0.42, 8); oreja.rotation.x = sz * 0.22;
    const int = cono(cabeza, 0.16, 0.36, 0xe77fb1, -0.1, 0.74, sz * 0.44, 8); int.rotation.x = sz * 0.22;
    bola(cabeza, 0.17, 0x2e7a4a, 0.58, 0.18, sz * 0.34); bola(cabeza, 0.075, 0x14181c, 0.72, 0.18, sz * 0.36);
    bolaBasica(cabeza, 0.045, 0xffffff, 0.76, 0.27, sz * 0.4);
    for (let w = 0; w < 3; w++) guia(cabeza, 0.62, -0.18 + w * 0.1, sz * 0.3, 1.25, -0.3 + w * 0.16, sz * 0.62, 0xf7f1de); }
  bola(cabeza, 0.13, 0xe77fb1, 0.74, -0.12, 0).scale.set(0.7, 0.6, 1);
  const patas = [];
  for (const [lx, lz] of [[0.78, 0.45], [0.78, -0.45], [-0.78, 0.45], [-0.78, -0.45]]) { const p = cil(g, 0.17, 0.19, 0.85, pelaje, lx, 0.43, lz, 9); bola(g, 0.22, panza, lx + 0.08, 0.1, lz).scale.y = 0.55; patas.push(p); }
  const cola = new THREE.Group(); cola.position.set(-1.22, 1.25, 0); g.add(cola);
  let px = 0, py = 0; for (let i = 0; i < 4; i++) { const nx = -0.34 - i * 0.1, ny = 0.42 + i * 0.3; const seg = cil(cola, 0.15 - i * 0.02, 0.17 - i * 0.02, 0.62, i === 3 ? panza : pelaje, (px + nx) / 2, (py + ny) / 2, 0, 8); seg.rotation.z = Math.atan2(ny - py, nx - px) - Math.PI / 2; px = nx; py = ny; }
  g.scale.setScalar(s); g.userData = { cabeza, cola, patas };
  reg(t => { cola.rotation.z = Math.sin(t * 2.8 + s * 6) * 0.24; cabeza.rotation.z = Math.sin(t * 1.7 + s * 4) * 0.06; g.position.y += Math.abs(Math.sin(t * 3.4 + s * 8)) * 0.002; });
  return g;
}
function ratonJuguete(padre, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cu = bola(g, 0.5, 0x9aa4ae, 0, 0.42, 0); cu.scale.set(1.4, 0.8, 0.8);
  bola(g, 0.34, 0xaab4be, 0.72, 0.5, 0);
  for (const sz of [-1, 1]) { bola(g, 0.2, 0x9aa4ae, 0.55, 0.85, sz * 0.26); bola(g, 0.12, 0xe77fb1, 0.58, 0.85, sz * 0.3);
    bola(g, 0.07, 0x14181c, 0.98, 0.58, sz * 0.18); }
  bola(g, 0.09, 0xe77fb1, 1.06, 0.42, 0);
  const cola = cil(g, 0.05, 0.03, 1.25, 0xe8a0b0, -1.15, 0.3, 0, 7); cola.rotation.z = Math.PI / 2 - 0.35;
  reg(t => { g.rotation.z = Math.sin(t * 2.4 + x) * 0.05; });
  return g;
}
const gatoCasa = gato(0.95); gatoCasa.position.set(6.8, 0, -12.5); gatoCasa.rotation.y = -0.7; scene.add(gatoCasa);
presentador({ piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'mono', ropa: '#e77fb1', acento: '#f7f1de', vestido: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'preocupada', 'feliz', 'feliz']);
flechaArco(0.4, 6.0, -12.4, 6.3, 2.55, 1.4, 2, 0.1, 0xf2762e);
flechaArco(0.4, 6.0, -12.4, 6.3, 1.15, 0.2, 3, 0.4, 0xe77fb1);
flechaArco(0.4, 6.0, -12.4, 6.3, -0.05, -1.2, 4, 0.7, 0x2ec4b6);
flechaArco(0.4, 6.0, -12.4, 6.3, -1.45, -2.55, 6, 0.25, 0xf2c53d);
flechaArco(0.4, 6.0, -12.4, 6.3, 2.8, 3.65, 7, 0.55, 0xd2483d);
crearBeats([
  g => { const gt = gato(1.3); gt.position.set(0.6, 0, 1.6); gt.rotation.y = -0.45; g.add(gt);
    ratonJuguete(g, 2.9, 0.15, 3.1, 1.0);
    textoAt(g, '¿UN REGALO?', 0, 10.6, 0.6, 8.8, '#ffd23f', 300); etiqueta(g, 'LECCIÓN DE CAZA', 1.1, 5.9, 2.2, 5.4); },
  g => { const mama = gato(1.15, 0x8a939c, 0xe8eef2); mama.position.set(-1.8, 0, 1.2); mama.rotation.y = -0.3; g.add(mama);
    ratonJuguete(g, 0.9, 0.1, 2.6, 0.9);
    for (let i = 0; i < 3; i++) { const cria = gato(0.52, [0xf29a4e, 0x5a5a66, 0xf7f3e8][i], 0xfbe8c8); cria.position.set(2.6 + (i % 2) * 1.7, 0, 1.4 + Math.floor(i / 2) * 1.6); cria.rotation.y = 2.6 + i * 0.3; g.add(cria); }
    textoAt(g, 'ASÍ ENSEÑAN\nLAS GATAS', 0.2, 10.3, 0.6, 8.6, '#7fe7ff', 255); etiqueta(g, 'ASÍ ENSEÑA', 1.1, 6.1, 2.0, 5.4); },
  g => { const gt = gato(1.2); gt.position.set(-2.2, 0, 1.4); gt.rotation.y = -0.5; g.add(gt);
    const duenaTex = texAnim({ piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'mono', ropa: '#e77fb1', acento: '#f7f1de', vestido: true, cara: 'sorpresa' });
    const duena = persona(g, duenaTex[0], 2.6, 0, 1.8, 0.8); g.userData.duena = { m: duena, tex: duenaTex };
    ratonJuguete(g, 0.6, 0.1, 3.2, 0.95);
    textoAt(g, 'ERES SU CRÍA\nTORPE', 0.2, 10.4, 0.6, 8.6, '#e7b8ff', 260); etiqueta(g, 'TE ENSEÑA', 1.1, 6.3, 2.0, 5.04); },
  g => { const casa = new THREE.Group(); casa.position.set(0.6, 0, 0.6); g.add(casa);
    caja(casa, 6.2, 4.4, 3.4, 0xf2e3c2, 0, 2.2, 0); const tj = cono(casa, 5.0, 2.2, 0xb0503a, 0, 5.5, 0, 4); tj.rotation.y = Math.PI / 4; tj.scale.z = 0.68;
    const pu = FND.prop('puerta', {}); pu.position.set(-1.3, 0, 1.76); pu.scale.setScalar(0.95); casa.add(pu);
    const ve = FND.prop('ventana', { ancho: 1.9, alto: 2.1 }); ve.position.set(1.6, 2.2, 1.76); casa.add(ve);
    const cor = new THREE.Group(); cor.position.set(0.6, 8.6, 1.6); g.add(cor); g.userData.corazon = cor;
    bola(cor, 0.72, 0xd2483d, -0.36, 0.3, 0); bola(cor, 0.72, 0xd2483d, 0.36, 0.3, 0);
    const punta = cono(cor, 0.88, 1.45, 0xb03024, 0, -0.55, 0); punta.rotation.z = Math.PI; punta.scale.z = 0.6;
    const gt = gato(0.85); gt.position.set(3.6, 0, 3.2); gt.rotation.y = 2.7; g.add(gt);
    textoAt(g, 'SU NIDO SEGURO', 0.2, 11.6, 0.6, 9.0, '#ff8a9a', 270); },
  g => { const cama = new THREE.Group(); cama.position.set(0.8, 0, 0.8); cama.rotation.y = -0.2; g.add(cama);
    caja(cama, 6.4, 0.9, 3.6, 0x8a5a2e, 0, 0.75, 0); caja(cama, 6.2, 0.65, 3.4, 0x7ec3ee, 0, 1.5, 0);
    caja(cama, 6.2, 0.4, 2.2, 0xe77fb1, 0, 1.75, 0.55); caja(cama, 1.9, 0.55, 1.3, 0xffffff, -2.0, 1.95, -0.7);
    caja(cama, 0.4, 3.0, 3.6, 0x6e4525, -3.3, 1.5, 0);
    ratonJuguete(g, 1.6, 1.95, 2.6, 0.95);
    const gt = gato(0.95); gt.position.set(-3.4, 0, 3.4); gt.rotation.y = -0.9; g.add(gt);
    textoAt(g, 'EN TU CAMA…', 0.2, 10.8, 0.6, 8.8, '#ffd23f', 290); etiqueta(g, 'SU MUNDO', 1.1, 6.6, 2.0, 5.4); },
  g => { const gt = gato(1.15, 0x5a5a66, 0xd8dee6); gt.position.set(1.4, 0, 1.8); gt.rotation.y = -0.6; g.add(gt);
    const burbuja = bola(g, 1.7, 0xffffff, -2.4, 7.6, 1.6); burbuja.scale.set(1.35, 0.85, 0.5);
    bola(g, 0.42, 0xffffff, -1.2, 6.3, 1.6).scale.z = 0.5; bola(g, 0.26, 0xffffff, -0.5, 5.6, 1.6).scale.z = 0.5;
    textoAt(g, '¡NO!', -2.4, 7.6, 2.2, 3.2, '#d2483d', 300);
    const x1 = caja(g, 3.4, 0.4, 0.2, 0xd2483d, -2.4, 7.6, 2.5); x1.rotation.z = 0.65; const x2 = caja(g, 3.4, 0.4, 0.2, 0xd2483d, -2.4, 7.6, 2.5); x2.rotation.z = -0.65;
    textoAt(g, 'REGAÑAR NO SIRVE', 0.4, 11.2, 0.6, 9.0, '#ff8a5c', 265); etiqueta(g, 'HIZO ALGO BUENO', 0.6, 4.9, 2.4, 5.4); },
  g => { const gt = gato(1.2); gt.position.set(0.2, 0, 1.8); gt.rotation.y = -0.7; g.add(gt);
    const cana = new THREE.Group(); cana.position.set(3.9, 5.4, 2.2); g.add(cana); g.userData.cana = cana;
    const vara = cil(cana, 0.06, 0.09, 4.6, 0x8a5a2e, 0, 1.6, 0, 8); vara.rotation.z = 0.55;
    guia(cana, -1.25, 3.75, 0, -1.7, 0.6, 0, 0xf7f1de);
    const pluma = cono(cana, 0.42, 1.5, 0xe77fb1, -1.75, 0.1, 0, 10); pluma.rotation.x = Math.PI;
    bola(cana, 0.3, 0x2ec4b6, -1.7, 0.75, 0);
    textoAt(g, 'JUEGA CON ÉL\nCADA DÍA', 0, 10.9, 0.6, 8.8, '#7fe7a0', 255); etiqueta(g, 'INSTINTO EN CASA', 0.9, 6.4, 2.2, 5.4); },
  g => { const manta = cil(g, 3.4, 3.7, 0.85, 0xe77fb1, 0.8, 0.45, 2.0, 26); manta.scale.z = 0.72;
    const gt = gato(1.15); gt.position.set(0.8, 0.85, 2.0); gt.rotation.y = -0.35; g.add(gt); g.userData.amasa = gt;
    textoAt(g, '¿POR QUÉ AMASA\nAL DORMIR?', 0.2, 10.6, 0.6, 8.8, '#7fe7ff', 250); etiqueta(g, '¡DEBERES!', 1.1, 6.2, 2.4, 4.9); },
], [[0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15], [0, 0, -15]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.duena) animarChar(g.userData.duena.m, [g.userData.duena.tex], t, 0, PIE * 0.8 + Math.abs(Math.sin(t * 3.8)) * 0.07);
  if (g.userData.corazon) { const s = 1 + Math.max(0, Math.sin(t * 3.6)) * 0.16; g.userData.corazon.scale.set(s, s, s); }
  if (g.userData.cana) { g.userData.cana.rotation.z = Math.sin(t * 2.3) * 0.22; g.userData.cana.position.y = 5.4 + Math.sin(t * 2.9) * 0.3; }
  if (g.userData.amasa) { g.userData.amasa.position.y = 0.85 + Math.abs(Math.sin(t * 3.2)) * 0.09; g.userData.amasa.rotation.z = Math.sin(t * 3.2) * 0.035; } });
const PLANOS = [
  { p0: [0, 6.8, 8], p1: [0, 6.3, 5], l0: [0.2, 4.2, -15], l1: [0.2, 4.2, -15] },
  { p0: [-4, 6.2, 6], p1: [-4.5, 5.8, 3.5], l0: [0.3, 4.0, -15], l1: [0.3, 4.0, -15] },
  { p0: [4, 6.6, 6], p1: [4.5, 6.2, 3.5], l0: [-0.3, 4.2, -15], l1: [-0.3, 4.2, -15] },
  { p0: [0, 7.6, 10], p1: [0, 7.1, 7], l0: [0.2, 4.8, -15], l1: [0.2, 4.8, -15] },
  { p0: [-3.5, 7, 8], p1: [-3, 6.6, 5.5], l0: [0.3, 4.4, -15], l1: [0.3, 4.4, -15] },
  { p0: [3.5, 7.2, 8], p1: [3, 6.8, 5.5], l0: [0, 4.6, -15], l1: [0, 4.6, -15] },
  { p0: [0, 7.2, 9], p1: [0, 6.7, 6], l0: [0.2, 4.6, -15], l1: [0.2, 4.6, -15] },
  { p0: [0, 6.8, 8], p1: [0, 6.3, 5], l0: [0.2, 4.2, -15], l1: [0.2, 4.2, -15] },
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
