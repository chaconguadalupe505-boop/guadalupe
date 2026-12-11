// Comida del Mundo 60 · El ceviche: cocinar sin fuego, solo con limón (tanda 60 n.º 4, lote 3)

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


// helpers extra lote 3 tanda 4
function corazon(padre, x, y, z, s = 1, color = 0xd2483d) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 0.62, color, -0.32, 0.28, 0); bola(g, 0.62, color, 0.32, 0.28, 0);
  const p = cono(g, 0.78, 1.25, color, 0, -0.5, 0); p.rotation.z = Math.PI; p.scale.z = 0.62;
  bola(g, 0.22, 0xffaab5, -0.35, 0.55, 0.42).scale.set(1, 0.7, 0.4); return g; }
function muneco(padre, x, y, z, s, color, piel = 0xf2c9a0) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 0.34, piel, 0, 1.28, 0); caja(g, 0.64, 0.95, 0.42, color, 0, 0.58, 0);
  caja(g, 0.2, 0.55, 0.2, color, -0.48, 0.72, 0).rotation.z = 0.5; caja(g, 0.2, 0.55, 0.2, color, 0.48, 0.72, 0).rotation.z = -0.5;
  g.userData = { y0: y, fase: x * 1.7 + z }; return g; }
function moneda(padre, x, y, z, r = 2.2) { const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  const c = cil(g, r, r, 0.34, 0xf2c53d, 0, 0, 0, 36); c.rotation.x = Math.PI / 2;
  const aro = new THREE.Mesh(new THREE.TorusGeometry(r * 0.86, r * 0.05, 8, 40), TOON(0xd9a41e)); aro.position.z = 0.2; g.add(aro);
  const aro2 = new THREE.Mesh(new THREE.TorusGeometry(r * 0.62, r * 0.035, 8, 36), TOON(0xffe98a)); aro2.position.z = 0.2; g.add(aro2);
  for (let i = 0; i < 5; i++) { const a = Math.PI / 2 + (i - 2) * 0.55; const hoja = cono(g, r * 0.16, r * 0.62, 0xd9a41e, Math.cos(a) * r * 0.3, Math.sin(a) * r * 0.3, 0.22, 6); hoja.rotation.z = a - Math.PI / 2; hoja.scale.z = 0.3; }
  cil(g, r * 0.05, r * 0.07, r * 0.5, 0xd9a41e, 0, -r * 0.42, 0.22, 6);
  g.userData.fase = x; return g; }
function gema(padre, x, y, z, s, color = 0x7fe7ff) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const top = cono(g, 0.55, 0.5, color, 0, 0.25, 0, 6); top.rotation.z = Math.PI;
  cono(g, 0.55, 0.85, color, 0, -0.42, 0, 6); bolaBasica(g, 0.12, 0xffffff, 0.25, 0.42, 0.35, 0.95); return g; }
function medalla(padre, x, y, z, s = 1) { const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const c1 = caja(g, 0.34, 1.5, 0.1, 0xd2483d, -0.28, 0.75, 0); c1.rotation.z = 0.32;
  const c2 = caja(g, 0.34, 1.5, 0.1, 0x3d7bd9, 0.28, 0.75, 0); c2.rotation.z = -0.32;
  const m = cil(g, 0.62, 0.62, 0.16, 0xf2c53d, 0, -0.35, 0.05, 26); m.rotation.x = Math.PI / 2;
  textoAt(g, '1', 0, -0.35, 0.22, 0.8, '#8a5a00', 300); g.userData = { y0: y, fase: x * 2 }; return g; }
reg((t, b) => { const g = beatGrupos[b]; if (!g) return;
  (g.userData.pulso || []).forEach((o, i) => { const s0 = o.userData.s0 || 1; o.scale.setScalar(s0 * (1 + Math.max(0, Math.sin(t * 4 + i)) * 0.13)); });
  (g.userData.gira || []).forEach((o, i) => { o.rotation.z = t * (0.5 + i * 0.17); });
  (g.userData.bob || []).forEach(o => { o.position.y = o.userData.y0 + Math.abs(Math.sin(t * 2.8 + o.userData.fase)) * 0.22; o.rotation.z = Math.sin(t * 2.2 + o.userData.fase) * 0.06; });
  (g.userData.ondas || []).forEach((o, i) => { const fr = (t * 0.55 + i * 0.33) % 1; const s = 0.5 + fr * 2.4; o.scale.set(s, s, 1); if (o.material) { o.material.transparent = true; o.material.opacity = 0.95 - fr * 0.75; } });
});

