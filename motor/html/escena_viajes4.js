// Viajes en 60 · La carretera de hielo que solo existe en invierno (tanda 60 n.º 4, lote 3)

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

// VIAJES · SISTEMA: carretera de hielo de Canada
scene.fog = new THREE.Fog(0xc8dcf0, 85, 320);
FND.cielo(scene, { arriba: '#2a5a9e', medio: '#8fc4e8', abajo: '#ffd9b0', nubes: 18, semilla: 111 });
FND.capaLejana(scene, { tema: 'colinas', color: 0xe8f2fa, ancho: 380, alto: 58, y: 15, z: -100, semilla: 112 });
FND.suelo(scene, { color: 0xeaf4fc, manchas: ['#d8ecfa', '#ffffff', '#c2dcf2'], radio: 100, x: 0, z: -30, y: -0.02, rep: 12, semilla: 113 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(114);
bola(entorno, 3.2, 0xffc98a, -27, 17, -62); const haloS = bola(entorno, 5.2, 0xffd9a8, -27, 17, -63); haloS.material.transparent = true; haloS.material.opacity = 0.35;
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 17, 27), entre(rngE, -66, -42), entre(rngE, 1.2, 2.4), entre(rngE, 0.6, 1.5));
// montanas nevadas
for (const [mx, mz, ms] of [[-24, -52, 1.3], [-10, -58, 1.6], [6, -56, 1.45], [20, -52, 1.25], [32, -58, 1.5]]) {
  const m = cono(entorno, 9 * ms, 13 * ms, 0x9fc4e0, mx, 6.2 * ms, mz, 7);
  cono(entorno, 3.6 * ms, 5.2 * ms, 0xffffff, mx, 11.4 * ms, mz, 7); }
function pino(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); entorno.add(g);
  cil(g, 0.2, 0.32, 1.6, 0x5d3e26, 0, 0.8, 0, 8);
  for (let i = 0; i < 3; i++) cono(g, 1.75 - i * 0.42, 2.3, [0x2e5a44, 0x38684e, 0x2e5a44][i], 0, 2.2 + i * 1.45, 0, 11);
  cono(g, 0.62, 1.15, 0xffffff, 0, 5.55, 0, 11);
  for (let i = 0; i < 4; i++) bola(g, 0.4, 0xffffff, entre(rngE, -1.1, 1.1), entre(rngE, 2.4, 4.6), entre(rngE, -0.7, 0.9)).scale.y = 0.45;
  g.userData.fase = x; pinos.push(g); return g; }
const pinos = [];
for (const [px, pz, ps] of [[-14, -24, 1.2], [14.5, -25, 1.3], [-18, -17, 1], [18.5, -18, 1.1], [-11, -31, 1.45], [11, -32, 1.5], [-20, -29, 1.35], [21, -30, 1.4]]) pino(px, pz, ps);
for (let i = 0; i < 10; i++) { const m = bola(entorno, entre(rngE, 0.7, 1.6), 0xffffff, entre(rngE, -19, 19), 0.25, -15 + entre(rngE, -11, 5)); m.scale.y = 0.42; }
// EL LAGO HELADO y la carretera trazada sobre el
const lago = cil(entorno, 19, 19, 0.3, 0xa8d8f2, 0, 0.16, -18, 36); lago.scale.z = 0.58;
const lagoBrillo = cil(entorno, 17.5, 17.5, 0.34, 0xc8ecfc, 0, 0.18, -18, 36); lagoBrillo.scale.z = 0.56;
const carretera = caja(entorno, 34, 0.16, 3.6, 0xeaf6fe, 0, 0.42, -16.2); carretera.rotation.y = 0.06;
for (let i = 0; i < 11; i++) caja(entorno, 1.7, 0.1, 0.34, 0xf2a03d, -15 + i * 3.0, 0.55, -16.2 + Math.sin(i) * 0.12);
for (const lado of [-1, 1]) for (let i = 0; i < 9; i++) { const poste = cil(entorno, 0.07, 0.09, 1.5, 0xd2483d, -14 + i * 3.5, 1.0, -16.2 + lado * 2.15, 7); bolaBasica(entorno, 0.16, 0xffd23f, -14 + i * 3.5, 1.85, -16.2 + lado * 2.15, 0.95); }
for (let i = 0; i < 12; i++) { const grieta = caja(entorno, entre(rngE, 1.2, 3.2), 0.06, 0.14, 0x6ea8cc, entre(rngE, -15, 15), 0.4, -18 + entre(rngE, -5.5, 5.5)); grieta.rotation.y = rngE() * 3.14; }
// camion gigante que cruza en bucle
function camion(colorCab, colorCaja) { const g = new THREE.Group();
  caja(g, 2.1, 2.0, 2.2, colorCab, 3.1, 1.75, 0); caja(g, 1.7, 1.0, 2.0, 0xbfe9f6, 3.35, 2.25, 0);
  caja(g, 0.5, 0.8, 2.25, 0x37424e, 4.25, 0.95, 0);
  caja(g, 5.6, 2.5, 2.45, colorCaja, -1.0, 2.0, 0); caja(g, 5.7, 0.35, 2.55, 0xffffff, -1.0, 3.4, 0);
  for (const [wx, wz] of [[3.3, 1.15], [3.3, -1.15], [-2.6, 1.2], [-2.6, -1.2], [-0.9, 1.2], [-0.9, -1.2]]) { const r = cil(g, 0.62, 0.62, 0.4, 0x2e2a26, wx, 0.62, wz, 14); r.rotation.x = Math.PI / 2; bola(g, 0.26, 0xb8c4cc, wx, 0.62, wz + Math.sign(wz) * 0.22); }
  bolaBasica(g, 0.2, 0xffd98a, 4.55, 1.35, 0.75, 0.98); bolaBasica(g, 0.2, 0xffd98a, 4.55, 1.35, -0.75, 0.98);
  return g; }
