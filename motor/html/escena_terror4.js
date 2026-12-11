// Terror en 60 · La casa Winchester: escaleras que no llevan a nada (tanda 60 n.º 4, lote 3)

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

// TERROR · ESCENARIO: casa Winchester de noche (medidor de miedo)
scene.fog = new THREE.Fog(0x1c2436, 45, 240);
FND.cielo(scene, { arriba: '#10182c', medio: '#2a3854', abajo: '#5a5a6e', nubes: 26, semilla: 101 });
FND.capaLejana(scene, { tema: 'colinas', color: 0x243028, ancho: 360, alto: 56, y: 14, z: -95, semilla: 102 });
FND.suelo(scene, { color: 0x2e4234, manchas: ['#24362a', '#38503e', '#1c2c22'], radio: 82, x: 0, z: -25, y: -0.02, rep: 11, semilla: 103 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(104);
const luna = FND.prop('luna', { r: 3.2 }); luna.position.set(-19, 20, -56); entorno.add(luna);
for (let i = 0; i < 40; i++) bolaBasica(entorno, 0.14 + rngE() * 0.12, 0xffffff, entre(rngE, -42, 42), entre(rngE, 13, 28), -58, 0.9);
for (let i = 0; i < 10; i++) racimoNube(entorno, entre(rngE, -42, 42), entre(rngE, 14, 23), entre(rngE, -56, -36), entre(rngE, 1.5, 2.8), entre(rngE, 0.7, 1.6), true);
function arbolSeco(x, z, s) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); entorno.add(g);
  const tr = cil(g, 0.3, 0.55, 5.2, 0x3a2e26, 0, 2.6, 0, 8); tr.rotation.z = 0.08;
  for (let i = 0; i < 6; i++) { const a = i / 6 * 6.28; const r = cil(g, 0.07, 0.18, 2.9, 0x3a2e26, Math.cos(a) * 1.25, 5.6 + (i % 2) * 0.7, Math.sin(a) * 1.25, 6); r.rotation.z = Math.cos(a) * 0.95; r.rotation.x = -Math.sin(a) * 0.95; }
  g.userData.fase = x; secos.push(g); return g; }
const secos = [];
for (const [px, pz, ps] of [[-13, -20, 1.15], [13.5, -21, 1.25], [-16, -14, 0.9], [16.5, -15, 1]]) arbolSeco(px, pz, ps);
const propsP = [
  ['cerca', { n: 9 }, -8, -12.5], ['cerca', { n: 7 }, 9, -12], ['roca', { r: 1.0, semilla: 4 }, -9.5, -16],
  ['arbusto', { r: 1.3, hojas: ['#24362a', '#2e4234'] }, 8, -17], ['farol', { h: 3.2 }, -6.2, -11], ['farol', { h: 3.2 }, 6.8, -11.5],
  ['cartel', { texto: 'NO ENTRES', semilla: 9 }, -5.8, -18],
];
for (const [tipo, opts, px, pz] of propsP) { const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); entorno.add(p); }
// LA MANSION: torre, tejados, ventanas encendidas, escalera al techo
const casa = new THREE.Group(); casa.position.set(0.6, 0, -21); scene.add(casa);
caja(casa, 11.5, 7.6, 5.5, 0x8a7a8e, 0, 3.8, 0);
caja(casa, 12.1, 0.55, 6.0, 0x4a3a52, 0, 7.85, 0);
const tej1 = cono(casa, 7.6, 3.4, 0x3a2e44, -1.5, 9.8, 0, 4); tej1.rotation.y = Math.PI / 4; tej1.scale.set(1.15, 1, 0.62);
const torre = cil(casa, 2.1, 2.35, 11.5, 0x9a8aa0, 5.6, 5.75, 0.6, 14);
const tejT = cono(casa, 3.0, 3.8, 0x2e2438, 5.6, 13.4, 0.6, 14);
bolaBasica(casa, 0.3, 0xffd23f, 5.6, 15.5, 0.6, 0.95);
caja(casa, 4.6, 5.2, 4.4, 0x7a6a84, -7.6, 2.6, 0.4);
const tej2 = cono(casa, 3.9, 2.6, 0x3a2e44, -7.6, 6.5, 0.4, 4); tej2.rotation.y = Math.PI / 4; tej2.scale.z = 0.8;
caja(casa, 1.0, 2.8, 1.0, 0x6e5a72, -3.4, 10.6, -0.6); caja(casa, 0.9, 2.2, 0.9, 0x6e5a72, 2.8, 10.2, -0.8);
const ventanas = [];
for (let fila = 0; fila < 3; fila++) for (let i = 0; i < 5; i++) { if ((fila + i) % 4 === 3) continue;
  const v = plano(casa, 1.05, 1.5, (fila * 5 + i) % 3 ? 0xffd98a : 0x2a2438, -4.4 + i * 2.2, 2.0 + fila * 2.35, 2.79);
  caja(casa, 1.25, 0.16, 0.12, 0x4a3a52, -4.4 + i * 2.2, 2.82 + fila * 2.35, 2.82);
  v.userData.fase = fila * 2.1 + i * 1.3; ventanas.push(v); }