// COMIDA DEL MUNDO · SISTEMA: ceviche, cocinar con limon
scene.fog = new THREE.Fog(0xf2e0b8, 85, 320);
FND.cielo(scene, { arriba: '#2e8ac2', medio: '#9fdcf0', abajo: '#ffe9b0', nubes: 18, semilla: 121 });
FND.capaLejana(scene, { tema: 'mar', color: 0x2e96b0, ancho: 380, alto: 54, y: 14, z: -100, semilla: 122 });
FND.suelo(scene, { color: 0xf0d8a0, manchas: ['#e2c888', '#f8e8bc', '#d4b878'], radio: 100, x: 0, z: -30, y: -0.02, rep: 12, semilla: 123 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(124);
bola(entorno, 3.5, 0xffd23f, 27, 24, -62); const haloS = bola(entorno, 5.6, 0xffe98a, 27, 24, -63); haloS.material.transparent = true; haloS.material.opacity = 0.3;
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 16, 27), entre(rngE, -66, -42), entre(rngE, 1.2, 2.5), entre(rngE, 0.6, 1.5));
// mar con olas al fondo + barquitos
const mar = caja(entorno, 100, 0.2, 16, 0x2e96c2, 0, 0.12, -38);
const olasMar = [];
for (let i = 0; i < 18; i++) { const o = caja(entorno, entre(rngE, 1.8, 3.6), 0.12, 0.3, 0xd8f2fc, entre(rngE, -36, 36), 0.3, -38 + entre(rngE, -6, 6)); o.userData = { bx: o.position.x, fase: rngE() * 6.28 }; olasMar.push(o); }
const barquitos = [];
for (const [bx, bz, col] of [[-16, -36, 0xd2483d], [15, -39, 0x2ec4b6], [4, -43, 0xf2a03d]]) { const b = new THREE.Group(); b.position.set(bx, 0.3, bz); entorno.add(b);
  caja(b, 4.2, 1.0, 1.7, col, 0, 0.5, 0); caja(b, 3.4, 0.7, 1.4, 0xf7f1de, -0.2, 1.25, 0);
  cil(b, 0.09, 0.12, 3.6, 0x8a6a44, 0.6, 2.9, 0, 7);
  const vela = plano(b, 1.9, 2.5, 0xffffff, 1.65, 3.0, 0); vela.rotation.y = 0.2;
  b.userData = { y0: 0.3, fase: bx }; barquitos.push(b); }
// puestos de mercado con toldos
for (const [px, pz, col] of [[-13.5, -24, 0xd2483d], [13.5, -25, 0x2ec4b6], [-17, -17, 0xf2a03d], [17.5, -18, 0xe77fb1]]) {
  const puesto = new THREE.Group(); puesto.position.set(px, 0, pz); entorno.add(puesto);
  caja(puesto, 5.2, 1.6, 2.6, 0x8a6a44, 0, 1.15, 0);
  for (const sx of [-2.3, 2.3]) cil(puesto, 0.12, 0.15, 4.4, 0x6e5232, sx, 2.2, 1.0, 7);
  const toldo = caja(puesto, 6.2, 0.28, 3.8, col, 0, 4.55, 0.2); toldo.rotation.x = 0.16;
  for (let i = 0; i < 6; i++) bola(puesto, 0.42, [0xf2c53d, 0xd2483d, 0x57b84a, 0xf2762e][i % 4], -2.0 + i * 0.82, 2.25, 0.9); }
function palmeraC(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); entorno.add(g);
  const tr = cil(g, 0.22, 0.36, 5.0, 0x8a6a44, 0.4, 2.5, 0, 8); tr.rotation.z = -0.15;
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const h = caja(g, 3.1, 0.1, 0.6, i % 2 ? 0x3f8a3a : 0x57a84a, 0.8 + Math.cos(a) * 1.35, 5.25, Math.sin(a) * 1.35); h.rotation.y = -a; h.rotation.z = Math.cos(a) * -0.38; }
  g.userData.fase = x; palmerasC.push(g); return g; }
