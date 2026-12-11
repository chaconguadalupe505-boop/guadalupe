// Tesoros Perdidos en 60 · La Flor de la Mar (tanda 60 n.º 4, lote 4)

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


// TESOROS PERDIDOS EN 60 · ESCENARIO: la Flor de la Mar (medidor de fases)
scene.fog = new THREE.Fog(0x5a7a8c, 65, 290);
FND.cielo(scene, { arriba: '#2e4a6e', medio: '#6e96b0', abajo: '#f2c98a', nubes: 26, semilla: 131 });
FND.capaLejana(scene, { tema: 'mar', color: 0x2e6a96, ancho: 380, alto: 58, y: 15, z: -98, semilla: 132 });
FND.suelo(scene, { color: 0x1e6a96, manchas: ['#2e8ab0', '#155a82', '#5ab0d8'], radio: 100, x: 0, z: -28, y: -0.15, rep: 13, semilla: 133 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(134);
for (let i = 0; i < 13; i++) racimoNube(entorno, entre(rngE,-48,48), entre(rngE,14,25), entre(rngE,-64,-36), entre(rngE,1.4,2.7), entre(rngE,0.9,2.0), true);
const espumas = [];
for (let i=0;i<30;i++){ const e=bola(entorno, entre(rngE,0.6,1.5), i%3?0x9fd8ee:0xffffff, entre(rngE,-26,26), 0.08, entre(rngE,-32,-5)); e.scale.set(1.9,0.18,0.75); e.userData.fase=rngE()*6.28; espumas.push(e); }
reg(t => { espumas.forEach(e=>{ e.position.y=0.08+Math.sin(t*1.9+e.userData.fase)*0.1; e.scale.x=1.9+Math.sin(t*1.4+e.userData.fase)*0.4; }); });
for (const [rx,rz,rr] of [[-11,-18,2.2],[11.5,-19,2.6],[-14,-12,1.5],[14,-11,1.7]]) { const p=FND.prop('roca',{r:rr,semilla:rx*2}); p.position.set(rx,0,rz); entorno.add(p); }
flujo(70, { x: 0, y0: 0, y1: 13, z: -14, rx: 14, rz: 7, color: 0xbfe3f2, r: 0.07, vel: 0.55, op: 0.5, semilla: 135, cae: true });
FND.particulas(scene, { n: 45, color: 0xffe9b0, size: 0.4, centro: [0,7,-15], dims: [38,13,22], vel: 0.45, opacidad: 0.45, semilla: 136 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#1c3444', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// LA FLOR DE LA MAR: carraca cargada de oro
const barco = new THREE.Group(); barco.position.set(0.6, 0, -14.5); scene.add(barco);
const velas = [];
{
  const casco = caja(barco, 9.2, 2.6, 3.6, 0x6e4a2e, 0, 1.7, 0);
  const proa = cono(barco, 1.8, 3.6, 0x7a5230, 5.6, 2.6, 0, 4); proa.rotation.z = -1.1; proa.scale.z = 0.95;
  caja(barco, 2.6, 3.4, 3.8, 0x7a5230, -4.6, 3.4, 0);
  caja(barco, 9.6, 0.4, 3.9, 0x4e3420, 0, 3.1, 0);
  caja(barco, 9.4, 0.5, 3.75, 0xc23a30, 0, 2.55, 0);
  for (let i=0;i<6;i++) plano(barco, 0.75, 0.75, 0xffd98a, -3.4+i*1.45, 1.85, 1.85);
  for (const [mx, mh] of [[2.6, 10.5], [-1.2, 12], [-4.4, 8.5]]) {
    cil(barco, 0.16, 0.24, mh, 0x4e3420, mx, 3+mh/2, 0, 10);
    for (const [vy, vw] of [[mh-1.6, 4.6], [mh-4.4, 5.4]]) { if (vy < 3.4) continue;
      caja(barco, vw, 0.18, 0.18, 0x4e3420, mx, 3+vy+1.15, 0);
      const vela = caja(barco, vw-0.3, 2.3, 0.1, 0xf7f1de, mx, 3+vy, 0.12); vela.userData.fase = mx+vy; velas.push(vela);
      const cruz1 = caja(barco, 0.55, 2.1, 0.14, 0xc23a30, mx, 3+vy, 0.2);
      const cruz2 = caja(barco, 1.7, 0.55, 0.14, 0xc23a30, mx, 3+vy, 0.2); }
  }
  const bandera = caja(barco, 2.0, 0.85, 0.08, 0x2e7a4d, -3.3, 11.9, 0); bandera.rotation.z = 0.1; velas.push(bandera);
  for (const [bx,bz] of [[3.6,1.1],[-2.8,-1.1],[1.2,-1.2]]){ cil(barco, 0.58, 0.66, 1.1, 0x9a7244, bx, 3.85, bz, 12); }
}
const BARCO_Y = [0,0,0,-0.25,-1.7,-3.4,-4.6,-3.2];
const BARCO_R = [0,0.02,0.03,0.17,0.34,0.42,0.5,0.38];
reg((t,b,k) => { const prevY=BARCO_Y[Math.max(0,b-1)], prevR=BARCO_R[Math.max(0,b-1)];
  barco.position.y = prevY+(BARCO_Y[b]-prevY)*popK(k,0,0.8)+Math.sin(t*1.6)*0.14;
  barco.rotation.z = prevR+(BARCO_R[b]-prevR)*popK(k,0,0.8)+Math.sin(t*1.25)*0.03;
  barco.rotation.x = Math.sin(t*1.0)*0.02;
  velas.forEach(v=>{ v.scale.x = 1+Math.sin(t*2.6+(v.userData.fase||0))*0.045; }); });
// capitán en una balsa/tabla (reacciona en cada beat)
const CFG = { piel: '#e8a878', iris: '#2e1c12', pelo: '#3a2a20', estiloPelo: 'marinero', sombrero: '#f7f1de', ropa: '#8a2e3a', acento: '#f2c53d', camisa: '#f7f1de', barba: '#3a2a20', brazos: 'palmas' };
const CARAS = ['sorpresa','normal','feliz','preocupada','sorpresa','preocupada','normal','feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-4.4, 0.35, -10.8); scene.add(persGrupo);
const balsa = new THREE.Group(); persGrupo.add(balsa);
for (let i=0;i<4;i++) caja(balsa, 3.4, 0.22, 0.62, i%2?0x8a6238:0x9a7244, 0, 0, -1.05+i*0.7);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0.15, 0, 1.05);
const CHARX = [-4.4,-4.4,-4.4,-4.4,-4.4,-4.4,-3.2,2.6];
reg((t,b) => { persGrupo.position.x = CHARX[b]; persGrupo.position.y = 0.35+Math.sin(t*1.9)*0.14;
  persGrupo.rotation.z = Math.sin(t*1.6)*0.07;
  animarChar(pers, TEX_P, t, b, 0.15+PIE*1.05+Math.abs(Math.sin(t*3.6))*0.09); });
const med = medidor(4.9, -14.8, ['MALACA','CARGADO','TORMENTA','HUNDIDO','PERDIDO'], 0xf2c53d);
const NIVEL = [0.5,0.62,0.85,1,0.72,0.45,0.22,0.12];
reg((t,b,k) => { const prev=NIVEL[Math.max(0,b-1)]; setMedidor(med, prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*6)*0.012); });
function cofre(padre, x, y, z, s, abierto=true) {
  const g = new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s); padre.add(g);
  caja(g, 2.2, 1.15, 1.5, 0x7a4a2e, 0, 0.58, 0);
  caja(g, 2.3, 0.24, 1.6, 0xf2c53d, 0, 1.2, 0);
  const tapa = caja(g, 2.2, 0.75, 1.5, 0x8a5a36, 0, 1.55, -0.55); tapa.rotation.x = abierto ? -0.95 : 0;
  if (abierto) for (let i=0;i<12;i++) bola(g, 0.24, i%3?0xffd23f:0xe8b64c, -0.85+(i%4)*0.57, 1.32+Math.floor(i/4)*0.22, -0.4+(i%3)*0.4);
  caja(g, 0.42, 0.55, 0.18, 0xf2c53d, 0, 0.95, 0.8);
  g.userData.fase = x*1.8; return g;
}
const cofresAnim = [];
crearBeats([
  g => { textoAt(g, '¡EL MÁS RICO!', 0.2, 12.4, 1, 9.6, '#ffd23f', 270);
    cofresAnim.push(cofre(g, -3.9, 0.3, 3.2, 1.15), cofre(g, 3.4, 0.3, 3.6, 0.95));
    etiqueta(g, 'FLOR DE LA MAR', 0.2, 9.6, 1.2, 7.0); },
  g => { textoAt(g, '1511', 0.2, 12.6, 1, 8.6, '#ffffff', 340);
    const mapa = caja(g, 5.6, 3.6, 0.16, 0xf2e3c2, -3.6, 5.4, 1.2); mapa.rotation.z = -0.06;
    const islaM = bola(g, 1.5, 0x8aaa55, -4.6, 5.9, 1.38); islaM.scale.set(1.35,0.8,0.25);
    const isla2 = bola(g, 1.1, 0x7a9a4d, -2.5, 4.6, 1.38); isla2.scale.set(1.2,0.75,0.25);
    textoAt(g, 'MALACA', -3.6, 8.0, 1.45, 4.4, '#7a4a2e', 230);
    let px=-5.6, py=3.9; for (const [nx,ny] of [[-4.4,4.5],[-3.4,5.3],[-2.6,6.3]]) { guia(g, px, py, 1.45, nx, ny, 1.45, 0xc23a30); px=nx; py=ny; }
    etiqueta(g, 'EL BOTÍN', 4.2, 6.2, 1.4, 5.2); },
  g => { textoAt(g, 'ORO Y PERLAS', 0.2, 12.4, 1, 9.6, '#ffd23f', 270);
    cofresAnim.push(cofre(g, -4.1, 0.3, 3.0, 1.25), cofre(g, 0.2, 0.3, 3.8, 1.05), cofre(g, 4.2, 0.3, 3.0, 0.9));
    g.userData.joyas = []; const rngJ = rngSemilla(141);
    for (let i=0;i<22;i++){ const j = bolaBasica(g, 0.16+rngJ()*0.13, [0xffffff,0xe88bb0,0x7fe7a0,0x7fe7ff,0xffd23f][i%5], entre(rngJ,-5.5,5.8), entre(rngJ,3.4,7.6), 2.2, 0.95); j.userData={y0:j.position.y,fase:rngJ()*6.28}; g.userData.joyas.push(j); } },
  g => { textoAt(g, '¡TORMENTA!', 0.2, 12.6, 1, 9.4, '#bfe3f2', 290);
    g.userData.olas = []; for (let i=0;i<5;i++){ const o = bola(g, 1.9, i%2?0x2e8ab0:0x5ab0d8, -5.4+i*2.7, 0.9+(i%2)*0.9, 3.4); o.scale.set(1.25,0.85,0.8); o.userData={y0:o.position.y,fase:i*1.4}; g.userData.olas.push(o);
      bola(g, 0.75, 0xffffff, -5.4+i*2.7, 2.15+(i%2)*0.9, 3.6).scale.set(1.2,0.55,0.7); }
    g.userData.rayo = []; let px=3.8, py=12.2; const grp=new THREE.Group(); g.add(grp);
    for (const [nx,ny] of [[4.5,10.2],[3.6,8.4],[4.6,6.6],[4.0,5.0]]) { guia(grp, px, py, 1.4, nx, ny, 1.4, 0xfff3a0); px=nx; py=ny; } g.userData.rayo.push(grp);
    etiqueta(g, '¡ARRECIFES!', -4.3, 6.8, 1.4, 5.8); },
  g => { textoAt(g, 'SE HUNDE', 0.2, 12.6, 1, 9.2, '#ff8a5c', 310);
    g.userData.burbujas = []; const rngB = rngSemilla(143);
    for (let i=0;i<30;i++){ const b = bolaBasica(g, 0.13+rngB()*0.14, 0xd8f2fb, entre(rngB,-4.5,5.5), entre(rngB,0.4,6.5), entre(rngB,1.5,3.5), 0.85); b.userData={off:rngB(),bx:b.position.x}; g.userData.burbujas.push(b); }
    etiqueta(g, 'EL CAPITÁN VIVE', -3.9, 8.6, 1.4, 7.0); },
  g => { textoAt(g, 'SOLO PEDAZOS', 0.2, 12.4, 1, 9.6, '#ffffff', 270);
    g.userData.tablones = []; for (let i=0;i<6;i++){ const tb = caja(g, 2.6-(i%3)*0.5, 0.24, 0.75, i%2?0x8a6238:0x6e4a2e, -5+i*2.05, 0.55+(i%2)*0.4, 3.2+(i%3)*0.7); tb.rotation.y = i*0.55; tb.userData={y0:tb.position.y,fase:i*1.3}; g.userData.tablones.push(tb); }
    const mastilRoto = cil(g, 0.15, 0.2, 5.2, 0x4e3420, 3.9, 2.6, 2.4, 9); mastilRoto.rotation.z = 0.55;
    etiqueta(g, 'BAJO LA ARENA', -3.9, 7.4, 1.4, 6.6); },
  g => { textoAt(g, '500 AÑOS', 0.2, 12.6, 1, 9.4, '#ffd23f', 320); textoAt(g, 'SIN ENCONTRARLO', 0.2, 10.2, 1, 9.4, '#ffffff', 220);
    const brujula = new THREE.Group(); brujula.position.set(4.3, 5.6, 2.0); g.add(brujula); g.userData.brujula = brujula;
    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.65, 0.22, 10, 36), TOON(0xe8b64c)); brujula.add(aro);
    cil(brujula, 1.6, 1.6, 0.16, 0xf7f1de, 0, 0, -0.08, 28).rotation.x = Math.PI/2;
    g.userData.aguja = caja(brujula, 0.22, 2.7, 0.14, 0xd2483d, 0, 0, 0.18);
    bola(brujula, 0.3, 0x37424e, 0, 0, 0.26);
    cofresAnim.push(cofre(g, -4.2, 0.3, 3.2, 1.0, false)); },
  g => { textoAt(g, '¿Y EL GALEÓN?', 0.2, 12.4, 1, 9.6, '#7fe7a0', 270);
    g.userData.esmeraldas = []; const rngE2 = rngSemilla(147);
    for (let i=0;i<14;i++){ const e = cono(g, 0.42, 1.15, i%2?0x2ec46a:0x57d95a, entre(rngE2,-5.5,5.8), entre(rngE2,3.2,7.8), 2.2, 6); e.rotation.set(rngE2()*3,rngE2()*3,rngE2()*3); e.userData={y0:e.position.y,fase:rngE2()*6.28}; g.userData.esmeraldas.push(e); }
    etiqueta(g, 'DE ESMERALDAS', 0.2, 9.8, 1.4, 7.0); },
], [[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14]]);
reg((t,b) => { const g = beatGrupos[b];
  cofresAnim.forEach(c=>{ if (c.parent===g) { c.position.y = 0.3+Math.abs(Math.sin(t*2.4+c.userData.fase))*0.16; c.rotation.z = Math.sin(t*1.9+c.userData.fase)*0.05; } });
  if (g.userData.joyas) g.userData.joyas.forEach(j=>{ j.position.y=j.userData.y0+Math.sin(t*2.4+j.userData.fase)*0.3; });
  if (g.userData.olas) g.userData.olas.forEach(o=>{ o.position.y=o.userData.y0+Math.sin(t*2.8+o.userData.fase)*0.42; o.rotation.z=Math.sin(t*2.2+o.userData.fase)*0.1; });
  if (g.userData.rayo) g.userData.rayo.forEach(r=>{ r.visible = Math.sin(t*8) > -0.3; });
  if (g.userData.burbujas) g.userData.burbujas.forEach(bb=>{ const fr=(t*0.42+bb.userData.off)%1; bb.position.y=0.4+fr*6.2; bb.position.x=bb.userData.bx+Math.sin(t*2.2+bb.userData.off*9)*0.25; });
  if (g.userData.tablones) g.userData.tablones.forEach(tb=>{ tb.position.y=tb.userData.y0+Math.sin(t*2.0+tb.userData.fase)*0.18; tb.rotation.z=Math.sin(t*1.7+tb.userData.fase)*0.09; });
  if (g.userData.brujula) g.userData.brujula.rotation.z = Math.sin(t*1.1)*0.1;
  if (g.userData.aguja) g.userData.aguja.rotation.z = Math.sin(t*2.3)*1.15;
  if (g.userData.esmeraldas) g.userData.esmeraldas.forEach(e=>{ e.position.y=e.userData.y0+Math.sin(t*2.2+e.userData.fase)*0.32; e.rotation.y+=0.012; });
});

const PLANOS = [
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.6, -14], l1: [0.4, 3.6, -14] },
  { p0: [2.6, 5.4, 0], p1: [2.2, 5, -2], l0: [-0.3, 4.2, -14], l1: [-0.3, 4.2, -14] },
  { p0: [-3.4, 3.8, -4], p1: [-3, 3.5, -6], l0: [-0.7, 2.8, -14], l1: [-0.7, 2.8, -14] },
  { p0: [0.4, 5.8, 4], p1: [0.4, 5.3, 1], l0: [0.2, 3.8, -14], l1: [0.2, 3.8, -14] },
  { p0: [-2.8, 4.8, -2], p1: [-2.4, 4.5, -4], l0: [-0.9, 3.4, -14], l1: [-0.9, 3.4, -14] },
  { p0: [2.8, 4.6, -3], p1: [2.4, 4.3, -5], l0: [-1.0, 3.4, -14], l1: [-1.0, 3.4, -14] },
  { p0: [0, 7.0, 6], p1: [0, 6.5, 3], l0: [0.2, 4.4, -14], l1: [0.2, 4.4, -14] },
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.6, -14], l1: [0.4, 3.6, -14] },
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
