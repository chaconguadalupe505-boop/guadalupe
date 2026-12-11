// Civilizaciones en 60 · Los vikingos llegaron a América antes que Colón (tanda 60 n.º 4, lote 4)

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


// CIVILIZACIONES EN 60 · SISTEMA: vikingos en América, año 1021
scene.fog = new THREE.Fog(0xc8dcd8, 85, 320);
FND.cielo(scene, { arriba: '#2e6a96', medio: '#7ec3d9', abajo: '#ffe9b0', nubes: 18, semilla: 121 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x4a6e7a, ancho: 380, alto: 64, y: 17, z: -98, semilla: 122 });
FND.suelo(scene, { color: 0x2e7a96, manchas: ['#2e96b0', '#1e6a8a', '#7fd0d8'], radio: 100, x: 0, z: -30, y: -0.3, rep: 13, semilla: 123 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(124);
bola(entorno, 3.4, 0xffd23f, -26, 22, -58);
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE,-48,48), entre(rngE,15,26), entre(rngE,-64,-38), entre(rngE,1.1,2.3), entre(rngE,0.6,1.4));
// costa de Terranova: pradera con casas de turba y pinos
const costa = cil(entorno, 24, 27, 1.8, 0x6e9a52, 0, 0.5, -21, 30); costa.scale.z = 0.58;
const pradera = cil(entorno, 23, 23, 0.4, 0x7fae5e, 0, 1.55, -21, 30); pradera.scale.z = 0.58;
for (let i=0;i<26;i++){ const m=bola(entorno, entre(rngE,0.35,0.95), i%3?0x6e9a52:0x8a9a7a, entre(rngE,-19,19), 1.8, -21+entre(rngE,-9,9)); m.scale.y=0.35; }
function pino(padre, x, z, s) { const g=new THREE.Group(); g.position.set(x,1.7,z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.22, 0.34, 1.6, 0x6e4a2e, 0, 0.8, 0, 8);
  cono(g, 1.7, 3.0, 0x2e6a3e, 0, 2.9, 0, 12); cono(g, 1.3, 2.5, 0x35784a, 0, 4.6, 0, 12); cono(g, 0.9, 2.0, 0x3f8a54, 0, 6.1, 0, 12);
  g.userData.fase = x*1.7; return g; }
const pinos = [];
for (const [px,pz,ps] of [[-14,-24,1.1],[14,-25,1.2],[-17,-18,0.9],[17,-17,0.95],[-10,-28,1.3],[10,-29,1.25],[5,-27,0.9],[-5,-26,0.85]]) pinos.push(pino(entorno, px, pz, ps));
function casaTurba(padre, x, z, s, ry=0) { const g=new THREE.Group(); g.position.set(x,1.7,z); g.scale.setScalar(s); g.rotation.y=ry; padre.add(g);
  caja(g, 4.6, 2.2, 3.4, 0x8a7a5a, 0, 1.1, 0);
  const techo = cono(g, 3.6, 1.9, 0x5d9a4d, 0, 3.15, 0, 4); techo.rotation.y = Math.PI/4; techo.scale.z = 0.72;
  for (let i=0;i<7;i++) bola(g, 0.34, i%2?0x6eaa55:0x4e8a3e, entre(rngE,-1.9,1.9), 3.5+entre(rngE,-0.5,0.6), entre(rngE,-1.1,1.1)).scale.y=0.6;
  const pu = FND.prop('puerta', {}); pu.scale.setScalar(0.62); pu.position.set(0.9, 0, 1.72); g.add(pu);
  plano(g, 0.85, 0.85, 0xffd98a, -1.2, 1.35, 1.72);
  cil(g, 0.16, 0.2, 1.1, 0x8a939c, -1.5, 3.9, -0.6, 8);
  return g; }
casaTurba(entorno, -7.5, -19.5, 1.05, 0.15); casaTurba(entorno, 7.8, -20, 0.95, -0.12); casaTurba(entorno, 0.5, -24.5, 0.85, 0.05);
const espumas = [];
for (let i=0;i<22;i++){ const e=bola(entorno, entre(rngE,0.5,1.2), i%3?0xbfe3f2:0xffffff, entre(rngE,-24,24), 0.05, entre(rngE,-13,-4)); e.scale.set(1.8,0.16,0.7); e.userData.fase=rngE()*6.28; espumas.push(e); }
reg(t => { espumas.forEach(e=>{ e.position.y=0.05+Math.sin(t*1.6+e.userData.fase)*0.07; e.scale.x=1.8+Math.sin(t*1.2+e.userData.fase)*0.3; });
  pinos.forEach(p=>{ p.rotation.z=Math.sin(t*1.3+p.userData.fase)*0.02; }); });