const palmerasC = [];
for (const [px, pz, ps] of [[-10, -13, 0.95], [10.5, -13.5, 1.05], [-15, -29, 1.25], [15.5, -30, 1.3]]) palmeraC(px, pz, ps);
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 6, -16], dims: [40, 12, 22], vel: 0.32, opacidad: 0.5, semilla: 125 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// LA MESA con el plato gigante de ceviche (centro del sistema)
const mesaG = new THREE.Group(); mesaG.position.set(0, 0, -17.5); scene.add(mesaG);
caja(mesaG, 13.5, 0.55, 5.6, 0xa8723e, 0, 2.6, 0);
caja(mesaG, 13.9, 0.3, 6.0, 0xd2483d, 0, 2.32, 0);
for (const [lx, lz] of [[-6.1, 2.3], [6.1, 2.3], [-6.1, -2.3], [6.1, -2.3]]) caja(mesaG, 0.55, 2.4, 0.55, 0x7a5230, lx, 1.2, lz);
const plato = cil(mesaG, 4.6, 3.1, 1.15, 0xf4f7fa, 0, 3.45, 0.3, 32);
const platoAro = anillo(mesaG, 4.55, 0.17, 0x2e96c2, 0, 4.02, 0.3);
const jugo = cil(mesaG, 4.15, 4.15, 0.3, 0xf2e3a0, 0, 4.05, 0.3, 32);
const trozos = [];
for (let i = 0; i < 22; i++) { const a = rngE() * 6.28, rr2 = Math.sqrt(rngE()) * 3.5;
  const tr = caja(mesaG, entre(rngE, 0.75, 1.15), 0.55, entre(rngE, 0.7, 1.0), i % 3 ? 0xfff4e0 : 0xf2d8c8, Math.cos(a) * rr2, 4.45, 0.3 + Math.sin(a) * rr2 * 0.72);
  tr.rotation.y = rngE() * 3.14; tr.userData = { y0: 4.45, fase: rngE() * 6.28 }; trozos.push(tr); }
for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; const an = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 22), TOON(0xb85aa8)); an.rotation.x = Math.PI / 2; an.position.set(Math.cos(a) * 2.9, 4.82, 0.3 + Math.sin(a) * 2.05); mesaG.add(an); }
for (let i = 0; i < 7; i++) { const aji = cono(mesaG, 0.2, 0.95, i % 2 ? 0xd2483d : 0xf2762e, entre(rngE, -3.2, 3.2), 4.85, 0.3 + entre(rngE, -2.0, 2.0), 8); aji.rotation.z = 1.25; aji.rotation.y = rngE() * 3; }
for (let i = 0; i < 16; i++) bola(mesaG, 0.14, 0x3f8a3a, entre(rngE, -3.6, 3.6), 4.9, 0.3 + entre(rngE, -2.3, 2.3)).scale.y = 0.55;
// limones, camote y choclo sobre la mesa
const limones = [];
for (const [lx, lz] of [[-5.6, 1.6], [-4.9, 2.3], [5.5, 1.7], [4.8, 2.4], [-5.8, -0.6], [5.9, -0.5]]) { const lim = bola(mesaG, 0.62, 0x9ed84a, lx, 3.45, lz); lim.scale.set(1.15, 0.9, 0.9); lim.userData = { y0: 3.45, fase: lx * 2 }; limones.push(lim);
  const mitad = cil(mesaG, 0.5, 0.5, 0.3, 0xeaf7b0, lx + 0.75, 3.25, lz + 0.55, 16); }
