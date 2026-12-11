// Supervivencia 60 · ESCENARIO · Cuatro años solo en una isla: el Robinson real (tanda 60 n.º 4, lote 5)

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

// ---- helpers extra lote 5 ----
function propAt(padre, tipo, opts, x, y, z, s = 1) { const p = FND.prop(tipo, opts); p.position.set(x, y, z); p.scale.setScalar(s); padre.add(p); return p; }
function cartel(g, txt, x, y, z = 1, s = 0.72, ancho = 5.6) { const c = etiqueta(g, txt, x, y, z, ancho); c.scale.setScalar(s); return c; }
function mov(g, o, amp = 0.14, vel = 2.4, rot = 0) { (g.userData.mov = g.userData.mov || []).push({ o, y0: o.position.y, fase: (g.userData.mov.length * 1.37) % 6.28, amp, vel, rot }); return o; }
reg((t, b) => { const g = beatGrupos[b]; if (!g) return;
  (g.userData.mov || []).forEach(m => { m.o.position.y = m.y0 + Math.sin(t * m.vel + m.fase) * m.amp; if (m.rot) m.o.rotation.z = Math.sin(t * 1.9 + m.fase) * m.rot; });
  (g.userData.pulso || []).forEach((o, i) => { const s = (o.userData.s0 || 1) * (1 + Math.sin(t * 3.2 + i * 1.4) * 0.08); o.scale.setScalar(s); });
});
function pulso(g, o) { o.userData.s0 = o.scale.x; (g.userData.pulso = g.userData.pulso || []).push(o); return o; }
function flecha(padre, x1, y1, x2, y2, z = 0.8, color = 0xf2762e) {
  guia(padre, x1, y1, z, x2, y2, z, color);
  const p = cono(padre, 0.34, 0.95, color, x2, y2, z); p.rotation.z = Math.atan2(y2 - y1, x2 - x1) - Math.PI / 2; return p;
}
function estrellas(padre, n, semilla, yMin = 9, yMax = 22, z = -34) {
  const rng = rngSemilla(semilla);
  for (let i = 0; i < n; i++) bolaBasica(padre, 0.09 + rng() * 0.16, i % 5 ? 0xffffff : 0xffe98a, entre(rng, -30, 30), entre(rng, yMin, yMax), z + entre(rng, -8, 4), 0.9);
}
function espumasMar(padre, n, semilla, color = 0xffffff, zMin = -32, zMax = -5, y = 0.07) {
  const rng = rngSemilla(semilla); const items = [];
  for (let i = 0; i < n; i++) { const e = bola(padre, entre(rng, 0.5, 1.35), i % 3 ? 0xbfe3f2 : color, entre(rng, -27, 27), y, entre(rng, zMin, zMax)); e.scale.set(1.8, 0.16, 0.7); e.userData.fase = rng() * 6.28; items.push(e); }
  reg(t => { items.forEach(e => { e.position.y = y + Math.sin(t * 1.5 + e.userData.fase) * 0.07; e.scale.x = 1.8 + Math.sin(t * 1.1 + e.userData.fase) * 0.28; }); });
  return items;
}
function personajeEscena(cfg, caras, x, z, s = 1.15, charX = null) {
  const texs = caras.map(c => texAnim({ ...cfg, cara: c }));
  const grupo = new THREE.Group(); grupo.position.set(x, 0, z); scene.add(grupo);
  const pers = persona(grupo, texs[0][0], 0, 0, 0, s);
  FND.sombra(scene, { x, z: z + 0.7, r: 1.9 * s, op: 0.32 });
  reg((t, b) => { if (charX) grupo.position.x = charX[b];
    grupo.rotation.z = Math.sin(t * 1.7 + b) * 0.03;
    animarChar(pers, texs, t, b, PIE * s + Math.abs(Math.sin(t * 2.6 + b * 1.3)) * 0.09); });
  return grupo;
}
function medidorFases(etiquetas, niveles, color = 0xd2483d) {
  const med = medidor(4.35, -14.5, etiquetas, color);
  reg((t, b, k) => { const prev = niveles[Math.max(0, b - 1)]; setMedidor(med, prev + (niveles[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 6) * 0.012); });
  return med;
}
function mkPlanos(lookY = 4.2, camY = 6.2, dist = 5) {
  const xs = [0, 1.7, -1.7, 1.25, -1.25, 1.6, -1.45, 0];
  return xs.map((x, i) => {
    const lejos = i === 7 ? 4.5 : (i === 0 ? 1.5 : 0);
    return { p0: [x, camY + (i % 2) * 0.7, dist + lejos], p1: [x * 0.82, camY - 0.45 + (i % 2) * 0.7, dist - 2.6 + lejos],
      l0: [x * 0.18, lookY, -14], l1: [x * 0.18, lookY, -14] };
  });
}

// SUPERVIVENCIA · ESCENARIO: Selkirk, 4 años solo (medidor de años)
scene.fog = new THREE.Fog(0xcfe4d8, 80, 320);
FND.cielo(scene, { arriba: '#2e8ab8', medio: '#a8dcE8', abajo: '#ffe9b0', nubes: 18, semilla: 431 });
FND.capaLejana(scene, { tema: 'mar', color: 0x2e96b8, ancho: 380, alto: 58, y: 15, z: -100, semilla: 432 });
FND.suelo(scene, { color: 0x1e86a8, manchas: ['#2ea0c2', '#146a8a', '#8fd8e8'], radio: 100, x: 0, z: -30, y: -0.22, rep: 13, semilla: 433 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(434);
for (let i = 0; i < 12; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 14, 26), entre(rngE, -66, -38), entre(rngE, 1.2, 2.6), entre(rngE, 0.7, 1.7));
bola(entorno, 3.5, 0xffd23f, -26, 22, -58);
espumasMar(entorno, 28, 435);
// isla con colina, cabañas, hoguera
const isla = cil(entorno, 16, 19.5, 1.8, 0xdcc48e, -0.5, 0.3, -18, 30); isla.scale.z = 0.62;
const sueloI = cil(entorno, 15.4, 15.4, 0.4, 0x8aa85e, -0.5, 1.3, -18, 30); sueloI.scale.z = 0.62;
const colina = bola(entorno, 6.5, 0x6e9450, -7.5, 1.2, -23); colina.scale.set(1.25, 0.62, 0.9);
const colina2 = bola(entorno, 4.6, 0x7da35a, 8.5, 1.2, -24); colina2.scale.set(1.2, 0.6, 0.9);
for (let i = 0; i < 24; i++) { const m = bola(entorno, entre(rngE, 0.3, 0.85), i % 3 ? 0x7da35a : 0xdcc48e, entre(rngE, -14, 13), 1.55, -18 + entre(rngE, -7, 7)); m.scale.y = 0.35; }
for (let i = 0; i < 13; i++) propAt(entorno, i % 3 ? 'arbol' : 'arbusto', { h: entre(rngE, 5.5, 8.5), r: 1.4, semilla: 440 + i, hojas: ['#3f7a34', '#4e8f3a', '#33512c'] }, entre(rngE, -15, 14), 1.4, -18 + entre(rngE, -8, 5), 1);
for (const [rx, rz, rr] of [[-13.5, -12.5, 1.8], [12.5, -12, 1.6], [5, -27, 2.2]]) propAt(entorno, 'roca', { r: rr, semilla: rx }, rx, 1.2, rz, 1);
function cabana(x, z, s, ry) {
  const g = new THREE.Group(); g.position.set(x, 1.45, z); g.scale.setScalar(s); g.rotation.y = ry; entorno.add(g);
  caja(g, 3.6, 2.5, 3.0, 0xa8825a, 0, 1.25, 0);
  for (let i = 0; i < 4; i++) caja(g, 3.7, 0.28, 3.1, 0x8a6a44, 0, 0.45 + i * 0.62, 0);
  const techo = cono(g, 3.1, 2.0, 0xd9b84a, 0, 3.55, 0, 4); techo.rotation.y = Math.PI / 4; techo.scale.z = 0.82;
  propAt(g, 'puerta', {}, 0.7, 0, 1.55, 0.66); propAt(g, 'ventana', { ancho: 1.2, alto: 1.3 }, -1.0, 1.35, 1.55, 0.9);
  return g;
}
cabana(-6.8, -19.5, 1, 0.25); cabana(7.6, -20.5, 0.85, -0.3);
// hoguera con llamas animadas
const hoguera = new THREE.Group(); hoguera.position.set(1.8, 1.5, -12.6); scene.add(hoguera);
for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; bola(hoguera, 0.34, 0x8a939c, Math.cos(a) * 1.05, 0.18, Math.sin(a) * 1.05); }
for (let i = 0; i < 4; i++) { const tronco = cil(hoguera, 0.14, 0.17, 1.7, 0x6e4a2a, 0, 0.3, 0, 8); tronco.rotation.z = Math.PI / 2.3; tronco.rotation.y = i * 1.57; }
const llamas = [];
for (let i = 0; i < 5; i++) { const l = cono(hoguera, 0.42 - i * 0.05, 1.5 - i * 0.14, [0xd2483d, 0xf2762e, 0xf2a03d, 0xffd23f, 0xfff3a0][i], Math.cos(i * 2.4) * 0.3, 0.95, Math.sin(i * 2.4) * 0.3, 9);
  l.material.transparent = true; l.material.opacity = 0.92; l.userData.fase = i * 1.4; llamas.push(l); }
reg(t => { llamas.forEach(l => { l.scale.y = 1 + Math.sin(t * 7 + l.userData.fase) * 0.22; l.rotation.z = Math.sin(t * 5 + l.userData.fase) * 0.12; }); });
flujo(36, { x: 1.8, y0: 2.6, y1: 8.5, z: -12.6, rx: 0.8, rz: 0.8, color: 0xb8c0c8, r: 0.22, vel: 0.22, op: 0.5, semilla: 436 });
// cabras que corretean + gatos
const cabras = [];
for (let i = 0; i < 4; i++) { const cab = new THREE.Group(); const col = [0xf2ead8, 0xc9b8a0, 0x8a6a52, 0xe8dcc2][i];
  const cu = bola(cab, 0.8, col, 0, 1.0, 0); cu.scale.set(1.35, 0.8, 0.75);
  bola(cab, 0.4, col, 1.18, 1.45, 0); bola(cab, 0.09, 0x14181c, 1.42, 1.57, 0.26); bola(cab, 0.09, 0x14181c, 1.42, 1.57, -0.26);
  for (const sz of [-1, 1]) { const cuerno = cono(cab, 0.12, 0.7, 0x8a6a44, 0.98, 1.98, sz * 0.28); cuerno.rotation.z = 0.7; }
  caja(cab, 0.28, 0.5, 0.28, col, 1.34, 1.0, 0);
  for (const [lx, lz] of [[0.65, 0.33], [0.65, -0.33], [-0.65, 0.33], [-0.65, -0.33]]) cil(cab, 0.1, 0.12, 0.9, col, lx, 0.45, lz, 7);
  cab.userData = { cx: entre(rngE, -8, 9), cz: -15.5 + entre(rngE, -3, 3), fase: i * 1.9, vel: 0.32 + i * 0.06 };
  scene.add(cab); cabras.push(cab); }
reg(t => { cabras.forEach(c => { const u = c.userData, a = t * u.vel + u.fase;
  c.position.set(u.cx + Math.cos(a) * 3.0, 1.5 + Math.abs(Math.sin(t * 5.5 + u.fase)) * 0.14, u.cz + Math.sin(a) * 1.6);
  c.rotation.y = -a - Math.PI / 2 + Math.PI; }); });
FND.pasto(scene, { n: 190, cx: -0.5, cz: -18, rx: 15, rz: 8, colores: [0x5da244, 0x7a9a4d, 0x4e8a3a], semilla: 437 });
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 6, -16], dims: [38, 12, 22], vel: 0.35, opacidad: 0.45, semilla: 438 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#2e4a2a', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
personajeEscena({ piel: '#d98e5e', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'despeinado', ropa: '#8a6a44', acento: '#5d7a3a', camisa: '#e8dcc2', brazos: 'gesto', barba: '#4a2c1a' },
  ['sorpresa', 'preocupada', 'normal', 'preocupada', 'feliz', 'sorpresa', 'feliz', 'feliz'], -2.7, -13.0, 1.18,
  [-2.7, -2.7, -3.5, -2.7, -2.7, -3.5, -2.7, -0.6]);
