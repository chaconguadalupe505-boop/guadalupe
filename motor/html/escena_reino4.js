// Reino Animal 60 TV · Los elefantes se hablan con vibraciones en el suelo (tanda 60 n.º 4, lote 3)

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

// REINO ANIMAL · SISTEMA: elefantes que se hablan por el suelo
scene.fog = new THREE.Fog(0xf2d8a0, 85, 320);
FND.cielo(scene, { arriba: '#3a8ac2', medio: '#a8dcf0', abajo: '#ffe9b0', nubes: 18, semilla: 61 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x8aa85a, ancho: 380, alto: 50, y: 13, z: -100, semilla: 62 });
FND.suelo(scene, { color: 0xc9a86a, manchas: ['#b8955a', '#dcbc82', '#a8844c'], radio: 100, x: 0, z: -30, y: -0.02, rep: 12, semilla: 63 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(64);
bola(entorno, 3.6, 0xffd23f, 27, 24, -62); const haloS = bola(entorno, 5.8, 0xffe98a, 27, 24, -63); haloS.material.transparent = true; haloS.material.opacity = 0.3;
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE, -50, 50), entre(rngE, 16, 27), entre(rngE, -66, -42), entre(rngE, 1.2, 2.5), entre(rngE, 0.5, 1.4));
function acacia(padre, x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  const tr = cil(g, 0.26, 0.45, 4.4, 0x6e4a2e, 0, 2.2, 0, 8); tr.rotation.z = 0.1;
  for (let i = 0; i < 5; i++) { const a = i / 5 * 6.28; const r = cil(g, 0.1, 0.2, 2.6, 0x5d3e26, Math.cos(a) * 1.2, 5.0, Math.sin(a) * 1.2, 6); r.rotation.z = Math.cos(a) * 0.85; r.rotation.x = -Math.sin(a) * 0.85; }
  const copa = bola(g, 3.2, 0x5a8a3a, 0, 6.1, 0); copa.scale.set(1.25, 0.3, 1.05);
  for (let i = 0; i < 8; i++) { const h = bola(g, entre(rngE, 0.7, 1.15), i % 2 ? 0x6e9a44 : 0x4e7a34, entre(rngE, -3.2, 3.2), 6.35, entre(rngE, -1.8, 1.8)); h.scale.y = 0.45; }
  g.userData.fase = x; copasA.push(g); return g; }
const copasA = [];
for (const [px, pz, ps] of [[-13, -26, 1.15], [13.5, -27, 1.25], [-17, -18, 0.9], [17.5, -19, 1], [-9, -32, 1.3], [8, -33, 1.35]]) acacia(entorno, px, pz, ps);
for (let i = 0; i < 12; i++) { const p = FND.prop(i % 3 ? 'arbusto' : 'roca', i % 3 ? { r: entre(rngE, 0.8, 1.4), hojas: ['#7a9a4d', '#8aaa55'] } : { r: entre(rngE, 0.7, 1.2), semilla: i * 3 }); p.position.set(entre(rngE, -18, 18), 0, -16 + entre(rngE, -12, 6)); entorno.add(p); }
FND.pasto(scene, { n: 240, cx: 0, cz: -17, rx: 26, rz: 14, colores: [0xb8a85a, 0xc9b86a, 0x9a8a44], semilla: 65 });
FND.particulas(scene, { n: 55, color: 0xfff2b0, size: 0.38, centro: [0, 6, -16], dims: [40, 12, 22], vel: 0.32, opacidad: 0.5, semilla: 66 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#4a5a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
function elefante(x, z, s, giro) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); g.rotation.y = giro; scene.add(g);
  const piel = 0x9aa4ae, piel2 = 0x868f99;
  const cuerpo = bola(g, 2.05, piel, 0, 3.1, 0); cuerpo.scale.set(1.35, 1, 0.92);
  bola(g, 1.28, piel, 2.75, 3.85, 0);
  const oreja = bola(g, 1.05, piel2, 2.15, 3.9, 0.95); oreja.scale.set(0.85, 1.1, 0.22);
  const oreja2 = bola(g, 1.05, piel2, 2.15, 3.9, -0.95); oreja2.scale.set(0.85, 1.1, 0.22);
  bola(g, 0.16, 0x14181c, 3.55, 4.25, 0.72); bola(g, 0.16, 0x14181c, 3.55, 4.25, -0.72);
  const trompa = new THREE.Group(); trompa.position.set(3.85, 3.6, 0); g.add(trompa);
  let tx = 0, ty = 0; for (let i = 0; i < 5; i++) { const seg = cil(trompa, 0.34 - i * 0.045, 0.38 - i * 0.045, 0.85, piel, tx, ty - 0.4, 0, 10); seg.rotation.z = 0.16 * i; tx += 0.14 * i * 0.4; ty -= 0.78; }
  for (const sz of [-1, 1]) { const colm = cono(g, 0.15, 1.5, 0xf7f1de, 3.9, 2.75, sz * 0.55, 8); colm.rotation.z = 1.15; }
  const patas = [];
  for (const [lx, lz] of [[1.75, 0.95], [1.75, -0.95], [-1.85, 0.95], [-1.85, -0.95]]) { const p = cil(g, 0.52, 0.6, 2.5, piel2, lx, 1.25, lz, 12); cil(g, 0.66, 0.72, 0.4, 0xb8c0c8, lx, 0.2, lz, 12); patas.push(p); }
  const cola = cil(g, 0.09, 0.13, 1.9, piel2, -2.95, 2.9, 0, 7); cola.rotation.z = -0.25;
  bola(g, 0.3, 0x5a646e, -3.2, 1.95, 0);
  g.userData = { oreja, oreja2, trompa, patas, fase: x * 1.3, y0: 0 };
  FND.sombra(scene, { x, z: z + 0.8, r: 3.6 * s, op: 0.3 });
  elefantes.push(g); return g; }
