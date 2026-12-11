// Historia en 60 Segundos · Las pirámides las hicieron trabajadores pagados (tanda 60 n.º 4, lote 3)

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

// HISTORIA · SISTEMA: piramides con obreros pagados (ciclo Nilo->turnos->ciudad->pago)
scene.fog = new THREE.Fog(0xf2d8a0, 85, 320);
FND.cielo(scene, { arriba: '#2e7ab8', medio: '#8fd0e8', abajo: '#ffe9b0', nubes: 16, semilla: 41 });
FND.capaLejana(scene, { tema: 'colinas', color: 0xd9b878, ancho: 380, alto: 52, y: 14, z: -100, semilla: 42 });
FND.suelo(scene, { color: 0xe0bd7e, manchas: ['#cfa968', '#eed096', '#bd9552'], radio: 100, x: 0, z: -30, y: -0.02, rep: 12, semilla: 43 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(44);
bola(entorno, 3.4, 0xffd23f, -26, 24, -62); const haloS = bola(entorno, 5.4, 0xffe98a, -26, 24, -63); haloS.material.transparent = true; haloS.material.opacity = 0.3;
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -48, 48), entre(rngE, 16, 27), entre(rngE, -66, -42), entre(rngE, 1.2, 2.4), entre(rngE, 0.5, 1.3));
// rio Nilo al fondo + palmeras
const olasNilo = [], copasP = [];
const nilo = caja(entorno, 90, 0.18, 7, 0x2e96c2, 0, 0.1, -34);
for (let i = 0; i < 16; i++) { const o = caja(entorno, entre(rngE, 1.6, 3.4), 0.1, 0.28, 0xbfe9f6, entre(rngE, -34, 34), 0.24, -34 + entre(rngE, -2.6, 2.6)); o.userData = { bx: o.position.x, fase: rngE() * 6.28 }; olasNilo.push(o); }
function palmera(padre, x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  const tr = cil(g, 0.22, 0.34, 4.6, 0x8a6a44, 0.35, 2.3, 0, 8); tr.rotation.z = -0.14;
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const h = caja(g, 2.9, 0.1, 0.55, i % 2 ? 0x3f8a3a : 0x57a84a, 0.72 + Math.cos(a) * 1.25, 4.85 - Math.abs(Math.sin(a)) * 0.2, Math.sin(a) * 1.25); h.rotation.y = -a; h.rotation.z = Math.cos(a) * -0.38; }
  bola(g, 0.3, 0xd9a41e, 0.55, 4.35, 0.3); bola(g, 0.3, 0xd9a41e, 0.95, 4.3, -0.25); g.userData.fase = x; copasP.push(g); return g; }
