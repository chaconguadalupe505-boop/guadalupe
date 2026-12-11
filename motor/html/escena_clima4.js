// Clima Extremo 60 · Cómo nace un tornado paso a paso (tanda 60 n.º 4, lote 4)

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


// CLIMA EXTREMO 60 · SISTEMA: cómo nace un tornado (flechas acumulativas + contadores)
scene.fog = new THREE.Fog(0x8a9a8c, 75, 310);
FND.cielo(scene, { arriba: '#3d4a5e', medio: '#7a8a96', abajo: '#f2d8a0', nubes: 30, semilla: 91 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x5a7a52, ancho: 380, alto: 60, y: 16, z: -98, semilla: 92 });
FND.suelo(scene, { color: 0x7a9a4d, manchas: ['#6e8a44', '#8aaa55', '#c9b86a'], radio: 100, x: 0, z: -30, y: -0.05, rep: 13, semilla: 93 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(94);
for (let i = 0; i < 14; i++) racimoNube(entorno, entre(rngE,-50,50), entre(rngE,15,27), entre(rngE,-66,-36), entre(rngE,1.5,2.9), entre(rngE,1.0,2.2), true);
// granero + silo + cerca + árboles que se doblan con el viento
const granero = new THREE.Group(); granero.position.set(-11.5, 0, -22); entorno.add(granero);
caja(granero, 6.4, 4.4, 5, 0xb03a30, 0, 2.2, 0);
const techoG = cono(granero, 4.9, 2.6, 0x7a4a3a, 0, 5.7, 0, 4); techoG.rotation.y = Math.PI/4; techoG.scale.z = 0.78;
caja(granero, 2.4, 3.0, 0.2, 0xf7f1de, 0, 1.5, 2.55); caja(granero, 2.0, 2.6, 0.24, 0x8a2e26, 0, 1.5, 2.6);
plano(granero, 1.1, 1.1, 0xffd98a, -2.1, 3.3, 2.55); plano(granero, 1.1, 1.1, 0xffd98a, 2.1, 3.3, 2.55);
cil(entorno, 1.7, 1.7, 8.5, 0xc9d4dc, -6.2, 4.25, -24, 16); bola(entorno, 1.7, 0x9aa8b4, -6.2, 8.6, -24).scale.y = 0.6;
const arbolesV = [];
for (const [ax, az, ah] of [[10,-20,7.5],[14,-16,6],[-15,-15,6.5],[7.5,-26,8.5],[-8,-13,5.5]]) { const a = FND.prop('arbol', { h: ah, semilla: ax*3, hojas: ['#4e7a3a','#5d8a44','#3f6634'] }); a.position.set(ax, 0, az); a.userData.fase = ax; entorno.add(a); arbolesV.push(a); }
const cerca = FND.prop('cerca', { n: 9 }); cerca.position.set(9, 0, -12); entorno.add(cerca);
for (let i = 0; i < 7; i++) { const f = bola(entorno, entre(rngE,0.7,1.2), 0xd8c86a, entre(rngE,-14,14), 0.7, entre(rngE,-18,-9)); f.scale.y = 0.75; }
FND.pasto(scene, { n: 220, cx: 0, cz: -16, rx: 26, rz: 15, colores: [0x6e8a44,0x7a9a4d,0xc9b86a], semilla: 95 });
flujo(80, { x: 0, y0: 0, y1: 13, z: -16, rx: 14, rz: 7, color: 0xbfe3f2, r: 0.07, vel: 0.5, op: 0.5, semilla: 96, cae: true });
FND.particulas(scene, { n: 50, color: 0xf2e3b0, size: 0.4, centro: [0,6,-16], dims: [40,12,22], vel: 0.55, opacidad: 0.45, semilla: 97 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#2e3a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
reg(t => { arbolesV.forEach(a => { a.rotation.z = Math.sin(t*1.7+a.userData.fase)*0.045 - 0.03; }); });
// SUPERCELDA: torre de nubes que gira + embudo que baja por fases
const celda = new THREE.Group(); celda.position.set(0.6, 0, -17); scene.add(celda);
const discosNube = [];
for (let i = 0; i < 5; i++) { const d = bola(celda, 6.4-i*0.75, i%2?0x6e7f8e:0x8496a6, 0, 11.6+i*1.55, 0); d.scale.set(1.25, 0.34, 0.9); d.userData = { vel: 0.14+i*0.05, fase: i*1.3 }; discosNube.push(d); }
for (let i = 0; i < 10; i++) { const a = i/10*Math.PI*2; const b = bola(celda, entre(rngE,1.2,2.0), i%2?0x5d6e7e:0x76899c, Math.cos(a)*6.2, 12.4+Math.sin(i*2.2)*0.7, Math.sin(a)*3.4); b.scale.y = 0.6; b.userData = { ang: a, r: 6.2 }; discosNube.push(b); }
const embudo = new THREE.Group(); embudo.position.set(0.6, 11.4, -17); scene.add(embudo);
const conoEmb = cono(embudo, 2.9, 11.4, 0x9fb2c4, 0, -5.7, 0, 22); conoEmb.rotation.z = Math.PI; conoEmb.material.transparent = true; conoEmb.material.opacity = 0.78;
for (let i = 0; i < 5; i++) { const an = anillo(embudo, 2.7-i*0.48, 0.17, i%2?0xd8e4ee:0x8496a6, 0, -1.1-i*2.2, 0); an.material.transparent = true; an.material.opacity = 0.85; }
const polvo = new THREE.Group(); polvo.position.set(0.6, 0.4, -17); scene.add(polvo);
for (let i = 0; i < 9; i++) { const p = bola(polvo, entre(rngE,0.9,1.7), i%2?0xc9b86a:0xa8905a, Math.cos(i*0.9)*2.6, 0.3, Math.sin(i*0.9)*1.5); p.scale.y = 0.55; p.userData.ang = i*0.9; }
const ESCALA_EMB = [0.12, 0.14, 0.2, 0.34, 0.52, 0.78, 1.0, 0.92];
reg((t,b,k) => { discosNube.forEach(d => { if (d.userData.ang !== undefined) { const a = d.userData.ang + t*0.35; d.position.x = Math.cos(a)*d.userData.r; d.position.z = Math.sin(a)*3.4; } else d.rotation.y = t*d.userData.vel; });
  const prev = ESCALA_EMB[Math.max(0,b-1)], esc = prev + (ESCALA_EMB[b]-prev)*popK(k,0,0.7);
  embudo.scale.set(0.55+esc*0.55, Math.max(0.06,esc), 0.55+esc*0.55); embudo.rotation.y = t*2.6; embudo.position.x = 0.6 + Math.sin(t*0.8)*0.45;
  polvo.visible = b >= 5; polvo.rotation.y = t*3.4; polvo.position.x = embudo.position.x; polvo.scale.setScalar(b>=6?1.25:0.7); });
presentador({ piel: '#c97e4e', iris: '#2e1c12', pelo: '#14100e', estiloPelo: 'gorra', ropa: '#d96a2e', acento: '#f7f1de', camisa: '#f7f1de', chaleco: '#f2c53d', brazos: 'senala' },
  ['sorpresa','normal','sorpresa','normal','sorpresa','preocupada','sorpresa','feliz']);
flechaArco(0.6, 7.6, -12.6, 7.4, 2.6, 1.5, 3, 0.1, 0xf2762e);
flechaArco(0.6, 7.6, -12.6, 7.4, 1.2, 0.2, 4, 0.4, 0xf2c53d);
flechaArco(0.6, 7.6, -12.6, 7.4, -0.1, -1.2, 5, 0.7, 0xd2483d);
flechaArco(0.6, 7.6, -12.6, 7.4, -1.5, -2.6, 6, 0.25, 0x7a4fa3);
crearBeats([
  g => { textoAt(g, '300 KM/H', 0.4, 16.6, 1, 9.2, '#ffd23f', 300); etiqueta(g, '¡UN TORNADO!', 4.5, 3.0, 2.5, 6.0);
    const autoJ = new THREE.Group(); autoJ.position.set(-4.6, 0.4, 2.6); autoJ.rotation.y = 0.5; g.add(autoJ); g.userData.autoJ = autoJ;
    caja(autoJ, 2.9, 0.8, 1.5, 0xd2483d, 0, 0.75, 0); caja(autoJ, 1.6, 0.75, 1.35, 0xbfe3f2, -0.15, 1.45, 0);
    for (const [wx,wz] of [[-1,0.75],[1,0.75],[-1,-0.75],[1,-0.75]]) { const r = cil(autoJ, 0.42, 0.42, 0.24, 0x22262c, wx, 0.42, wz, 12); r.rotation.x = Math.PI/2; } },
  g => { textoAt(g, 'AIRE CALIENTE\\nCONTRA FRÍO', 0.4, 16.2, 1, 9.4, '#ffffff', 230);
    g.userData.suben = []; for (let i=0;i<7;i++){ const f = cono(g, 0.42, 1.3, 0xf2762e, -4.8+i*1.55, 2.2, 1.6, 10); f.userData={off:i/7,bx:f.position.x}; g.userData.suben.push(f); }
    g.userData.bajan = []; for (let i=0;i<7;i++){ const f = cono(g, 0.42, 1.3, 0x7ec3ee, -4.0+i*1.55, 9.6, 1.2, 10); f.rotation.z = Math.PI; f.userData={off:i/7,bx:f.position.x}; g.userData.bajan.push(f); }
    etiqueta(g, 'CHOCAN', 4.6, 6.2, 1.4, 4.8); },
  g => { textoAt(g, 'SUPERCELDA', 0.4, 16.8, 1, 9.6, '#ffd23f', 280); etiqueta(g, 'TORRE DE NUBES', -4.2, 8.8, 1, 6.8); guia(g, -3.5, 8.9, 1, -1.2, 12.2, 1);
    g.userData.rayos = []; for (const rx of [-3.4, 4.4]) { let px=rx, py=11.4; const pts=[[rx+0.7,9.4],[rx-0.3,7.6],[rx+0.8,5.6],[rx+0.1,3.8]]; const grp=new THREE.Group(); g.add(grp);
      for (const [nx,ny] of pts){ guia(grp, px, py, 1.6, nx, ny, 1.6, 0xfff3a0); px=nx; py=ny; } g.userData.rayos.push(grp); } },
  g => { textoAt(g, 'GIRO\\nINVISIBLE', 0.4, 16.2, 1, 9.2, '#7fe7ff', 250);
    const rodillo = cil(g, 1.15, 1.15, 10.5, 0x9fd8e8, 0.4, 8.6, 1.2, 18); rodillo.rotation.z = Math.PI/2; rodillo.material.transparent = true; rodillo.material.opacity = 0.55; g.userData.rodillo = rodillo;
    for (let i=0;i<5;i++){ const an = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.13, 8, 26, 4.2), TOON(0xf2c53d)); an.position.set(-3.6+i*2.0, 8.6, 1.2); an.rotation.y = Math.PI/2; g.add(an); }
    etiqueta(g, 'VIENTO QUE ROTA', 0.4, 5.4, 1.6, 7.2); },
  g => { textoAt(g, 'SE PONE\\nDE PIE', 0.4, 16.2, 1, 9.2, '#ffd23f', 260); etiqueta(g, 'GIRA ENTERA', 4.5, 9.6, 1, 6.0); guia(g, 3.9, 9.7, 1, 1.8, 12.4, 1); },
  g => { textoAt(g, 'EL EMBUDO\\nBAJA', 0.4, 16.2, 1, 9.2, '#ff8a5c', 260); etiqueta(g, 'MÁS FINO Y RÁPIDO', -3.9, 6.4, 1, 7.4); guia(g, -3.1, 6.5, 1, -0.4, 5.2, 1); },
  g => { textoAt(g, '¡TOCA TIERRA!', 0.4, 16.6, 1, 9.8, '#ff5a4d', 270);
    const autoJ = new THREE.Group(); autoJ.position.set(4.7, 2.6, 2.2); autoJ.rotation.z = 0.5; g.add(autoJ); g.userData.autoJ = autoJ;
    caja(autoJ, 2.7, 0.75, 1.4, 0x3d7bd9, 0, 0.7, 0); caja(autoJ, 1.5, 0.7, 1.25, 0xbfe3f2, -0.1, 1.35, 0);
    for (const [wx,wz] of [[-0.95,0.7],[0.95,0.7],[-0.95,-0.7],[0.95,-0.7]]) { const r = cil(autoJ, 0.4, 0.4, 0.22, 0x22262c, wx, 0.4, wz, 12); r.rotation.x = Math.PI/2; }
    etiqueta(g, 'YA ES TORNADO', -4.1, 3.4, 1.6, 6.6); },
  g => { textoAt(g, '¿EL MÁS\\nANCHO?', 0.4, 16.2, 1, 9.2, '#ffd23f', 270); etiqueta(g, 'NACE DEL AIRE', 4.5, 3.2, 2.5, 6.4); },
], [[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.autoJ) { g.userData.autoJ.position.y = (b===6?2.6:0.4) + Math.abs(Math.sin(t*2.8))*0.3; g.userData.autoJ.rotation.z = Math.sin(t*2.2)*0.16; }
  if (g.userData.suben) g.userData.suben.forEach(f=>{ const fr=(t*0.4+f.userData.off)%1; f.position.y=1.4+fr*6.4; f.position.x=f.userData.bx+Math.sin(t*2+f.userData.off*9)*0.2; });
  if (g.userData.bajan) g.userData.bajan.forEach(f=>{ const fr=(t*0.4+f.userData.off)%1; f.position.y=10.6-fr*4.6; });
  if (g.userData.rayos) g.userData.rayos.forEach((r,j)=>{ r.visible = Math.sin(t*7+j*2.4) > -0.25; });
  if (g.userData.rodillo) g.userData.rodillo.rotation.y = t*2.4;
});

const PLANOS = [
  { p0: [2, 8.5, 12], p1: [0, 8, 10], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [-5, 7.5, 10], p1: [-6, 7, 8], l0: [-2, 5, -16], l1: [-2, 5, -16] },
  { p0: [4, 6.5, 9], p1: [5, 6, 7], l0: [1, 5.2, -16], l1: [1, 5.2, -16] },
  { p0: [0, 9.5, 9], p1: [0, 9, 6.5], l0: [0, 6.6, -16], l1: [0, 6.6, -16] },
  { p0: [-4.5, 5.5, 9], p1: [-3.5, 5.2, 6.5], l0: [0, 4.4, -16], l1: [0, 4.4, -16] },
  { p0: [4.5, 7, 7], p1: [3.8, 6.6, 4.5], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
  { p0: [-3, 6, 10], p1: [-2, 5.6, 7.5], l0: [0, 4.8, -16], l1: [0, 4.8, -16] },
  { p0: [0, 10.5, 22], p1: [0, 10, 19], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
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
