// Crimen Real 60 · El día que robaron la Mona Lisa (tanda 60 n.º 4, lote 4)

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


// CRIMEN REAL 60 · ESCENARIO: el robo de la Mona Lisa (medidor de fases)
scene.fog = new THREE.Fog(0x4a4238, 60, 260);
FND.cielo(scene, { arriba: '#3a342c', medio: '#6e6252', abajo: '#d8c8a8', nubes: 8, semilla: 151 });
// pared del museo con paneles + suelo de mármol a cuadros
const pared = new THREE.Group(); pared.position.set(0, 0, -21); scene.add(pared);
caja(pared, 46, 24, 1.2, 0xcbb894, 0, 10, 0);
for (let i=0;i<7;i++){ caja(pared, 5.2, 15, 0.35, i%2?0xbfae86:0xd8c8a4, -18+i*6, 8.6, 0.75); caja(pared, 5.5, 0.5, 0.45, 0x8a7a5a, -18+i*6, 16.3, 0.8); }
caja(pared, 46, 1.1, 1.5, 0x8a7a5a, 0, 18.6, 0.2);
for (const cx of [-15,-9,9,15]){ cil(pared, 0.85, 1.0, 17, 0xe8dcc0, cx, 8.5, 2.2, 16); caja(pared, 2.2, 0.8, 2.2, 0xcbb894, cx, 17.3, 2.2); caja(pared, 2.2, 0.8, 2.2, 0xcbb894, cx, 0.4, 2.2); }
const sueloM = new THREE.Group(); scene.add(sueloM);
for (let ix=0;ix<12;ix++) for (let iz=0;iz<8;iz++) caja(sueloM, 3.4, 0.14, 3.4, (ix+iz)%2?0xe8dcc8:0x9a8a76, -18.7+ix*3.4, 0.02, -19+iz*3.4);
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(152);
function cuadroMuseo(padre, x, y, z, s, colLienzo, colMarco=0xc9962e) {
  const g = new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s); padre.add(g);
  caja(g, 3.0, 4.0, 0.28, colMarco, 0, 0, 0);
  caja(g, 2.55, 3.55, 0.34, colLienzo, 0, 0, 0.05);
  return g;
}
cuadroMuseo(entorno, -12.2, 8.6, -19.6, 1.25, 0x5a7a8c);
cuadroMuseo(entorno, 12.2, 8.6, -19.6, 1.25, 0x8c5a6e);
cuadroMuseo(entorno, -12.2, 3.6, -19.6, 0.85, 0x6e8a5a);
cuadroMuseo(entorno, 12.2, 3.6, -19.6, 0.85, 0x7a6a9e);
for (const [fx,fz] of [[-7.5,-10],[7.5,-10]]) { const f=FND.prop('farol',{h:3.6}); f.position.set(fx,0,fz); entorno.add(f); }
for (const [px,pz] of [[-6,-16.5],[6,-16.5],[-6,-11],[6,-11]]) { cil(entorno, 0.14, 0.2, 1.5, 0xc9962e, px, 0.75, pz, 10); bola(entorno, 0.26, 0xe8b64c, px, 1.62, pz); }
for (const sx of [-1,1]) { const cuerda = cil(entorno, 0.09, 0.09, 5.4, 0xa83246, sx*6, 1.35, -13.75, 8); cuerda.rotation.x = Math.PI/2; }
const cuerdaF = cil(entorno, 0.09, 0.09, 12, 0xa83246, 0, 1.35, -11, 8); cuerdaF.rotation.z = Math.PI/2;
FND.particulas(scene, { n: 45, color: 0xffe9b0, size: 0.38, centro: [0,7,-15], dims: [34,13,20], vel: 0.28, opacidad: 0.45, semilla: 153 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#33291e', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// LA MONA LISA (cuadro protagonista, se mueve según el beat)
function monaLisa(padre, s=1) {
  const g = new THREE.Group(); g.scale.setScalar(s); padre.add(g);
  caja(g, 3.3, 4.4, 0.3, 0xc9962e, 0, 0, 0);
  caja(g, 2.85, 3.95, 0.36, 0x7a8a6e, 0, 0, 0.05);
  const fondoP = bola(g, 1.15, 0x9ab08a, -0.7, 1.15, 0.28); fondoP.scale.set(1.15,1.3,0.22);
  const pelo = bola(g, 0.92, 0x4a3220, 0, 0.95, 0.34); pelo.scale.set(0.95,1.45,0.4);
  bola(g, 0.68, 0xf2c9a0, 0, 1.25, 0.52).scale.set(0.88,1.12,0.55);
  bola(g, 0.09, 0x2e1c12, -0.26, 1.42, 1.02); bola(g, 0.09, 0x2e1c12, 0.26, 1.42, 1.02);
  const sonrisa = caja(g, 0.52, 0.09, 0.08, 0xa85a4a, 0, 0.92, 1.06); sonrisa.rotation.z = 0.08;
  const vestido = cono(g, 1.05, 2.3, 0x4a5a3a, 0, -0.85, 0.4, 16); vestido.scale.z = 0.42;
  bola(g, 0.3, 0xf2c9a0, -0.42, -1.25, 0.85); bola(g, 0.3, 0xf2c9a0, 0.42, -1.32, 0.85);
  return g;
}
const mona = monaLisa(scene, 1.28); mona.position.set(0.4, 6.4, -19.4);
const MONA_POS = [[0.4,6.4,-19.4],[0.4,6.4,-19.4],[0.4,6.4,-19.4],[-1.2,3.1,-13.2],[-4.6,3.4,-15.5],[3.9,4.6,-14.5],[0.4,6.4,-19.4],[0.4,6.4,-19.4]];
reg((t,b,k) => { const p0=MONA_POS[Math.max(0,b-1)], p1=MONA_POS[b], f=popK(k,0,0.65);
  mona.position.set(p0[0]+(p1[0]-p0[0])*f, p0[1]+(p1[1]-p0[1])*f+Math.sin(t*1.7)*0.05, p0[2]+(p1[2]-p0[2])*f);
  mona.rotation.z = b===0 ? Math.sin(t*2.2)*0.06-0.1 : Math.sin(t*1.4)*0.025;
  mona.visible = b !== 6; });
// el ladrón de bata blanca, en escena y reaccionando
const CFG = { piel: '#e8a878', iris: '#2e1c12', pelo: '#20202a', estiloPelo: 'fedora', sombrero: '#37424e', ropa: '#f2efe8', acento: '#8a2e3a', camisa: '#f7f1de', bigote: '#20202a', brazos: 'palmas' };
const CARAS = ['normal','normal','preocupada','sorpresa','normal','sorpresa','feliz','normal'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-3.4, 0, -13.6); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.12);
FND.sombra(scene, { x: -3.4, z: -13, r: 1.9, op: 0.32 });
const CHARX = [-3.4,-3.4,3.6,-3.4,-4.6,2.2,-3.4,2.8];
reg((t,b) => { persGrupo.position.x = CHARX[b] + Math.sin(t*1.5)*0.14;
  persGrupo.rotation.z = Math.sin(t*1.8)*0.035;
  animarChar(pers, TEX_P, t, b, PIE*1.12+Math.abs(Math.sin(t*3.8))*0.08); });
const med = medidor(5.1, -15.2, ['LUNES','ARMARIO','SALE','ESCONDIDA','VENDIDA'], 0xa83246);
const NIVEL = [0.45,0.55,0.7,0.92,0.6,1,0.35,0.2];
reg((t,b,k) => { const prev=NIVEL[Math.max(0,b-1)]; setMedidor(med, prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*6)*0.012); });
crearBeats([
  g => { textoAt(g, '¡ROBADA!', 0.2, 12.8, 1, 9.2, '#ffd23f', 330);
    const lupa = new THREE.Group(); lupa.position.set(4.5, 7.6, 1.6); lupa.rotation.z = -0.5; g.add(lupa); g.userData.lupa = lupa;
    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.17, 10, 36), TOON(0xc9962e)); lupa.add(aro);
    const cristal = cil(lupa, 1.3, 1.3, 0.08, 0xbfe9f7, 0, 0, 0, 28); cristal.rotation.x = Math.PI/2; cristal.material.transparent = true; cristal.material.opacity = 0.4;
    cil(lupa, 0.17, 0.2, 2.2, 0x6e4a2e, 0, -2.3, 0, 10);
    etiqueta(g, 'NADIE LO NOTÓ', -4.1, 8.8, 1.4, 6.6); },
  g => { textoAt(g, '1911 · LUNES', 0.2, 12.8, 1, 9.6, '#ffffff', 270);
    const puerta = FND.prop('puerta', {}); puerta.scale.setScalar(1.55); puerta.position.set(4.3, 0, 0.6); g.add(puerta);
    const cart = FND.prop('cartel', { texto: 'CERRADO', semilla: 55, ancho: 5.2, alto: 1.5, h: 2.4 }); cart.scale.setScalar(0.85); cart.position.set(-4.2, 0, 2.2); g.add(cart);
    etiqueta(g, 'MUSEO DEL LOUVRE', 0.2, 10.2, 1.2, 7.6); },
  g => { textoAt(g, 'EL ARMARIO', 0.2, 12.8, 1, 9.4, '#ffd23f', 290);
    const arm = new THREE.Group(); arm.position.set(3.7, 0, 0.8); g.add(arm);
    caja(arm, 2.6, 5.6, 1.6, 0x7a8a96, 0, 2.8, 0);
    const puertaA = caja(arm, 2.3, 5.2, 0.18, 0x9fb2c4, -1.05, 2.8, 0.95); puertaA.rotation.y = -0.85; g.userData.puertaA = puertaA;
    for (let i=0;i<3;i++){ const escoba = cil(arm, 0.07, 0.07, 3.6, 0x9a7244, -0.7+i*0.7, 2.2, 0.55, 7); escoba.rotation.z = 0.14-i*0.1;
      const cerdas = cono(arm, 0.42, 1.15, 0xd8b86a, -0.95+i*0.72, 0.6, 0.55, 10); cerdas.rotation.z = Math.PI+0.12; }
    const cubo = FND.prop('cubo', { color: 0x3d7bd9 }); cubo.position.set(-1.9, 0, 1.6); arm.add(cubo);
    etiqueta(g, 'TODA LA NOCHE', -3.9, 8.6, 1.4, 6.8); },
  g => { textoAt(g, 'BAJO LA BATA', 0.2, 12.8, 1, 9.6, '#ffffff', 280);
    g.userData.huellas = []; for (let i=0;i<7;i++){ const h = bola(g, 0.34, 0x6e5a44, -4.6+i*1.45, 0.16, 3.4+(i%2)*0.85); h.scale.set(1.5,0.22,0.8); h.rotation.y = 0.3; h.userData.fase=i*0.9; g.userData.huellas.push(h); }
    etiqueta(g, '¡Y SALIÓ!', 4.3, 8.4, 1.4, 5.2); },
  g => { textoAt(g, '2 AÑOS EN PARÍS', 0.2, 12.8, 1, 9.8, '#7fe7ff', 260);
    const torre = new THREE.Group(); torre.position.set(4.4, 0, -0.6); g.add(torre);
    for (const [lx,lz] of [[-1.5,0],[1.5,0]]){ const pata = caja(torre, 0.5, 7.6, 0.5, 0x6e5a6e, lx*0.62, 3.8, lz); pata.rotation.z = lx>0?0.2:-0.2; }
    caja(torre, 3.3, 0.42, 0.9, 0x5a4a5e, 0, 3.1, 0); caja(torre, 2.1, 0.4, 0.8, 0x5a4a5e, 0, 5.9, 0);
    const punta = cono(torre, 0.95, 3.4, 0x6e5a6e, 0, 8.6, 0, 4); punta.rotation.y = Math.PI/4;
    bolaBasica(torre, 0.2, 0xffd23f, 0, 10.5, 0);
    const depto = new THREE.Group(); depto.position.set(-4.7, 0, 0.4); g.add(depto);
    caja(depto, 3.6, 5.2, 2.6, 0xd8c8a8, 0, 2.6, 0);
    const techoD = cono(depto, 2.9, 1.5, 0x5a6a7a, 0, 5.95, 0, 4); techoD.rotation.y = Math.PI/4; techoD.scale.z = 0.75;
    for (let i=0;i<6;i++) plano(depto, 0.72, 0.95, i===4?0xffd23f:0x9fc6e8, -1.1+(i%3)*1.1, 1.6+Math.floor(i/3)*2.1, 1.34);
    etiqueta(g, 'A PASOS DEL MUSEO', -3.6, 8.8, 1.4, 7.4); },
  g => { textoAt(g, '¡ATRAPADO!', 0.2, 12.8, 1, 9.4, '#ff5a4d', 310);
    g.userData.esposas = []; for (const sx of [-1,1]){ const an = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.17, 10, 32), TOON(0x9aa8b4)); an.position.set(0.2+sx*1.15, 6.8, 2.0); g.add(an); g.userData.esposas.push(an); }
    for (let i=0;i<4;i++) bola(g, 0.17, 0x8a939c, -0.55+i*0.5, 6.8+Math.sin(i*1.6)*0.14, 2.0);
    etiqueta(g, 'EN FLORENCIA', -4.0, 9.2, 1.4, 6.4); },
  g => { textoAt(g, '¡MULTITUDES!', 0.2, 12.8, 1, 9.6, '#ffd23f', 280);
    const marcoVacio = cuadroMuseo(g, 0.4, 6.4, -5.2, 1.28, 0xd8cdb4); marcoVacio.rotation.z = -0.05;
    textoAt(g, '?', 0.4, 6.6, -4.6, 2.2, '#8a7a5a', 340);
    g.userData.publico = []; const rngP = rngSemilla(161);
    for (let i=0;i<10;i++){ const f = new THREE.Group(); const col=[0x3d7bd9,0xd2483d,0x2ec4b6,0xf2a03d,0xe77fb1][i%5];
      f.position.set(-5.4+i*1.2, 0, 2.6+(i%3)*0.9); f.scale.setScalar(1.05); g.add(f);
      bola(f, 0.5, 0xf2c9a0, 0, 2.0, 0); caja(f, 0.92, 1.25, 0.52, col, 0, 1.02, 0);
      caja(f, 0.32, 0.85, 0.38, 0x37424e, -0.25, 0.05, 0); caja(f, 0.32, 0.85, 0.38, 0x37424e, 0.25, 0.05, 0);
      const brazo = caja(f, 0.26, 1.0, 0.3, col, 0.66, 1.55, 0); brazo.rotation.z = -2.4;
      f.userData.fase = i*0.95; g.userData.publico.push(f); }
    etiqueta(g, 'A VER EL HUECO', -4.0, 9.4, 1.4, 6.6); },
  g => { textoAt(g, '¿SIN RESOLVER?', 0.2, 12.8, 1, 9.8, '#ffd23f', 260);
    const marco2 = cuadroMuseo(g, -3.9, 6.2, 0.8, 1.05, 0xd8cdb4); marco2.rotation.z = 0.07;
    textoAt(g, '?', -3.9, 6.4, 1.6, 2.0, '#8a7a5a', 340);
    etiqueta(g, 'UNA LEYENDA', 3.9, 8.6, 1.4, 6.0); },
], [[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.lupa) { g.userData.lupa.position.x = 4.5+Math.sin(t*1.8)*0.5; g.userData.lupa.position.y = 7.6+Math.cos(t*1.5)*0.4; }
  if (g.userData.puertaA) g.userData.puertaA.rotation.y = -0.85+Math.sin(t*1.6)*0.22;
  if (g.userData.huellas) g.userData.huellas.forEach(h=>{ h.scale.y = 0.22+Math.max(0,Math.sin(t*3.4-h.userData.fase))*0.3; });
  if (g.userData.esposas) g.userData.esposas.forEach((e,j)=>{ e.rotation.z = Math.sin(t*2.6+j*2)*0.18; e.position.y = 6.8+Math.sin(t*2.2+j*1.7)*0.22; });
  if (g.userData.publico) g.userData.publico.forEach(f=>{ f.position.y = Math.abs(Math.sin(t*3.6+f.userData.fase))*0.2; f.rotation.z = Math.sin(t*2.6+f.userData.fase)*0.06; });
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