for (let fila = 0; fila < 4; fila++) { const v = plano(casa, 0.95, 1.35, fila % 2 ? 0xffd98a : 0xffe9b0, 5.6, 3.0 + fila * 2.6, 2.72); v.userData.fase = fila * 1.7; ventanas.push(v); }
const puertaC = FND.prop('puerta', {}); puertaC.scale.setScalar(1.25); puertaC.position.set(0.4, 0, 2.85); casa.add(puertaC);
caja(casa, 3.4, 0.35, 1.6, 0x5a4a62, 0.4, 3.35, 3.3);
for (const sx of [-1.45, 1.45]) cil(casa, 0.14, 0.17, 3.3, 0x6e5a72, 0.4 + sx, 1.65, 3.95, 8);
// escalera exterior que sube y se corta contra el tejado
for (let i = 0; i < 9; i++) caja(casa, 1.7, 0.22, 0.85, 0xa89078, -6.9 + i * 0.28, 0.7 + i * 0.78, 3.1);
caja(casa, 1.15, 2.0, 0.22, 0x5d3e26, -4.35, 7.6, 2.85);
// puerta que se abre a la nada, en la torre
caja(casa, 1.25, 2.3, 0.22, 0xd2483d, 7.55, 8.6, 1.4).rotation.y = 0.5;
FND.sombra(scene, { x: 0.6, z: -19.5, r: 8.5, op: 0.4 });
// murcielagos + niebla baja
const murcielagos = [];
for (let i = 0; i < 5; i++) { const g = new THREE.Group(); const col = 0x2a2438;
  bola(g, 0.3, col, 0, 0, 0).scale.set(1.2, 0.8, 0.8); bola(g, 0.22, col, 0.42, 0.14, 0);
  cono(g, 0.1, 0.34, col, 0.36, 0.42, 0.16, 6); cono(g, 0.1, 0.34, col, 0.36, 0.42, -0.16, 6);
  const a1 = caja(g, 0.85, 0.06, 1.25, col, -0.1, 0.12, 0.85); const a2 = caja(g, 0.85, 0.06, 1.25, col, -0.1, 0.12, -0.85);
  bolaBasica(g, 0.06, 0xff5a4d, 0.6, 0.2, 0.13); bolaBasica(g, 0.06, 0xff5a4d, 0.6, 0.2, -0.13);
  g.userData = { a1, a2, fase: i * 1.45, r: 9 + i * 2.0, h: 12.5 + i * 0.9, vel: 0.22 + i * 0.03 };
  scene.add(g); murcielagos.push(g); }
