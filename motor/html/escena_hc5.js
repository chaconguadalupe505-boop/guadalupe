// HC Misterios · La señal Wow!, 72 segundos que nadie explicó (tanda 60 n.º 3, lote 1)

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

// HC MISTERIOS · TÉCNICO: la señal Wow! (telescopio entero -> piezas -> entero)
scene.fog = new THREE.Fog(0x101a2e, 70, 300);
FND.cielo(scene, { arriba: '#060d22', medio: '#16264a', abajo: '#3a4a6e', nubes: 8, noche: true, semilla: 71 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x1c2c22, ancho: 360, alto: 60, y: 15, z: -96, semilla: 72 });
FND.suelo(scene, { color: 0x2c4632, manchas: ['#223a28', '#38543c', '#1a2e20'], radio: 86, x: 0, z: -26, y: -0.02, rep: 11, semilla: 73 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(74);
const luna = FND.prop('luna', { r: 3.2 }); luna.position.set(-24, 23, -62); entorno.add(luna);
// Vía Láctea: banda de estrellitas + constelación de Sagitario
for (let i = 0; i < 130; i++) { const u = rngE(); bolaBasica(entorno, 0.09 + rngE() * 0.13, i % 4 ? 0xffffff : 0x9fe7ff, -34 + u * 68, 26 - u * 13 + entre(rngE, -2.6, 2.6), -66, 0.85); }
const sag = [[6, 19], [9.5, 21.5], [13, 20.5], [15.5, 23], [12, 25.5], [8.5, 24.5]];
sag.forEach(([sx, sy], i) => { bolaBasica(entorno, 0.34, 0xffd23f, sx, sy, -60); if (i) guia(entorno, sag[i - 1][0], sag[i - 1][1], -60, sx, sy, -60, 0x7fe7ff); });
for (const [px, pz, tipo] of [[-13, -20, 'arbol'], [14, -22, 'arbol'], [-17, -26, 'arbol'], [11, -14, 'arbusto'], [-11, -13, 'arbusto'], [16, -16, 'roca'], [-15, -16, 'roca']]) {
  const p = FND.prop(tipo, tipo === 'arbol' ? { h: 7, semilla: px, hojas: ['#1e3a26', '#27482e', '#162c1c'] } : { r: 1.4, semilla: px });
  p.position.set(px, 0, pz); entorno.add(p); }
for (const [fx, fz] of [[-7.5, -10], [8.5, -10.5]]) { const f = FND.prop('farol', { h: 3.6 }); f.position.set(fx, 0, fz); entorno.add(f); }
FND.pasto(scene, { n: 180, cx: 0, cz: -17, rx: 28, rz: 16, colores: [0x2c4632, 0x38543c, 0x223a28], semilla: 76 });
FND.particulas(scene, { n: 55, color: 0x9fe7ff, size: 0.36, centro: [0, 8, -16], dims: [40, 15, 24], vel: 0.3, opacidad: 0.55, semilla: 77 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#101c14', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
// BIG EAR: pantalla rejilla gigante inclinada + bocina + edificio de control
const bigear = new THREE.Group(); bigear.position.set(1.2, 0, -17); scene.add(bigear);
{
  const panel = new THREE.Group(); panel.position.set(0, 6.4, 0); panel.rotation.x = -0.32; bigear.add(panel); bigear.userData.panel = panel;
  caja(panel, 12.5, 8.2, 0.35, 0x8a939c, 0, 0, -0.3);
  for (let i = 0; i <= 10; i++) caja(panel, 0.16, 8.2, 0.16, 0xd8e2ea, -6 + i * 1.2, 0, 0.05);
  for (let i = 0; i <= 7; i++) caja(panel, 12.5, 0.16, 0.16, 0xb8c6d2, 0, -3.9 + i * 1.12, 0.08);
  caja(panel, 13.1, 0.55, 0.7, 0x37424e, 0, 4.35, 0); caja(panel, 13.1, 0.55, 0.7, 0x37424e, 0, -4.35, 0);
  caja(panel, 0.55, 8.8, 0.7, 0x37424e, -6.5, 0, 0); caja(panel, 0.55, 8.8, 0.7, 0x37424e, 6.5, 0, 0);
  for (const sx of [-1, 1]) { const pata = caja(bigear, 0.65, 7.5, 0.65, 0x5a6a72, sx * 5.2, 3.4, -1.4); pata.rotation.x = 0.22;
    const diag = caja(bigear, 0.4, 6.4, 0.4, 0x6e7a84, sx * 5.2, 2.9, 1.2); diag.rotation.x = -0.5; }
  caja(bigear, 11.5, 0.7, 4.6, 0x6e7a84, 0, 0.35, -0.4);
  // bocina receptora frente a la pantalla
  const bocina = cono(bigear, 1.15, 2.6, 0xf2c53d, 0, 5.2, 4.6, 18); bocina.rotation.x = -Math.PI / 2 - 0.3; bocina.rotation.y = 0.55;
  cil(bigear, 0.22, 0.3, 4.6, 0x5a6a72, 0, 2.3, 4.9, 10);
  bolaBasica(bigear, 0.3, 0xff5a4d, 0, 6.1, 5.4);
  // edificio de control con ventanas y antena
  caja(bigear, 4.6, 2.9, 3.2, 0xe8e0cc, -7.6, 1.45, 2.6); caja(bigear, 5.0, 0.4, 3.6, 0x8a4a3a, -7.6, 3.1, 2.6);
  for (let i = 0; i < 3; i++) plano(bigear, 0.95, 1.05, 0xffd98a, -9.1 + i * 1.5, 1.75, 4.25);
  const pu = FND.prop('puerta', {}); pu.scale.setScalar(0.62); pu.position.set(-5.9, 0, 4.25); bigear.add(pu);
  cil(bigear, 0.06, 0.09, 3.6, 0x9aa0a6, -9.2, 5.0, 2.2, 6); bolaBasica(bigear, 0.17, 0xff5a4d, -9.2, 6.9, 2.2);
  const cart = FND.prop('cartel', { texto: 'BIG EAR', semilla: 8, ancho: 5.2, alto: 1.4, h: 2.0 }); cart.position.set(6.8, 0, 3.4); bigear.add(cart);
}
reg(t => { bigear.userData.panel.rotation.x = -0.32 + Math.sin(t * 0.35) * 0.035; bigear.position.y = Math.sin(t * 0.8) * 0.03; });
// onda de la señal que baja del cielo (anillos viajeros)
const ondas = [];
for (let i = 0; i < 4; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.11, 8, 36), new THREE.MeshBasicMaterial({ color: 0x7fe7ff, transparent: true, opacity: 0.8, fog: false }));
  an.position.set(7, 16, -24); an.rotation.x = 0.9; scene.add(an); an.userData.off = i / 4; ondas.push(an); }
reg((t, b) => { ondas.forEach(an => { const fr = (t * 0.34 + an.userData.off) % 1;
  an.position.set(7.5 - fr * 5.4, 17.5 - fr * 10.5, -25 + fr * 6.5);
  const s = 0.55 + fr * 1.9; an.scale.setScalar(s);
  an.material.opacity = (b === 4 ? 0.12 : 0.85) * (1 - fr * 0.55); }); });
presentador({ piel: '#f6c89f', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#37424e', ropa: '#2c3a5e', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'preocupada', 'normal', 'sorpresa', 'feliz']);
crearBeats([
  g => { textoAt(g, '1977', 1.2, 14.4, 1, 7.6, '#ffd23f', 340); etiqueta(g, '72 SEGUNDOS', 4.1, 10.2, 1, 5.8); guia(g, 3.6, 10.3, 1, 2.0, 8.0, 1); },
  g => { etiqueta(g, 'BIG EAR', -3.9, 12.6, 1, 5.2); guia(g, -3.3, 12.5, 1, -0.5, 10.0, 1);
    textoAt(g, 'ESCUCHANDO\nEL CIELO', 3.9, 13.6, 1, 7.4, '#9fe7ff', 220); },
  g => { textoAt(g, 'HIDRÓGENO', 1.0, 15.0, 1, 9.2, '#7fe7ff', 280); etiqueta(g, 'EL CANAL UNIVERSAL', 3.0, 11.0, 1, 8.2); guia(g, 2.5, 11.1, 1, 1.4, 8.2, 1);
    for (let i = 0; i < 5; i++) { const mol = new THREE.Group(); mol.position.set(-5.5 + i * 2.4, 12.4 + (i % 2) * 1.3, 2); g.add(mol);
      bola(mol, 0.34, 0xd2483d, 0, 0, 0); bolaBasica(mol, 0.16, 0x7ec3ee, 0.62, 0.3, 0); mol.userData = { fase: i * 1.4 }; (g.userData.mols = g.userData.mols || []).push(mol); } },
  g => { const hoja = caja(g, 6.8, 8.6, 0.22, 0xf7f1de, -0.7, 7.4, 2.2); hoja.rotation.z = 0.04;
    for (let i = 0; i < 9; i++) caja(g, 6.0, 0.13, 0.1, 0xb8c6d2, -0.7, 3.8 + i * 0.88, 2.36);
    textoAt(g, '6EQUJ5', -0.7, 8.9, 2.6, 5.4, '#26313f', 300);
    const circulo = new THREE.Mesh(new THREE.TorusGeometry(2.35, 0.17, 8, 40), TOON(0xd2483d)); circulo.position.set(-0.7, 8.9, 2.65); circulo.scale.y = 0.62; g.add(circulo); g.userData.circulo = circulo;
    textoAt(g, 'Wow!', 3.6, 11.8, 2.6, 4.6, '#d2483d', 340);
    etiqueta(g, 'JERRY EHMAN', 3.9, 5.4, 1.8, 6.2); },
  g => { textoAt(g, 'SILENCIO', 1.0, 14.8, 1, 9.2, '#c8d8e8', 300);
    for (const [tx, ts] of [[-6.4, 0.9], [6.8, 1.05]]) { const tel = new THREE.Group(); tel.position.set(tx, 0, 2.2); tel.scale.setScalar(ts); g.add(tel);
      const tubo = cil(tel, 0.55, 0.7, 4.6, 0xdfe9f2, 0, 3.4, 0, 14); tubo.rotation.z = tx < 0 ? -0.65 : 0.65;
      for (const a of [0, 2.1, 4.2]) { const pata = cil(tel, 0.09, 0.12, 2.6, 0x5a6a72, Math.cos(a) * 0.8, 1.2, Math.sin(a) * 0.8, 6); pata.rotation.z = Math.cos(a) * 0.5; pata.rotation.x = -Math.sin(a) * 0.5; } }
    const cart = FND.prop('cartel', { texto: 'NUNCA MÁS', semilla: 55, ancho: 5.6, alto: 1.5, h: 2.2 }); cart.scale.setScalar(0.85); cart.position.set(0.8, 0, 4.2); g.add(cart); },
  g => { etiqueta(g, '¿UN COMETA?', -4.1, 13.2, 1, 5.8);
    const cometa = new THREE.Group(); cometa.position.set(4.6, 13.6, 0.5); g.add(cometa); g.userData.cometa = cometa;
    bola(cometa, 0.95, 0xbfeef6, 0, 0, 0); bola(cometa, 0.6, 0xffffff, 0.25, 0.3, 0.5);
    for (let i = 0; i < 4; i++) { const cola = cono(cometa, 0.42 - i * 0.07, 3.6, 0x7ec3ee, -2.2 - i * 0.5, 0.5 + i * 0.42, 0, 10); cola.rotation.z = Math.PI / 2 - 0.35; cola.material.transparent = true; cola.material.opacity = 0.55; }
    const sat = new THREE.Group(); sat.position.set(-3.4, 9.8, 1.5); g.add(sat); g.userData.sat = sat;
    caja(sat, 1.1, 1.1, 1.1, 0xdfe9f2, 0, 0, 0); caja(sat, 3.6, 0.1, 1.1, 0x2c4a9e, 0, 0.2, 0); bolaBasica(sat, 0.18, 0xffd23f, 0, 0.85, 0);
    const x1 = caja(g, 4.6, 0.42, 0.25, 0xd2483d, 0.6, 11.4, 2); x1.rotation.z = 0.62; const x2 = caja(g, 4.6, 0.42, 0.25, 0xd2483d, 0.6, 11.4, 2); x2.rotation.z = -0.62;
    textoAt(g, 'NO ENCAJA', 0.9, 7.8, 1.2, 7.6, '#ff8a5c', 260); },
  g => { const planeta = bola(g, 2.5, 0x2ec4b6, 5.2, 13.2, -1); bola(g, 1.1, 0x3f9e4d, 4.4, 13.9, 1.1).scale.z = 0.4; bola(g, 0.8, 0x57b84a, 6.1, 12.4, 1.15).scale.z = 0.4;
    const anilloP = new THREE.Mesh(new THREE.TorusGeometry(3.6, 0.22, 8, 44), TOON(0xf2c53d)); anilloP.position.set(5.2, 13.2, -1); anilloP.rotation.x = Math.PI / 2.4; g.add(anilloP); g.userData.anilloP = anilloP;
    etiqueta(g, '¿UN FARO?', -3.8, 12.8, 1, 5.4); guia(g, -3.1, 12.7, 1, 1.2, 9.0, 1);
    const haz = plano(g, 1.6, 10.5, 0xffe98a, 2.2, 10.2, 0.8, 0.4); haz.rotation.z = 0.62; g.userData.haz = haz; },
  g => { textoAt(g, '¿VOLVERÁ?', 1.0, 15.2, 1, 8.8, '#ffd23f', 300); etiqueta(g, 'SIN DUEÑO', 4.3, 10.0, 1, 5.4); guia(g, 3.8, 10.1, 1, 2.2, 8.2, 1); },
], [[0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17], [0, 0, -17]]);
reg((t, b) => { const g = beatGrupos[b];
  if (g.userData.mols) g.userData.mols.forEach(m => { m.rotation.y = t * 1.6 + m.userData.fase; m.position.y += Math.sin(t * 2.2 + m.userData.fase) * 0.004; });
  if (g.userData.circulo) g.userData.circulo.scale.set(1 + Math.sin(t * 3.2) * 0.04, 0.62 + Math.sin(t * 3.2) * 0.025, 1);
  if (g.userData.cometa) { g.userData.cometa.position.x = 4.6 + Math.sin(t * 0.55) * 1.1; g.userData.cometa.position.y = 13.6 + Math.cos(t * 0.55) * 0.5; }
  if (g.userData.sat) { g.userData.sat.rotation.y = t * 0.5; g.userData.sat.position.y = 9.8 + Math.sin(t * 1.3) * 0.3; }
  if (g.userData.anilloP) g.userData.anilloP.rotation.z = t * 0.35;
  if (g.userData.haz) g.userData.haz.material.opacity = 0.28 + 0.22 * (0.5 + 0.5 * Math.sin(t * 2.4));
});
const PLANOS = [
  { p0: [1, 8.5, 10], p1: [0, 8, 7], l0: [0.8, 6.6, -17], l1: [0.8, 6.6, -17] },
  { p0: [-6.5, 7.5, 4], p1: [-5.5, 7.1, 1], l0: [0.5, 6.4, -17], l1: [0.5, 6.4, -17] },
  { p0: [5.5, 10.5, 6], p1: [4.6, 10.1, 3], l0: [0.8, 8.6, -17], l1: [0.8, 8.6, -17] },
  { p0: [-2.5, 8.5, 3], p1: [-2.1, 8.2, 0], l0: [-0.4, 7.4, -15.5], l1: [-0.4, 7.4, -15.5] },
  { p0: [0, 9.5, 12], p1: [0, 9, 9], l0: [0.8, 7.2, -17], l1: [0.8, 7.2, -17] },
  { p0: [-5.5, 10, 6], p1: [-4.7, 9.6, 3], l0: [0.8, 8.8, -17], l1: [0.8, 8.8, -17] },
  { p0: [5, 10.5, 7], p1: [4.2, 10.1, 4], l0: [1.2, 9.2, -17], l1: [1.2, 9.2, -17] },
  { p0: [0, 10, 17], p1: [0, 9.5, 14], l0: [0.8, 7.6, -17], l1: [0.8, 7.6, -17] },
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
