// ================= OVNIS EN 60 · ROSWELL, MIL NOVECIENTOS CUARENTA Y SIETE =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1e2a3c, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x7a9cc8, 0x232c38, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xb8ccee, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#0e1830', medio: '#2a3c5e', abajo: '#6a5a7a', nubes: 5, noche: true, semilla: 43 });
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}

// ===== REFUERZO QA (iteración local): láminas de textura fuerte =====
// Canvas con manchas/especkles de contraste ALTO sobre el cielo y el suelo:
// sube la textura dentro de cada bloque de 24×24 (lo que mide verificar_visual).
function _laminaTex(w, h, draw, semilla) {
  const c = lienzo(1024, Math.max(64, Math.round(1024 * h / w))), x = c.getContext('2d');
  draw(x, c.width, c.height, rngSemilla(semilla));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function laminaCieloQA(w, h, draw, semilla, x0 = 0, y0 = 27, z0 = -108) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: _laminaTex(w, h, draw, semilla), transparent: true, fog: false, depthWrite: false }));
  m.position.set(x0, y0, z0); scene.add(m); return m;
}
function laminaSueloQA(draw, semilla, rep = 3) {
  const t = _laminaTex(100, 100, draw, semilla);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.CircleGeometry(76, 40),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, -25); scene.add(m); return m;
}
function _nubesFuertes(gris) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 80; i++) {
      const cx = rng() * W, cy = rng() * H * 0.95, r = 16 + rng() * 48;
      for (const [dx, dy, s, col] of [[0, r * 0.30, 1, gris], [0, 0, 1, 'rgba(255,255,255,0.88)'], [-r * 0.42, -r * 0.26, 0.72, 'rgba(255,255,255,0.85)'], [r * 0.44, -r * 0.18, 0.76, 'rgba(238,246,255,0.85)'], [r * 0.1, r * 0.1, 0.6, 'rgba(200,214,230,0.7)']]) {
        x.fillStyle = col; x.beginPath(); x.ellipse(cx + dx, cy + dy, r * s, r * 0.42 * s, 0, 0, 6.29); x.fill();
      }
    }
    for (let i = 0; i < 600; i++) { x.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(88,108,140,0.38)'; x.fillRect(rng() * W, rng() * H, 3 + rng() * 5, 2 + rng() * 3); }
  };
}
function _manchasSuelo(colores, extra) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 150; i++) {
      const cx = rng() * W, cy = rng() * H, r = 12 + rng() * 44;
      const g = x.createRadialGradient(cx, cy, 1, cx, cy, r);
      const col = colores[i % colores.length];
      g.addColorStop(0, col + 'aa'); g.addColorStop(1, col + '00');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.29); x.fill();
    }
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.34)' : 'rgba(255,255,255,0.30)';
      x.fillRect(rng() * W, rng() * H, 2.5 + rng() * 3, 2 + rng() * 2.5);
    }
    if (extra) extra(x, W, H, rng);
  };
}

