// Dinero en 60 · La moneda de un millón que robaron de un museo (tanda 60 n.º 4, lote 3)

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

// DINERO · MOTION: la moneda de oro robada del museo
fondoMotion({ base: '#181226', patron: '#2c2144', acento: '#f2c53d', semilla: 131 });
presentador({ piel: '#e8a878', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'corto', ropa: '#2e2a3a', acento: '#f2c53d', camisa: '#ffffff', corbata: true, brazos: 'senala' },
  ['sorpresa', 'normal', 'normal', 'preocupada', 'sorpresa', 'preocupada', 'normal', 'feliz']);
// vitrina del museo con la moneda gigante
const vitrina = new THREE.Group(); vitrina.position.set(1.5, 5.9, -12.8); scene.add(vitrina);
caja(vitrina, 6.4, 0.7, 2.2, 0x4a3a5e, 0, -3.3, 0); caja(vitrina, 5.2, 0.55, 1.8, 0x5d4a72, 0, -2.75, 0);
cil(vitrina, 0.35, 0.5, 1.5, 0x8a939c, 0, -1.85, 0, 12);
const monedaG = moneda(vitrina, 0, 0.75, 0, 2.55);
const cristalV = caja(vitrina, 6.0, 6.6, 1.7, 0xbfe9f6, 0, 0.35, 0.35);
cristalV.material = new THREE.MeshBasicMaterial({ color: 0xbfe9f6, transparent: true, opacity: 0.16 });
for (const [ex, ey, ew, eh] of [[-3.0, 0.35, 0.22, 6.6], [3.0, 0.35, 0.22, 6.6], [0, 3.65, 6.2, 0.22], [0, -2.95, 6.2, 0.22]]) caja(vitrina, ew, eh, 0.24, 0xf2c53d, ex, ey, 1.25);
const brilloV = plano(vitrina, 1.1, 6.2, 0xffffff, -1.7, 0.35, 1.28, 0.2); brilloV.rotation.z = 0.22;
reg(t => { monedaG.rotation.y = Math.sin(t * 0.7) * 0.34; vitrina.position.y = 5.9 + Math.sin(t * 1.2) * 0.1;
  brilloV.material.opacity = 0.13 + 0.1 * (0.5 + 0.5 * Math.sin(t * 2.3)); });