medidorFases(['AÑO 1', 'AÑO 2', 'AÑO 3', 'AÑO 4', 'RESCATE'], [0.35, 0.22, 0.4, 0.55, 0.72, 0.95, 0.9, 0.6], 0x57b84a);
function barcoMini(g, x, y, z, s = 1) {
  const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  caja(b, 5.2, 1.5, 2.0, 0x6e4a2a, 0, 0.9, 0); caja(b, 5.5, 0.4, 2.25, 0x8a5f36, 0, 1.8, 0);
  const proa = cono(b, 1.05, 2.4, 0x6e4a2a, 3.4, 1.2, 0, 4); proa.rotation.z = -Math.PI / 2.4; proa.scale.z = 0.85;
  for (const mx of [-0.8, 1.4]) { cil(b, 0.12, 0.16, 5.6, 0x5a3e24, mx, 4.4, 0, 8);
    const vela = plano(b, 2.3, 2.9, 0xf7f1de, mx, 4.9, 0.1); vela.material.side = THREE.DoubleSide; }
  return b;
}
crearBeats([
  g => { textoAt(g, '4 AÑOS SOLO', 0.2, 10.4, 0.6, 8.8, '#ffd23f', 285); cartel(g, 'EN UNA ISLA DESIERTA', 1.2, 7.7, 1.4, 0.66, 8.2); },
  g => { cartel(g, 'ALEXANDER SELKIRK', 0.6, 10.0, 0.8, 0.7, 8.8);
    mov(g, barcoMini(g, 3.4, 1.2, 1.2, 0.85), 0.14, 1.9, 0.03); cartel(g, '1704', -4.2, 7.2, 1.2, 0.85, 4.2); },
  g => { cartel(g, 'JUAN FERNÁNDEZ', 0.4, 10.0, 0.8, 0.72, 8.0);
    const cajaS = caja(g, 2.0, 1.5, 1.5, 0x8a6a44, 2.6, 2.2, 2.4); mov(g, cajaS, 0.04, 2.4);
    const libro = caja(g, 1.3, 1.7, 0.45, 0x2e3a4a, 4.3, 2.35, 2.6); libro.rotation.z = -0.15; mov(g, libro, 0.06, 2.6, 0.04);
    bola(g, 0.62, 0xf2c53d, 0.9, 2.05, 2.7).scale.y = 0.75; cartel(g, 'QUESO Y BIBLIA', 2.6, 4.3, 2.8, 0.62, 6.6); },
  g => { textoAt(g, 'SIN BARCOS…', 0.2, 10.3, 0.6, 8.6, '#7fe7ff', 275);
    for (let i = 0; i < 6; i++) { const m = bola(g, 0.42, i % 2 ? 0xe88bb0 : 0xf2a03d, 0.4 + i * 0.85, 2.0, 2.8); m.scale.set(1.2, 0.45, 0.8); mov(g, m, 0.05, 2.8, 0.06); }
    cartel(g, 'SOLO MARISCOS', 2.4, 4.2, 2.6, 0.64, 6.8); },
  g => { cartel(g, 'CABRAS, CABAÑAS Y GATOS', 0.4, 10.0, 0.8, 0.66, 9.4);
    for (let i = 0; i < 3; i++) { const gato = new THREE.Group(); gato.position.set(1.2 + i * 1.7, 1.55, 3.0); g.add(gato);
      const cu = bola(gato, 0.42, [0xf2a03d, 0x5a6a72, 0xf7f1de][i], 0, 0.42, 0); cu.scale.set(1.3, 0.75, 0.7);
      bola(gato, 0.3, [0xf2a03d, 0x5a6a72, 0xf7f1de][i], 0.55, 0.62, 0);
      for (const sz of [-1, 1]) cono(gato, 0.13, 0.34, [0xf2a03d, 0x5a6a72, 0xf7f1de][i], 0.48, 0.95, sz * 0.17, 6);
      bola(gato, 0.07, 0x14181c, 0.8, 0.68, 0.14); bola(gato, 0.07, 0x14181c, 0.8, 0.68, -0.14);
      const cola = cil(gato, 0.07, 0.09, 0.95, [0xf2a03d, 0x5a6a72, 0xf7f1de][i], -0.62, 0.75, 0, 7); cola.rotation.z = 0.6;
      mov(g, gato, 0.09, 3.4, 0.05); } },
  g => { textoAt(g, '¡RESCATE! 1709', 0.2, 10.3, 0.6, 9.0, '#7fe7a0', 265);
    mov(g, barcoMini(g, 2.6, 1.1, 1.0, 1.05), 0.15, 1.8, 0.03);
    cartel(g, 'PIELES DE CABRA', -3.6, 5.2, 1.6, 0.62, 7.0); },
  g => { const libro = new THREE.Group(); libro.position.set(1.9, 4.6, 1.2); libro.rotation.y = -0.28; g.add(libro);
    caja(libro, 4.4, 5.7, 0.7, 0x2e6e5e, 0, 0, 0); caja(libro, 4.0, 5.3, 0.78, 0xf7f1de, 0.1, 0, 0.04);
    bola(libro, 1.5, 0x8fd0e8, 0.1, 1.0, 0.5).scale.z = 0.35;
    bola(libro, 0.85, 0x8aa85e, -0.2, 0.85, 0.62).scale.set(1.25, 0.6, 0.35);
    for (let i = 0; i < 3; i++) caja(libro, 3.1 - i * 0.5, 0.32, 0.14, 0x2e3a4a, 0.1, -1.0 - i * 0.65, 0.55);
    mov(g, libro, 0.18, 2.2, 0.03); textoAt(g, 'ROBINSON\nCRUSOE', -2.2, 9.9, 0.6, 7.6, '#ffd23f', 240); },
  g => { textoAt(g, '¿CUÁNTO\nAGUANTARÍAS?', 0.2, 10.1, 0.6, 9.0, '#ffd23f', 250);
    for (let i = 0; i < 8; i++) mov(g, bolaBasica(g, 0.15, 0x7fe7a0, -4.4 + i * 1.3, 6.0 + (i % 2) * 1.3, 1.6, 0.9), 0.24, 2.4); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
const PLANOS = mkPlanos(4.5, 6.5, 5.5);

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