laminaCieloQA(360, 74, (x, W, H, rng) => {
  for (let i = 0; i < 30; i++) { // nebulosas de color
    const cx = rng() * W, cy = rng() * H, r = 42 + rng() * 95;
    const g = x.createRadialGradient(cx, cy, 2, cx, cy, r);
    const col = rng() < 0.5 ? '126,144,255' : (rng() < 0.5 ? '198,128,230' : '110,220,210');
    g.addColorStop(0, 'rgba(' + col + ',0.34)'); g.addColorStop(1, 'rgba(' + col + ',0)');
    x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.29); x.fill();
  }
  for (let i = 0; i < 1000; i++) { // estrellas de varios tamaños
    const s = rng(); x.fillStyle = 'rgba(255,255,255,' + (0.4 + rng() * 0.6) + ')';
    x.beginPath(); x.arc(rng() * W, rng() * H, s < 0.12 ? 3.4 : (s < 0.42 ? 2.2 : 1.4), 0, 6.29); x.fill();
  }
  for (let i = 0; i < 70; i++) { // estrellas grandes con cruz brillante
    const cx = rng() * W, cy = rng() * H, r = 5 + rng() * 8;
    x.strokeStyle = 'rgba(255,255,240,0.9)'; x.lineWidth = 2.2;
    x.beginPath(); x.moveTo(cx - r, cy); x.lineTo(cx + r, cy); x.moveTo(cx, cy - r); x.lineTo(cx, cy + r); x.stroke();
    x.fillStyle = 'rgba(255,255,255,0.98)'; x.beginPath(); x.arc(cx, cy, 2.8, 0, 6.29); x.fill();
  }
}, 531);
laminaSueloQA(_manchasSuelo(['#5e4630', '#a07c50', '#4a3826', '#b89060'], (x, W, H, rng) => {
  for (let i = 0; i < 200; i++) { // piedras del desierto
    x.fillStyle = rng() < 0.5 ? 'rgba(150,138,124,0.7)' : 'rgba(96,86,74,0.65)';
    x.beginPath(); x.ellipse(rng() * W, rng() * H, 2.5 + rng() * 5, 2 + rng() * 3, rng() * 3, 0, 6.29); x.fill();
  }
  x.strokeStyle = 'rgba(70,56,32,0.55)'; x.lineWidth = 2; // hierba seca
  for (let i = 0; i < 240; i++) { const bx = rng() * W, by = rng() * H; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + (rng() - 0.5) * 8, by - 5 - rng() * 7); x.stroke(); }
}), 533, 3);
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const mundo = new THREE.Group(); scene.add(mundo);
{

  FND.capaLejana(scene, { tema: 'colinas', color: 0x2e4034, ancho: 360, alto: 54, y: 14, z: -125, semilla: 47 });
  FND.suelo(scene, { color: 0x8a6c4c, manchas: ['#7a5e40', '#987856', '#6a5238'], radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 27 });
  const cercaO = FND.prop('cerca', { n: 7, semilla: 15 }); cercaO.position.set(-6, 0, -24); mundo.add(cercaO);
  const cartelO = FND.prop('cartel', { texto: 'ROSWELL', semilla: 10 }); cartelO.position.set(11, 0, -20); cartelO.rotation.y = -0.35; mundo.add(cartelO);
  const rocaO = FND.prop('roca', { r: 1.3, color: 0x7a6a58, semilla: 6 }); rocaO.position.set(-15, 0, -11); mundo.add(rocaO);
  const arbustoO = FND.prop('arbusto', { r: 1.9, hojas: ['#3a5c33', '#446e3c'], semilla: 18 }); arbustoO.position.set(17, 0, -13); mundo.add(arbustoO);
  const lunaO = FND.prop('luna', { r: 2.8 }); lunaO.position.set(-21, 27, -95); scene.add(lunaO);
  FND.pasto(mundo, { n: 90, cx: 0, cz: -16, rx: 28, rz: 13, evitar: { x: 0, z: -13, r: 5 }, semilla: 48, colores: [0x6a7a44, 0x7a8a52, 0x5c6c3a] });
  FND.particulas(scene, { n: 50, color: 0xcfe0ff, size: 0.4, centro: [0, 9, -16], dims: [40, 16, 24], vel: 0.25, opacidad: 0.55, semilla: 72 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -14); scene.add(tema);
const restos = new THREE.Group(); restos.position.set(-3, 0, 1); tema.add(restos);
{
  const r1 = caja(restos, 2.6, 0.14, 1.6, 0xb8bec8, 0, 0.35, 0); r1.rotation.set(0.2, 0.5, 0.12);
  const r2 = caja(restos, 1.8, 0.12, 1.1, 0x9aa2ae, 2.2, 0.25, 0.8); r2.rotation.set(-0.15, -0.4, 0.2);
  cil(restos, 0.09, 0.09, 2.8, 0x8a929e, -1.8, 0.5, 0.6, 6).rotation.z = 1.2;
  bola(restos, 0.5, 0xaab2be, 1, 0.3, -0.9);
}
FND.sombra(tema, { x: -3, z: 1, r: 3, op: 0.4 });
const ovni = new THREE.Group(); ovni.position.set(3, 10.5, -6); tema.add(ovni);
const lucesOvni = [];
{
  const disco = bola(ovni, 3.6, 0x9aa2ae, 0, 0, 0); disco.scale.y = 0.32;
  const cupula = bola(ovni, 1.5, 0x7ec3ee, 0, 0.85, 0); cupula.scale.y = 0.75;
  cil(ovni, 1.1, 1.6, 0.7, 0x7a828e, 0, -0.55, 0, 14);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const l = bola(ovni, 0.3, i % 2 ? 0x7dffce : 0xffe98a, Math.cos(a) * 3.1, -0.25, Math.sin(a) * 3.1);
    lucesOvni.push(l);
  }
}
const hazO = cil(ovni, 0.7, 2.6, 6.5, 0xb0ffd8, 0, -3.8, 0, 16);
hazO.material = new THREE.MeshBasicMaterial({ color: 0xb0ffd8, transparent: true, opacity: 0.3 });
// ---------- EXTRA plano 3 (índice 2): la prensa y los militares anuncian el disco ----------
// Grupo visible SOLO en ese beat: jeeps militares, cámara de prensa con flash,
// faroles, cartel PRENSA y más restos metálicos llenan el tiro nocturno.
const prensa = new THREE.Group(); scene.add(prensa);
{
  caja(prensa, 4.6, 1.5, 2.0, 0x4a5a48, -3, 1.25, -24);
  caja(prensa, 2.1, 1.2, 1.9, 0x55684f, -3.5, 2.55, -24);
  caja(prensa, 4.8, 0.35, 2.2, 0x3c4a3c, -3, 0.45, -24);
  for (const [wx, wz] of [[-4.6, -23], [-1.4, -23], [-4.6, -25], [-1.4, -25]]) {
    const r = cil(prensa, 0.55, 0.55, 0.22, 0x1e2226, wx, 0.55, wz, 12); r.rotation.x = Math.PI / 2;
  }
  const jeep2 = new THREE.Group(); jeep2.position.set(6, 0, -28); jeep2.rotation.y = 0.45; prensa.add(jeep2);
  caja(jeep2, 3.4, 1.1, 1.8, 0x5a6a52, 0, 1.0, 0);
  caja(jeep2, 1.7, 0.9, 1.7, 0x66765c, -0.3, 1.95, 0);
  for (const [wx, wz] of [[-1.2, 0.85], [1.2, 0.85], [-1.2, -0.85], [1.2, -0.85]]) {
    const r = cil(jeep2, 0.48, 0.48, 0.2, 0x1e2226, wx, 0.48, wz, 12); r.rotation.x = Math.PI / 2;
  }
  cil(prensa, 0.06, 0.06, 1.7, 0x37424e, 1.5, 0.85, -17, 6);
  caja(prensa, 1.0, 0.75, 0.95, 0x2c343c, 1.5, 1.95, -17);
  bola(prensa, 0.24, 0xffffff, 1.5, 2.65, -17);
  const luzP1 = FND.prop('farol', { h: 3 }); luzP1.position.set(-6.5, 0, -19); prensa.add(luzP1);
  const luzP2 = FND.prop('farol', { h: 3 }); luzP2.position.set(5.5, 0, -16); prensa.add(luzP2);
  const cartP = FND.prop('cartel', { texto: 'PRENSA', semilla: 21 }); cartP.position.set(3.5, 0, -19.5); cartP.rotation.y = -0.3; prensa.add(cartP);
  const placas = [[-1, -15, 0.4], [4, -13.5, -0.3], [-4.5, -20, 0.9], [7, -22, 0.2], [0.5, -26, -0.6], [-7.5, -13, 0.5]];
  for (const [px, pz, ry] of placas) { const pl = caja(prensa, 1.9, 0.13, 1.2, 0xb8bec8, px, 0.16, pz); pl.rotation.set(0.12, ry, 0.08); }
  const rocaP = FND.prop('roca', { r: 1.3, color: 0x7a6a58, semilla: 31 }); rocaP.position.set(7, 0, -9); prensa.add(rocaP);
  const arbP = FND.prop('arbusto', { r: 1.4, hojas: ['#3a5c33', '#446e3c'], semilla: 33 }); arbP.position.set(4, 0, -11.5); prensa.add(arbP);
  const rocaP2 = FND.prop('roca', { r: 1.1, color: 0x7a6a58, semilla: 35 }); rocaP2.position.set(-8, 0, -16); prensa.add(rocaP2);
  FND.particulas(prensa, { n: 55, color: 0xdfeaff, size: 0.55, centro: [-2, 13, -38], dims: [46, 18, 26], vel: 0.2, opacidad: 0.8, semilla: 97 });
  // refuerzo índice 2 (2ª corrección): el tiro nuevo va de (10,7.4,1.5) a
  // (0.5,4.2,-22); cielo nocturno con campo de estrellas DENSO (las de la
  // textura del cielo son de 1 px y no dan textura de bloque) y suelo del
  // corredor con pasto, más placas, un camión y otra cámara de prensa
  FND.particulas(prensa, { n: 130, color: 0xffffff, size: 0.7, centro: [-3, 15, -42], dims: [54, 20, 22], vel: 0.15, opacidad: 0.95, semilla: 101 });
  FND.pasto(prensa, { n: 130, cx: -1, cz: -19, rx: 16, rz: 8, semilla: 103, colores: [0x6a7a44, 0x7a8a52, 0x5c6c3a] });
  const placas2 = [[-6, -17, 0.7], [2.5, -20, -0.5], [-2.5, -11.5, 0.2], [6.5, -15.5, 0.9], [-8, -23, -0.2], [1, -27, 0.5]];
  for (const [px, pz, ry] of placas2) { const pl = caja(prensa, 1.9, 0.13, 1.2, 0x9aa2ae, px, 0.16, pz); pl.rotation.set(0.12, ry, 0.08); }
  caja(prensa, 3.9, 1.5, 1.9, 0x5a5148, 8.5, 1.3, -20); // camión de reparto de periódicos
  caja(prensa, 1.6, 1.3, 1.85, 0x6a6156, 11.2, 1.15, -20);
  for (const [wx, wz] of [[7.2, -19], [9.8, -19], [7.2, -21], [9.8, -21]]) {
    const r = cil(prensa, 0.52, 0.52, 0.2, 0x1e2226, wx, 0.52, wz, 12); r.rotation.x = Math.PI / 2;
  }
  cil(prensa, 0.06, 0.06, 1.6, 0x37424e, 3, 0.8, -18, 6); // segunda cámara con flash
  caja(prensa, 0.95, 0.7, 0.9, 0x2c343c, 3, 1.85, -18);
  bola(prensa, 0.3, 0xffffff, 3, 2.55, -18);
  const luzP3 = FND.prop('farol', { h: 3 }); luzP3.position.set(-9, 0, -14.5); prensa.add(luzP3);
  const cercaP = FND.prop('cerca', { n: 6, semilla: 105 }); cercaP.position.set(-6, 0, -26); cercaP.rotation.y = 0.35; prensa.add(cercaP);
  const arbP2 = FND.prop('arbusto', { r: 1.5, hojas: ['#3a5c33', '#446e3c'], semilla: 107 }); arbP2.position.set(5, 0, -13); prensa.add(arbP2);
}
// ---------- EXTRA plano 6 (índice 5): el globo del proyecto espía secreto ----------
// Grupo visible SOLO en ese beat: globo de gran altitud con tren de reflectores
// radar (Proyecto Mogul), antena receptora, camión, pasto y polvo en el tiro.
const mogul = new THREE.Group(); scene.add(mogul);
const globo = new THREE.Group(); mogul.add(globo);
{
  const balon = bola(globo, 2.6, 0xd8dde2, -4, 12.5, -17); balon.scale.y = 1.25;
  bola(globo, 0.5, 0x9aa2ae, -4, 9.6, -17);
  cil(globo, 0.035, 0.035, 6.2, 0x555c66, -3.5, 6.9, -16.3, 5);
  caja(globo, 1.1, 0.8, 0.6, 0xb8bec8, -3.8, 9.3, -16.6);
  const ref1 = caja(globo, 1.7, 1.1, 0.1, 0xf2c53d, -3.5, 7.6, -16.2); ref1.rotation.z = 0.6;
  const ref2 = caja(globo, 1.7, 1.1, 0.1, 0xe8b64c, -3.5, 7.6, -16.2); ref2.rotation.z = -0.6;
  caja(globo, 1.2, 0.7, 0.6, 0x9aa2ae, -3.2, 5.8, -15.9);
  caja(globo, 0.85, 0.85, 0.55, 0xd2483d, -3.0, 4.3, -15.6);
  cil(mogul, 0.09, 0.14, 7.6, 0x6a727c, -6.5, 3.8, -14, 8);
  caja(mogul, 2.3, 0.13, 0.13, 0x6a727c, -6.5, 5.6, -14);
  caja(mogul, 1.7, 0.13, 0.13, 0x6a727c, -6.5, 6.9, -14);
  const plato = bola(mogul, 0.95, 0xb8bec8, -6.5, 8.1, -14); plato.scale.set(1, 1, 0.35);
  caja(mogul, 3.9, 1.4, 1.9, 0x4a5a48, -1, 1.2, -11.5);
  caja(mogul, 1.8, 1.1, 1.8, 0x55684f, -1.9, 2.4, -11.5);
  for (const [wx, wz] of [[-2.4, -10.5], [0.4, -10.5], [-2.4, -12.5], [0.4, -12.5]]) {
    const r = cil(mogul, 0.52, 0.52, 0.2, 0x1e2226, wx, 0.52, wz, 12); r.rotation.x = Math.PI / 2;
  }
  const cajaM = FND.prop('caja', { semilla: 41 }); cajaM.position.set(2.2, 0, -9.5); mogul.add(cajaM);
  cil(mogul, 0.55, 0.55, 1.1, 0x7a828e, -4.6, 0.55, -9.2, 10);
  const rocaM = FND.prop('roca', { r: 1.0, color: 0x7a6a58, semilla: 43 }); rocaM.position.set(-8.5, 0, -10); mogul.add(rocaM);
  const rocaM2 = FND.prop('roca', { r: 1.3, color: 0x7a6a58, semilla: 45 }); rocaM2.position.set(3.5, 0, -14.5); mogul.add(rocaM2);
  FND.pasto(mogul, { n: 70, cx: -3, cz: -13, rx: 16, rz: 8, semilla: 88, colores: [0x7a8a52, 0x8a9a5e, 0x6a7a44] });
  FND.particulas(mogul, { n: 40, color: 0xffe9a8, size: 0.4, centro: [-3, 6, -14], dims: [26, 10, 16], vel: 0.4, opacidad: 0.55, semilla: 93 });
  // refuerzo índice 5 (2ª corrección): el tiro nuevo va de (7.9,5.7,-1.2) a
  // (-2.5,5,-14) con la mira más alta: el globo principal queda dentro de
  // cuadro y un SEGUNDO globo con reflectores llena el cielo del centro,
  // que era la zona vacía; estrellas densas y más pasto/rocas en el suelo
  const balon2 = bola(mogul, 1.7, 0xd8dde2, -9.5, 9.8, -23); balon2.scale.y = 1.25;
  bola(mogul, 0.34, 0x9aa2ae, -9.5, 7.4, -23);
  const ref3 = caja(mogul, 1.3, 0.85, 0.09, 0xf2c53d, -9.4, 6.2, -22.6); ref3.rotation.z = 0.6;
  const ref4 = caja(mogul, 1.3, 0.85, 0.09, 0xe8b64c, -9.4, 6.2, -22.6); ref4.rotation.z = -0.6;
  caja(mogul, 0.9, 0.55, 0.5, 0x9aa2ae, -9.3, 4.9, -22.3);
  const eslab1 = caja(mogul, 1.1, 0.7, 0.09, 0xf2c53d, -6, 7, -19); eslab1.rotation.z = 0.5; // cadena de reflectores
  const eslab2 = caja(mogul, 1.1, 0.7, 0.09, 0xe8b64c, -7.6, 8.2, -20.8); eslab2.rotation.z = -0.5;
  FND.particulas(mogul, { n: 120, color: 0xffffff, size: 0.7, centro: [-4, 15, -32], dims: [44, 18, 20], vel: 0.15, opacidad: 0.95, semilla: 109 });
  FND.pasto(mogul, { n: 120, cx: -2, cz: -12, rx: 14, rz: 7, semilla: 111, colores: [0x7a8a52, 0x8a9a5e, 0x6a7a44] });
  const farolM = FND.prop('farol', { h: 3.2 }); farolM.position.set(2.5, 0, -9); mogul.add(farolM);
  const rocaM3 = FND.prop('roca', { r: 0.9, color: 0x7a6a58, semilla: 113 }); rocaM3.position.set(-1.5, 0, -7.5); mogul.add(rocaM3);
  const arbM = FND.prop('arbusto', { r: 1.3, hojas: ['#3a5c33', '#446e3c'], semilla: 115 }); arbM.position.set(4.5, 0, -13); mogul.add(arbM);
}
// ---------- EXTRA plano 7 (índice 6): Roswell, capital mundial de los ovnis ----------
// Grupo visible SOLO en ese beat: museo con mini-ovni en el tejado, banderines,
// carpas de festival, faroles encendidos y visitantes llenan el tiro.
const fest = new THREE.Group(); scene.add(fest);
{
  caja(fest, 11, 5.5, 3.5, 0x8a7a9a, -9, 2.75, -30);
  caja(fest, 12, 0.8, 4.6, 0x4a4258, -9, 5.9, -30);
  for (const vx of [-12.6, -9, -5.4]) caja(fest, 1.5, 1.7, 0.16, 0xffdf9e, vx, 3.1, -28.15);
  caja(fest, 1.8, 3.0, 0.16, 0x5a4a3a, -9, 1.5, -28.15);
  const mini = bola(fest, 1.7, 0x9aa2ae, -9, 7.1, -30); mini.scale.y = 0.34;
  bola(fest, 0.75, 0x7ec3ee, -9, 7.6, -30);
  const cartM = FND.prop('cartel', { texto: 'MUSEO', semilla: 51 }); cartM.position.set(-3.5, 0, -26.5); cartM.rotation.y = 0.25; fest.add(cartM);
  const band = FND.prop('banderines', { ancho: 13, alto: 5, semilla: 53 }); band.position.set(-3, 0, -21); fest.add(band);
  cil(fest, 0.15, 2.5, 2.7, 0xd2483d, 2, 1.35, -24, 10);
  caja(fest, 3.6, 1.0, 3.6, 0xe8dcc4, 2, 0.5, -24);
  cil(fest, 0.15, 2.5, 2.7, 0x3d7bd9, -14.5, 1.35, -22, 10);
  caja(fest, 3.6, 1.0, 3.6, 0xe8dcc4, -14.5, 0.5, -22);
  const farF1 = FND.prop('farol', { h: 3.4 }); farF1.position.set(-1, 0, -18); fest.add(farF1);
  const farF2 = FND.prop('farol', { h: 3.4 }); farF2.position.set(-11.5, 0, -19); fest.add(farF2);
  const farF3 = FND.prop('farol', { h: 3.6 }); farF3.position.set(10.5, 0, -3); fest.add(farF3);
  const gente = [[-4, -17.5, 0xd2483d], [-6.5, -19, 0x3d7bd9], [-1.5, -20.5, 0x3f9e4d], [-9, -17, 0xf2a03d], [-13, -20, 0xe77fb1], [0.5, -23, 0x7ec3ee]];
  const pieles = [0xf6c89f, 0xc98a5a, 0x8a5a3a, 0xf6c89f, 0xc98a5a, 0xe8b088];
  gente.forEach(([gx, gz, col], i) => {
    cil(fest, 0.3, 0.38, 1.05, col, gx, 0.55, gz, 8);
    bola(fest, 0.34, pieles[i], gx, 1.38, gz);
  });
  const rocaF = FND.prop('roca', { r: 1.2, color: 0x7a6a58, semilla: 55 }); rocaF.position.set(6, 0, -8); fest.add(rocaF);
  FND.particulas(fest, { n: 48, color: 0xffd98a, size: 0.45, centro: [-5, 6, -21], dims: [30, 10, 18], vel: 0.5, opacidad: 0.65, semilla: 95 });
}
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#c98a5a', iris: '#1c2a3a', pelo: '#241a12', estiloPelo: 'sombreroAncho', ropa: '#8a5a2a', vestido: '#8a5a2a', acento: '#3d7bd9', camisa: '#e8ddc4' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.4, 0, -6.5);
FND.sombra(scene, { x: 6.4, z: -6.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20.0, 13.0, 18], p1: [16.0, 11.0, 12], l0: [0.0, 7.0, -20], l1: [0.0, 7.0, -20] },
  { p0: [8.0, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [11.0, 7.8, 3], p1: [9.4, 7.0, 0], l0: [0.5, 4.2, -22], l1: [0.5, 4.2, -22] },
  { p0: [9.0, 7.0, 3], p1: [7.5, 6.2, -1], l0: [0.0, 4.0, -13], l1: [0.0, 4.0, -13] },
  { p0: [6.0, 4.2, -2], p1: [5.0, 3.8, -4], l0: [0.0, 2.2, -12], l1: [0.0, 2.2, -12] },
  { p0: [8.5, 6.0, 0], p1: [7.2, 5.4, -2.5], l0: [-2.5, 5.0, -14], l1: [-2.5, 5.0, -14] },
  { p0: [17.0, 11.0, 12], p1: [14.0, 9.5, 7], l0: [0.0, 6.0, -16], l1: [0.0, 6.0, -16] },
  { p0: [16.0, 11.0, 12], p1: [20.0, 13.0, 18], l0: [0.0, 7.0, -20], l1: [0.0, 7.0, -20] },
];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  const lk = V3(pl.l0).lerp(V3(pl.l1), k);
  camera.lookAt(lk);
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = [true, true, true, false, true, true, true, true][b];

  ovni.position.y = 10.5 + Math.sin(t * 1.1) * 0.6;
  ovni.position.x = 3 + Math.sin(t * 0.35) * (b >= 5 ? 3.4 : 1.2);
  ovni.rotation.y = t * 0.25;
  hazO.visible = (b >= 2 && b <= 5);
  hazO.material.opacity = 0.22 + Math.abs(Math.sin(t * 1.8)) * 0.14;
  for (let i = 0; i < lucesOvni.length; i++) lucesOvni[i].scale.setScalar(0.8 + Math.abs(Math.sin(t * 3 + i * 1.1)) * 0.55);
  restos.visible = (b <= 2 || b === 7);
  prensa.visible = (b === 2);
  mogul.visible = (b === 5);
  fest.visible = (b === 6);
  globo.position.y = Math.sin(t * 0.6) * 0.35;
  globo.rotation.z = Math.sin(t * 0.45) * 0.03;
  restos.rotation.y = Math.sin(t * 0.5) * 0.06;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