for (const [px, pz, ps] of [[-13, -29, 1.1], [13.5, -30, 1.2], [-17, -22, 0.9], [17, -23, 1], [-10.5, -13, 0.8], [11, -12, 0.85]]) palmera(entorno, px, pz, ps);
for (const [tipo, opts, px, pz] of [['roca', { r: 1.2, semilla: 3 }, -9, -10], ['roca', { r: 0.9, semilla: 7 }, 9.5, -11], ['arbusto', { r: 1.1, hojas: ['#5a8a44', '#6e9a52'] }, -7.5, -27], ['arbusto', { r: 1.3 }, 8, -28]]) { const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); entorno.add(p); }
FND.particulas(scene, { n: 55, color: 0xffe9a8, size: 0.38, centro: [0, 6, -16], dims: [40, 12, 22], vel: 0.35, opacidad: 0.5, semilla: 45 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#5a4a26', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// LA PIRAMIDE escalonada de bloques (centro del sistema)
const pir = new THREE.Group(); pir.position.set(0, 0, -19); scene.add(pir);
for (let nivel = 0; nivel < 7; nivel++) { const w = 17 - nivel * 2.25, y = 0.85 + nivel * 1.62;
  caja(pir, w, 1.66, w * 0.72, [0xe8cf9a, 0xdec088, 0xf0d8a8][nivel % 3], 0, y, 0);
  for (let i = 0; i < 7 - nivel; i++) caja(pir, 1.7, 1.5, 0.24, nivel % 2 ? 0xcbb078 : 0xe2c88e, -w / 2 + 1.4 + i * (w - 2.4) / Math.max(1, 6 - nivel), y, w * 0.36 + 0.1); }
const puntaPir = cono(pir, 1.85, 2.1, 0xf2c53d, 0, 12.6, 0, 4); puntaPir.rotation.y = Math.PI / 4; puntaPir.scale.z = 0.72;
// piramides hermanas + esfinge mini
for (const [px, pz, ps] of [[-15, -30, 0.62], [15.5, -31, 0.5]]) { const g2 = new THREE.Group(); g2.position.set(px, 0, pz); g2.scale.setScalar(ps); scene.add(g2);
  for (let n = 0; n < 5; n++) caja(g2, 15 - n * 2.7, 1.9, 10.5 - n * 1.9, n % 2 ? 0xdec088 : 0xe8cf9a, 0, 0.95 + n * 1.85, 0); }
const esf = new THREE.Group(); esf.position.set(8.6, 0, -13.5); esf.rotation.y = -0.35; scene.add(esf);
caja(esf, 4.6, 1.5, 1.7, 0xe0c088, 0, 0.85, 0); caja(esf, 1.5, 1.1, 1.5, 0xe8cf9a, 2.2, 1.9, 0);
bola(esf, 0.72, 0xf2c9a0, 2.35, 2.95, 0); caja(esf, 1.7, 0.5, 1.8, 0x3d7bd9, 2.2, 3.55, 0);
caja(esf, 1.9, 0.65, 0.55, 0xe0c088, 2.9, 0.35, 0.62); caja(esf, 1.9, 0.65, 0.55, 0xe0c088, 2.9, 0.35, -0.62);
// obreros en fila tirando de un bloque (se mueven siempre)
const obreros = [];
for (let i = 0; i < 6; i++) { const o = muneco(scene, -6.5 + i * 1.65, 0, -11.6 + (i % 2) * 0.9, 1.05, [0xf7f1de, 0xe8d8b0, 0xffffff][i % 3], [0xc97e4e, 0xe8a878, 0xa8663a][i % 3]); o.userData.bx = o.position.x; obreros.push(o); }
const bloque = caja(scene, 2.6, 1.9, 2.0, 0xdcc08a, 4.6, 1.15, -11.9);
for (let i = 0; i < 3; i++) cil(scene, 0.42, 0.42, 2.3, 0x8a6a44, 3.6 + i * 1.05, 0.42, -11.9, 10).rotation.x = Math.PI / 2;
guia(scene, 2.2, 1.35, -11.9, 3.4, 1.5, -11.9, 0x8a6a44);
reg(t => { obreros.forEach((o, i) => { o.position.x = o.userData.bx + Math.sin(t * 1.5 + i * 0.55) * 0.34; o.position.y = Math.abs(Math.sin(t * 4.4 + i * 0.8)) * 0.1; o.rotation.z = -0.14 + Math.sin(t * 1.5 + i * 0.55) * 0.07; });
  bloque.position.x = 4.6 + Math.sin(t * 1.5 + 2.8) * 0.16; bloque.rotation.z = Math.sin(t * 1.5 + 2.8) * 0.02;
  olasNilo.forEach(o => { o.position.x = o.userData.bx + Math.sin(t * 0.9 + o.userData.fase) * 1.1; });
  copasP.forEach(c => { c.rotation.z = Math.sin(t * 0.9 + c.userData.fase) * 0.022; }); });
presentador({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'corto', ropa: '#f2e3c2', acento: '#d9a41e', camisa: '#ffffff', brazos: 'senala' },
  ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz']);
flechaArco(0, 6.6, -13.4, 7.4, 2.5, 1.35, 1, 0.1, 0xf2762e);
flechaArco(0, 6.6, -13.4, 7.4, 1.1, 0.15, 2, 0.4, 0x2ec4b6);
flechaArco(0, 6.6, -13.4, 7.4, -0.1, -1.15, 4, 0.7, 0xf2c53d);
flechaArco(0, 6.6, -13.4, 7.4, -1.4, -2.5, 6, 0.25, 0xd2483d);
crearBeats([
  g => { textoAt(g, '¡PAGADOS!', 0, 14.6, 1, 9.4, '#ffd23f', 320); g.userData.bob = [];
    for (let i = 0; i < 5; i++) { const m = moneda(g, -4.6 + i * 2.3, 10.6 + (i % 2) * 0.7, 1.6, 0.95); m.userData.y0 = m.position.y; m.userData.fase = i * 1.2; g.userData.bob.push(m); }
    etiqueta(g, 'NO ESCLAVOS', 3.7, 3.4, 2.5, 6.2); },
  g => { etiqueta(g, 'EL NILO CRECE', -3.7, 10.4, 1, 6.4); guia(g, -3.8, 10.5, 1, -1.6, 7.4, 1);
    g.userData.ondas = [anillo(g, 1.5, 0.12, 0x7ec3ee, -3.4, 0.35, 4.6), anillo(g, 1.5, 0.12, 0x2e96c2, 0.4, 0.35, 5.2), anillo(g, 1.5, 0.12, 0x7ec3ee, 4.0, 0.35, 4.4)];
    g.userData.bob = [muneco(g, 4.6, 0.4, 4.2, 1.25, 0x57a84a), muneco(g, 6.0, 0.4, 4.8, 1.15, 0xf2c53d)]; },
  g => { etiqueta(g, 'SU CIUDAD', 3.7, 10.6, 1, 5.6); g.userData.bob = [];
    for (let i = 0; i < 4; i++) { const casa = new THREE.Group(); casa.position.set(-5.4 + i * 2.9, 0.6, 4.6); g.add(casa);
      caja(casa, 2.3, 1.7, 1.8, 0xf2e3c2, 0, 0.85, 0); const te = cono(casa, 1.85, 1.0, 0xb0503a, 0, 2.2, 0, 4); te.rotation.y = Math.PI / 4;
      plano(casa, 0.62, 0.95, 0x6e4a26, 0.4, 0.62, 0.93); plano(casa, 0.55, 0.55, 0xffd98a, -0.55, 1.05, 0.93);
      casa.userData = { y0: 0.6, fase: i * 1.4 }; g.userData.bob.push(casa); }
    etiqueta(g, 'PANADERÍA', -3.7, 5.4, 2.5, 5.6); },
  g => { etiqueta(g, 'TUMBAS CON HONOR', -3.9, 11.2, 1, 7.4); g.userData.bob = [];
    for (let i = 0; i < 3; i++) { const tum = new THREE.Group(); tum.position.set(-3.6 + i * 3.4, 0.5, 4.8); g.add(tum);
      caja(tum, 2.2, 1.5, 1.7, 0xe8cf9a, 0, 0.75, 0); const te = cono(tum, 1.7, 1.15, 0xd9a41e, 0, 2.05, 0, 4); te.rotation.y = Math.PI / 4;
      plano(tum, 0.8, 1.05, 0x37424e, 0, 0.72, 0.88); bolaBasica(tum, 0.17, 0xffd23f, 0, 2.85, 0.3, 0.95);
      tum.userData = { y0: 0.5, fase: i * 1.6 }; g.userData.bob.push(tum); } },
  g => { etiqueta(g, 'AMIGOS DE KEOPS', 0.0, 12.6, 1, 8.2); g.userData.bob = [];
    for (let i = 0; i < 5; i++) g.userData.bob.push(muneco(g, -4.4 + i * 2.2, 6.4, 2.2, 1.35, [0xd2483d, 0x2ec4b6, 0xf2c53d, 0x3d7bd9, 0xe77fb1][i]));
    textoAt(g, 'EQUIPO', 0, 4.4, 2, 7.6, '#ffffff', 260); },
  g => { textoAt(g, '20 000 A 30 000', 0, 13.8, 1, 9.6, '#ffd23f', 240); textoAt(g, 'PERSONAS', 0, 11.2, 1, 8.2, '#ffffff', 260);
    g.userData.bob = []; for (let fila = 0; fila < 3; fila++) for (let i = 0; i < 7; i++) g.userData.bob.push(muneco(g, -5.4 + i * 1.8 + fila * 0.5, 1.2 + fila * 1.75, 3.6 + fila * 0.6, 0.92, [0xf7f1de, 0x2ec4b6, 0xf2a03d, 0xd2483d][(i + fila) % 4])); },
  g => { etiqueta(g, 'EL PAGO', -3.7, 11.4, 1, 5.2); g.userData.bob = [];
    for (let i = 0; i < 3; i++) { const pan = bola(g, 0.85, 0xe0a85a, -3.8 + i * 1.7, 6.6, 2.2); pan.scale.set(1.25, 0.72, 0.8); pan.userData = { y0: 6.6, fase: i * 1.3 }; g.userData.bob.push(pan); }
    const jarra = new THREE.Group(); jarra.position.set(2.6, 5.6, 2.2); g.add(jarra);
    cil(jarra, 0.62, 0.85, 1.9, 0xb0503a, 0, 0.95, 0, 14); cil(jarra, 0.5, 0.62, 0.5, 0xf7f1de, 0, 2.05, 0, 14);
    jarra.userData = { y0: 5.6, fase: 2 }; g.userData.bob.push(jarra);
    const carne = bola(g, 0.95, 0xc94a4a, 5.0, 6.9, 2.2); carne.scale.set(1.2, 0.85, 0.8); carne.userData = { y0: 6.9, fase: 4 }; g.userData.bob.push(carne);
    textoAt(g, 'PAN + CERVEZA', 0.4, 3.6, 2, 9.0, '#ffe9a8', 230); },
  g => { textoAt(g, 'OBREROS\nCON SUELDO', 0, 14.2, 1, 9.4, '#ffd23f', 250); etiqueta(g, '¿Y LOS BLOQUES?', 3.7, 4.2, 2.5, 6.4); },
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