const camion1 = camion(0xd2483d, 0xf4f7fa); camion1.position.set(0, 0.5, -16.2); scene.add(camion1);
const camion2 = camion(0x2e7ab8, 0xf2c53d); camion2.scale.setScalar(0.72); camion2.position.set(-9, 0.5, -19.6); camion2.rotation.y = Math.PI; scene.add(camion2);
flujo(90, { x: 0, y0: 0, y1: 13, z: -15, rx: 15, rz: 7, color: 0xffffff, r: 0.1, vel: 0.4, op: 0.85, semilla: 115, cae: true });
FND.particulas(scene, { n: 45, color: 0xffffff, size: 0.36, centro: [0, 6, -15], dims: [38, 12, 20], vel: 0.35, opacidad: 0.5, semilla: 116 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#dcecf6', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
reg(t => { const fr = (t * 0.055) % 1; camion1.position.x = -17 + fr * 34; camion1.position.y = 0.5 + Math.abs(Math.sin(t * 7)) * 0.045;
  const fr2 = (t * 0.04 + 0.45) % 1; camion2.position.x = 16 - fr2 * 32; camion2.position.y = 0.5 + Math.abs(Math.sin(t * 6 + 2)) * 0.04;
  pinos.forEach(p => { p.rotation.z = Math.sin(t * 0.8 + p.userData.fase) * 0.016; }); });
presentador({ piel: '#f6c89f', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'capucha', ropa: '#f2762e', acento: '#37424e', camisa: '#ffffff', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'preocupada', 'preocupada', 'sorpresa', 'feliz']);
flechaArco(0, 6.8, -13.2, 7.6, 2.5, 1.35, 1, 0.1, 0xf2762e);
flechaArco(0, 6.8, -13.2, 7.6, 1.1, 0.15, 3, 0.4, 0x2ec4b6);
flechaArco(0, 6.8, -13.2, 7.6, -0.1, -1.15, 5, 0.7, 0xf2c53d);
flechaArco(0, 6.8, -13.2, 7.6, -1.4, -2.5, 7, 0.25, 0x3d7bd9);
crearBeats([
  g => { textoAt(g, 'SOLO EN\nINVIERNO', 0, 14.2, 1, 9.4, '#7fe7ff', 270);
    g.userData.bob = [muneco(g, -5.2, 8.2, 2.2, 1.4, 0xf2762e), muneco(g, 5.4, 8.2, 2.2, 1.4, 0x2e7ab8)];
    etiqueta(g, 'CANADÁ', 0.0, 5.6, 3.2, 5.0); },
  g => { etiqueta(g, 'LOS INGENIEROS', -3.7, 11.4, 1, 6.6);
    const maquina = new THREE.Group(); maquina.position.set(4.2, 6.4, 2.6); g.add(maquina);
    caja(maquina, 3.4, 1.7, 2.0, 0xf2a03d, 0, 1.15, 0); caja(maquina, 1.6, 1.5, 1.8, 0x37424e, -0.5, 2.7, 0); caja(maquina, 1.25, 0.95, 1.85, 0xbfe9f6, -0.5, 2.85, 0);
    const palaM = caja(maquina, 0.35, 1.5, 3.0, 0xb8c4cc, 2.35, 0.8, 0); palaM.rotation.z = -0.35;
    for (const wz of [-1.05, 1.05]) { const r = cil(maquina, 0.72, 0.72, 0.45, 0x2e2a26, -1.0, 0.72, wz, 14); r.rotation.x = Math.PI / 2; const r2 = cil(maquina, 0.72, 0.72, 0.45, 0x2e2a26, 1.15, 0.72, wz, 14); r2.rotation.x = Math.PI / 2; }
    maquina.userData = { y0: 6.4, fase: 1 }; g.userData.bob = [maquina];
    textoAt(g, 'TRAZAN LA RUTA', -2.8, 8.3, 1.5, 8.6, '#ffffff', 235); },
  g => { textoAt(g, 'SOBRE AGUA\nSÓLIDA', 0, 14.0, 1, 9.4, '#7fe7ff', 265);
    g.userData.ondas = [anillo(g, 1.5, 0.12, 0x7ec3ee, -4.2, 0.5, 4.8), anillo(g, 1.5, 0.12, 0xffffff, 0.4, 0.5, 5.4), anillo(g, 1.5, 0.12, 0x7ec3ee, 4.8, 0.5, 4.6)]; },
  g => { etiqueta(g, 'MINAS DE DIAMANTES', 0.0, 12.6, 1, 8.2);
    g.userData.bob = [gema(g, -4.4, 8.4, 2.2, 1.9), gema(g, 0.2, 9.2, 2.4, 2.4), gema(g, 4.8, 8.4, 2.2, 1.9, 0xe8b8f2)];
    g.userData.bob.forEach(o => { o.userData.y0 = o.position.y; o.userData.fase = o.position.x; });
    textoAt(g, 'COMBUSTIBLE Y MÁQUINAS', 0, 5.4, 2.6, 9.6, '#ffffff', 215); },
  g => { etiqueta(g, 'MIDE EL HIELO', -3.7, 11.6, 1, 6.4);
    for (let i = 0; i < 4; i++) caja(g, 5.6, 0.72, 2.2, [0xc8ecfc, 0xa8d8f2, 0x8ac4e8, 0x6ea8cc][i], 2.6, 4.4 + i * 0.78, 2.4);
    const regla = caja(g, 0.55, 4.4, 0.3, 0xf2c53d, -1.4, 5.6, 2.6);
    for (let i = 0; i < 6; i++) caja(g, 0.4, 0.1, 0.34, 0x37424e, -1.55, 3.9 + i * 0.68, 2.6);
    g.userData.bob = [muneco(g, -4.6, 4.2, 2.6, 1.5, 0xd2483d)];
    textoAt(g, 'CAPA A CAPA', 2.6, 9.3, 1.8, 8.4, '#ffffff', 245); },
  g => { textoAt(g, 'EN CARAVANA', 0, 13.8, 1, 9.6, '#ffd23f', 285);
    g.userData.bob = []; for (let i = 0; i < 3; i++) { const c = camion([0xd2483d, 0x2e7ab8, 0x57b84a][i], 0xf4f7fa); c.scale.setScalar(0.62); c.position.set(-5.6 + i * 5.4, 6.6 + (i % 2) * 0.8, 2.8); c.userData = { y0: c.position.y, fase: i * 1.7 }; g.add(c); g.userData.bob.push(c); }
    etiqueta(g, '¡DESPACIO!', 0.0, 4.6, 3.4, 5.4); },
  g => { textoAt(g, 'SE DERRITE\nY DESAPARECE', 0, 14.0, 1, 9.6, '#ffb35c', 255);
    const solG = bolaBasica(g, 1.5, 0xffd23f, -5.0, 8.6, 1.8, 0.98);
    for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; guia(g, -5.0 + Math.cos(a) * 1.8, 8.6 + Math.sin(a) * 1.8, 1.8, -5.0 + Math.cos(a) * 2.6, 8.6 + Math.sin(a) * 2.6, 1.8, 0xf2a03d); }
    g.userData.ondas = [anillo(g, 1.5, 0.12, 0x7ec3ee, 3.4, 0.5, 5.0), anillo(g, 1.5, 0.12, 0x2e96c2, 5.6, 0.5, 4.2)];
    for (let i = 0; i < 6; i++) { const gota = bolaBasica(g, 0.2, 0x7ec3ee, 2.2 + i * 0.85, 7.6 - (i % 3) * 0.9, 2.2, 0.9); gota.scale.y = 1.6; } },
  g => { textoAt(g, 'EL INVIERNO\nCONSTRUYE', 0, 14.0, 1, 9.6, '#7fe7ff', 260); etiqueta(g, '¿Y EL TREN DE SAL?', 3.7, 5.2, 3.0, 6.8); },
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