const elefantes = [];
elefante(-1.5, -17.5, 1.18, 0.12); elefante(7.8, -21, 0.92, -0.5); elefante(-9.5, -22.5, 0.8, 0.55); elefante(3.2, -25.5, 0.68, -0.2);
// ondas por el suelo, siempre viajando entre manadas
const ondasSuelo = [];
for (let i = 0; i < 4; i++) { const an = anillo(scene, 1.6, 0.13, 0xf2c53d, -1.5, 0.16, -16.5); an.userData.off = i * 0.25; ondasSuelo.push(an); }
reg(t => { elefantes.forEach((e, i) => { const u = e.userData;
    u.oreja.rotation.y = Math.sin(t * 1.8 + u.fase) * 0.4; u.oreja2.rotation.y = -Math.sin(t * 1.8 + u.fase) * 0.4;
    u.trompa.rotation.z = Math.sin(t * 1.15 + u.fase) * 0.17; u.trompa.rotation.x = Math.sin(t * 0.9 + u.fase) * 0.1;
    e.position.y = Math.abs(Math.sin(t * 1.6 + u.fase)) * 0.07; e.rotation.z = Math.sin(t * 1.6 + u.fase) * 0.012;
    u.patas[0].position.y = 1.25 + Math.max(0, Math.sin(t * 2.2 + u.fase)) * 0.14; });
  ondasSuelo.forEach(an => { const fr = (t * 0.34 + an.userData.off) % 1; const s = 0.6 + fr * 5.2; an.scale.set(s, s, 1); an.material.transparent = true; an.material.opacity = 0.9 - fr * 0.8; });
  copasA.forEach(c => { c.rotation.z = Math.sin(t * 0.8 + c.userData.fase) * 0.018; }); });