for (const [cx, cz] of [[-3.9, 2.5], [4.0, 2.55]]) { const cam = bola(mesaG, 0.85, 0xf28a3d, cx, 3.5, cz); cam.scale.set(1.35, 0.72, 0.8); }
const choclo = new THREE.Group(); choclo.position.set(0, 3.55, 2.85); choclo.rotation.z = Math.PI / 2; mesaG.add(choclo);
cil(choclo, 0.55, 0.62, 2.6, 0xf2e3a0, 0, 0, 0, 14);
for (let i = 0; i < 18; i++) bola(choclo, 0.19, 0xfff2c8, Math.cos(i * 2.4) * 0.55, -1.1 + (i % 6) * 0.44, Math.sin(i * 2.4) * 0.55);
const vapor = [];
for (let i = 0; i < 6; i++) { const v = bolaBasica(mesaG, 0.34, 0xffffff, entre(rngE, -2.6, 2.6), 5.6, 0.3 + entre(rngE, -1.2, 1.2), 0.4); v.userData = { off: rngE(), bx: v.position.x }; vapor.push(v); }
FND.sombra(scene, { x: 0, z: -16.4, r: 7.2, op: 0.3 });
reg(t => { trozos.forEach(tr => { tr.position.y = tr.userData.y0 + Math.sin(t * 2.2 + tr.userData.fase) * 0.06; });
  limones.forEach(l => { l.position.y = l.userData.y0 + Math.abs(Math.sin(t * 2.6 + l.userData.fase)) * 0.12; l.rotation.z = Math.sin(t * 2 + l.userData.fase) * 0.15; });
  vapor.forEach(v => { const fr = (t * 0.3 + v.userData.off) % 1; v.position.y = 5.4 + fr * 2.6; v.position.x = v.userData.bx + Math.sin(t * 1.8 + v.userData.off * 9) * 0.3; v.material.opacity = 0.42 - fr * 0.36; const s = 0.8 + fr * 0.9; v.scale.set(s, s, s); });
  olasMar.forEach(o => { o.position.x = o.userData.bx + Math.sin(t * 0.85 + o.userData.fase) * 1.3; });
  barquitos.forEach(b => { b.position.y = b.userData.y0 + Math.sin(t * 1.5 + b.userData.fase) * 0.16; b.rotation.z = Math.sin(t * 1.2 + b.userData.fase) * 0.045; });
  palmerasC.forEach(p => { p.rotation.z = Math.sin(t * 0.9 + p.userData.fase) * 0.02; }); });
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorroPanadero', ropa: '#f4f7fa', acento: '#d2483d', camisa: '#ffffff', delantal: '#f7f1de', brazos: 'palmas' },
  ['feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'preocupada', 'feliz', 'feliz']);
flechaArco(0, 6.6, -13.2, 7.6, 2.5, 1.35, 1, 0.1, 0x57b84a);
flechaArco(0, 6.6, -13.2, 7.6, 1.1, 0.15, 2, 0.4, 0xf2c53d);
flechaArco(0, 6.6, -13.2, 7.6, -0.1, -1.15, 4, 0.7, 0xf2762e);
flechaArco(0, 6.6, -13.2, 7.6, -1.4, -2.5, 6, 0.25, 0x2ec4b6);
crearBeats([
  g => { textoAt(g, '¡SIN FUEGO!', 0, 14.4, 1, 9.6, '#ffd23f', 310);
    const lim = bola(g, 1.05, 0x9ed84a, -4.8, 10.2, 2.0); lim.scale.set(1.15, 0.9, 0.9); lim.userData = { y0: 10.2, fase: 1 };
    const lim2 = bola(g, 0.9, 0xb8e85a, 5.0, 10.4, 2.0); lim2.scale.set(1.15, 0.9, 0.9); lim2.userData = { y0: 10.4, fase: 3 };
    g.userData.bob = [lim, lim2]; etiqueta(g, 'SOLO LIMÓN', 0.0, 7.8, 3.2, 6.0); },
  g => { etiqueta(g, 'CEBOLLA Y AJÍ', -3.7, 11.6, 1, 6.4);
    g.userData.bob = []; for (let i = 0; i < 3; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.72 - i * 0.16, 0.14, 8, 26), TOON(0xb85aa8)); an.position.set(-4.4, 8.2, 2.0 + i * 0.25); an.userData = { y0: 8.2, fase: i * 1.4 }; g.add(an); g.userData.bob.push(an); }
    for (let i = 0; i < 3; i++) { const aji = cono(g, 0.34, 1.7, i % 2 ? 0xd2483d : 0xf2762e, 3.6 + i * 1.15, 8.3, 2.0, 9); aji.rotation.z = 0.85; aji.userData = { y0: 8.3, fase: i * 1.6 }; g.userData.bob.push(aji); }
    textoAt(g, 'PESCADO FRESCO', 0.4, 6.2, 2.6, 9.2, '#ffffff', 240); },
  g => { textoAt(g, 'EL ÁCIDO\nCOCINA', 0, 14.0, 1, 9.4, '#7fe7a0', 270);
    g.userData.bob = []; for (let i = 0; i < 5; i++) { const cubo = caja(g, 1.25, 1.0, 1.1, i < 2 ? 0xf2b8a8 : 0xfff4e0, -4.6 + i * 2.3, 8.4, 2.2); cubo.rotation.y = i * 0.5; cubo.userData = { y0: 8.4, fase: i * 1.2 }; g.userData.bob.push(cubo); }
    guia(g, -3.2, 9.6, 2.2, 2.8, 9.6, 2.2, 0x9ed84a); etiqueta(g, 'BLANCO Y FIRME', 0.0, 5.9, 3.2, 6.8); },
  g => { etiqueta(g, 'LECHE DE TIGRE', 4.1, 11.8, 1, 6.8);
    const vaso = new THREE.Group(); vaso.position.set(-3.9, 6.6, 2.4); g.add(vaso);
    cil(vaso, 1.05, 0.8, 2.7, 0xd8f2fc, 0, 1.35, 0, 18).material.transparent = true;
    cil(vaso, 0.95, 0.74, 2.15, 0xf2e3a0, 0, 1.15, 0, 18);
    const limV = bola(vaso, 0.55, 0x9ed84a, 0.85, 2.85, 0.3); limV.scale.set(1.1, 0.85, 0.85);
    vaso.userData = { y0: 6.6, fase: 2 }; g.userData.bob = [vaso];
    textoAt(g, 'EL JUGO\nSABROSO', 3.4, 8.3, 1.8, 8.0, '#ffe9a8', 250); },
  g => { etiqueta(g, 'CAMOTE Y CHOCLO', 0.0, 12.7, 1, 7.6);
    const cam = bola(g, 1.25, 0xf28a3d, -4.3, 8.6, 2.2); cam.scale.set(1.4, 0.75, 0.85); cam.userData = { y0: 8.6, fase: 1 };
    const cho = new THREE.Group(); cho.position.set(4.4, 8.6, 2.2); cho.rotation.z = 0.5; g.add(cho);
    cil(cho, 0.72, 0.82, 3.2, 0xf2e3a0, 0, 0, 0, 14);
    for (let i = 0; i < 16; i++) bola(cho, 0.24, 0xfff2c8, Math.cos(i * 2.4) * 0.72, -1.35 + (i % 6) * 0.54, Math.sin(i * 2.4) * 0.72);
    cho.userData = { y0: 8.6, fase: 3 }; g.userData.bob = [cam, cho];
    textoAt(g, 'APAGAN EL PICANTE', 0, 5.9, 3.0, 9.4, '#ffffff', 230); },
  g => { textoAt(g, '¡OJO!', -3.6, 13.6, 1, 7.2, '#ff5a4d', 340);
    const esc = new THREE.Group(); esc.position.set(4.3, 8.8, 2.0); g.add(esc);
    caja(esc, 2.5, 3.1, 0.35, 0x2e96c2, 0, 0, 0); caja(esc, 2.1, 2.7, 0.4, 0x7ec3ee, 0, 0, 0.05);
    textoAt(esc, '!', 0, 0.1, 0.4, 1.5, '#ffffff', 340); esc.userData.s0 = 1; g.userData.pulso = [esc];
    etiqueta(g, 'FRESQUÍSIMO O NADA', -2.9, 9.6, 1.6, 7.8);
    g.userData.bob = [muneco(g, -4.6, 5.8, 2.6, 1.45, 0x2ec4b6)]; },
  g => { textoAt(g, 'PATRIMONIO\nDE LA HUMANIDAD', 0, 14.0, 1, 9.8, '#ffd23f', 235);
    g.userData.bob = [medalla(g, -4.4, 8.6, 2.0, 1.6), medalla(g, 4.6, 8.6, 2.0, 1.6)];
    etiqueta(g, 'UNESCO', 0.0, 7.9, 2.8, 5.2); },
  g => { textoAt(g, 'COCINAR ES\nQUÍMICA', 0, 14.0, 1, 9.4, '#7fe7a0', 275); etiqueta(g, '¿PLATO BAJO TIERRA?', 4.0, 7.6, 3.0, 7.2); },
], [[0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18], [0, 0, -18]]);

const PLANOS = [
  { p0: [2, 8.5, 12], p1: [0, 8, 10], l0: [0, 5.2, -17], l1: [0, 5.2, -17] },
  { p0: [-5, 7.5, 10], p1: [-6, 7, 8], l0: [-2, 5, -17], l1: [-2, 5, -17] },
  { p0: [4, 6.5, 9], p1: [5, 6, 7], l0: [1, 5.4, -17], l1: [1, 5.4, -17] },
  { p0: [0, 9.5, 9], p1: [0, 9, 6.5], l0: [0, 6.8, -17], l1: [0, 6.8, -17] },
  { p0: [-4.5, 5.5, 9], p1: [-3.5, 5.2, 6.5], l0: [0, 4.2, -16], l1: [0, 4.2, -16] },
  { p0: [4.5, 7, 7], p1: [3.8, 6.6, 4.5], l0: [0, 5.6, -16], l1: [0, 5.6, -16] },
  { p0: [-3, 6, 10], p1: [-2, 5.6, 7.5], l0: [0, 4.6, -16], l1: [0, 4.6, -16] },
  { p0: [0, 11, 24], p1: [0, 10.4, 21], l0: [0, 5.6, -17], l1: [0, 5.6, -17] },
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
