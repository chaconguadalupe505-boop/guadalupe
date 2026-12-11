// Mitos y Leyendas 60 · El laberinto del minotauro existió de verdad (tanda 60 n.º 4, lote 3)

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

// MITOS · MOTION: el laberinto del minotauro (tipografia + laberinto vivo)
fondoMotion({ base: '#141c30', patron: '#24344e', acento: '#f2c53d', semilla: 91 });
presentador({ piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'corto', ropa: '#f4f7fa', acento: '#2c6ea8', camisa: '#ffffff', chaleco: '#2c6ea8', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'preocupada', 'normal', 'feliz', 'normal', 'feliz']);
// laberinto de muros persistente (fondo medio) con hilo rojo que avanza
const lab = new THREE.Group(); lab.position.set(1.4, 1.3, -13.5); scene.add(lab);
const muros = [[-5.6, 3.4, 0.55, 6.8], [5.6, 3.4, 0.55, 6.8], [0, 6.9, 11.7, 0.55], [-3.4, 5.6, 4.6, 0.5], [3.6, 5.6, 4.2, 0.5],
  [-4.4, 4.2, 0.5, 2.6], [0.2, 4.5, 4.8, 0.5], [4.6, 3.6, 0.5, 3.4], [-2.2, 2.9, 0.5, 2.8], [1.8, 2.6, 4.4, 0.5], [-4.2, 1.4, 4.4, 0.5], [3.2, 1.1, 0.5, 2.4]];
for (const [mx, my, mw, mh] of muros) { caja(lab, mw, mh, 0.7, 0x8a7a5c, mx, my, 0); caja(lab, mw, 0.32, 0.85, 0xa89068, mx, my + mh / 2, 0); }
for (let i = 0; i < 26; i++) bola(lab, 0.16, i % 2 ? 0x6e9a52 : 0x5a8a44, entre(rngSemilla(93 + i), -5.4, 5.4), entre(rngSemilla(97 + i), 0.4, 6.6), 0.45).scale.y = 0.6;
// minotauro en el centro del laberinto
const mino = new THREE.Group(); mino.position.set(1.4, 3.1, -12.6); scene.add(mino);
caja(mino, 1.35, 1.9, 0.8, 0x8a5a3a, 0, 0.2, 0);
caja(mino, 0.42, 1.5, 0.42, 0x6e4525, -0.42, -1.35, 0); caja(mino, 0.42, 1.5, 0.42, 0x6e4525, 0.42, -1.35, 0);
caja(mino, 0.4, 1.45, 0.4, 0x8a5a3a, -0.95, 0.35, 0).rotation.z = 0.45; caja(mino, 0.4, 1.45, 0.4, 0x8a5a3a, 0.95, 0.35, 0).rotation.z = -0.45;
bola(mino, 0.88, 0x9a6a44, 0, 1.85, 0).scale.set(1, 1.08, 0.9);
bola(mino, 0.5, 0xc9a878, 0, 1.42, 0.62).scale.set(1.1, 0.75, 0.7);
bola(mino, 0.13, 0x5d3e26, -0.24, 1.42, 1.05); bola(mino, 0.13, 0x5d3e26, 0.24, 1.42, 1.05);
bola(mino, 0.17, 0xff5a4d, -0.4, 2.15, 0.72); bola(mino, 0.17, 0xff5a4d, 0.4, 2.15, 0.72);
for (const sz of [-1, 1]) { const cuerno = cono(mino, 0.24, 1.55, 0xf7f1de, sz * 1.05, 2.55, 0, 10); cuerno.rotation.z = sz * -1.05;
  const oreja = bola(mino, 0.34, 0x8a5a3a, sz * 0.92, 1.95, 0); oreja.scale.set(1.1, 0.55, 0.4); }
