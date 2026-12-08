// ================= ¿QUÉ PASARÍA SI…? · LA TIERRA GIRA AL REVÉS =================
// Un planeta gigante gira sobre su eje inclinado: la flecha de rotación se invierte, el Sol cambia de lado y el desierto y el verde intercambian lugares.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e4ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#2c3e70', medio: '#7fb2d9', abajo: '#ffd9a0', nubes: 24, semilla: 51 });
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
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// pájaro sencillo (silueta oscura): dos alas en V + cuerpo
function pajaro(x, y, z, s = 1) {
  const g = new THREE.Group();
  const alaI = caja(g, 1.4, 0.09, 0.35, 0x2e2a26, -0.62, 0, 0); alaI.rotation.z = 0.5;
  const alaD = caja(g, 1.4, 0.09, 0.35, 0x2e2a26, 0.62, 0, 0); alaD.rotation.z = -0.5;
  bola(g, 0.18, 0x2e2a26, 0, 0, 0);
  g.position.set(x, y, z); g.scale.setScalar(s);
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'colinas', color: 0x7ba05a, ancho: 360, alto: 64, y: 17, z: -95, semilla: 52 });
  FND.suelo(scene, { color: 0x77a653, manchas: ['#5d9a41', '#8fbf62', '#4e8a38'], radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 53 });
  // sol grande visible con halo + nube extra alta
  const solG = bola(entorno, 3.4, 0xffd23f, 25, 18, -52);
  const haloG = bola(entorno, 5.2, 0xffe98a, 25, 18, -53); haloG.material.transparent = true; haloG.material.opacity = 0.35;
  const nubeX = FND.prop('nube', {}); nubeX.position.set(-26, 16, -50); nubeX.scale.setScalar(1.7); entorno.add(nubeX);
  const p1 = FND.prop('arbol', { h: 7, semilla: 5 }); p1.position.set(-14, 0, -20); entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.5, semilla: 9 }); p2.position.set(15, 0, -22); entorno.add(p2);
  const p3 = FND.prop('arbusto', { r: 1.5 }); p3.position.set(-18, 0, -13); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.9, semilla: 4 }); p4.position.set(18, 0, -10); entorno.add(p4);
  const p5 = FND.prop('cartel', { texto: '¿AL REVÉS?', semilla: 8 }); p5.position.set(11, 0, -13); p5.rotation.y = 0.3; entorno.add(p5);
  const p6 = FND.prop('flor', { color: 0xf2a03d }); p6.position.set(-9, 0, -11); entorno.add(p6);
  // relleno del campo: props extra a varias profundidades y lados (anti-vacío QA)
  const q1 = FND.prop('arbol', { h: 6.2, semilla: 17 }); q1.position.set(-23, 0, -28); entorno.add(q1);
  const q2 = FND.prop('arbol', { h: 5, semilla: 23 }); q2.position.set(8, 0, -28); entorno.add(q2);
  const q3 = FND.prop('arbol', { h: 4.4, semilla: 29 }); q3.position.set(-6, 0, -7); entorno.add(q3);
  const q4 = FND.prop('arbusto', { r: 1.3 }); q4.position.set(21, 0, -16); entorno.add(q4);
  const q5 = FND.prop('arbusto', { r: 1.1 }); q5.position.set(-12, 0, -6); entorno.add(q5);
  const q6 = FND.prop('arbusto', { r: 1.8 }); q6.position.set(4, 0, -30); entorno.add(q6);
  const q7 = FND.prop('flor', { color: 0xe88bb0 }); q7.position.set(6, 0, -8); entorno.add(q7);
  const q8 = FND.prop('flor', { color: 0xffffff }); q8.position.set(-20, 0, -18); entorno.add(q8);
  const q9 = FND.prop('flor', { color: 0xd2483d }); q9.position.set(16, 0, -29); entorno.add(q9);
  const q10 = FND.prop('flor', { color: 0x7a4fb0 }); q10.position.set(-3, 0, -14); entorno.add(q10);
  const q11 = FND.prop('roca', { r: 0.7, semilla: 13 }); q11.position.set(12, 0, -6); entorno.add(q11);
  const q12 = FND.prop('roca', { r: 1.3, semilla: 19 }); q12.position.set(-16, 0, -30); entorno.add(q12);
  const q13 = FND.prop('hongo', {}); q13.position.set(-8, 0, -17); entorno.add(q13);
  const q14 = FND.prop('cerca', {}); q14.position.set(24, 0, -30); q14.rotation.y = 0.5; entorno.add(q14);
  const q15 = FND.prop('tronco', {}); q15.position.set(21, 0, -7); entorno.add(q15);
  FND.particulas(scene, { n: 70, color: 0xffffff, size: 0.45, centro: [0, 10, -16], dims: [44, 18, 26], vel: 0.25, opacidad: 0.55, semilla: 54 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
}
// ---------- detalle extra solo para los beats 7 y 8 (QA stills: REHACER) ----------
// Pasto y flores de campo en toda la pradera (rompen el suelo liso en todos los planos)
FND.pasto(scene, { n: 220, cx: 0, cz: -14, rx: 32, rz: 18, semilla: 61 });
FND.floresCampo(scene, { n: 60, cx: 0, cz: -14, rx: 30, rz: 17, semilla: 62 });
// Cielo del beat 7: nubes grandes a varias alturas (lado izquierdo del encuadre) + sol con halo + pájaros
const cielo7 = new THREE.Group(); scene.add(cielo7);
{
  const nubes7 = [[-24, 22, -55, 2.2], [-14, 27, -58, 2.6], [-28, 15, -50, 1.9], [-18, 29, -60, 2.4], [-8, 19, -48, 1.8], [-10, 18, -33, 1.7], [-14, 21, -36, 2.0]];
  nubes7.forEach(([nx, ny, nz, s], i) => {
    const n = FND.prop('nube', { x: nx, t: 4.5, semilla: 101 + i });
    n.position.set(nx, ny, nz); n.scale.setScalar(s); cielo7.add(n);
  });
  bola(cielo7, 3.2, 0xffd23f, -26, 17, -54);
  const halo7 = bola(cielo7, 5.0, 0xffe98a, -26, 17, -55); halo7.material.transparent = true; halo7.material.opacity = 0.35;
  for (const [bx, by, bz, s] of [[-12, 24, -42, 1.4], [-4, 27, -46, 1.2], [-20, 20, -44, 1.6]]) cielo7.add(pajaro(bx, by, bz, s));
}
// Cielo del beat 8: nubes grandes a la derecha + pájaros (el sol grande solG ya cae en este encuadre)
const cielo8 = new THREE.Group(); scene.add(cielo8);
{
  const nubes8 = [[24, 22, -55, 2.2], [14, 27, -58, 2.6], [30, 16, -50, 1.9], [20, 29, -60, 2.4], [8, 19, -48, 1.8], [10, 19, -33, 1.7], [15, 21, -36, 2.0]];
  nubes8.forEach(([nx, ny, nz, s], i) => {
    const n = FND.prop('nube', { x: nx, t: 4.5, semilla: 121 + i });
    n.position.set(nx, ny, nz); n.scale.setScalar(s); cielo8.add(n);
  });
  for (const [bx, by, bz, s] of [[12, 24, -42, 1.4], [22, 27, -46, 1.2], [6, 20, -44, 1.6]]) cielo8.add(pajaro(bx, by, bz, s));
}
// Suelo del beat 7: props en la banda de suelo visible (corredor izquierdo, z -23..-31)
const extra7 = new THREE.Group(); scene.add(extra7);
{
  const a1 = FND.prop('arbol', { h: 6.5, semilla: 71 }); a1.position.set(-7, 0, -26); extra7.add(a1);
  const a2 = FND.prop('arbol', { h: 5, semilla: 73 }); a2.position.set(-2, 0, -29); extra7.add(a2);
  const a3 = FND.prop('arbol', { h: 4.5, semilla: 79 }); a3.position.set(-12, 0, -30); extra7.add(a3);
  const b1 = FND.prop('arbusto', { r: 1.6 }); b1.position.set(-9, 0, -23); extra7.add(b1);
  const b2 = FND.prop('arbusto', { r: 1.3 }); b2.position.set(-4, 0, -27); extra7.add(b2);
  const b3 = FND.prop('arbusto', { r: 1.8 }); b3.position.set(1, 0, -31); extra7.add(b3);
  const r1 = FND.prop('roca', { r: 1.1, semilla: 75 }); r1.position.set(-7, 0, -25); extra7.add(r1);
  const r2 = FND.prop('roca', { r: 0.8, semilla: 77 }); r2.position.set(-1, 0, -28); extra7.add(r2);
  const r3 = FND.prop('roca', { r: 1.3, semilla: 81 }); r3.position.set(-14, 0, -29); extra7.add(r3);
  for (const [fx, fz, fc] of [[-8, -25, 0xe88bb0], [-3, -24, 0xffffff], [-11, -28, 0xd2483d], [0, -26, 0xf2a03d]]) {
    const f = FND.prop('flor', { color: fc }); f.position.set(fx, 0, fz); extra7.add(f);
  }
  const far = FND.prop('farol', { h: 4.6, semilla: 71 }); far.position.set(-10, 0, -27); extra7.add(far);
  const cer = FND.prop('cerca', {}); cer.position.set(-13, 0, -31); cer.rotation.y = 0.5; extra7.add(cer);
  const hon = FND.prop('hongo', {}); hon.position.set(-5, 0, -25); extra7.add(hon);
  const tro = FND.prop('tronco', {}); tro.position.set(-2, 0, -30); tro.rotation.y = 0.7; extra7.add(tro);
}
// Suelo del beat 8: props en la banda de suelo visible (corredor derecho, z -23..-31)
const extra8 = new THREE.Group(); scene.add(extra8);
{
  const a1 = FND.prop('arbol', { h: 6.5, semilla: 83 }); a1.position.set(5, 0, -25); extra8.add(a1);
  const a2 = FND.prop('arbol', { h: 5, semilla: 89 }); a2.position.set(12, 0, -29); extra8.add(a2);
  const a3 = FND.prop('arbol', { h: 4.5, semilla: 91 }); a3.position.set(0, 0, -31); extra8.add(a3);
  const b1 = FND.prop('arbusto', { r: 1.6 }); b1.position.set(9, 0, -23); extra8.add(b1);
  const b2 = FND.prop('arbusto', { r: 1.3 }); b2.position.set(5, 0, -27); extra8.add(b2);
  const b3 = FND.prop('arbusto', { r: 1.8 }); b3.position.set(14, 0, -30); extra8.add(b3);
  const r1 = FND.prop('roca', { r: 1.1, semilla: 85 }); r1.position.set(6, 0, -24); extra8.add(r1);
  const r2 = FND.prop('roca', { r: 0.8, semilla: 87 }); r2.position.set(10, 0, -28); extra8.add(r2);
  const r3 = FND.prop('roca', { r: 1.3, semilla: 93 }); r3.position.set(1, 0, -29); extra8.add(r3);
  for (const [fx, fz, fc] of [[8, -25, 0xe88bb0], [4, -24, 0xffffff], [11, -28, 0xd2483d], [13, -26, 0xf2a03d]]) {
    const f = FND.prop('flor', { color: fc }); f.position.set(fx, 0, fz); extra8.add(f);
  }
  const far = FND.prop('farol', { h: 4.6, semilla: 83 }); far.position.set(11, 0, -27); extra8.add(far);
  const cer = FND.prop('cerca', {}); cer.position.set(15, 0, -31); cer.rotation.y = -0.4; extra8.add(cer);
  const hon = FND.prop('hongo', {}); hon.position.set(5, 0, -25); extra8.add(hon);
  const tro = FND.prop('tronco', {}); tro.position.set(2, 0, -30); tro.rotation.y = -0.6; extra8.add(tro);
}
// Marcos de frente: uno por beat, centrados en el eje de su cámara
const marco7 = FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 3.29, y: 7.56, z: -13, ancho: 3.6, alto: 6.4, semilla: 41 });
const marco8 = FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: -5.59, y: 9.05, z: -10, ancho: 4.6, alto: 8, semilla: 42 });
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(0, 7.2, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 6.5, op: 0.3 });
const planeta = new THREE.Group(); planeta.rotation.z = 0.28; hero.add(planeta);
bola(planeta, 4.2, 0x3d7bd9, 0, 0, 0);
const cont1 = bola(planeta, 1.7, 0x57b84a, -1.6, 1.6, 3.4); cont1.scale.set(1, 0.8, 0.45);
const cont2 = bola(planeta, 1.4, 0x4da344, 2.2, -1.2, 3.3); cont2.scale.set(1, 0.85, 0.45);
const cont3 = bola(planeta, 1.2, 0xd9c98a, 0.6, -2.8, 2.9); cont3.scale.set(1.1, 0.8, 0.45);
const cont4 = bola(planeta, 1.1, 0x57b84a, -3.4, -1.4, 2.2); cont4.scale.set(0.9, 0.8, 0.5);
bola(planeta, 0.9, 0xffffff, 0.4, 3.9, 1.2).scale.set(1.3, 0.5, 1);
cil(planeta, 0.12, 0.12, 11.5, 0x8a939c, 0, 0, 0, 8);
const flecha = new THREE.Group(); hero.add(flecha);
const arco = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.2, 8, 26, Math.PI * 1.25), TOON(0xf2a03d));
arco.rotation.x = Math.PI / 2; flecha.add(arco);
const punta = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 10), TOON(0xf2a03d));
punta.position.set(5.6, 0, 0); punta.rotation.z = -Math.PI / 2; flecha.add(punta);
const sol = bola(hero, 1.6, 0xffd23f, 13, 2.5, -2);
bola(hero, 2.3, 0xffe98a, 13, 2.5, -2.4).material.transparent = true;
planeta.scale.setScalar(1.15); flecha.scale.setScalar(1.15);
// islas flotantes alrededor del planeta (rellenan el cielo del encuadre)
const islas = [];
for (const [ix, iy, iz, s] of [[-8.6, 3.6, -2, 0.65], [8.9, -3.5, -1, 0.8], [-7.9, -4.4, 1.5, 0.55], [9.5, 4.5, 1, 0.7]]) {
  const isl = new THREE.Group(); isl.position.set(ix, iy, iz); isl.userData.by = iy; hero.add(isl);
  const r = FND.prop('roca', { r: 1.1, semilla: 30 + islas.length * 3 }); r.scale.setScalar(s); isl.add(r);
  bola(isl, 0.55 * s + 0.2, 0x57b84a, 0, 1.05 * s + 0.25, 0).scale.y = 0.6;
  islas.push(isl);
}
hero.userData.planeta = planeta; hero.userData.flecha = flecha; hero.userData.sol = sol; hero.userData.islas = islas;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [-3, -23], [-2.5, -15]];
  const builders = [
    (g) => {
      bola(g, 1.2, 0xffd23f, 0, 2.6, 0);
      caja(g, 2.6, 0.35, 0.35, 0xf2a03d, -1.6, 2.6, 0);
      caja(g, 2.2, 0.3, 0.3, 0x8a939c, 1.2, 0.9, 0);
    },
    (g) => {
      caja(g, 3.0, 0.22, 0.5, 0x9fd4e8, -0.4, 2.8, 0).rotation.z = 0.25;
      caja(g, 2.6, 0.2, 0.45, 0x7fb2d9, 0.3, 2.0, 0.3).rotation.z = -0.2;
      caja(g, 2.2, 0.18, 0.4, 0xbfe3f2, -0.2, 1.25, -0.2).rotation.z = 0.3;
      cil(g, 0.14, 0.2, 1.2, 0x8a6a44, -1.6, 0.6, 0, 8);
    },
    (g) => {
      caja(g, 0.7, 0.25, 3.4, 0x3d9bd9, 0, 0.15, 0).rotation.y = 0.4;
      caja(g, 0.6, 0.25, 2.6, 0x3d9bd9, 0.9, 0.15, 0.8).rotation.y = -0.5;
      caja(g, 0.55, 0.25, 2.0, 0x57b8e8, -0.8, 0.15, -0.9).rotation.y = 0.9;
      bola(g, 0.5, 0x9aa0a6, 1.7, 0.3, -1.2);
    },
    (g) => {
      caja(g, 3.2, 0.5, 2.6, 0xd9c98a, 0, 0.25, 0);
      const arb = FND.prop('arbol', { h: 3.4, semilla: 21 }); arb.position.set(-0.8, 0.4, 0); g.add(arb);
      const arb2 = FND.prop('arbusto', { r: 0.9 }); arb2.position.set(1.1, 0.4, 0.5); g.add(arb2);
      bola(g, 0.55, 0x7ec3ee, 1.2, 0.55, -0.7).scale.y = 0.4;
    },
    (g) => {
      caja(g, 3.2, 0.6, 2.6, 0xe0bd7f, 0, 0.3, 0);
      bola(g, 0.8, 0xffffff, -0.9, 0.85, 0.4).scale.y = 0.55;
      bola(g, 0.65, 0xffffff, 0.9, 0.8, -0.4).scale.y = 0.5;
      caja(g, 0.2, 1.6, 0.2, 0x9fd4e8, 0, 1.4, 0).rotation.z = 0.5;
    },
    (g) => {
      const cono = cil(g, 0.3, 1.7, 2.6, 0x7fb2d9, 0, 2.2, 0, 14); cono.rotation.x = Math.PI;
      bola(g, 0.5, 0x5a87b8, 0, 3.8, 0);
      caja(g, 1.8, 0.9, 0.9, 0xb5854d, 0, 0.45, 0).rotation.y = 0.4;
    },
    (g) => {
      bola(g, 0.7, 0xe2574c, -1.3, 1.6, 0);
      bola(g, 0.7, 0x57b84a, 0, 1.6, 0);
      bola(g, 0.7, 0xf2c53d, 1.3, 1.6, 0);
      bola(g, 0.7, 0x9fd4e8, 0, 0.6, 0);
      cil(g, 0.12, 0.16, 1.0, 0x8a6a44, 0, 0.5, 0, 8);
    },
    (g) => {
      bola(g, 1.15, 0xffd23f, 0.6, 2.5, 0);
      caja(g, 2.4, 0.32, 0.32, 0xf2a03d, 1.8, 2.5, 0);
      const cart = FND.prop('cartel', { texto: 'OESTE', semilla: 14 }); cart.scale.setScalar(0.62); cart.position.set(-1.4, 0, 0); g.add(cart);
    },
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(POSB[i][0], 0, POSB[i][1]); scene.add(g);
    builders[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#c98a5a', iris: '#2e2015', pelo: '#1e1a16', estiloPelo: 'coleta', ropa: '#7a4fb0', vestido: '#4fc3c3', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'preocupada', 'normal', 'feliz', 'preocupada', 'sorpresa', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6, 0, -10);
FND.sombra(scene, { x: -6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [11, 10, 3], p1: [9, 9, 0], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [6, 5.5, 1], p1: [4.5, 5, -2], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [10, 9, 4], p1: [8.5, 8, 1], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [6.5, 7, 2], p1: [5, 6.2, -1], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [4, 4.5, -2], p1: [3, 4, -4], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [8, 6.5, 1], p1: [6.5, 5.8, -2], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [6.5, 8, -7], p1: [5, 7.2, -10], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [-10, 10.5, -3], p1: [-8, 9.5, -6], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
];;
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
const ESC_BEAT = [1, 1, 1, 1, 1, 1, 1.6, 1.1];
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  // detalle extra solo visible en su beat
  cielo7.visible = (b === 6); cielo8.visible = (b === 7);
  extra7.visible = (b === 6); extra8.visible = (b === 7);
  marco7.visible = (b === 6); marco8.visible = (b === 7);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar((0.7 + 0.3 * kBeat) * ESC_BEAT[i]); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  const dir = b >= 1 ? -1 : 1;
  hero.userData.planeta.rotation.y = t * 0.35 * dir;
  hero.userData.flecha.rotation.y = t * 0.35 * dir;
  hero.userData.flecha.rotation.z = lerp(hero.userData.flecha.rotation.z, dir > 0 ? 0 : Math.PI, 0.08);
  hero.userData.sol.position.x = lerp(hero.userData.sol.position.x, b >= 1 ? -13 : 13, 0.05);
  hero.userData.islas.forEach((g, i) => { g.rotation.y = t * 0.3 + i * 1.7; g.position.y = g.userData.by + Math.sin(t * 0.9 + i * 2.1) * 0.25; });
  hero.position.y = 7.2 + Math.sin(t * 0.7) * 0.3;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