flujo(34, { x: 0, y0: 0.4, y1: 2.6, z: -15, rx: 13, rz: 5, color: 0xb8c4d8, r: 0.42, vel: 0.1, op: 0.32, semilla: 105 });
FND.particulas(scene, { n: 40, color: 0xb8c4d8, size: 0.34, centro: [0, 6, -14], dims: [34, 11, 18], vel: 0.3, opacidad: 0.4, semilla: 106 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#141c22', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
const CFG = { piel: '#f6c89f', iris: '#3a2a20', pelo: '#5a5a66', estiloPelo: 'mono', ropa: '#2e2438', acento: '#d9a41e', vestido: true };
const CARAS = ['preocupada', 'normal', 'preocupada', 'sorpresa', 'preocupada', 'sorpresa', 'normal', 'preocupada'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-2.6, 0, -13.2); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.18);
FND.sombra(scene, { x: -2.6, z: -12.4, r: 2.0, op: 0.4 });
const CHARX = [-2.6, -2.6, -1.6, -2.6, -2.6, -1.8, -2.6, 2.2];
reg((t, b) => {
  persGrupo.position.x = CHARX[b];
  persGrupo.rotation.z = Math.sin(t * 1.5) * 0.03;
  animarChar(pers, TEX_P, t, b, PIE * 1.18 + (b === 3 ? Math.abs(Math.sin(t * 5)) * 0.2 : 0));
  ventanas.forEach(v => { if (v.material.color.getHex() !== 0x2a2438) v.material.opacity = 1; v.visible = Math.sin(t * 0.7 + v.userData.fase) > -0.92; });
  murcielagos.forEach(g => { const u = g.userData; const a = t * u.vel + u.fase;
    g.position.set(Math.cos(a) * u.r, u.h + Math.sin(t * 1.6 + u.fase) * 0.7, -19 + Math.sin(a) * u.r * 0.4); g.rotation.y = -a;
    const f = Math.sin(t * 11 + u.fase * 3) * 0.75; u.a1.rotation.x = f; u.a2.rotation.x = -f; });
  secos.forEach(c => { c.rotation.z = Math.sin(t * 0.7 + c.userData.fase) * 0.02; });
});
const med = medidor(4.6, -14.5, ['CALMA', 'RUIDO', 'ESPÍRITUS', 'PUERTAS', '¡MIEDO!'], 0x7a4fa3);
const NIVEL = [0.7, 0.4, 0.62, 0.8, 0.95, 0.85, 0.5, 0.25];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.5) + Math.sin(t * 6) * 0.012); });
crearBeats([
  g => { textoAt(g, 'ESCALERAS\nA NADA', 0.2, 10.1, 0.6, 9.2, '#ffd23f', 270);
    for (let i = 0; i < 6; i++) caja(g, 1.9, 0.24, 0.95, 0xa89078, -4.5 + i * 0.34, 2.2 + i * 0.82, 1.2);
    caja(g, 1.3, 2.2, 0.24, 0xd2483d, 3.9, 6.4, 1.0).rotation.y = -0.35;
    guia(g, 3.9, 5.2, 1.1, 3.9, 3.4, 1.1, 0xff5a4d); },
  g => { etiqueta(g, 'SARAH WINCHESTER', -3.2, 9.4, 0.8, 7.8);
    const retrato = new THREE.Group(); retrato.position.set(3.6, 5.9, 1.1); g.add(retrato);
    caja(retrato, 2.7, 3.5, 0.3, 0xd9a41e, 0, 0, 0); caja(retrato, 2.3, 3.1, 0.34, 0x4a3a52, 0, 0, 0.03);
    bola(retrato, 0.72, 0xf6c89f, 0, 0.72, 0.28); bola(retrato, 0.5, 0x8a8a96, 0, 1.32, 0.18);
    const vestido = cono(retrato, 1.0, 2.0, 0x2e2438, 0, -0.75, 0.25, 14); vestido.scale.z = 0.5;
    retrato.userData = { y0: 5.9, fase: 1 }; g.userData.bob = [retrato];
    const rifle = new THREE.Group(); rifle.position.set(-4.1, 5.2, 1.2); rifle.rotation.z = 0.5; g.add(rifle);
    caja(rifle, 3.4, 0.3, 0.22, 0x6e4525, 0, 0, 0); cil(rifle, 0.09, 0.09, 2.2, 0x37424e, 1.6, 0.18, 0, 8).rotation.z = Math.PI / 2;
    etiqueta(g, 'LA HEREDERA', -3.9, 7.6, 1.2, 5.6); },
  g => { textoAt(g, '38 AÑOS', 0.2, 10.1, 0.6, 8.8, '#ffd23f', 320); textoAt(g, 'DE MARTILLOS', 0.2, 7.7, 0.6, 9.0, '#ffffff', 250);
    g.userData.bob = []; for (let i = 0; i < 3; i++) { const mart = new THREE.Group(); mart.position.set(-4.2 + i * 4.0, 4.7 + (i % 2) * 0.6, 1.3); mart.rotation.z = -0.6 + i * 0.3; g.add(mart);
      cil(mart, 0.13, 0.16, 2.3, 0x8a6a44, 0, -0.5, 0, 8); caja(mart, 1.35, 0.55, 0.55, 0x5a646e, 0, 0.85, 0);
      mart.userData = { y0: mart.position.y, fase: i * 1.5 }; g.userData.bob.push(mart); } },
  g => { etiqueta(g, 'PUERTA A LA PARED', -3.1, 9.5, 0.8, 7.4);
    caja(g, 3.6, 4.4, 0.4, 0x8a7a8e, 3.7, 4.9, 0.7); caja(g, 1.5, 2.7, 0.3, 0xd2483d, 3.7, 4.35, 1.0);
    bolaBasica(g, 0.17, 0xffd23f, 4.25, 4.35, 1.25, 0.98);
    const ventSuelo = plano(g, 1.7, 2.1, 0xffd98a, -3.9, 1.15, 1.6); ventSuelo.rotation.x = -Math.PI / 2.4;
    caja(g, 2.0, 0.2, 2.4, 0x4a3a52, -3.9, 0.35, 1.6);
    etiqueta(g, 'VENTANA EN EL SUELO', -3.6, 3.6, 1.4, 7.2); },
  g => { textoAt(g, '¿ESPÍRITUS?', 0.2, 10.1, 0.6, 9.2, '#bfe9f6', 300);
    g.userData.bob = []; for (let i = 0; i < 4; i++) { const fant = new THREE.Group(); fant.position.set(-4.8 + i * 3.1, 5.6 + (i % 2) * 1.1, 1.3); g.add(fant);
      const cuerpoF = bola(fant, 0.85, 0xdfe9f6, 0, 0.45, 0); cuerpoF.material.transparent = true; cuerpoF.material.opacity = 0.72; cuerpoF.scale.y = 1.2;
      const faldaF = cono(fant, 0.85, 1.5, 0xdfe9f6, 0, -0.85, 0, 14); faldaF.rotation.z = Math.PI; faldaF.material.transparent = true; faldaF.material.opacity = 0.6;
      bola(fant, 0.15, 0x2a2438, -0.3, 0.72, 0.78); bola(fant, 0.15, 0x2a2438, 0.3, 0.72, 0.78);
      bola(fant, 0.17, 0x2a2438, 0, 0.28, 0.82).scale.y = 1.5;
      fant.userData = { y0: fant.position.y, fase: i * 1.6 }; g.userData.bob.push(fant); } },
  g => { textoAt(g, '160', 0.2, 10.2, 0.6, 7.6, '#ffd23f', 380); textoAt(g, 'HABITACIONES', 0.2, 7.6, 0.6, 9.4, '#ffffff', 250);
    g.userData.bob = []; for (let fila = 0; fila < 2; fila++) for (let i = 0; i < 6; i++) { const v = plano(g, 0.95, 1.3, (i + fila) % 3 ? 0xffd98a : 0x7fe7ff, -5.2 + i * 2.05, 3.4 + fila * 1.85, 1.2); v.userData = { y0: v.position.y, fase: i + fila * 3 }; g.userData.bob.push(v); } },
  g => { textoAt(g, '1922', 0.2, 10.1, 0.6, 8.4, '#bfe9f6', 340); etiqueta(g, 'SILENCIO AL FIN', -3.6, 7.4, 1.0, 6.4);
    const mart = new THREE.Group(); mart.position.set(3.9, 4.6, 1.3); mart.rotation.z = 1.25; g.add(mart);
    cil(mart, 0.13, 0.16, 2.5, 0x8a6a44, 0, -0.5, 0, 8); caja(mart, 1.45, 0.6, 0.6, 0x5a646e, 0, 0.9, 0);
    caja(g, 3.2, 0.3, 1.4, 0xa89078, 3.9, 2.9, 1.2);
    const vela = new THREE.Group(); vela.position.set(-4.0, 4.3, 1.3); g.add(vela);
    cil(vela, 0.3, 0.36, 1.5, 0xf7f1de, 0, 0.75, 0, 12);
    const llamaV = bolaBasica(vela, 0.26, 0xffb35c, 0, 1.85, 0, 0.95); llamaV.scale.y = 1.8;
    vela.userData = { y0: 4.3, fase: 2 }; g.userData.bob = [vela]; },
  g => { textoAt(g, '¿OTRA CASA\nEMBRUJADA?', 0.2, 10.0, 0.6, 9.2, '#ffd23f', 255); etiqueta(g, 'EL MIEDO CONSTRUYE', -3.0, 6.2, 1.2, 7.4); },
], [[0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14], [0, 0, -14]]);

const PLANOS = [
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.4, -14], l1: [0.4, 3.4, -14] },
  { p0: [2.6, 5.4, 0], p1: [2.2, 5, -2], l0: [-0.3, 4.2, -14], l1: [-0.3, 4.2, -14] },
  { p0: [-3.4, 3.4, -4], p1: [-3, 3.1, -6], l0: [-0.7, 2.4, -14], l1: [-0.7, 2.4, -14] },
  { p0: [0.4, 5.8, 4], p1: [0.4, 5.3, 1], l0: [0.2, 3.6, -14], l1: [0.2, 3.6, -14] },
  { p0: [-2.8, 4.6, -2], p1: [-2.4, 4.3, -4], l0: [-0.9, 3.2, -14], l1: [-0.9, 3.2, -14] },
  { p0: [2.8, 4.2, -3], p1: [2.4, 3.9, -5], l0: [-1.2, 3.0, -14], l1: [-1.2, 3.0, -14] },
  { p0: [0, 7.2, 6], p1: [0, 6.7, 3], l0: [0.2, 4.4, -14], l1: [0.2, 4.4, -14] },
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.4, -14], l1: [0.4, 3.4, -14] },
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
