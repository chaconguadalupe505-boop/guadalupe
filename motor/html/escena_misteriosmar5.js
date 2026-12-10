// Misterios del Mar · El bosque de algas gigantes que alimenta al océano (tanda 60 n.º 3, lote 1)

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

// MISTERIOS DEL MAR · SISTEMA: bosque de kelp (sol -> kelp -> ciudad -> nutria -> fondo)
scene.fog = new THREE.Fog(0x0e4a66, 55, 230);
FND.cielo(scene, { arriba: '#7fd0e8', medio: '#1e7a9e', abajo: '#0a3a52', nubes: 0, semilla: 71 });
FND.suelo(scene, { color: 0xc9b078, manchas: ['#a8905a', '#e0c890', '#7a9a6a'], radio: 90, x: 0, z: -26, y: -0.05, rep: 12, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
// superficie brillante arriba + rayos de luz
const sup = plano(entorno, 90, 46, 0xbfeef6, 0, 17.5, -20, 0.5); sup.rotation.x = Math.PI / 2;
for (let i = 0; i < 7; i++) { const rayoL = plano(entorno, 2.2 + (i % 3), 19, 0xd8f6ff, -16 + i * 5.2, 8.5, -24 - (i % 2) * 4, 0.13); rayoL.rotation.z = 0.32; }
bolaBasica(entorno, 2.6, 0xfff3a0, -13, 16.2, -38, 0.85);
// rocas y corales del fondo
for (const [rx, rz, rr2] of [[-13, -20, 2.4], [12, -21, 2.8], [-16, -13, 1.7], [15, -12, 1.9], [6, -26, 2.1], [-7, -27, 2.3]]) { const p = FND.prop('roca', { r: rr2, color: 0x5a6a72, semilla: rx * 2 }); p.position.set(rx, 0, rz); entorno.add(p); }
for (let i = 0; i < 20; i++) { const col = [0xe77fb1, 0xf2762e, 0xd2483d, 0x9a6ae0, 0xf2c53d][i % 5]; const cx = entre(rngE, -17, 17), cz = -18 + entre(rngE, -8, 7);
  if (i % 2) { const c = cono(entorno, entre(rngE, 0.4, 0.8), entre(rngE, 1, 2.2), col, cx, 0.7, cz, 8); c.rotation.z = entre(rngE, -0.3, 0.3); }
  else { const c = bola(entorno, entre(rngE, 0.45, 0.85), col, cx, 0.4, cz); c.scale.y = 0.7; } }
for (let i = 0; i < 12; i++) { const e = bola(entorno, entre(rngE, 0.3, 0.7), i % 2 ? 0xe8dcc2 : 0xd8c8e8, entre(rngE, -16, 16), 0.15, -16 + entre(rngE, -7, 6)); e.scale.y = 0.4; }
// BOSQUE DE KELP: tallos altos con hojas que se mecen sin parar
const kelps = [];
function kelp(x, z, h, semilla, tono) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  const rngK = rngSemilla(semilla);
  const tallo = cil(g, 0.13, 0.2, h, 0x6e7a2e, 0, h / 2, 0, 7);
  for (let i = 0; i < Math.floor(h / 1.15); i++) { const y = 1 + i * 1.15; const lado = i % 2 ? 1 : -1;
    const hoja = bola(g, 0.85, tono, lado * 0.75, y, entre(rngK, -0.2, 0.2)); hoja.scale.set(0.42, 1.55, 0.16); hoja.rotation.z = lado * 0.55;
    bola(g, 0.2, 0xd8b84c, lado * 0.32, y + 0.35, 0.15); }
  const copaK = bola(g, 1.05, tono, 0, h + 0.3, 0); copaK.scale.set(1.25, 0.5, 0.7);
  bola(g, 0.55, 0x5a4a34, 0, 0.25, 0).scale.y = 0.6;
  g.userData.fase = rngK() * 6.28; kelps.push(g); return g;
}
kelp(0, -18, 13.5, 11, 0x3f8f3a); kelp(-4.5, -20, 12, 12, 0x4e9a44); kelp(4.5, -20.5, 12.6, 13, 0x357a30);
kelp(-9, -17, 10.5, 14, 0x57a84a); kelp(9, -17.5, 11, 15, 0x3f8f3a); kelp(-13.5, -21, 12.8, 16, 0x2e6e2a);
kelp(13.5, -22, 13, 17, 0x4e9a44); kelp(-2.5, -24, 14, 18, 0x357a30); kelp(2.8, -25, 13.2, 19, 0x57a84a);
kelp(-7.5, -13.5, 8.5, 20, 0x4e9a44); kelp(7.5, -13, 9, 21, 0x3f8f3a);
reg(t => { kelps.forEach(g => { g.rotation.z = Math.sin(t * 0.85 + g.userData.fase) * 0.045; g.rotation.x = Math.cos(t * 0.62 + g.userData.fase) * 0.03; }); });
// peces de la ciudad + cangrejos
const peces = [];
for (let i = 0; i < 9; i++) { const p = pez([0xf2c53d, 0x7ec3ee, 0xe77fb1, 0xf2762e, 0x2ec4b6][i % 5], 0.55 + (i % 3) * 0.16, 0x37424e); scene.add(p);
  peces.push({ p, prm: { cx: entre(rngE, -6, 6), cy: 3.5 + (i % 4) * 2.1, cz: -17 + entre(rngE, -3, 3), rx: 5 + (i % 3) * 2.2, rz: 1.8, vel: (i % 2 ? -1 : 1) * (0.32 + i * 0.03), fase: i * 1.4 } }); }
reg(t => { peces.forEach(o => nadar(o.p, o.prm, t)); });
const cangrejos = [];
for (let i = 0; i < 3; i++) { const g = new THREE.Group(); const col = 0xd2483d;
  const cu = bola(g, 0.55, col, 0, 0.4, 0); cu.scale.set(1.25, 0.55, 0.85);
  bola(g, 0.11, 0x14181c, 0.3, 0.85, 0.25); bola(g, 0.11, 0x14181c, 0.3, 0.85, -0.25);
  for (const sz of [-1, 1]) { bola(g, 0.34, col, 0.85, 0.55, sz * 0.65).scale.set(1, 0.75, 0.6);
    for (let pata = 0; pata < 3; pata++) { const p = cil(g, 0.06, 0.08, 0.85, col, -0.25 + pata * 0.3, 0.25, sz * 0.75, 6); p.rotation.x = sz * 0.9; } }
  g.userData = { cx: -6 + i * 6, fase: i * 2.1 }; scene.add(g); cangrejos.push(g); }
reg(t => { cangrejos.forEach(g => { g.position.set(g.userData.cx + Math.sin(t * 0.5 + g.userData.fase) * 2.2, 0.1 + Math.abs(Math.sin(t * 5 + g.userData.fase)) * 0.06, -12.5); g.rotation.y = Math.cos(t * 0.5 + g.userData.fase) > 0 ? 0.4 : Math.PI - 0.4; }); });
// nutria marina nadando en círculos
const nutria = new THREE.Group(); scene.add(nutria);
{
  const cu = bola(nutria, 0.85, 0x6e4a2e, 0, 0, 0); cu.scale.set(1.7, 0.72, 0.72);
  bola(nutria, 0.55, 0x8a6238, 1.55, 0.28, 0); bola(nutria, 0.34, 0xf2e3c2, 1.85, 0.12, 0).scale.set(0.8, 0.7, 0.8);
  bola(nutria, 0.1, 0x14181c, 1.82, 0.45, 0.3); bola(nutria, 0.1, 0x14181c, 1.82, 0.45, -0.3); bola(nutria, 0.13, 0x2e2a26, 2.12, 0.22, 0);
  for (const sz of [-1, 1]) bola(nutria, 0.18, 0x6e4a2e, 1.35, 0.78, sz * 0.42);
  const cola = cono(nutria, 0.34, 1.9, 0x5a3c24, -1.95, -0.05, 0); cola.rotation.z = Math.PI / 2 + 0.2;
  for (const [px, pz] of [[0.75, 0.55], [0.75, -0.55], [-0.85, 0.55], [-0.85, -0.55]]) { const p = bola(nutria, 0.34, 0x5a3c24, px, -0.5, pz); p.scale.set(1.3, 0.4, 0.7); }
  bola(nutria, 0.3, 0xe8dcc2, 0.95, -0.62, 0);
}
reg(t => { const a = t * 0.3; nutria.position.set(Math.cos(a) * 7.5, 6.8 + Math.sin(t * 1.4) * 0.7, -16.5 + Math.sin(a) * 2.6); nutria.rotation.y = -a - Math.PI / 2 + Math.PI; nutria.rotation.z = Math.sin(t * 2.2) * 0.12; });
flujo(70, { x: 0, y0: 0.4, y1: 15, z: -17, rx: 14, rz: 5, color: 0xd8f6ff, r: 0.13, vel: 0.3, op: 0.65, semilla: 79 });
flujo(34, { x: 0, y0: 0.3, y1: 12, z: -16, rx: 11, rz: 4, color: 0x9fe7a0, r: 0.09, vel: 0.18, op: 0.6, semilla: 80 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#0e3a2e', x: 0, y: 8, z: 7, ancho: 36, alto: 31, semilla: 6 });
presentador({ piel: '#e8a878', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'capucha', ropa: '#14505e', acento: '#2ec4b6', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'sorpresa', 'feliz', 'normal', 'normal', 'feliz', 'preocupada', 'feliz']);
flechaArco(0, 7.2, -12.6, 7.4, 2.45, 1.3, 1, 0.1, 0x2ec4b6);
flechaArco(0, 7.2, -12.6, 7.4, 1.05, 0.1, 2, 0.4, 0x2ec4b6);
flechaArco(0, 7.2, -12.6, 7.4, -0.15, -1.2, 3, 0.7, 0x2ec4b6);
flechaArco(0, 7.2, -12.6, 7.4, -1.45, -2.45, 4, 0.25, 0x2ec4b6);
flechaArco(0, 7.2, -12.6, 7.4, 2.7, 3.55, 7, 0.55, 0x2ec4b6);
crearBeats([
  g => { textoAt(g, 'BOSQUE\nSUBMARINO', 0, 15.2, 1, 9.6, '#ffffff', 240); etiqueta(g, 'SIN TRONCOS', 4.5, 2.6, 2, 5.8); },
  g => { textoAt(g, '+50 CM\nAL DÍA', -3.9, 13.0, 1, 7.4, '#7fe7a0', 250); etiqueta(g, 'CRECE RAPIDÍSIMO', 3.9, 11.2, 1, 7.4); guia(g, 3.2, 11.3, 1, 1.0, 12.8, 1);
    g.userData.flechasSube = []; for (let i = 0; i < 4; i++) { const f = cono(g, 0.42, 1.15, 0x7fe7a0, -3 + i * 2, 9, 1.8); g.userData.flechasSube.push(f); } },
  g => { etiqueta(g, 'UNA CIUDAD', -4.5, 9.4, 1.5, 5.6); guia(g, -3.9, 9.5, 1.5, -1.9, 7.6, 1.5);
    const cart = FND.prop('cartel', { texto: 'PECES', semilla: 53 }); cart.scale.setScalar(0.75); cart.position.set(4.8, 0, 2.6); g.add(cart); },
  g => { etiqueta(g, 'NUTRIA GUARDIANA', -3.8, 12.8, 1, 7.6); g.userData.erizos = [];
    for (let i = 0; i < 6; i++) { const er = new THREE.Group(); er.position.set(-5 + i * 2.05, 0.45, 3.6); g.add(er);
      bola(er, 0.52, 0x3a2a4a, 0, 0, 0);
      for (let p = 0; p < 14; p++) { const a = p / 14 * 6.28; const pu = cono(er, 0.07, 0.75, 0x241a30, Math.cos(a) * 0.55, Math.sin(a) * 0.4 + 0.15, Math.sin(a * 2) * 0.3, 5); pu.rotation.z = a - Math.PI / 2; }
      er.userData = { x0: er.position.x, fase: i * 1.2 }; g.userData.erizos.push(er); }
    textoAt(g, 'ERIZOS', 4.3, 6.8, 1.5, 6.2, '#c8a8e8', 260); },
  g => { etiqueta(g, 'COMIDA PARA EL FONDO', 3.4, 13.0, 1, 8.2); g.userData.hojas = [];
    const rngH = rngSemilla(85); for (let i = 0; i < 14; i++) { const h = bola(g, 0.75, i % 2 ? 0x4e8f3a : 0x7a9a3a, entre(rngH, -7, 7), 8, entre(rngH, 0, 4)); h.scale.set(0.45, 1.4, 0.15); h.userData = { off: rngH(), bx: h.position.x }; g.userData.hojas.push(h); }
    const cart = FND.prop('cartel', { texto: 'SIN SOL', semilla: 55 }); cart.scale.setScalar(0.75); cart.position.set(-4.9, 0, 2.8); g.add(cart); },
  g => { textoAt(g, 'OXÍGENO', 0, 15.2, 1, 9.2, '#7fe7ff', 280); etiqueta(g, 'FRENA LAS OLAS', 4.3, 5.6, 1.5, 6.8);
    g.userData.olas = [anillo(g, 2.2, 0.14, 0x7ec3ee, -4.5, 13.8, 1), anillo(g, 3.2, 0.12, 0xbfe3f2, -4.5, 13.8, 1)]; },
  g => { textoAt(g, 'AGUA\nCALIENTE', -3.9, 12.9, 1, 7.4, '#ff8a5c', 250);
    caja(g, 0.85, 6.4, 0.5, 0xf7f1de, 6.2, 3.6, 1.5); const merc = caja(g, 0.5, 1, 0.56, 0xd2483d, 6.2, 1, 1.5); g.userData.merc = merc; bola(g, 0.72, 0xd2483d, 6.2, 0.95, 1.5);
    const cart = FND.prop('cartel', { texto: 'SE BORRA', semilla: 57 }); cart.scale.setScalar(0.75); cart.position.set(0.5, 0, 3.6); g.add(cart); },
  g => { textoAt(g, 'MEDIO OCÉANO\nVIVE AQUÍ', 0, 15.8, 1, 10, '#ffd23f', 230); etiqueta(g, '¿Y EN AGUA CALIENTE?', 4.2, 2.8, 2.5, 7.8); },
], [[0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.flechasSube) g.userData.flechasSube.forEach((f, i) => { f.position.y = 8.4 + ((t * 0.55 + i * 0.25) % 1) * 4.2; });
  if (g.userData.erizos) g.userData.erizos.forEach(er => { er.position.x = er.userData.x0 + Math.sin(t * 0.7 + er.userData.fase) * 0.4; er.rotation.y = t * 0.4 + er.userData.fase; });
  if (g.userData.hojas) g.userData.hojas.forEach(h => { const fr = (t * 0.16 + h.userData.off) % 1; h.position.y = 11.5 - fr * 10.5; h.position.x = h.userData.bx + Math.sin(t * 1.4 + h.userData.off * 9) * 0.7; h.rotation.z = Math.sin(t * 1.8 + h.userData.off * 7) * 0.7; });
  if (g.userData.olas) g.userData.olas.forEach((a, j) => { const s = 1 + Math.sin(t * 2.6 - j) * 0.14; a.scale.set(s, s, 1); });
  if (g.userData.merc) { const h = 0.7 + popK(k, 0, 0.6) * 5.0; g.userData.merc.scale.y = h; g.userData.merc.position.y = 0.95 + h / 2; }
});
const PLANOS = [
  { p0: [2, 8, 11], p1: [0, 7.6, 8.5], l0: [0, 6.4, -17], l1: [0, 6.4, -17] },
  { p0: [-4.5, 9, 8], p1: [-3.5, 8.6, 5.5], l0: [0, 7.4, -17], l1: [0, 7.4, -17] },
  { p0: [4.5, 6, 8], p1: [3.8, 5.7, 5.5], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [0, 8.5, 10], p1: [0, 8.1, 7.5], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [-4, 5, 9], p1: [-3.2, 4.7, 6.5], l0: [0, 4.6, -16], l1: [0, 4.6, -16] },
  { p0: [3.5, 9.5, 9], p1: [2.8, 9.1, 6.5], l0: [0, 7.8, -17], l1: [0, 7.8, -17] },
  { p0: [-3.5, 7, 10], p1: [-2.8, 6.6, 7.5], l0: [0.5, 5.8, -17], l1: [0.5, 5.8, -17] },
  { p0: [0, 10.5, 23], p1: [0, 10, 20], l0: [0, 6.8, -17], l1: [0, 6.8, -17] },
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
