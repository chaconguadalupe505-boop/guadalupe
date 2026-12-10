// Tu Cuerpo en 60 · Qué pasa dentro de ti cuando aguantas la respiración (tanda 60 n.º 3, lote 1)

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

// TU CUERPO · ESCENARIO: aguantar la respiración (medidor de oxígeno)
fondoMotion({ base: '#24384a', patron: '#33506a', acento: '#2ec4b6', semilla: 71 });
// mobiliario del laboratorio (capas medio/frente)
const entorno = new THREE.Group(); scene.add(entorno);
{
  const mesa = FND.prop('mesa', { ancho: 4.2, color: 0x8a6a44 }); mesa.position.set(-6.8, 0, -11); entorno.add(mesa);
  const libros = FND.prop('libros', { n: 5 }); libros.position.set(-7.6, 1.65, -11); libros.scale.setScalar(1.2); entorno.add(libros);
  const planta = FND.prop('planta', { h: 1.8 }); planta.position.set(7.2, 0, -11.5); planta.scale.setScalar(1.5); entorno.add(planta);
  const silla = FND.prop('silla', {}); silla.position.set(-5.4, 0, -9.5); silla.rotation.y = 0.5; entorno.add(silla);
  const ve = FND.prop('ventana', { ancho: 3.4, alto: 4.6, luz: 0xbfe8f6 }); ve.position.set(-8.6, 5.2, -16.4); entorno.add(ve);
  const farol = FND.prop('farol', { h: 4.2 }); farol.position.set(8.6, 0, -10); entorno.add(farol);
  const cart = FND.prop('cartel', { texto: 'LABORATORIO', semilla: 8, ancho: 5.4, alto: 1.4, h: 2.0 }); cart.position.set(6.9, 0, -14.5); entorno.add(cart);
}
// diagrama gigante del torso: pulmones + corazón + diafragma (late/respira)
const torso = new THREE.Group(); torso.position.set(2.1, 0, -15.2); scene.add(torso);
const pulmones = [];
{
  const silueta = bola(torso, 3.1, 0x33506a, 0, 5.6, -0.7); silueta.scale.set(1.05, 1.35, 0.4);
  cil(torso, 0.34, 0.4, 2.6, 0xe8a8b8, 0, 9.6, 0, 10);
  for (const sx of [-1, 1]) { const bronq = cil(torso, 0.2, 0.26, 1.9, 0xe8a8b8, sx * 0.75, 8.2, 0, 8); bronq.rotation.z = sx * 0.65;
    const pul = bola(torso, 1.65, sx < 0 ? 0xe87a9a : 0xf08aaa, sx * 1.55, 6.2, 0.15); pul.scale.set(0.92, 1.35, 0.55); pulmones.push(pul);
    for (let i = 0; i < 4; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(1.35 - i * 0.16, 0.06, 6, 24), TOON(0xc25a7a)); an.position.set(sx * 1.55, 5.1 + i * 0.85, 0.95); an.scale.y = 0.55; torso.add(an); } }
  const cor = new THREE.Group(); cor.position.set(0, 6.0, 0.75); torso.add(cor); torso.userData.corazon = cor;
  bola(cor, 0.72, 0xd2483d, -0.34, 0.3, 0); bola(cor, 0.72, 0xd2483d, 0.34, 0.3, 0);
  const punta = cono(cor, 0.85, 1.5, 0xb03024, 0, -0.62, 0); punta.rotation.z = Math.PI; punta.scale.z = 0.62;
  const diaf = bola(torso, 2.5, 0xd88a5c, 0, 3.35, 0.2); diaf.scale.set(1.15, 0.34, 0.55); torso.userData.diafragma = diaf;
  for (let i = 0; i < 5; i++) { const cost = new THREE.Mesh(new THREE.TorusGeometry(2.55 - i * 0.14, 0.09, 6, 30, Math.PI), TOON(0xf2e3c2)); cost.position.set(0, 4.7 + i * 0.95, 0.85); cost.scale.y = 0.62; torso.add(cost); }
}
reg((t, b) => {
  const infla = [1.14, 1.05, 1.0, 0.96, 0.94, 0.9, 0.92, 1.22][b];
  const pulso = b === 2 ? Math.abs(Math.sin(t * 3.4)) * 0.1 : Math.sin(t * 1.7) * 0.03;
  pulmones.forEach(p => { const s = infla + pulso; p.scale.set(0.92 * s, 1.35 * s, 0.55); });
  const ritmo = b === 3 ? 2.2 : 4.4;
  torso.userData.corazon.scale.setScalar(1 + Math.max(0, Math.sin(t * ritmo)) * 0.13);
  torso.userData.diafragma.position.y = 3.35 + (b === 2 ? Math.abs(Math.sin(t * 3.4)) * 0.42 : Math.sin(t * 1.7) * 0.1);
  torso.position.y = Math.sin(t * 1.2) * 0.06;
});
const CFG = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'despeinado', ropa: '#3d9bd9', acento: '#ffffff', camisa: '#f7f1de' };
const CARAS = ['normal', 'preocupada', 'preocupada', 'normal', 'normal', 'mareado', 'preocupada', 'feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c, brazos: 'gesto' }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-2.2, 0, -11.5); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.34);
FND.sombra(scene, { x: -2.2, z: -10.6, r: 2.0, op: 0.4 });
reg(t => { animarChar(pers, TEX_P, t, BEAT(t), PIE * 1.34); persGrupo.rotation.z = Math.sin(t * 1.5) * 0.03; });
const med = medidor(5.1, -13.5, ['CRÍTICO', 'MAREO', 'URGENCIA', 'RESERVA', 'LLENO'], 0x2ec4b6);
const NIVEL = [0.95, 0.8, 0.66, 0.54, 0.47, 0.29, 0.17, 0.92];
reg((t, b, k) => { const prev = NIVEL[Math.max(0, b - 1)]; setMedidor(med, prev + (NIVEL[b] - prev) * popK(k, 0, 0.55) + Math.sin(t * 3) * 0.008); });
flujo(42, { x: 0.5, y0: 1, y1: 12, z: -13, rx: 8, rz: 2.5, color: 0x9fe7ff, r: 0.12, vel: 0.3, op: 0.55, semilla: 79 });
crearBeats([
  g => { textoAt(g, '¡AGUANTA!', -0.8, 10.8, 0.8, 7.4, '#7fe7ff', 300);
    const reloj = new THREE.Group(); reloj.position.set(3.1, 10.0, 0.8); g.add(reloj);
    const caraR = cil(reloj, 1.25, 1.25, 0.3, 0xf7f1de, 0, 0, 0, 26); caraR.rotation.x = Math.PI / 2;
    const aroR = new THREE.Mesh(new THREE.TorusGeometry(1.25, 0.14, 8, 32), TOON(0xf2a03d)); reloj.add(aroR);
    const aguja = caja(reloj, 0.13, 1.05, 0.1, 0xd2483d, 0, 0.45, 0.22); g.userData.aguja = aguja;
    for (let i = 0; i < 12; i++) { const a = i / 12 * 6.28; bola(reloj, 0.09, 0x37424e, Math.cos(a) * 1.0, Math.sin(a) * 1.0, 0.2); } },
  g => { textoAt(g, 'CO2', -1.9, 11.0, 0.8, 5.6, '#c8d8e8', 340); etiqueta(g, 'SE ACUMULA', 2.9, 9.6, 0.8, 5.6); guia(g, 2.4, 9.7, 0.8, 1.2, 7.6, 0.8);
    g.userData.moleculas = []; const rngM = rngSemilla(83);
    for (let i = 0; i < 12; i++) { const mol = new THREE.Group(); mol.position.set(entre(rngM, -5, 4), entre(rngM, 4.5, 9), entre(rngM, 0.5, 2.5)); g.add(mol);
      bola(mol, 0.34, 0x5a6a72, 0, 0, 0); bola(mol, 0.26, 0xd2483d, -0.52, 0.12, 0); bola(mol, 0.26, 0xd2483d, 0.52, 0.12, 0);
      mol.userData = { y0: mol.position.y, fase: rngM() * 6.28 }; g.userData.moleculas.push(mol); } },
  g => { etiqueta(g, '¡PIDE AIRE!', -3.0, 10.8, 0.8, 5.6); guia(g, -2.4, 10.7, 0.8, 0.4, 4.6, 0.8);
    g.userData.notas = []; for (let i = 0; i < 5; i++) { const n = textoAt(g, '♪', -1 + i * 1.5, 5.2 + (i % 2), 2, 1.5, '#ffd23f', 300); n.userData = { y0: n.position.y, fase: i * 1.3 }; g.userData.notas.push(n); } },
  g => { etiqueta(g, 'PRIMERO EL CEREBRO', 1.4, 12.8, 0.8, 8.2);
    const cerebro = new THREE.Group(); cerebro.position.set(-3.6, 9.6, 1.2); g.add(cerebro); g.userData.cerebro = cerebro;
    for (const [cx, cy, cr] of [[-0.7, 0.2, 0.95], [0.7, 0.2, 0.95], [0, 0.75, 1.0], [-0.45, -0.45, 0.8], [0.45, -0.45, 0.8]]) bola(cerebro, cr, 0xe88aaa, cx, cy, 0).scale.z = 0.72;
    for (let i = 0; i < 7; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.06, 6, 18), TOON(0xc25a7a)); an.position.set(-1 + (i % 4) * 0.65, 0.75 - Math.floor(i / 4) * 0.9, 0.72); cerebro.add(an); }
    guia(g, -2.4, 9.2, 1.2, 0.6, 6.8, 1.2, 0xe88aaa); },
  g => { etiqueta(g, 'TANQUE DE RESERVA', 1.9, 12.6, 0.8, 8.4);
    const bazo = bola(g, 1.25, 0x7a4a8a, -3.8, 7.6, 1.2); bazo.scale.set(0.75, 1.3, 0.55); bazo.rotation.z = 0.4; g.userData.bazo = bazo;
    g.userData.globulos = []; const rngG = rngSemilla(87);
    for (let i = 0; i < 14; i++) { const gl = bolaBasica(g, 0.2, 0xd2483d, -3, 7, 1.8, 0.95); gl.scale.y = 0.55; gl.userData = { off: rngG() }; g.userData.globulos.push(gl); } },
  g => { textoAt(g, 'MAREO', -0.9, 11.4, 0.8, 6.6, '#ffb35c', 300);
    g.userData.tunel = []; for (let i = 0; i < 3; i++) { const an = new THREE.Mesh(new THREE.TorusGeometry(2.6 - i * 0.55, 0.3, 8, 36), new THREE.MeshBasicMaterial({ color: 0x0c141e, transparent: true, opacity: 0.55 + i * 0.14 })); an.position.set(-2.2, 3.6, 2.6); g.add(an); g.userData.tunel.push(an); }
    g.userData.estrellas = []; for (let i = 0; i < 6; i++) { const e = textoAt(g, '★', -4.4 + (i % 3) * 2.1, 7.6 + Math.floor(i / 3) * 1.5, 2, 1.3, '#ffd23f', 300); e.userData = { fase: i * 1.1 }; g.userData.estrellas.push(e); } },
  g => { const agua = caja(g, 9.5, 2.6, 3.4, 0x2e96c2, 0.4, 1.3, 2.2); agua.material.transparent = true; agua.material.opacity = 0.82;
    g.userData.olas = [anillo(g, 1.7, 0.11, 0xd8f6ff, -2.2, 2.68, 2.4), anillo(g, 2.6, 0.1, 0x9fe7ff, -2.2, 2.66, 2.4)];
    etiqueta(g, 'NUNCA SOLO', 2.6, 9.2, 1, 5.8);
    const x1 = caja(g, 3.6, 0.42, 0.25, 0xd2483d, 2.8, 6.2, 2); x1.rotation.z = 0.7; const x2 = caja(g, 3.6, 0.42, 0.25, 0xd2483d, 2.8, 6.2, 2); x2.rotation.z = -0.7; },
  g => { textoAt(g, '¡AIRE!', -1.2, 11.2, 0.8, 7.0, '#7fe7a0', 330); etiqueta(g, '¿Y UN BUCEADOR?', 2.7, 9.6, 0.8, 6.8);
    g.userData.rafagas = []; for (let i = 0; i < 6; i++) { const r = bolaBasica(g, 0.24, 0xd8f6ff, -4.5 + i * 0.7, 6.5, 2.2, 0.85); r.scale.set(1.8, 0.5, 0.5); r.userData = { off: i / 6 }; g.userData.rafagas.push(r); } },
], [[0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13], [0, 0, -13]]);
reg((t, b, k) => { const g = beatGrupos[b];
  if (g.userData.aguja) { g.userData.aguja.rotation.z = -t * 1.4; g.userData.aguja.position.set(Math.sin(t * 1.4) * 0.45, Math.cos(t * 1.4) * 0.45, 0.22); }
  if (g.userData.moleculas) g.userData.moleculas.forEach(m => { m.position.y = m.userData.y0 + Math.sin(t * 1.8 + m.userData.fase) * 0.32; m.rotation.y = t * 0.8 + m.userData.fase; });
  if (g.userData.notas) g.userData.notas.forEach(n => { n.position.y = n.userData.y0 + Math.abs(Math.sin(t * 3.4 + n.userData.fase)) * 0.55; });
  if (g.userData.cerebro) g.userData.cerebro.scale.setScalar(1 + Math.sin(t * 2.6) * 0.045);
  if (g.userData.bazo) g.userData.bazo.scale.set(0.75, 1.3 * (1 - popK(k, 0, 0.6) * 0.22), 0.55);
  if (g.userData.globulos) g.userData.globulos.forEach(gl => { const fr = (t * 0.45 + gl.userData.off) % 1; gl.position.set(-3.2 + fr * 5.4, 7.2 + Math.sin(fr * 9) * 0.7 - fr * 1.2, 1.8); });
  if (g.userData.tunel) g.userData.tunel.forEach((an, i) => { const s = 1.12 - popK(k, 0, 0.7) * 0.3 + Math.sin(t * 2 + i) * 0.03; an.scale.setScalar(s); });
  if (g.userData.estrellas) g.userData.estrellas.forEach(e => { e.rotation.z = t * 1.6 + e.userData.fase; });
  if (g.userData.olas) g.userData.olas.forEach((a, j) => { const s = 1 + Math.sin(t * 2.8 - j) * 0.13; a.scale.set(s, s, 1); });
  if (g.userData.rafagas) g.userData.rafagas.forEach(r => { const fr = (t * 0.7 + r.userData.off) % 1; r.position.x = -5.2 + fr * 4.6; r.position.y = 6.2 + Math.sin(fr * 7) * 0.5; });
});
const PLANOS = [
  { p0: [0, 6.2, 5], p1: [0, 5.8, 2.5], l0: [0.3, 4.6, -13], l1: [0.3, 4.6, -13] },
  { p0: [2.8, 5.6, 1], p1: [2.4, 5.3, -1.5], l0: [-0.2, 4.8, -13], l1: [-0.2, 4.8, -13] },
  { p0: [-3.2, 4.6, 0], p1: [-2.8, 4.3, -2.5], l0: [0.2, 4.0, -13.5], l1: [0.2, 4.0, -13.5] },
  { p0: [0.4, 7.2, 5], p1: [0.4, 6.8, 2.5], l0: [0.2, 5.8, -13.5], l1: [0.2, 5.8, -13.5] },
  { p0: [-3.6, 6.4, 2], p1: [-3.2, 6.1, -0.5], l0: [0.4, 5.6, -13.5], l1: [0.4, 5.6, -13.5] },
  { p0: [0, 5.4, 3.5], p1: [0, 5.1, 1], l0: [-0.4, 4.4, -12.5], l1: [-0.4, 4.4, -12.5] },
  { p0: [2.6, 5.8, 4], p1: [2.2, 5.5, 1.5], l0: [-0.2, 4.4, -13], l1: [-0.2, 4.4, -13] },
  { p0: [0, 6.2, 5], p1: [0, 5.8, 2.5], l0: [0.3, 4.6, -13], l1: [0.3, 4.6, -13] },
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
