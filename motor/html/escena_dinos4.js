// Dinosaurios en 60 · Los pájaros son dinosaurios con plumas (tanda 60 n.º 4, lote 4)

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


// DINOSAURIOS EN 60 · SISTEMA: los pájaros son dinosaurios con plumas
scene.fog = new THREE.Fog(0xd8ecd8, 85, 320);
FND.cielo(scene, { arriba: '#3d8ad9', medio: '#8fd0f2', abajo: '#fff0c0', nubes: 18, semilla: 101 });
FND.capaLejana(scene, { tema: 'bosque', color: 0x3f7a44, ancho: 380, alto: 58, y: 15, z: -98, semilla: 102 });
FND.suelo(scene, { color: 0x5d9a4d, manchas: ['#4e8a3e', '#6eaa55', '#8ac96a'], radio: 100, x: 0, z: -30, y: -0.05, rep: 13, semilla: 103 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(104);
bola(entorno, 3.4, 0xffd23f, 26, 22, -58);
for (let i = 0; i < 11; i++) racimoNube(entorno, entre(rngE,-48,48), entre(rngE,15,26), entre(rngE,-64,-38), entre(rngE,1.1,2.3), entre(rngE,0.5,1.3));
for (const [ax,az,ah] of [[-12,-22,9],[12,-23,10],[-16,-16,7],[16,-15,7.5],[-8,-27,11],[8.5,-28,10]]) { const a=FND.prop('arbol',{h:ah,semilla:ax*2,hojas:['#3f7a34','#4e8f3a','#5da244']}); a.position.set(ax,0,az); entorno.add(a); }
for (let i=0;i<12;i++){ const p=FND.prop(i%3?'arbusto':'flor', i%3?{r:entre(rngE,0.8,1.5),hojas:['#3f7a34','#5da244']}:{color:[0xe88bb0,0xf2a03d,0xffffff][i%3]}); p.position.set(entre(rngE,-16,16),0,entre(rngE,-20,-9)); entorno.add(p); }
const fuente = new THREE.Group(); fuente.position.set(-8.5,0,-12.5); entorno.add(fuente);
cil(fuente, 2.6, 2.9, 0.8, 0x9fc6e8, 0, 0.4, 0, 22); cil(fuente, 0.32, 0.45, 2.2, 0x8a939c, 0, 1.5, 0, 12);
cil(fuente, 1.25, 0.7, 0.5, 0xbfe3f2, 0, 2.8, 0, 18);
FND.pasto(scene, { n: 220, cx: 0, cz: -16, rx: 26, rz: 15, colores: [0x4e8a3e,0x5d9a4d,0x6eaa55], semilla: 105 });
FND.particulas(scene, { n: 60, color: 0xfff2b0, size: 0.4, centro: [0,7,-16], dims: [40,13,22], vel: 0.35, opacidad: 0.5, semilla: 106 });
FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a2e', x: 0, y: 9, z: 8, ancho: 38, alto: 32, semilla: 6 });
// DINO EMPLUMADO protagonista + paloma
function ave(padre, x, y, z, s, col, panza) {
  const g = new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s); padre.add(g);
  const cu = bola(g, 1, col, 0, 0, 0); cu.scale.set(1.35, 0.95, 0.85);
  if (panza) { const p = bola(g, 0.85, panza, 0.25, -0.32, 0); p.scale.set(1.1, 0.7, 0.72); }
  bola(g, 0.62, col, 1.25, 0.62, 0);
  const pico = cono(g, 0.2, 0.65, 0xf2762e, 1.95, 0.55, 0, 10); pico.rotation.z = -Math.PI/2;
  bola(g, 0.13, 0x14181c, 1.5, 0.82, 0.48); bola(g, 0.13, 0x14181c, 1.5, 0.82, -0.48);
  bolaBasica(g, 0.045, 0xffffff, 1.56, 0.9, 0.58);
  const cola = caja(g, 1.5, 0.16, 0.85, col, -1.65, 0.28, 0); cola.rotation.z = 0.32;
  g.userData.alas = [];
  for (const sz of [-1,1]) { const ala = caja(g, 1.7, 0.13, 1.05, col, -0.15, 0.42, sz*0.85); ala.rotation.x = sz*0.25; g.userData.alas.push(ala); }
  for (const sz of [-1,1]) { cil(g, 0.09, 0.09, 0.85, 0xe86a4a, 0.25, -1.15, sz*0.35, 7);
    for (let d=0;d<3;d++){ const dedo = cil(g, 0.055, 0.055, 0.55, 0xe86a4a, 0.5, -1.58, sz*0.35+(d-1)*0.22, 6); dedo.rotation.z = Math.PI/2; dedo.rotation.y = (d-1)*0.5; } }
  return g;
}
const dino = new THREE.Group(); dino.position.set(0.4, 0, -16); scene.add(dino);
const plumasDino = [];
{
  const cu = bola(dino, 2.1, 0x8a6ad9, 0, 3.1, 0); cu.scale.set(1.45, 1.0, 0.92);
  const panza = bola(dino, 1.75, 0xd8c8f2, 0.5, 2.55, 0); panza.scale.set(1.25, 0.82, 0.8);
  bola(dino, 1.05, 0x8a6ad9, 3.15, 4.6, 0);
  const hocico = bola(dino, 0.72, 0xa88ae0, 4.05, 4.3, 0); hocico.scale.set(1.15, 0.72, 0.8);
  for (let i=0;i<5;i++){ const diente = cono(dino, 0.11, 0.34, 0xffffff, 3.6+i*0.3, 3.85, 0.42, 6); diente.rotation.z = Math.PI; }
  bola(dino, 0.24, 0x14181c, 3.5, 5.05, 0.82); bolaBasica(dino, 0.08, 0xffffff, 3.58, 5.16, 1.02);
  const cola = cono(dino, 1.05, 5.2, 0x7a5ac9, -4.4, 3.5, 0, 14); cola.rotation.z = Math.PI/2 - 0.22;
  for (let i=0;i<16;i++){ const a = i/16*Math.PI*2; const pl = cono(dino, 0.34, 1.7, [0xe2483d,0xf2a03d,0xf2c53d,0x2ec4b6,0x3d7bd9][i%5], -0.6+Math.cos(a)*2.3, 4.35+Math.sin(a)*0.75, Math.sin(a)*1.25, 8);
    pl.rotation.z = -0.7+Math.cos(a)*0.5; pl.rotation.x = Math.sin(a)*0.6; pl.userData.fase = i*0.8; plumasDino.push(pl); }
  for (const sz of [-1,1]) { const brazo = caja(dino, 2.1, 0.16, 1.15, 0x6a4ab9, 1.5, 3.7, sz*1.85); brazo.rotation.x = sz*0.3; plumasDino.push(brazo);
    cil(dino, 0.34, 0.44, 2.5, 0x7a5ac9, -0.5, 1.25, sz*0.85, 10);
    for (let d=0;d<3;d++){ const dedo = cil(dino, 0.11, 0.11, 0.95, 0xe86a4a, 0.15, 0.1, sz*0.85+(d-1)*0.4, 7); dedo.rotation.z = Math.PI/2; dedo.rotation.y = (d-1)*0.45; } }
}
reg(t => { dino.position.y = Math.abs(Math.sin(t*2.6))*0.22; dino.rotation.z = Math.sin(t*1.9)*0.03; dino.rotation.y = Math.sin(t*0.7)*0.14;
  plumasDino.forEach(p => { p.rotation.z += Math.sin(t*3.2+(p.userData.fase||0))*0.0016; }); });
const paloma = ave(scene, 5.6, 5.4, -13, 0.95, 0x9aa8b8, 0xe8eef4);
reg(t => { const a = t*0.5; paloma.position.set(5.2+Math.cos(a)*2.2, 5.6+Math.sin(t*1.8)*0.55, -13+Math.sin(a)*1.6); paloma.rotation.y = -a-0.4;
  paloma.userData.alas.forEach((ala,j)=>{ ala.rotation.x = (j?1:-1)*(0.25+Math.sin(t*11)*0.55); }); });
presentador({ piel: '#f6c89f', iris: '#3f7a3a', pelo: '#b5502f', estiloPelo: 'sombreroAncho', sombrero: '#8a6a44', ropa: '#5a7a3a', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' },
  ['sorpresa','normal','feliz','sorpresa','normal','feliz','sorpresa','feliz']);
flechaArco(0.4, 6.2, -12.4, 7.6, 2.6, 1.5, 2, 0.1, 0x2ec4b6);
flechaArco(0.4, 6.2, -12.4, 7.6, 1.2, 0.2, 3, 0.4, 0xf2a03d);
flechaArco(0.4, 6.2, -12.4, 7.6, -0.1, -1.2, 5, 0.7, 0xe2483d);
flechaArco(0.4, 6.2, -12.4, 7.6, -1.5, -2.6, 6, 0.25, 0x8a6ad9);
crearBeats([
  g => { textoAt(g, '¡ES UN\nDINOSAURIO!', 0.4, 14.6, 1, 9.6, '#ffd23f', 250); etiqueta(g, 'LA PALOMA', 4.7, 8.6, 2.0, 5.6); guia(g, 4.2, 8.7, 2.0, 3.2, 6.6, 2.0); },
  g => { textoAt(g, 'PARIENTE DEL\nT. REX', 0.4, 14.6, 1, 9.4, '#ffffff', 250);
    const rex = new THREE.Group(); rex.position.set(-4.9, 0.4, 1.6); rex.scale.setScalar(0.92); g.add(rex); g.userData.rex = rex;
    const cu = bola(rex, 1.9, 0x5a7a4a, 0, 3.4, 0); cu.scale.set(1.5, 1.05, 0.9);
    bola(rex, 1.15, 0x5a7a4a, 3.2, 5.0, 0); const hoc = caja(rex, 1.9, 0.95, 1.15, 0x6e8a55, 4.3, 4.75, 0);
    for (let i=0;i<6;i++){ const d = cono(rex, 0.13, 0.42, 0xffffff, 3.7+i*0.32, 4.15, 0.45, 6); d.rotation.z = Math.PI; }
    bola(rex, 0.2, 0x14181c, 3.55, 5.45, 0.85);
    const cola = cono(rex, 1.0, 5.4, 0x4e6e3e, -4.5, 3.7, 0, 12); cola.rotation.z = Math.PI/2-0.18;
    for (const sz of [-1,1]) cil(rex, 0.42, 0.55, 2.9, 0x5a7a4a, -0.6, 1.45, sz*0.9, 10);
    etiqueta(g, 'YA CON PLUMAS', 4.4, 3.2, 2.0, 6.4); },
  g => { textoAt(g, 'PRIMERO:\nABRIGO Y LUJO', 0.4, 14.6, 1, 9.6, '#7fe7ff', 240);
    g.userData.plumas = []; for (let i=0;i<7;i++){ const pl = cono(g, 0.62, 3.6, [0xe2483d,0xf2a03d,0xf2c53d,0x57d95a,0x2ec4b6,0x3d7bd9,0x8a6ad9][i], -4.8+i*1.6, 6.4, 1.6, 10);
      pl.scale.z = 0.32; pl.rotation.z = -0.5+i*0.17; pl.userData={y0:6.4,fase:i*0.9}; g.userData.plumas.push(pl);
      cil(g, 0.07, 0.07, 2.6, 0xf7f1de, -4.8+i*1.6+Math.sin(-0.5+i*0.17)*1.1, 5.2, 1.65, 6).rotation.z = -0.5+i*0.17; } },
  g => { textoAt(g, 'ARQUEÓPTERIX', 0.4, 15.0, 1, 9.8, '#ffd23f', 250); textoAt(g, '150 MILLONES DE AÑOS', 0.4, 12.7, 1, 9.6, '#ffffff', 200);
    const arq = ave(g, 0.6, 6.8, 1.8, 1.9, 0x6e8a9e, 0xd8e4ee); g.userData.arq = arq;
    const colaL = caja(arq, 2.6, 0.14, 0.7, 0x5a7a8e, -2.4, 0.15, 0); colaL.rotation.z = 0.12;
    for (let i=0;i<4;i++){ const d = cono(arq, 0.09, 0.3, 0xffffff, 1.75+i*0.22, 0.28, 0.3, 6); d.rotation.z = Math.PI; }
    etiqueta(g, 'DIENTES Y GARRAS', -4.0, 3.4, 1.8, 7.0); },
  g => { textoAt(g, 'HUESOS\nHUECOS', 0.4, 14.6, 1, 9.2, '#ffffff', 270);
    const hueso = new THREE.Group(); hueso.position.set(0.6, 6.6, 1.8); hueso.rotation.z = 0.5; g.add(hueso); g.userData.hueso = hueso;
    cil(hueso, 0.52, 0.52, 5.6, 0xf7f1de, 0, 0, 0, 16).rotation.z = Math.PI/2;
    for (const sx of [-1,1]) for (const sy of [-1,1]) bola(hueso, 0.78, 0xf7f1de, sx*2.85, sy*0.5, 0);
    const corte = cil(hueso, 0.54, 0.54, 0.3, 0xd8cdb4, 0.9, 0, 0.45, 16); corte.rotation.x = Math.PI/2;
    etiqueta(g, '3 DEDOS + HORQUILLA', 0.4, 3.2, 1.8, 7.8); },
  g => { textoAt(g, 'EMPOLLAN\nCOMO ELLOS', 0.4, 14.6, 1, 9.4, '#7fe7a0', 250);
    const nido = new THREE.Group(); nido.position.set(0.6, 1.2, 2.6); g.add(nido);
    const baseN = cil(nido, 3.3, 2.2, 1.3, 0x8a6a44, 0, 0.65, 0, 20);
    for (let i=0;i<14;i++){ const a=i/14*Math.PI*2; const rama = cil(nido, 0.09, 0.12, 2.2, 0x6e5232, Math.cos(a)*2.9, 1.35, Math.sin(a)*1.9, 6); rama.rotation.z = Math.cos(a)*1.1; rama.rotation.x = -Math.sin(a)*1.1; }
    g.userData.huevos = []; for (const [hx,hz] of [[-1.3,0.4],[0,0.9],[1.3,0.4],[-0.65,-0.7],[0.7,-0.7]]) { const h = bola(nido, 0.82, 0xf7ead2, hx, 1.75, hz); h.scale.y = 1.22; h.userData.fase = hx*2; g.userData.huevos.push(h); }
    const madre = ave(g, 0.6, 5.6, 2.2, 1.7, 0xe88bb0, 0xfff3f8); g.userData.madre = madre; },
  g => { textoAt(g, '11 000\nESPECIES', 0.4, 14.6, 1, 9.4, '#ffd23f', 280);
    g.userData.bandada = []; const rngB = rngSemilla(111);
    for (let i=0;i<11;i++){ const a = ave(g, entre(rngB,-6.5,6.5), entre(rngB,5.5,10.5), entre(rngB,0.5,2.6), entre(rngB,0.55,0.95), [0xe2483d,0x3d7bd9,0xf2c53d,0x2ec4b6,0xe77fb1,0x57d95a][i%6], 0xf7f1de);
      a.userData.vuelo = { bx: a.position.x, y0: a.position.y, fase: rngB()*6.28 }; g.userData.bandada.push(a); } },
  g => { textoAt(g, '¿PLUMAS DE\nARCOÍRIS?', 0.4, 14.6, 1, 9.4, '#ff8ad8', 250);
    g.userData.plumas = []; for (let i=0;i<9;i++){ const pl = cono(g, 0.7, 4.4, [0xe2483d,0xf2762e,0xf2c53d,0x57d95a,0x2ec4b6,0x3d7bd9,0x8a6ad9,0xe77fb1,0xffd23f][i], -5.6+i*1.45, 6.2, 1.4, 10);
      pl.scale.z = 0.3; pl.rotation.z = -0.65+i*0.16; pl.userData={y0:6.2,fase:i*0.8}; g.userData.plumas.push(pl); }
    etiqueta(g, 'APRENDIÓ A VOLAR', 4.3, 2.8, 2.2, 6.8); },
], [[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16],[0,0,-16]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.rex) { g.userData.rex.position.y = 0.4+Math.abs(Math.sin(t*2.2))*0.16; g.userData.rex.rotation.z = Math.sin(t*1.8)*0.03; }
  if (g.userData.plumas) g.userData.plumas.forEach(p=>{ p.position.y = p.userData.y0+Math.sin(t*2.0+p.userData.fase)*0.3; p.rotation.y = Math.sin(t*1.5+p.userData.fase)*0.3; });
  if (g.userData.arq) { g.userData.arq.position.y = 6.8+Math.sin(t*1.9)*0.45; g.userData.arq.userData.alas.forEach((ala,j)=>{ ala.rotation.x=(j?1:-1)*(0.25+Math.sin(t*7)*0.5); }); }
  if (g.userData.hueso) g.userData.hueso.rotation.y = Math.sin(t*1.2)*0.4;
  if (g.userData.huevos) g.userData.huevos.forEach(h=>{ h.rotation.z = Math.sin(t*2.6+h.userData.fase)*0.09; });
  if (g.userData.madre) { g.userData.madre.position.y = 5.6+Math.sin(t*2.4)*0.22; g.userData.madre.userData.alas.forEach((ala,j)=>{ ala.rotation.x=(j?1:-1)*(0.5+Math.sin(t*3.2)*0.25); }); }
  if (g.userData.bandada) g.userData.bandada.forEach(a=>{ const v=a.userData.vuelo; a.position.x = v.bx+Math.sin(t*0.9+v.fase)*1.1; a.position.y = v.y0+Math.sin(t*2.1+v.fase)*0.4; a.rotation.y = Math.sin(t*0.9+v.fase)*0.5; a.userData.alas.forEach((ala,j)=>{ ala.rotation.x=(j?1:-1)*(0.25+Math.sin(t*10+v.fase*3)*0.55); }); });
});

const PLANOS = [
  { p0: [2, 8.5, 12], p1: [0, 8, 10], l0: [0, 5.2, -16], l1: [0, 5.2, -16] },
  { p0: [-5, 7.5, 10], p1: [-6, 7, 8], l0: [-2, 5, -16], l1: [-2, 5, -16] },
  { p0: [4, 6.5, 9], p1: [5, 6, 7], l0: [1, 5.2, -16], l1: [1, 5.2, -16] },
  { p0: [0, 9.5, 9], p1: [0, 9, 6.5], l0: [0, 6.6, -16], l1: [0, 6.6, -16] },
  { p0: [-4.5, 5.5, 9], p1: [-3.5, 5.2, 6.5], l0: [0, 4.4, -16], l1: [0, 4.4, -16] },
  { p0: [4.5, 7, 7], p1: [3.8, 6.6, 4.5], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
  { p0: [-3, 6, 10], p1: [-2, 5.6, 7.5], l0: [0, 4.8, -16], l1: [0, 4.8, -16] },
  { p0: [0, 10.5, 22], p1: [0, 10, 19], l0: [0, 5.4, -16], l1: [0, 5.4, -16] },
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