FND.particulas(scene, { n: 55, color: 0xffffff, size: 0.4, centro: [0,7,-16], dims: [40,13,22], vel: 0.4, opacidad: 0.45, semilla: 125 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#24403a', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// BARCO VIKINGO protagonista
const barco = new THREE.Group(); barco.position.set(0.4, 0.2, -13.5); scene.add(barco);
{
  const casco = caja(barco, 9.6, 1.7, 2.9, 0x7a5230, 0, 1.15, 0);
  const proa = cono(barco, 1.45, 3.4, 0x8a6238, 5.9, 1.9, 0, 4); proa.rotation.z = -1.15; proa.scale.z = 0.9;
  const popa = cono(barco, 1.35, 3.0, 0x8a6238, -5.8, 1.8, 0, 4); popa.rotation.z = 1.2; popa.scale.z = 0.9;
  caja(barco, 9.9, 0.34, 3.15, 0x5d3e22, 0, 2.05, 0);
  for (let i=0;i<7;i++){ const esc = cil(barco, 0.62, 0.62, 0.18, [0xd2483d,0xf2c53d,0x3d7bd9,0xf7f1de][i%4], -3.6+i*1.2, 2.15, 1.62, 18); esc.rotation.x = Math.PI/2;
    bola(barco, 0.2, 0x8a939c, -3.6+i*1.2, 2.15, 1.76); }
  // cabeza de dragón
  const cuello = cil(barco, 0.34, 0.5, 2.6, 0x7a5230, 6.6, 3.6, 0, 10); cuello.rotation.z = -0.35;
  bola(barco, 0.72, 0x8a6238, 7.35, 4.85, 0).scale.set(1.3,0.85,0.8);
  const hocico = caja(barco, 1.5, 0.55, 0.7, 0x9a7244, 8.25, 4.65, 0);
  for (const sz of [-1,1]){ const cuerno = cono(barco, 0.16, 1.0, 0xf7f1de, 6.85, 5.65, sz*0.42, 8); cuerno.rotation.z = 0.7; bola(barco, 0.15, 0xd2483d, 7.6, 5.1, sz*0.55); }
  for (let i=0;i<4;i++){ const d = cono(barco, 0.1, 0.36, 0xffffff, 7.8+i*0.34, 4.28, 0.3, 6); d.rotation.z = Math.PI; }
  // mástil y vela a rayas
  cil(barco, 0.17, 0.24, 8.6, 0x5d3e22, 0.2, 6.2, 0, 10);
  caja(barco, 5.6, 0.2, 0.2, 0x5d3e22, 0.2, 10.1, 0);
  for (let i=0;i<6;i++) caja(barco, 0.92, 4.6, 0.12, i%2?0xf7f1de:0xc23a30, -2.15+i*0.94, 7.7, 0.1);
  const banderin = caja(barco, 1.7, 0.5, 0.08, 0xd2483d, 1.15, 10.75, 0); banderin.rotation.z = 0.08;
  for (let i=0;i<5;i++){ const remo = cil(barco, 0.08, 0.08, 3.0, 0x8a6238, -3+i*1.5, 1.5, 2.6, 7); remo.rotation.x = 1.05; remo.rotation.z = 0.25; }
  for (const [bx,bz] of [[-3.2,0.7],[3.4,-0.7],[-1.8,-0.8]]){ const bar = cil(barco, 0.55, 0.62, 1.05, 0x9a7244, bx, 2.75, bz, 12); anillo(barco, 0.6, 0.07, 0x5d3e22, bx, 3.05, bz); }
}
reg(t => { barco.position.y = 0.2+Math.sin(t*1.5)*0.16; barco.rotation.z = Math.sin(t*1.1)*0.028; barco.rotation.x = Math.sin(t*0.9)*0.02; });
presentador({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#c96a2c', estiloPelo: 'trenzas', ropa: '#7a4a2e', acento: '#c23a30', camisa: '#f7f1de', chaleco: '#5d3e22', brazos: 'senala' },
  ['sorpresa','normal','sorpresa','normal','preocupada','normal','sorpresa','feliz']);
flechaArco(0.4, 6.4, -11.8, 7.8, 2.6, 1.5, 1, 0.1, 0xf2762e);
flechaArco(0.4, 6.4, -11.8, 7.8, 1.2, 0.2, 3, 0.4, 0x2ec4b6);
flechaArco(0.4, 6.4, -11.8, 7.8, -0.1, -1.2, 5, 0.7, 0xf2c53d);
flechaArco(0.4, 6.4, -11.8, 7.8, -1.5, -2.6, 6, 0.25, 0xd2483d);
crearBeats([
  g => { textoAt(g, '500 AÑOS\nANTES', 0.4, 15.2, 1, 9.4, '#ffd23f', 270); etiqueta(g, '¡VIKINGOS EN AMÉRICA!', 0.4, 2.6, 3.2, 8.6); },
  g => { textoAt(g, 'VINLANDIA', 0.4, 15.4, 1, 9.6, '#ffffff', 300);
    const racimo = new THREE.Group(); racimo.position.set(4.9, 7.6, 1.8); g.add(racimo); g.userData.racimo = racimo;
    cil(racimo, 0.09, 0.12, 1.2, 0x5d8a3a, 0, 1.5, 0, 7);
    const hoja = bola(racimo, 0.85, 0x4e9a3a, 0.55, 1.85, 0); hoja.scale.set(1.2,0.55,0.7);
    for (let fila=0;fila<4;fila++) for (let i=0;i<4-fila;i++) bola(racimo, 0.42, fila%2?0x6a3ad9:0x7a4ae0, (i-(3-fila)/2)*0.78, 0.85-fila*0.68, (fila%2)*0.3);
    etiqueta(g, 'UVAS Y MADERA', -4.0, 8.2, 1.6, 6.4); guia(g, -3.3, 8.3, 1.6, -1.2, 6.2, 1.6); },
  g => { textoAt(g, '1960', 0.4, 15.6, 1, 9.2, '#7fe7ff', 340); textoAt(g, 'APARECEN LAS RUINAS', 0.4, 13.2, 1, 9.6, '#ffffff', 210);
    casaTurba(g, -4.3, 2.6, 1.0, 0.2); casaTurba(g, 4.6, 2.4, 0.9, -0.15);
    etiqueta(g, 'TERRANOVA, CANADÁ', 0.4, 9.8, 1.6, 7.6); },
  g => { textoAt(g, 'LA HERRERÍA', 0.4, 15.4, 1, 9.6, '#ff8a5c', 270);
    const fragua = new THREE.Group(); fragua.position.set(-3.9, 1.4, 2.0); g.add(fragua);
    caja(fragua, 2.6, 1.5, 2.0, 0x8a7a6a, 0, 0.75, 0);
    g.userData.fuego = []; for (let i=0;i<5;i++){ const ll = cono(fragua, 0.42-i*0.05, 1.5-i*0.16, [0xd2483d,0xf2762e,0xf2a03d,0xffd23f,0xfff3a0][i], Math.sin(i*2.2)*0.5, 2.1, Math.cos(i*1.7)*0.4, 10); ll.userData.fase=i*1.3; g.userData.fuego.push(ll); }
    const yunque = new THREE.Group(); yunque.position.set(2.6, 1.4, 2.2); g.add(yunque);
    caja(yunque, 2.4, 0.8, 1.1, 0x37424e, 0, 1.15, 0); caja(yunque, 1.0, 0.9, 0.9, 0x46525f, 0, 0.45, 0);
    const puntaY = cono(yunque, 0.42, 1.5, 0x37424e, 1.85, 1.2, 0, 12); puntaY.rotation.z = -Math.PI/2;
    const martillo = new THREE.Group(); martillo.position.set(2.6, 4.6, 2.4); martillo.rotation.z = -0.6; g.add(martillo); g.userData.martillo = martillo;
    cil(martillo, 0.11, 0.13, 2.4, 0x8a6238, 0, 0, 0, 8); caja(martillo, 1.3, 0.62, 0.62, 0x5a6a72, 0, 1.35, 0);
    etiqueta(g, 'REPARABAN BARCOS', 0.4, 9.6, 1.6, 7.6); },
  g => { textoAt(g, 'ERAN POCOS', 0.4, 15.4, 1, 9.6, '#ffffff', 290);
    g.userData.figs = []; for (let i=0;i<4;i++){ const f = new THREE.Group(); f.position.set(-4.2+i*2.1, 1.7, 3.0); f.scale.setScalar(1.05); g.add(f);
      bola(f, 0.52, 0xf2c9a0, 0, 2.05, 0);
      const casco = bola(f, 0.58, 0x8a939c, 0, 2.32, 0); casco.scale.y = 0.62;
      caja(f, 0.95, 1.25, 0.55, [0x7a4a2e,0x5d6e4a,0x8a3a30,0x46587a][i], 0, 1.05, 0);
      caja(f, 0.34, 0.85, 0.4, 0x37424e, -0.26, 0.05, 0); caja(f, 0.34, 0.85, 0.4, 0x37424e, 0.26, 0.05, 0);
      f.userData.fase = i*1.6; g.userData.figs.push(f); }
    etiqueta(g, 'NO SE QUEDARON', 4.4, 6.4, 1.8, 6.6); },
  g => { textoAt(g, 'ANILLOS\nDEL ÁRBOL', 0.4, 15.0, 1, 9.4, '#7fe7a0', 260);
    const tronco = new THREE.Group(); tronco.position.set(0.6, 6.4, 1.8); g.add(tronco); g.userData.tronco = tronco;
    const disco = cil(tronco, 3.1, 3.1, 0.7, 0xe0c890, 0, 0, 0, 30); disco.rotation.x = Math.PI/2;
    const corteza = new THREE.Mesh(new THREE.TorusGeometry(3.12, 0.34, 10, 40), TOON(0x6e4a2e)); tronco.add(corteza);
    for (let i=1;i<=6;i++){ const an = new THREE.Mesh(new THREE.TorusGeometry(i*0.46, 0.07, 6, 36), TOON(i%2?0xa87f52:0xc9a86a)); an.position.z = 0.4; tronco.add(an); }
    bola(tronco, 0.3, 0x8a6238, 0, 0, 0.45);
    const hacha = new THREE.Group(); hacha.position.set(4.9, 4.6, 2.2); hacha.rotation.z = -0.8; g.add(hacha); g.userData.hacha = hacha;
    cil(hacha, 0.12, 0.15, 3.2, 0x8a6238, 0, 0, 0, 8);
    const hojaH = caja(hacha, 1.5, 1.0, 0.22, 0x9aa8b4, 0.55, 1.75, 0); hojaH.rotation.z = 0.35; },
  g => { textoAt(g, 'AÑO 1021', 0.4, 15.4, 1, 9.8, '#ffd23f', 320); textoAt(g, '¡EXACTO!', 0.4, 12.9, 1, 8.4, '#ffffff', 270);
    const sol = bola(g, 2.2, 0xffd23f, -4.6, 8.8, 1.2); g.userData.sol = sol;
    g.userData.rayosSol = []; for (let i=0;i<8;i++){ const a=i/8*Math.PI*2; const r = caja(g, 0.28, 1.5, 0.2, 0xf2a03d, -4.6+Math.cos(a)*3.1, 8.8+Math.sin(a)*3.1, 1.2); r.rotation.z = a-Math.PI/2; r.userData={ang:a}; g.userData.rayosSol.push(r); }
    etiqueta(g, 'TORMENTA SOLAR', 3.9, 8.6, 1.6, 6.8); guia(g, 3.2, 8.7, 1.6, -1.6, 8.9, 1.6); },
  g => { textoAt(g, '¿BAJO\nEL HIELO?', 0.4, 15.0, 1, 9.4, '#bfe3f2', 270);
    g.userData.hielos = []; for (const [hx,hz,hs] of [[-4.8,2.6,1.3],[-1.6,3.4,0.95],[2.2,3.0,1.15],[5.2,2.4,0.85]]) {
      const h = cono(g, 1.6*hs, 3.6*hs, 0xd8f2fb, hx, 1.2+1.6*hs, hz, 7); h.material.transparent = true; h.material.opacity = 0.92;
      h.userData = { y0: h.position.y, fase: hx }; g.userData.hielos.push(h); }
    etiqueta(g, 'UNA ASTILLA DE MADERA', 0.4, 9.4, 1.8, 8.2); },
], [[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.racimo) { g.userData.racimo.rotation.z = Math.sin(t*1.8)*0.1; g.userData.racimo.position.y = 7.6+Math.sin(t*1.5)*0.25; }
  if (g.userData.fuego) g.userData.fuego.forEach(ll=>{ ll.scale.y = 1+Math.sin(t*7+ll.userData.fase)*0.28; ll.rotation.z = Math.sin(t*5+ll.userData.fase)*0.14; });
  if (g.userData.martillo) g.userData.martillo.rotation.z = -0.6+Math.max(0,Math.sin(t*3.4))*0.55;
  if (g.userData.figs) g.userData.figs.forEach(f=>{ f.position.y = 1.7+Math.abs(Math.sin(t*3+f.userData.fase))*0.13; f.rotation.z = Math.sin(t*2.2+f.userData.fase)*0.05; });
  if (g.userData.tronco) g.userData.tronco.rotation.z = Math.sin(t*0.9)*0.06;
  if (g.userData.hacha) g.userData.hacha.rotation.z = -0.8+Math.max(0,Math.sin(t*2.6))*0.5;
  if (g.userData.sol) g.userData.sol.scale.setScalar(1+Math.sin(t*2.6)*0.08);
  if (g.userData.rayosSol) g.userData.rayosSol.forEach(r=>{ const a=r.userData.ang+t*0.35; r.position.x=-4.6+Math.cos(a)*3.1; r.position.y=8.8+Math.sin(a)*3.1; r.rotation.z=a-Math.PI/2; });
  if (g.userData.hielos) g.userData.hielos.forEach(h=>{ h.position.y = h.userData.y0+Math.sin(t*1.4+h.userData.fase)*0.18; h.rotation.y = Math.sin(t*0.8+h.userData.fase)*0.2; });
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