const anilloNariz = new THREE.Mesh(new THREE.TorusGeometry(0.3, 0.06, 8, 22), TOON(0xf2c53d)); anilloNariz.position.set(0, 1.08, 0.95); mino.add(anilloNariz);
reg(t => { mino.position.y = 3.1 + Math.abs(Math.sin(t * 2.3)) * 0.16; mino.rotation.z = Math.sin(t * 1.7) * 0.05; mino.rotation.y = Math.sin(t * 0.8) * 0.22; });
crearBeats([
  g => { textoAt(g, '¿EXISTIÓ\nDE VERDAD?', 0.6, 12.5, 1.5, 9.4, '#ffd23f', 270);
    etiqueta(g, 'CRETA, GRECIA', 3.7, 8.7, 1.6, 5.8); },
  g => { textoAt(g, 'PALACIO\nDE CNOSOS', 0.6, 12.5, 1.5, 9.2, '#ffffff', 270);
    const pal = new THREE.Group(); pal.position.set(-4.1, 6.9, 1.4); g.add(pal);
    caja(pal, 3.9, 0.45, 0.7, 0xd2483d, 0, 1.75, 0); caja(pal, 4.1, 0.4, 0.8, 0xf2e3c2, 0, -1.55, 0);
    for (let i = 0; i < 4; i++) { cil(pal, 0.3, 0.36, 3.0, 0xf2e3c2, -1.5 + i * 1.0, 0, 0, 12); caja(pal, 0.72, 0.3, 0.6, 0x2c6ea8, -1.5 + i * 1.0, 1.42, 0); }
    pal.userData = { y0: 6.9, fase: 1 }; g.userData.bob = [pal];
    etiqueta(g, 'CIENTOS DE CUARTOS', 3.9, 8.6, 1.6, 7.0); },
  g => { textoAt(g, 'ENTRAR ERA\nPERDERSE', 0.6, 12.5, 1.5, 9.4, '#7fe7ff', 265);
    let qx = -5.4, qy = 7.4; const ruta = [[-3.4, 7.4], [-3.4, 8.9], [-0.8, 8.9], [-0.8, 7.2], [1.9, 7.2], [1.9, 8.7], [4.6, 8.7], [4.6, 7.5], [6.0, 7.5]];
    for (const [nx, ny] of ruta) { guia(g, qx, qy, 1.8, nx, ny, 1.8, 0xff5a6a); qx = nx; qy = ny; }
    g.userData.bob = [muneco(g, -5.4, 7.9, 1.9, 1.05, 0x2c6ea8)]; },
  g => { textoAt(g, 'TOROS\nPOR TODAS PARTES', 0.6, 12.5, 1.5, 9.6, '#ff8a5c', 245);
    for (const [cx, cy] of [[-4.4, 8.2], [5.2, 8.2]]) { const cuernos = new THREE.Group(); cuernos.position.set(cx, cy, 1.5); g.add(cuernos);
      for (const sz of [-1, 1]) { const c = cono(cuernos, 0.3, 2.1, 0xf7f1de, sz * 0.85, 0.55, 0, 10); c.rotation.z = sz * -0.95; }
      caja(cuernos, 1.5, 0.55, 0.5, 0xd9a41e, 0, -0.35, 0); cuernos.userData = { y0: cy, fase: cx }; (g.userData.bob = g.userData.bob || []).push(cuernos); }
    etiqueta(g, 'CUERNOS SAGRADOS', 0.6, 8.4, 1.7, 6.8); },
  g => { textoAt(g, 'UN REY Y\nUN TORO TEMIBLE', 0.6, 12.5, 1.5, 9.6, '#ffd23f', 250);
    const corona = new THREE.Group(); corona.position.set(-4.3, 8.3, 1.6); g.add(corona);
    cil(corona, 0.95, 1.05, 0.62, 0xf2c53d, 0, 0, 0, 18);
    for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; cono(corona, 0.2, 0.75, 0xffd23f, Math.cos(a) * 0.88, 0.62, Math.sin(a) * 0.88, 7); }
    bolaBasica(corona, 0.2, 0xd2483d, 0, 0.05, 1.02, 0.98);
    corona.userData = { y0: 8.3, fase: 2 }; g.userData.bob = [corona];
    etiqueta(g, 'ASÍ NACIÓ EL MITO', 3.9, 8.5, 1.6, 6.8); },
  g => { textoAt(g, 'TESEO Y\nEL HILO', 0.6, 12.5, 1.5, 9.2, '#7fe7a0', 280);
    const ovillo = bola(g, 0.85, 0xd2483d, -4.4, 8.1, 1.7);
    for (let i = 0; i < 3; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.07, 8, 28), TOON(0xff8a9a)); an.position.copy(ovillo.position); an.rotation.set(i * 1.05, i * 0.7, 0); g.add(an); }
    let qx = -3.6, qy = 8.1; const hilo = [[-1.8, 7.5], [-0.4, 8.6], [1.2, 7.6], [2.9, 8.5], [4.7, 7.8]];
    for (const [nx, ny] of hilo) { guia(g, qx, qy, 1.8, nx, ny, 1.8, 0xff5a6a); qx = nx; qy = ny; }
    const espada = new THREE.Group(); espada.position.set(5.4, 8.6, 1.7); espada.rotation.z = -0.7; g.add(espada);
    caja(espada, 0.3, 2.6, 0.1, 0xdfe9f2, 0, 1.15, 0); cono(espada, 0.16, 0.6, 0xdfe9f2, 0, 2.75, 0, 6).scale.z = 0.35;
    caja(espada, 1.15, 0.24, 0.2, 0xd9a41e, 0, -0.2, 0); cil(espada, 0.14, 0.16, 0.85, 0x6e4525, 0, -0.75, 0, 8);
    espada.userData = { y0: 8.6, fase: 4 }; g.userData.bob = [espada]; },
  g => { textoAt(g, 'EVANS LO\nEXCAVÓ', 0.6, 12.5, 1.5, 9.2, '#ffffff', 275);
    const pala = new THREE.Group(); pala.position.set(-4.2, 8.0, 1.6); pala.rotation.z = 0.75; g.add(pala);
    cil(pala, 0.11, 0.13, 2.9, 0x8a6a44, 0, 0.6, 0, 8);
    const hojaP = caja(pala, 0.95, 1.25, 0.14, 0xb8c4cc, 0, -1.45, 0); hojaP.rotation.z = 0.1;
    pala.userData = { y0: 8.0, fase: 1 }; g.userData.bob = [pala];
    for (let i = 0; i < 5; i++) bola(g, 0.55 - i * 0.06, 0x8a6a44, 3.2 + i * 0.85, 7.3 + (i % 2) * 0.35, 1.5).scale.y = 0.65;
    etiqueta(g, 'PAREDES REALES', 3.7, 9.3, 1.6, 6.2); },
  g => { textoAt(g, 'EL MITO ESCONDE\nUN LUGAR REAL', 0.6, 12.5, 1.5, 9.6, '#ffd23f', 245); etiqueta(g, '¿Y LA ATLÁNTIDA?', 3.9, 8.5, 1.6, 6.6); },
], [[0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13]]);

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