presentador({ piel: '#e8a878', iris: '#3f7a3a', pelo: '#6e4525', estiloPelo: 'coleta', ropa: '#c9a86a', acento: '#5a8a3a', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz']);
flechaArco(0, 6.8, -13.6, 7.6, 2.5, 1.35, 1, 0.1, 0xf2762e);
flechaArco(0, 6.8, -13.6, 7.6, 1.1, 0.15, 3, 0.4, 0x2ec4b6);
flechaArco(0, 6.8, -13.6, 7.6, -0.1, -1.15, 4, 0.7, 0xf2c53d);
flechaArco(0, 6.8, -13.6, 7.6, -1.4, -2.5, 6, 0.25, 0xd2483d);
crearBeats([
  g => { textoAt(g, 'SE HABLAN\nPOR EL SUELO', 0, 14.2, 1, 9.6, '#ffd23f', 250);
    g.userData.ondas = [anillo(g, 1.5, 0.13, 0xffd23f, 0, 0.4, 4.4), anillo(g, 1.5, 0.13, 0x2ec4b6, 0, 0.4, 4.4), anillo(g, 1.5, 0.13, 0xf2762e, 0, 0.4, 4.4)]; },
  g => { etiqueta(g, 'DEMASIADO GRAVE', -3.7, 11.4, 1, 6.8); guia(g, -3.6, 11.3, 1, -1.4, 8.2, 1);
    let qx = -5.2; const pts = [[-3.6, 8.2], [-2.6, 9.6], [-1.6, 6.9], [-0.6, 8.2], [1.8, 8.2], [3.0, 8.9], [4.2, 7.6], [5.4, 8.2]];
    for (const [nx, ny] of pts) { guia(g, qx, 8.2, 1.6, nx, ny, 1.6, 0x2ec4b6); qx = nx; }
    textoAt(g, 'CASI NO SE OYE', 0.4, 5.2, 2, 8.8, '#ffffff', 230); },
  g => { etiqueta(g, 'TROMPA AL SUELO', 3.7, 10.8, 1, 6.6); guia(g, 3.8, 10.7, 1, 2.2, 5.4, 1);
    g.userData.ondas = [anillo(g, 1.4, 0.12, 0xffd23f, 2.4, 0.4, 4.6), anillo(g, 1.4, 0.12, 0x2ec4b6, 2.4, 0.4, 4.6)];
    textoAt(g, 'ESCUCHA\nCON EL CUERPO', -3.4, 7.6, 1.5, 7.8, '#ffffff', 230); },
  g => { etiqueta(g, 'ALMOHADILLA', 3.7, 8.8, 1, 6.0); guia(g, 3.9, 8.7, 1, 1.8, 3.2, 1);
    const pata = new THREE.Group(); pata.position.set(-4.3, 3.4, 2.4); g.add(pata);
    cil(pata, 0.85, 1.0, 3.4, 0x9aa4ae, 0, 1.7, 0, 14); cil(pata, 1.12, 1.22, 0.65, 0xf2c53d, 0, 0.32, 0, 16);
    for (let i = 0; i < 3; i++) bola(pata, 0.3, 0xf7f1de, -0.62 + i * 0.62, 0.3, 1.05);
    g.userData.ondas = [anillo(g, 1.4, 0.12, 0xffd23f, -4.3, 0.4, 2.4), anillo(g, 1.4, 0.12, 0xf2762e, -4.3, 0.4, 2.4)];
    textoAt(g, 'TELÉFONO\nENTERRADO', 2.8, 12.4, 1, 8.2, '#7fe7ff', 240); },
  g => { etiqueta(g, '¡PELIGRO!', -3.7, 11.6, 1, 5.4); etiqueta(g, '¡AGUA!', 3.7, 11.6, 1, 4.6);
    g.userData.bob = [muneco(g, -4.8, 6.6, 2.2, 1.3, 0xd2483d), muneco(g, 4.9, 6.6, 2.2, 1.3, 0x2e96c2)];
    g.userData.ondas = [anillo(g, 1.5, 0.13, 0xffd23f, 0, 0.4, 4.6), anillo(g, 1.5, 0.13, 0x2ec4b6, 0, 0.4, 4.6)]; },
  g => { textoAt(g, 'KILÓMETROS', 0, 14.4, 1, 9.6, '#ffd23f', 290); textoAt(g, 'POR LA TIERRA', 0, 11.7, 1, 8.8, '#ffffff', 240);
    g.userData.ondas = [anillo(g, 1.6, 0.14, 0xffd23f, -4.6, 0.4, 4.8), anillo(g, 1.6, 0.14, 0x2ec4b6, 0, 0.4, 5.4), anillo(g, 1.6, 0.14, 0xf2762e, 4.6, 0.4, 4.8)]; },
  g => { etiqueta(g, 'KATY PAYNE', 3.7, 11.2, 1, 5.8); g.userData.bob = [muneco(g, 4.5, 5.6, 2.4, 1.7, 0x7a4fa3, 0xf6c89f)];
    const cor = corazon(g, -4.2, 8.4, 2, 1.5); cor.userData.s0 = 1.5; g.userData.pulso = [cor];
    textoAt(g, 'LO SINTIÓ\nEN EL PECHO', -2.6, 12.3, 1, 8.4, '#ffffff', 235); },
  g => { textoAt(g, 'LA TIERRA\nES UN TELÉFONO', 0, 14.2, 1, 9.6, '#7fe7a0', 240); etiqueta(g, '¿Y LAS BALLENAS?', 3.7, 4.4, 2.5, 6.6); },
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
