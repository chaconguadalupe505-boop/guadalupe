// Fenómenos en 60 · SISTEMA · Las auroras: el cielo que se enciende de colores (tanda 60 n.º 4, lote 5)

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

// FENOMENOS · SISTEMA: Sol -> viento solar -> escudo -> polos -> aurora
scene.fog = new THREE.Fog(0x141c33, 70, 320);
FND.cielo(scene, { arriba: '#0a1226', medio: '#1c2e52', abajo: '#2e5e6e', nubes: 12, noche: true, semilla: 511 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x22344a, ancho: 380, alto: 62, y: 17, z: -100, semilla: 512 });
FND.suelo(scene, { color: 0xdfe9f2, manchas: ['#c9d8e8', '#f4f7fa', '#a8c4dc'], radio: 95, x: 0, z: -28, y: -0.02, rep: 12, semilla: 513 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(514);
estrellas(entorno, 110, 515, 10, 32, -54);
propAt(entorno, 'luna', {}, 20, 21, -50, 2.4);
// cortinas de aurora: planos ondulados translúcidos que se mueven
const cortinas = [];
function cortina(y, z, color, op, fase, ancho = 46) {
  const geo = new THREE.PlaneGeometry(ancho, 7.5, 48, 6);
  const pos = geo.attributes.position;
  for (let i = 0; i < pos.count; i++) { const x = pos.getX(i), yy = pos.getY(i);
    pos.setZ(i, Math.sin(x * 0.32 + fase) * 2.2 + Math.sin(x * 0.11 + fase * 2) * 1.6);
    pos.setY(i, yy + Math.sin(x * 0.22 + fase) * 1.1); }
  geo.computeVertexNormals();
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: op, side: THREE.DoubleSide, fog: false, depthWrite: false }));
  m.position.set(0, y, z); m.userData = { fase, y0: y, op }; scene.add(m); cortinas.push(m); return m;
}
cortina(17.5, -42, 0x2ee88a, 0.34, 0.5);
cortina(19.5, -47, 0x2ec4b6, 0.26, 2.4, 54);
cortina(15.8, -38, 0x7fe7a0, 0.3, 4.2, 40);
cortina(21.5, -52, 0xb46ee8, 0.2, 1.2, 58);
reg(t => { cortinas.forEach((c, i) => { c.position.y = c.userData.y0 + Math.sin(t * 0.55 + c.userData.fase) * 0.7;
  c.position.x = Math.sin(t * 0.3 + c.userData.fase) * 1.6;
  c.material.opacity = c.userData.op * (0.75 + 0.45 * (0.5 + 0.5 * Math.sin(t * 0.9 + i * 1.7))); }); });
// bosque nevado + cabaña con luz
const pinos = [];
for (let i = 0; i < 20; i++) { const px = entre(rngE, -24, 24), pz = entre(rngE, -30, -13); if (Math.abs(px) < 5 && pz > -20) continue;
  const pino = new THREE.Group(); pino.position.set(px, 0, pz); const s = entre(rngE, 0.8, 1.5); pino.scale.setScalar(s); entorno.add(pino);
  cil(pino, 0.22, 0.32, 1.8, 0x5a3e24, 0, 0.9, 0, 8);
  for (let j = 0; j < 3; j++) cono(pino, 1.9 - j * 0.5, 2.6, j === 2 ? 0xdfe9f2 : 0x2e5e42, 0, 2.6 + j * 1.55, 0, 12);
  pino.userData.fase = rngE() * 6.28; pinos.push(pino); }