crearBeats([
  g => { textoAt(g, '100 KILOS\nDE ORO', 0.6, 12.6, 1.5, 9.4, '#ffd23f', 285);
    g.userData.bob = []; for (let i = 0; i < 4; i++) { const m = moneda(g, -5.0 + i * 1.9, 8.3 + (i % 2) * 0.5, 1.7, 0.78); m.userData.y0 = m.position.y; m.userData.fase = i * 1.4; g.userData.bob.push(m); }
    etiqueta(g, '¡ROBADA!', 3.7, 8.6, 1.7, 5.2); },
  g => { textoAt(g, '1 MILLÓN', 0.6, 13.0, 1.5, 9.6, '#ffd23f', 320); textoAt(g, 'DE DÓLARES', 0.6, 10.5, 1.5, 8.8, '#ffffff', 260);
    etiqueta(g, 'GRAN HOJA DE ARCE', 0.6, 8.4, 1.7, 7.4);
    const hoja = cono(g, 0.9, 2.2, 0xd2483d, -4.9, 8.2, 1.6, 7); hoja.userData = { y0: 8.2, fase: 1 }; g.userData.bob = [hoja]; },
  g => { textoAt(g, 'MUSEO BODE\nBERLÍN', 0.6, 12.6, 1.5, 9.4, '#ffffff', 265);
    const mus = new THREE.Group(); mus.position.set(-4.2, 7.5, 1.4); g.add(mus);
    const cup = bola(mus, 1.85, 0x5d8a7a, 0, 1.55, 0); cup.scale.y = 0.78; cono(mus, 0.32, 1.0, 0xf2c53d, 0, 3.25, 0, 9);
    caja(mus, 4.3, 0.45, 0.8, 0xf2e3c2, 0, 0.55, 0); caja(mus, 4.5, 0.4, 0.9, 0xc9b896, 0, -1.75, 0);
    for (let i = 0; i < 5; i++) cil(mus, 0.3, 0.36, 2.1, 0xf2e3c2, -1.7 + i * 0.85, -0.55, 0, 11);
    mus.userData = { y0: 7.5, fase: 1 }; g.userData.bob = [mus];
    etiqueta(g, 'CRISTAL BLINDADO', 4.1, 8.2, 1.6, 6.8); },
  g => { textoAt(g, 'DE NOCHE,\nPOR LA VENTANA', 0.6, 12.6, 1.5, 9.6, '#7fe7ff', 250);
    const vent = new THREE.Group(); vent.position.set(-4.3, 7.9, 1.4); g.add(vent);
    caja(vent, 2.7, 3.6, 0.35, 0x4a3a5e, 0, 0, 0); caja(vent, 2.25, 3.15, 0.4, 0x10182c, 0, 0, 0.04);
    caja(vent, 0.18, 3.15, 0.44, 0x4a3a5e, 0, 0, 0.06); caja(vent, 2.25, 0.18, 0.44, 0x4a3a5e, 0, 0.3, 0.06);
    const lunaV = bolaBasica(vent, 0.42, 0xf7f1de, 0.62, 0.95, 0.3, 0.98);
    vent.userData = { y0: 7.9, fase: 2 }; g.userData.bob = [vent];
    for (let i = 0; i < 3; i++) guia(g, 3.6 + i * 0.85, 9.6, 1.6, 3.9 + i * 0.85, 6.6, 1.6, 0xd8c8a8);
    etiqueta(g, 'CON CUERDAS', 3.7, 6.1, 1.7, 5.8); },
  g => { textoAt(g, 'EN CARRETILLA', 0.6, 13.0, 1.5, 9.6, '#ff8a5c', 270);
    const carr = new THREE.Group(); carr.position.set(0.4, 7.0, 1.7); g.add(carr);
    caja(carr, 3.1, 0.35, 1.9, 0x5a646e, 0, 0.85, 0);
    const mCarr = moneda(carr, -0.3, 2.15, 0, 1.25); mCarr.rotation.z = 0.18;
    const rueda = cil(carr, 0.62, 0.62, 0.3, 0x2e2a26, 1.55, 0.62, 0, 14); rueda.rotation.x = Math.PI / 2;
    guia(carr, -1.5, 0.95, 0.75, -3.1, 1.75, 0.75, 0x8a939c); guia(carr, -1.5, 0.95, -0.75, -3.1, 1.75, -0.75, 0x8a939c);
    caja(carr, 0.25, 1.0, 0.25, 0x5a646e, -1.35, 0.4, 0.7); caja(carr, 0.25, 1.0, 0.25, 0x5a646e, -1.35, 0.4, -0.7);
    carr.userData = { y0: 7.0, fase: 1 }; g.userData.bob = [carr];
    for (let i = 0; i < 6; i++) caja(g, 1.5, 0.18, 0.4, 0x6e5232, -4.6 + i * 1.95, 5.9, 1.8);
    guia(g, -5.6, 6.12, 1.55, 5.8, 6.12, 1.55, 0xb8c4cc); guia(g, -5.6, 6.12, 2.05, 5.8, 6.12, 2.05, 0xb8c4cc); },
  g => { textoAt(g, '¿FUNDIDA?', 0.6, 13.0, 1.5, 9.2, '#ffb35c', 320);
    const crisol = new THREE.Group(); crisol.position.set(-3.9, 6.9, 1.6); g.add(crisol);
    cil(crisol, 1.25, 0.85, 1.9, 0x4a3a3a, 0, 0.95, 0, 16);
    cil(crisol, 1.12, 1.12, 0.3, 0xffb35c, 0, 1.95, 0, 16);
    for (let i = 0; i < 3; i++) { const llamaC = cono(crisol, 0.42, 1.35, i % 2 ? 0xf2762e : 0xffd23f, -0.62 + i * 0.62, 2.75, 0, 9); llamaC.userData.fase = i * 2; }
    crisol.userData = { y0: 6.9, fase: 2 }; g.userData.bob = [crisol];
    g.userData.barras = barrasContador(g, 3.9, 6.6, 1.7, 6, 0xf2c53d, 0.62, 3.4);
    etiqueta(g, 'ORO POR PARTES', 3.9, 10.6, 1.6, 6.6); },
  g => { textoAt(g, 'SOLO QUEDÓ\nLA ESCALERA', 0.6, 12.6, 1.5, 9.6, '#ffffff', 255);
    const esc = new THREE.Group(); esc.position.set(-4.1, 7.4, 1.5); esc.rotation.z = 0.32; g.add(esc);
    caja(esc, 0.24, 4.6, 0.24, 0xb8c4cc, -0.75, 0, 0); caja(esc, 0.24, 4.6, 0.24, 0xb8c4cc, 0.75, 0, 0);
    for (let i = 0; i < 7; i++) caja(esc, 1.7, 0.18, 0.3, 0x8a939c, 0, -1.95 + i * 0.65, 0);
    esc.userData = { y0: 7.4, fase: 1 }; g.userData.bob = [esc];
    const ventR = new THREE.Group(); ventR.position.set(4.4, 8.0, 1.4); g.add(ventR);
    caja(ventR, 2.6, 3.4, 0.35, 0x4a3a5e, 0, 0, 0); caja(ventR, 2.15, 2.95, 0.4, 0x10182c, 0, 0, 0.04);
    const grieta1 = caja(ventR, 1.9, 0.09, 0.46, 0xbfe9f6, 0.1, 0.5, 0.06); grieta1.rotation.z = 0.65;
    const grieta2 = caja(ventR, 1.5, 0.09, 0.46, 0xbfe9f6, -0.2, -0.5, 0.06); grieta2.rotation.z = -0.9;
    ventR.userData = { y0: 8.0, fase: 3 }; g.userData.bob.push(ventR); },
  g => { textoAt(g, 'NI EL CRISTAL\nBLINDADO BASTÓ', 0.6, 12.6, 1.5, 9.8, '#ffd23f', 245); etiqueta(g, '¿LA MÁS RARA?', 4.1, 8.4, 1.7, 6.0);
    g.userData.bob = []; const mFin = moneda(g, -4.4, 8.0, 1.7, 1.15); mFin.userData.y0 = 8.0; mFin.userData.fase = 1; g.userData.bob.push(mFin); },
], [[0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13]]);
reg((t, b, k) => { const g = beatGrupos[b]; if (g.userData.barras) setBarras(g.userData.barras, 1 - popK(k, 0, 0.8) * 0.75, t); });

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
