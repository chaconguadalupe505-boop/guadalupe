// ================= ¿QUÉ PASARÍA SI…? · ARENAS MOVEDIZAS (muestra SixEqualsThree) =================
// El personaje YA está en el problema en el fotograma 1: escalada por fases con
// MEDIDOR de hundimiento visible, números reales y cierre con lección + gancho.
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
FND.cielo(scene, { arriba: '#3a6ea8', medio: '#8fc3e8', abajo: '#ffe9b0', nubes: 26, semilla: 71 });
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
function anillo(padre, r, tube, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 30), TOON(color));
  m.rotation.x = Math.PI / 2; m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- entorno: orilla de río en 3 capas ----------
const HOYO = { x: 0, z: -14 };
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'colinas', color: 0x6f9a52, ancho: 360, alto: 64, y: 17, z: -95, semilla: 72 });
  FND.suelo(scene, { color: 0x77a653, manchas: ['#5d9a41', '#8fbf62', '#4e8a38'], radio: 78, x: 0, z: -25, y: -0.02, rep: 10, semilla: 73 });
  // banda de río al fondo (azul, con franja clara de corriente)
  caja(entorno, 150, 0.25, 13, 0x3d8bd9, 0, 0.06, -40);
  caja(entorno, 150, 0.3, 3.2, 0x7ec3ee, 0, 0.09, -38);
  caja(entorno, 150, 0.28, 1.4, 0xbfe3f2, 0, 0.1, -43);
  // orilla de arena entre la hierba y el agua
  const orilla = cil(entorno, 34, 34, 0.16, 0xd9bd7f, 0, 0.02, -52, 36); orilla.scale.z = 0.32;
  // sol grande con halo + nube extra
  bola(entorno, 3.2, 0xffd23f, -24, 19, -52);
  const halo = bola(entorno, 5.0, 0xffe98a, -24, 19, -53); halo.material.transparent = true; halo.material.opacity = 0.35;
  const nubeX = FND.prop('nube', {}); nubeX.position.set(22, 17, -50); nubeX.scale.setScalar(1.8); entorno.add(nubeX);
  // hoyo de arena húmeda: cráter bajo con borde de bolas achatadas
  const crater = cil(entorno, 5.6, 6.6, 0.55, 0xcbb27f, HOYO.x, 0.16, HOYO.z, 28);
  const centroHoyo = cil(entorno, 4.6, 5.2, 0.62, 0xbfa96e, HOYO.x, 0.2, HOYO.z, 24);
  const rngB = rngSemilla(74);
  for (let i = 0; i < 14; i++) {
    const a = (i / 14) * Math.PI * 2 + rngB() * 0.3;
    const b = bola(entorno, 0.65 + rngB() * 0.5, i % 2 ? 0xd9c184 : 0xc4ab6d,
      HOYO.x + Math.cos(a) * 5.6, 0.32, HOYO.z + Math.sin(a) * 5.2);
    b.scale.y = 0.45;
  }
  // árboles, rocas y carteles alrededor (fuera del hoyo)
  const props = [
    ['arbol', { h: 7, semilla: 5 }, -13, -22], ['arbol', { h: 5.5, semilla: 9 }, 13, -24],
    ['arbol', { h: 6.2, semilla: 17 }, -21, -30], ['arbol', { h: 5, semilla: 23 }, 9, -30],
    ['arbol', { h: 4.6, semilla: 29 }, -14, -10], ['arbol', { h: 6.6, semilla: 31 }, 20, -18],
    ['arbusto', { r: 1.5 }, -17, -13], ['arbusto', { r: 1.2 }, 17, -8], ['arbusto', { r: 1.7 }, 5, -31],
    ['arbusto', { r: 1.1 }, -11, -5], ['roca', { r: 0.9, semilla: 4 }, 16, -12], ['roca', { r: 1.3, semilla: 19 }, -15, -31],
    // (el árbol que estaba en (-8,-6) se movió: quedaba pegado a la cámara del plano 3)
    ['roca', { r: 0.7, semilla: 13 }, 11, -5], ['roca', { r: 1.0, semilla: 37 }, -19, -20],
    ['cartel', { texto: '¡CUIDADO!', semilla: 8 }, -9.5, -20], ['cartel', { texto: 'EL RÍO', semilla: 12 }, 12, -27],
    ['flor', { color: 0xf2a03d }, -9, -10], ['flor', { color: 0xe88bb0 }, 7, -7], ['flor', { color: 0xffffff }, -18, -17],
    ['flor', { color: 0xd2483d }, 15, -29], ['hongo', {}, -7, -18], ['tronco', {}, 19, -7],
    ['cerca', {}, 23, -31], ['pala', {}, -6.5, -8], ['cubo', { color: 0xd2483d }, 6.8, -8.5],
  ];
  for (const [tipo, opts, px, pz] of props) {
    const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); entorno.add(p);
  }
  FND.particulas(scene, { n: 70, color: 0xf2dfa0, size: 0.4, centro: [0, 6, -15], dims: [40, 11, 24], vel: 0.3, opacidad: 0.5, semilla: 75 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
}
// pasto y flores SOLO fuera del hoyo
FND.pasto(scene, { n: 240, cx: 0, cz: -16, rx: 32, rz: 19, semilla: 76, evitar: { x: HOYO.x, z: HOYO.z, r: 7 } });
FND.floresCampo(scene, { n: 60, cx: 0, cz: -16, rx: 30, rz: 18, semilla: 77, evitar: { x: HOYO.x, z: HOYO.z, r: 7 } });
// ---------- MEDIDOR de hundimiento (visible en los planos anchos) ----------
const medidor = new THREE.Group(); medidor.position.set(4.7, 0, -14.5); scene.add(medidor);
let barraMedidor;
{
  caja(medidor, 1.5, 5.2, 0.12, 0xf7f1de, 0, 2.6, -0.18);
  caja(medidor, 0.2, 5.4, 0.2, 0x7a5230, -0.85, 2.7, 0);
  caja(medidor, 0.2, 5.4, 0.2, 0x7a5230, 0.85, 2.7, 0);
  barraMedidor = caja(medidor, 0.8, 1, 0.3, 0xd2483d, 0, 0.5, 0);
  caja(medidor, 1.7, 0.5, 0.3, 0xf2a03d, 0, 5.35, 0);
  const etiquetas = [['TOBILLOS', 0.55], ['RODILLAS', 1.85], ['CINTURA', 3.15], ['PECHO', 4.45]];
  etiquetas.forEach(([txt, hy], i) => {
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.4, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.42); c.position.set(1.85, hy - 0.55, 0); medidor.add(c);
    caja(medidor, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
}
// ---------- personaje explorador (en el hoyo) ----------
const CFG = { piel: '#e8a878', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'gorra', ropa: '#3d7bd9', acento: '#f2a03d', camisa: '#f7f1de' };
const CARAS = ['sorpresa', 'preocupada', 'preocupada', 'normal', 'preocupada', 'cansado', 'normal', 'feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(HOYO.x, 0, HOYO.z); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0], 0, 0, 0);
FND.sombra(scene, { x: HOYO.x, z: HOYO.z + 1, r: 2.2, op: 0.35 });
// montículo de arena alrededor de la cintura (crece con el hundimiento, tapa la unión)
const monticulo = bola(scene, 1.55, 0xcbb27f, HOYO.x, 0.05, HOYO.z + 0.85);
monticulo.scale.set(1.25, 0.5, 0.75);
bola(scene, 0.8, 0xd9c184, HOYO.x - 1.15, 0.12, HOYO.z + 1.15).scale.set(1.2, 0.45, 0.8);
bola(scene, 0.7, 0xbfa96e, HOYO.x + 1.25, 0.1, HOYO.z + 1.05).scale.set(1.2, 0.45, 0.8);
const SINK = [0.1, 0.5, 0.95, 1.45, 1.85, 1.85, 1.1, 0];
const CHARX = [0, 0, 0, 0, 0, 0, 0, 3.6];
const CHARZ = [-14, -14, -14, -14, -14, -14, -14, -10.5];
// ---------- grupos por beat: uno por frase ----------
const beatGrupos = [];
{
  const builders = [
    (g) => { // b1: anillos de arena expandiéndose alrededor del pie
      g.userData.anillos = [anillo(g, 1.1, 0.09, 0xa8905a, 0, 0.42, 0.6), anillo(g, 1.8, 0.1, 0xbfa96e, 0, 0.4, 0.6), anillo(g, 2.5, 0.11, 0xd9c184, 0, 0.38, 0.6)];
      bola(g, 0.5, 0xd9c184, -1.8, 0.25, 1.8).scale.y = 0.5;
      bola(g, 0.42, 0xc4ab6d, 1.9, 0.22, 1.5).scale.y = 0.5;
      const cart = FND.prop('cartel', { texto: '¡SE HUNDE!', semilla: 51 }); cart.scale.setScalar(0.7); cart.position.set(-3.6, 0, -1); g.add(cart);
    },
    (g) => { // b2: grumos de arena cerrándose como cemento sobre las piernas
      for (const [bx, by, bz, r] of [[-0.9, 0.5, 0.9, 0.55], [0.9, 0.6, 0.9, 0.62], [-0.5, 0.95, 1.0, 0.5], [0.55, 1.1, 1.0, 0.55], [0, 0.75, 1.2, 0.7], [-1.3, 0.3, 0.6, 0.45], [1.35, 0.35, 0.6, 0.48]]) {
        const b = bola(g, r, 0xb8a06a, bx, by, bz); b.scale.y = 0.72;
      }
      caja(g, 2.4, 0.5, 0.9, 0x9aa0a6, 0, 0.25, 1.6).rotation.z = 0.06; // bloque de "cemento fresco"
      caja(g, 1.8, 0.4, 0.8, 0x8a939c, 0.4, 0.68, 1.55).rotation.z = -0.08;
      const cart = FND.prop('cartel', { texto: '¡CEMENTO!', semilla: 52 }); cart.scale.setScalar(0.66); cart.position.set(2.6, 0, 0.5); g.add(cart);
    },
    (g) => { // b3: CORTE lateral — bloque de capas junto al hoyo + gotas
      const bx = -4.6, bz = -1.5;
      caja(g, 3.8, 0.95, 2.2, 0x3d8bd9, bx, 0.48, bz);            // capa de agua (abajo)
      caja(g, 3.8, 1.05, 2.2, 0xa8905a, bx, 1.48, bz);            // arena mojada
      caja(g, 3.8, 0.95, 2.2, 0xe3cd96, bx, 2.5, bz);             // arena seca (arriba)
      caja(g, 3.9, 0.14, 2.3, 0x7a5230, bx, 3.02, bz);
      for (let i = 0; i < 6; i++) bola(g, 0.16, 0x7ec3ee, bx - 1.4 + i * 0.55, 0.85, bz + 1.25);
      for (let i = 0; i < 4; i++) { const d = bola(g, 0.13, 0x3d8bd9, bx - 1.1 + i * 0.7, 2.1 - (i % 2) * 0.5, bz + 1.22); d.scale.y = 1.5; }
      const cart = FND.prop('cartel', { texto: 'AGUA', semilla: 53 }); cart.scale.setScalar(0.55); cart.position.set(bx, 0, bz + 2.2); g.add(cart);
      const cart2 = FND.prop('cartel', { texto: 'ARENA', semilla: 54 }); cart2.scale.setScalar(0.55); cart2.position.set(bx + 0.4, 2.6, bz + 2.2); g.add(cart2);
    },
    (g) => { // b4: cartel 2× MÁS DENSA + flotación estable a la cintura
      const cart = FND.prop('cartel', { texto: '2× MÁS DENSA', semilla: 55, ancho: 5.6, alto: 1.7, h: 2.6 });
      cart.scale.setScalar(0.78); cart.position.set(-3.0, 0, -1.5); g.add(cart);
      g.userData.anillos = [anillo(g, 1.7, 0.1, 0x7ec3ee, 0, 0.45, 0.7), anillo(g, 2.3, 0.09, 0xbfe3f2, 0, 0.43, 0.7)];
      bola(g, 0.45, 0xffffff, -1.6, 0.4, 1.6).scale.y = 0.5;
      bola(g, 0.38, 0xffffff, 1.7, 0.38, 1.4).scale.y = 0.5;
    },
    (g) => { // b5: pánico — salpicaduras y superficie ondulada
      g.userData.gotas = [];
      const rngS = rngSemilla(56);
      for (let i = 0; i < 16; i++) {
        const a = rngS() * Math.PI * 2, rr2 = 1.2 + rngS() * 1.6;
        const d = bola(g, 0.06 + rngS() * 0.07, i % 3 ? 0xcbb27f : 0x7ec3ee, Math.cos(a) * rr2, 0.5 + rngS() * 0.7, 0.6 + Math.sin(a) * rr2 * 0.7);
        d.scale.y = 1.5; d.userData.fase = rngS() * 6.28; d.userData.y0 = d.position.y; g.userData.gotas.push(d);
      }
      g.userData.anillos = [anillo(g, 1.4, 0.12, 0xa8905a, 0, 0.42, 0.6), anillo(g, 2.1, 0.12, 0xbfa96e, 0, 0.4, 0.6), anillo(g, 2.9, 0.12, 0xd9c184, 0, 0.38, 0.6)];
      const cart = FND.prop('cartel', { texto: '¡NO PATALEES!', semilla: 57 }); cart.scale.setScalar(0.62); cart.position.set(-4.0, 0, -1); g.add(cart);
    },
    (g) => { // b6: un auto sencillo junto al hoyo + anillos de succión bajo el pie
      const auto = new THREE.Group(); auto.position.set(-4.9, 0, 1.0); auto.rotation.y = 0.35; g.add(auto);
      caja(auto, 3.6, 0.95, 1.9, 0xd2483d, 0, 0.95, 0);
      caja(auto, 1.9, 0.85, 1.7, 0xb03024, -0.2, 1.8, 0);
      caja(auto, 1.5, 0.6, 1.74, 0xbfe3f2, -0.2, 1.82, 0);
      caja(auto, 3.7, 0.3, 1.95, 0x37424e, 0, 0.42, 0);
      for (const [wx, wz] of [[-1.25, 0.95], [1.25, 0.95], [-1.25, -0.95], [1.25, -0.95]]) {
        const rueda = cil(auto, 0.48, 0.48, 0.25, 0x2e2a26, wx, 0.48, wz, 14); rueda.rotation.x = Math.PI / 2;
        bola(auto, 0.18, 0x9aa0a6, wx, 0.48, wz + (wz > 0 ? 0.14 : -0.14));
      }
      bola(auto, 0.16, 0xffd23f, 1.85, 1.0, 0.6); bola(auto, 0.16, 0xffd23f, 1.85, 1.0, -0.6);
      const cart = FND.prop('cartel', { texto: '¡UN AUTO!', semilla: 58 }); cart.scale.setScalar(0.66); cart.position.set(-3.6, 0, 3.6); g.add(cart);
      g.userData.anillos = [anillo(g, 0.9, 0.1, 0x8a6a44, 0, 0.44, 0.7), anillo(g, 1.5, 0.1, 0xa8905a, 0, 0.42, 0.7)];
    },
    (g) => { // b7: flechas circulares girando junto a las piernas (el personaje se reclina en posar)
      g.userData.flechas = [];
      for (const [fx, fy, fz, s] of [[-1.7, 0.8, 1.6, 1], [1.7, 0.8, 1.6, 1]]) {
        const fl = new THREE.Group(); fl.position.set(fx, fy, fz); fl.scale.setScalar(s); g.add(fl);
        const arco = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.1, 8, 24, Math.PI * 1.4), TOON(0x3d8bd9));
        fl.add(arco);
        const punta = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.55, 10), TOON(0x3d8bd9));
        punta.position.set(0.85, 0, 0); punta.rotation.z = -Math.PI / 2; fl.add(punta);
        g.userData.flechas.push(fl);
      }
      const cart = FND.prop('cartel', { texto: 'CÍRCULOS', semilla: 59 }); cart.scale.setScalar(0.62); cart.position.set(3.8, 0, 0.5); g.add(cart);
      bola(g, 0.4, 0x7ec3ee, -0.8, 0.35, 2.2).scale.set(1.4, 0.4, 1);
      bola(g, 0.34, 0xbfe3f2, 0.9, 0.33, 2.3).scale.set(1.4, 0.4, 1);
    },
    (g) => { // b8: tierra firme + gancho (el personaje ya está en la hierba, ver CHARX)
      const cart = FND.prop('cartel', { texto: 'TIERRA FIRME', semilla: 60, ancho: 5.2, alto: 1.6, h: 2.4 });
      cart.scale.setScalar(0.8); cart.position.set(1.2, 0, -3.4); g.add(cart);
      const gancho = FND.prop('cartel', { texto: '¿Y EL LODO?', semilla: 61, ancho: 5.2, alto: 1.6, h: 2.4 });
      gancho.scale.setScalar(0.8); gancho.position.set(-3.4, 0, -3.2); gancho.rotation.y = 0.3; g.add(gancho);
      const fl = FND.prop('flor', { color: 0xe88bb0 }); fl.position.set(1.2, 0, 1.8); g.add(fl);
      const fl2 = FND.prop('flor', { color: 0xf2a03d }); fl2.position.set(5.2, 0, 0.8); g.add(fl2);
    },
  ];
  const POSG = [[0, -14], [0, -14], [0, -14], [0, -14], [0, -14], [0, -14], [0, -14], [3.6, -10.5]];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(POSG[i][0], 0, POSG[i][1]); scene.add(g);
    builders[i](g);
    beatGrupos.push(g);
  }
}
// ---- cámara: 8 planos distintos (el 8 repite el 1: bucle)
const PLANOS = [
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.6, 2.4, -14], l1: [0.6, 2.4, -14] },
  { p0: [2.4, 1.7, -3], p1: [2.0, 1.4, -5], l0: [0, 0.9, -14], l1: [0, 0.9, -14] },
  { p0: [-10.5, 4.2, -5], p1: [-9.5, 3.6, -7], l0: [-1.8, 1.9, -15], l1: [-1.8, 1.9, -15] },
  { p0: [0.5, 5.2, 3], p1: [0.5, 4.7, 0], l0: [0.6, 2.4, -14], l1: [0.6, 2.4, -14] },
  { p0: [0, 3.6, -5.5], p1: [0, 3.3, -7], l0: [0, 1.5, -14], l1: [0, 1.5, -14] },
  { p0: [2.3, 2.9, -3], p1: [1.8, 2.6, -4.5], l0: [-1.6, 1.4, -13], l1: [-1.6, 1.4, -13] },
  { p0: [0, 10.5, -3.5], p1: [0, 9.5, -5.5], l0: [0, 0.6, -14], l1: [0, 0.6, -14] },
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.6, 2.4, -14], l1: [0.6, 2.4, -14] },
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
  // personaje: hundimiento por beat (yBase), posición y reclinado del beat 7
  persGrupo.position.set(CHARX[b], 0, CHARZ[b]);
  persGrupo.rotation.x = (b === 6) ? -0.85 : 0;
  persGrupo.rotation.z = (b === 6) ? 0.12 : 0;
  animarChar(pers, TEX_P, t, b, PIE - SINK[b]);
  // montículo: sigue al personaje y crece con el hundimiento; fuera en el beat 8
  monticulo.visible = (b !== 7);
  monticulo.position.x = CHARX[b];
  monticulo.position.z = CHARZ[b] + 0.85;
  const escM = (0.75 + SINK[b] * 0.38) * (b === 6 ? 0.68 : 1);
  monticulo.scale.set(1.25 * escM, 0.26 * escM + 0.05 * Math.sin(t * 2.2), 0.75 * escM);
  // medidor: la barra sigue el nivel de hundimiento del beat
  const nivel = 0.35 + (SINK[b] / 1.85) * 4.3;
  barraMedidor.scale.y = nivel;
  barraMedidor.position.y = 0.25 + nivel / 2;
  medidor.visible = true;
  // grupos por beat + su animación propia
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (!g.visible) return;
    if (g.userData.anillos) g.userData.anillos.forEach((a, j) => {
      const s = 1 + Math.sin(t * 2.4 - j * 0.9) * 0.10;
      a.scale.set(s, s, 1);
    });
    if (g.userData.gotas) g.userData.gotas.forEach(d => {
      d.position.y = d.userData.y0 + Math.abs(Math.sin(t * 3.2 + d.userData.fase)) * 0.55;
    });
    if (g.userData.flechas) g.userData.flechas.forEach((f, j) => {
      f.rotation.z = t * (j ? -2.2 : 2.2);
    });
    g.position.y = (i === 3) ? Math.sin(t * 1.6) * 0.03 : 0;
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