reg(t => { pinos.forEach(p => { p.rotation.z = Math.sin(t * 0.9 + p.userData.fase) * 0.02; }); });
const cabana = new THREE.Group(); cabana.position.set(-8.6, 0, -17.5); cabana.rotation.y = 0.35; entorno.add(cabana);
caja(cabana, 4.6, 3.0, 3.6, 0x8a5f36, 0, 1.5, 0);
for (let i = 0; i < 4; i++) caja(cabana, 4.7, 0.3, 3.7, 0x6e4a2a, 0, 0.5 + i * 0.75, 0);
const techoC = cono(cabana, 3.9, 2.2, 0xf4f7fa, 0, 4.15, 0, 4); techoC.rotation.y = Math.PI / 4; techoC.scale.z = 0.8;
plano(cabana, 1.2, 1.2, 0xffd98a, -1.1, 1.7, 1.85); propAt(cabana, 'puerta', {}, 1.1, 0, 1.85, 0.72);
cil(cabana, 0.34, 0.4, 1.8, 0x8a939c, 1.5, 4.6, -0.6, 10);
flujo(30, { x: -7.2, y0: 5.6, y1: 10.5, z: -18.4, rx: 0.6, rz: 0.6, color: 0xd8dde2, r: 0.24, vel: 0.2, op: 0.45, semilla: 516 });
flujo(110, { x: 0, y0: 0, y1: 15, z: -15, rx: 16, rz: 7, color: 0xffffff, r: 0.09, vel: 0.32, op: 0.75, semilla: 517, cae: true });
for (let i = 0; i < 12; i++) { const m = bola(entorno, entre(rngE, 0.7, 1.6), 0xf4f7fa, entre(rngE, -20, 20), 0.1, entre(rngE, -24, -9)); m.scale.y = 0.32; }
FND.particulas(scene, { n: 70, color: 0x7fe7a0, size: 0.4, centro: [0, 9, -18], dims: [42, 16, 26], vel: 0.35, opacidad: 0.5, semilla: 518 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#101a26', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
presentador({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#d9a84a', estiloPelo: 'capucha', ropa: '#3d7bd9', acento: '#f7f1de', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz']);
// flechas del sistema en el cielo (se quedan)
flechaArco(0.4, 9.0, -12.4, 8.0, 2.65, 1.55, 1, 0.1, 0xf2c53d);
flechaArco(0.4, 9.0, -12.4, 8.0, 1.3, 0.3, 2, 0.4, 0x7fe7ff);
flechaArco(0.4, 9.0, -12.4, 8.0, 0.05, -1.0, 3, 0.7, 0x2ee88a);
flechaArco(0.4, 9.0, -12.4, 8.0, -1.25, -2.3, 4, 0.25, 0xb46ee8);
function planeta(g, x, y, z, r, colMar, colTierra) {
  const p = new THREE.Group(); p.position.set(x, y, z); g.add(p);
  bola(p, r, colMar, 0, 0, 0);
  for (let i = 0; i < 5; i++) { const m = bola(p, r * 0.42, colTierra, Math.cos(i * 1.9) * r * 0.62, Math.sin(i * 1.9) * r * 0.55, r * 0.72); m.scale.z = 0.4; }
  bola(p, r * 0.4, 0xffffff, 0, r * 0.88, r * 0.3).scale.set(1, 0.45, 0.6);
  return p;
}
crearBeats([
  g => { textoAt(g, '¡EL CIELO SE\nENCIENDE!', 0.4, 12.8, 0.6, 9.2, '#7fe7a0', 250); cartel(g, 'LAS AURORAS', 3.9, 4.4, 2.4, 0.72, 6.2); },
  g => { const sol = bola(g, 2.6, 0xffd23f, -4.6, 10.6, -1); const halo = bola(g, 3.7, 0xffe98a, -4.6, 10.6, -1.4);
    halo.material.transparent = true; halo.material.opacity = 0.35; pulso(g, sol);
    for (let i = 0; i < 9; i++) mov(g, bolaBasica(g, 0.17, 0xffd23f, -1.6 + i * 0.85, 9.2 - i * 0.42 + (i % 2) * 0.7, 0.6, 0.95), 0.16, 3.4);
    cartel(g, 'VIENTO SOLAR', 2.6, 12.6, 0.8, 0.7, 6.8); flecha(g, -1.8, 10.2, 2.2, 7.8, 0.8, 0xf2c53d); },
  g => { const tierra = planeta(g, 1.2, 7.6, -0.5, 3.1, 0x2e7ad9, 0x57b84a); mov(g, tierra, 0.12, 1.8, 0.02);
    const escudo = bola(g, 4.15, 0x7fe7ff, 1.2, 7.6, -0.9); escudo.material.transparent = true; escudo.material.opacity = 0.18; pulso(g, escudo);
    cartel(g, 'ESCUDO MAGNÉTICO', 0.4, 2.9, 2.2, 0.68, 8.2); },
  g => { const tierra = planeta(g, 0.4, 6.8, -0.5, 3.4, 0x2e7ad9, 0x57b84a); mov(g, tierra, 0.1, 1.8);
    for (const sx of [-1, 1]) for (let i = 0; i < 3; i++)
      flecha(g, 0.4 + sx * (4.6 - i * 0.7), 10.6 - i * 0.5, 0.4 + sx * (1.1 - i * 0.3), 9.9, 0.6, 0x2ee88a);
    cartel(g, 'HACIA LOS POLOS', 0.4, 12.7, 0.8, 0.7, 7.6); },
  g => { textoAt(g, 'VERDE = OXÍGENO', 0.4, 12.9, 0.6, 9.2, '#7fe7a0', 245);
    for (let i = 0; i < 12; i++) pulso(g, bolaBasica(g, 0.24, i % 3 ? 0x2ee88a : 0xff8a9a, -4.6 + i * 0.85, 7.6 + Math.sin(i * 1.1) * 1.3, 0.8, 0.95));
    cartel(g, 'MÁS ALTO: ROJO', 3.4, 4.6, 2.2, 0.66, 7.0); },
  g => { textoAt(g, '+100 KM\nDE ALTURA', 0.4, 12.6, 0.6, 8.8, '#7fe7ff', 255);
    const avion = new THREE.Group(); avion.position.set(-3.2, 5.4, 1.6); avion.rotation.z = 0.12; g.add(avion);
    const fus = cil(avion, 0.42, 0.5, 3.6, 0xf4f7fa, 0, 0, 0, 12); fus.rotation.z = Math.PI / 2;
    caja(avion, 1.1, 0.14, 3.0, 0x3d7bd9, -0.1, 0.05, 0); caja(avion, 0.7, 0.85, 0.14, 0xd2483d, -1.75, 0.55, 0);
    for (let i = 0; i < 5; i++) plano(avion, 0.34, 0.34, 0x7ec3ee, -0.9 + i * 0.55, 0.18, 0.48);
    mov(g, avion, 0.16, 2.4, 0.03);
    flecha(g, 3.9, 4.2, 3.9, 10.4, 1, 0x7fe7ff); cartel(g, 'MUCHO MÁS ARRIBA', 0.6, 2.8, 2.4, 0.64, 8.4); },
  g => { const jup = planeta(g, -3.4, 8.4, -0.5, 2.7, 0xd9a86a, 0xb87a4a); mov(g, jup, 0.14, 1.9);
    const anilloS = new THREE.Mesh(new THREE.TorusGeometry(3.4, 0.4, 8, 40), TOON(0xe8d8b8));
    anilloS.position.set(3.9, 8.2, -0.5); anilloS.rotation.x = 1.25; g.add(anilloS); mov(g, anilloS, 0.12, 1.7, 0.04);
    bola(g, 2.1, 0xe8c98a, 3.9, 8.2, -0.5);
    cartel(g, 'JÚPITER', -3.4, 4.7, 1.6, 0.68, 5.2); cartel(g, 'SATURNO', 3.9, 4.7, 1.6, 0.68, 5.4); },
  g => { textoAt(g, '¿VERÍAS UNA\nAURORA?', 0.4, 12.7, 0.6, 8.8, '#7fe7a0', 260);
    for (let i = 0; i < 9; i++) mov(g, bolaBasica(g, 0.15, i % 2 ? 0x2ee88a : 0xb46ee8, -4.4 + i * 1.15, 6.4 + (i % 3) * 0.9, 1.4, 0.95), 0.26, 2.4); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);
const PLANOS = mkPlanos(6.8, 9.0, 8);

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
