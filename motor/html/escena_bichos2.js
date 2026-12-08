// ================= BICHOS EN 60 · LAS HORMIGAS QUE TIENEN GRANJAS DE HONGOS =================
// Sendero en la selva: una fila de hormigas lleva hojas verdes gigantes como sombrillas hasta un hormiguero en corte con cámaras de hongos. Una niña científica con lupa lo observa todo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecc8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2ffe8, 0x4a6a3a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff2b8, 1.45); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6ab5d9', medio: '#b8e2f2', abajo: '#e8f7d8', nubes: 22, semilla: 111 });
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
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'bosque', color: 0x6aa85e, ancho: 360, alto: 56, y: 15, z: -125, semilla: 112 });
  FND.suelo(scene, { color: 0x8a9a5e, radio: 74, x: 0, z: -25, y: -0.02, rep: 9, semilla: 113 });
  const p1 = FND.prop('arbol', { h: 8, semilla: 5 }); p1.position.set(-15, 0, -16); entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 9, semilla: 15 }); p2.position.set(16, 0, -20); entorno.add(p2);
  const p3 = FND.prop('planta', { semilla: 6 }); p3.position.set(-10, 0, -8); entorno.add(p3);
  const p4 = FND.prop('planta', { semilla: 16 }); p4.position.set(11, 0, -9); entorno.add(p4);
  const p5 = FND.prop('flor', { semilla: 8 }); p5.position.set(-7, 0, -6); entorno.add(p5);
  const p6 = FND.prop('flor', { semilla: 18 }); p6.position.set(8, 0, -6.5); entorno.add(p6);
  const p7 = FND.prop('hongo', { semilla: 9 }); p7.position.set(-13, 0, -11); entorno.add(p7);
  const p8 = FND.prop('tronco', { semilla: 7 }); p8.position.set(14, 0, -12); entorno.add(p8);
  const p9 = FND.prop('arbusto', { semilla: 11 }); p9.position.set(-18, 0, -24); entorno.add(p9);
  // capa lejana viva: árboles altos cuyas copas entran en el tercio superior
  const t1 = FND.prop('arbol', { h: 14, semilla: 31 }); t1.position.set(-25, 0, -30); entorno.add(t1);
  const t2 = FND.prop('arbol', { h: 15, semilla: 32 }); t2.position.set(25, 0, -34); entorno.add(t2);
  const t3 = FND.prop('arbol', { h: 12, semilla: 33 }); t3.position.set(-31, 0, -13); entorno.add(t3);
  const t4 = FND.prop('arbol', { h: 13, semilla: 34, frutos: 0xd2483d }); t4.position.set(30, 0, -15); entorno.add(t4);
  const t5 = FND.prop('arbol', { h: 11, semilla: 35 }); t5.position.set(4, 0, -40); entorno.add(t5);
  const b1 = FND.prop('arbusto', { semilla: 36, flores: 0xf2c53d }); b1.position.set(-21, 0, -6); entorno.add(b1);
  const b2 = FND.prop('arbusto', { semilla: 37, flores: 0xe77fb1 }); b2.position.set(21, 0, -7); entorno.add(b2);
  const b3 = FND.prop('arbusto', { semilla: 38 }); b3.position.set(0, 0, -33); entorno.add(b3);
  // nubes 3D repartidas por el cielo
  const n1 = FND.prop('nube', { semilla: 41 }); n1.position.set(-17, 17, -46); n1.scale.setScalar(1.7); entorno.add(n1);
  const n2 = FND.prop('nube', { semilla: 42 }); n2.position.set(15, 20, -56); n2.scale.setScalar(2.0); entorno.add(n2);
  const n3 = FND.prop('nube', { semilla: 43 }); n3.position.set(1, 15, -36); n3.scale.setScalar(1.3); entorno.add(n3);
  const n4 = FND.prop('nube', { semilla: 44 }); n4.position.set(-27, 19, -58); n4.scale.setScalar(1.5); entorno.add(n4);
  // pájaros lejanos (siluetas en V) cruzando el cielo
  const pajaro = (x, y, z, s) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); entorno.add(g);
    const a = caja(g, 1.5, 0.09, 0.34, 0x2e3a46, -0.7, 0, 0); a.rotation.z = 0.55;
    const b = caja(g, 1.5, 0.09, 0.34, 0x2e3a46, 0.7, 0, 0); b.rotation.z = -0.55;
  };
  pajaro(-9, 16, -34, 1); pajaro(-6.5, 17.5, -36, 0.8); pajaro(11, 15, -30, 0.9); pajaro(14, 16.5, -33, 0.7); pajaro(0, 19, -44, 1.1);
  // suelo vivo: pasto, flores, hojas caídas y el sendero de tierra al hormiguero
  FND.pasto(scene, { n: 240, cx: 0, cz: -15, rx: 34, rz: 18, semilla: 121 });
  FND.floresCampo(scene, { n: 80, cx: 0, cz: -15, rx: 32, rz: 17, semilla: 122 });
  for (let i = 0; i < 16; i++) {
    const hx = -26 + (i * 37 % 52), hz = -4 - (i * 13 % 26);
    const h = bola(entorno, 0.55 + (i % 3) * 0.18, [0x77b255, 0xa8b84a, 0xd8b84a, 0x57b84a][i % 4], hx, 0.06, hz);
    h.scale.set(1.3, 0.16, 1);
  }
  for (let i = 0; i < 11; i++) {
    const k = i / 10, px = 1.5 + k * 5 + Math.sin(k * 5) * 1.2, pz = 5 - k * 22;
    const d = cil(entorno, 1.35 + (i % 2) * 0.35, 1.35 + (i % 2) * 0.35, 0.07, i % 2 ? 0xc9b083 : 0xbb9d6e, px, 0.035, pz, 14);
    d.scale.z = 0.8;
  }
  const r1 = FND.prop('roca', { r: 0.9, semilla: 45 }); r1.position.set(-9, 0, -3); entorno.add(r1);
  const r2 = FND.prop('roca', { r: 0.6, semilla: 46 }); r2.position.set(13, 0, -4); entorno.add(r2);
  const h9 = FND.prop('hongo', { semilla: 47 }); h9.position.set(18, 0, -18); entorno.add(h9);
  const h10 = FND.prop('hongo', { semilla: 48 }); h10.position.set(-19, 0, -19); entorno.add(h10);
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.42, centro: [0, 6, -14], dims: [38, 12, 24], vel: 0.3, opacidad: 0.55, semilla: 114 });
}
// ---------- hero: la hormiga gigante con su hoja-sombrilla y el hormiguero en corte ----------
const hero = new THREE.Group(); hero.position.set(-2, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1, r: 5.5, op: 0.35 });
const hormiga = new THREE.Group(); hormiga.position.set(-3.5, 0, 1); hero.add(hormiga);
{
  const abd = bola(hormiga, 1.25, 0xa85a2e, -1.9, 1.5, 0); abd.scale.set(1.35, 1, 1);
  bola(hormiga, 0.85, 0xb96a36, -0.35, 1.45, 0);
  bola(hormiga, 0.95, 0xa85a2e, 1.15, 1.8, 0);
  bola(hormiga, 0.14, 0x1e1a16, 0.85, 2.05, 0.82); bola(hormiga, 0.14, 0x1e1a16, 0.85, 2.05, -0.82);
  const a1 = cil(hormiga, 0.05, 0.05, 1.1, 0x8a4a24, 1.6, 2.9, 0.4, 6); a1.rotation.z = -0.7; a1.rotation.x = 0.4;
  const a2 = cil(hormiga, 0.05, 0.05, 1.1, 0x8a4a24, 1.6, 2.9, -0.4, 6); a2.rotation.z = -0.7; a2.rotation.x = -0.4;
  [[-0.9, 0.75], [0.1, 0.8], [0.9, 0.7], [-0.9, -0.75], [0.1, -0.8], [0.9, -0.7]].forEach(p => {
    const pata = cil(hormiga, 0.07, 0.05, 1.6, 0x8a4a24, p[0], 0.75, p[1], 6);
    pata.rotation.x = p[1] > 0 ? 0.65 : -0.65;
  });
}
const hojaHero = new THREE.Group(); hojaHero.position.set(1.3, 3.6, 0); hormiga.add(hojaHero);
{
  const h = bola(hojaHero, 1.7, 0x57b84a, 0, 0, 0); h.scale.set(1.25, 0.28, 1);
  const t = cil(hojaHero, 0.06, 0.06, 1.3, 0x3d8a34, 0, -0.75, 0, 6); t.rotation.z = 0.25;
}
hero.userData.hormiga = hormiga; hero.userData.hoja = hojaHero;
// la fila de hormigas pequeñas con hojas por el sendero
const fila = new THREE.Group(); hero.add(fila);
const filaHormigas = [];
for (let i = 0; i < 5; i++) {
  const h = new THREE.Group(); h.position.set(-11 + i * 3.4, 0, 4.5 - (i % 2) * 0.7); fila.add(h);
  bola(h, 0.42, 0xa85a2e, -0.5, 0.5, 0); bola(h, 0.34, 0xb96a36, 0.15, 0.52, 0); bola(h, 0.36, 0xa85a2e, 0.7, 0.62, 0);
  const hj = bola(h, 0.62, 0x6ac45e, 0.7, 1.45, 0); hj.scale.set(1.2, 0.3, 1);
  filaHormigas.push(h);
}
hero.userData.fila = filaHormigas;
// el hormiguero en corte: montículo con cámaras de hongos visibles
const hormiguero = new THREE.Group(); hormiguero.position.set(8.5, 0, -1); hero.add(hormiguero);
FND.sombra(hormiguero, { x: 0, z: 0, r: 5, op: 0.35 });
{
  const monte = cil(hormiguero, 1.2, 4.6, 3.6, 0x9a7a52, 0, 1.8, 0, 14);
  cil(hormiguero, 0.75, 0.75, 0.5, 0x4a3826, 0, 3.7, 0, 12);
  caja(hormiguero, 9.5, 3.4, 5.5, 0x7a5c3e, 0, -1.55, 0);
  // cámaras subterráneas con jardines de hongos blancos
  [[-2.6, -1.5], [0.2, -1.7], [2.9, -1.4]].forEach((c, i) => {
    const cam = bola(hormiguero, 1.35, 0x5e4630, c[0], c[1], 2.85); cam.scale.set(1.25, 0.95, 0.5);
    for (let j = 0; j < 4; j++) {
      const hg = bola(hormiguero, 0.3, 0xf7f2e2, c[0] - 0.6 + j * 0.42, c[1] - 0.35, 3.1);
      hg.scale.y = 1.25;
      cil(hormiguero, 0.05, 0.05, 0.35, 0xe8e0cc, c[0] - 0.6 + j * 0.42, c[1] - 0.75, 3.1, 6);
    }
  });
  cil(hormiguero, 0.35, 0.35, 2.6, 0x5e4630, 0, 0.6, 2.8, 8).rotation.x = 0.15;
}
hero.userData.hormiguero = hormiguero;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.35 }); beatGrupos.push(g); return g; }
{ // 1: el huerto bajo tierra en miniatura: cámara con hongos
  const g = grupoBeat(-13, -11);
  caja(g, 3.6, 2.2, 2.2, 0x7a5c3e, 0, 0.4, 0);
  const cam = bola(g, 1.15, 0x5e4630, 0, 0.7, 1.15); cam.scale.set(1.3, 0.9, 0.5);
  bola(g, 0.4, 0xf7f2e2, -0.5, 0.75, 1.35); bola(g, 0.48, 0xf7f2e2, 0.35, 0.85, 1.35); bola(g, 0.34, 0xf7f2e2, 0.95, 0.65, 1.3);
  const hj = bola(g, 0.6, 0x6ac45e, 0, 2.2, 0); hj.scale.set(1.2, 0.3, 1);
}
{ // 2: la fila con hojas-sombrilla por el sendero
  const g = grupoBeat(-8.5, -9);
  caja(g, 4.6, 0.18, 1.3, 0xc9b083, 0, 0.09, 0, 0.2);
  for (let i = 0; i < 3; i++) {
    bola(g, 0.34, 0xa85a2e, -1.6 + i * 1.5, 0.45, 0.15 * (i % 2));
    const hj = bola(g, 0.58, 0x57b84a, -1.45 + i * 1.5, 1.3, 0.15 * (i % 2)); hj.scale.set(1.2, 0.3, 1);
  }
}
{ // 3: masticando hojas: una hoja a medio morder y la pasta
  const g = grupoBeat(-3.5, -8);
  const hj = bola(g, 1.15, 0x57b84a, -0.7, 1.3, 0); hj.scale.set(1.15, 0.9, 0.25);
  bola(g, 0.5, 0x8a9a5e, -1.55, 1.5, 0.15); bola(g, 0.45, 0x8a9a5e, -1.3, 0.9, 0.15);
  const pasta = bola(g, 0.85, 0x9aa86a, 1.1, 0.5, 0.3); pasta.scale.y = 0.55;
}
{ // 4: el hongo esponjoso creciendo en su cámara
  const g = grupoBeat(5.5, -8);
  const h1 = FND.prop('hongo', { semilla: 21 }); h1.position.set(-0.8, 0, 0); h1.scale.setScalar(1.5); g.add(h1);
  const h2 = FND.prop('hongo', { semilla: 22 }); h2.position.set(0.9, 0, 0.4); h2.scale.setScalar(1.1); g.add(h2);
  bola(g, 0.25, 0xffffff, 0, 2.9, 0); bola(g, 0.2, 0xffffff, 1.2, 3.3, 0); bola(g, 0.18, 0xffffff, -1.3, 3.2, 0);
}
{ // 5: la cosecha: canasta de hongos para la colonia
  const g = grupoBeat(10, -10);
  caja(g, 2.4, 1.1, 1.6, 0xa87c4c, 0, 0.55, 0);
  bola(g, 0.42, 0xf7f2e2, -0.7, 1.35, 0); bola(g, 0.48, 0xf7f2e2, 0.1, 1.45, 0.2); bola(g, 0.4, 0xf7f2e2, 0.8, 1.3, -0.1);
  bola(g, 0.3, 0xd98a4e, -1.7, 0.35, 0.6); bola(g, 0.26, 0xd98a4e, 1.8, 0.3, 0.5);
}
{ // 6: limpiando el huerto: escoba y hojas malas fuera
  const g = grupoBeat(10, -14);
  const p = FND.prop('pala', {}); p.position.set(-1.6, 0, 0.3); p.rotation.z = 0.6; p.scale.setScalar(1.5); g.add(p);
  // pila grande de hojas malas barridas
  const hj = bola(g, 1.15, 0x8a7a3a, 1.3, 0.5, 0.4); hj.scale.y = 0.55;
  const hj2 = bola(g, 0.85, 0xa88a3e, 0.5, 0.4, -0.5); hj2.scale.y = 0.5;
  const hj3 = bola(g, 0.7, 0x6a5a2e, 2.1, 0.35, -0.3); hj3.scale.y = 0.5;
  bola(g, 0.5, 0xd8b84a, 1.2, 1.15, 0.3); bola(g, 0.42, 0xb89a44, 0.2, 0.85, 0.6);
  // canasta de limpieza y un hongo bueno que se queda
  caja(g, 1.7, 0.95, 1.2, 0xa87c4c, -0.4, 0.48, 1.3);
  bola(g, 0.38, 0xf7f2e2, -0.7, 1.15, 1.3); bola(g, 0.34, 0xf7f2e2, 0.05, 1.1, 1.2);
  const hg = FND.prop('hongo', { semilla: 23 }); hg.position.set(2.6, 0, 1.2); hg.scale.setScalar(1.2); g.add(hg);
  // la hormiga obrera que ayuda empujando una hoja
  bola(g, 0.5, 0xa85a2e, -2.9, 0.55, -0.6); bola(g, 0.4, 0xb96a36, -2.2, 0.58, -0.6); bola(g, 0.42, 0xa85a2e, -1.6, 0.7, -0.6);
  const hj4 = bola(g, 0.8, 0x57b84a, -1.5, 1.6, -0.6); hj4.scale.set(1.2, 0.3, 1);
}
{ // 7: la ciudad subterránea: torres y túneles del hormiguero
  const g = grupoBeat(-11, -17);
  cil(g, 0.5, 1.5, 2.6, 0x9a7a52, -1, 1.3, 0, 12); cil(g, 0.4, 1.1, 1.9, 0xa87c4c, 1.1, 0.95, 0.3, 12);
  caja(g, 4.2, 1.3, 2.0, 0x7a5c3e, 0, -0.5, 0);
  bola(g, 0.55, 0x5e4630, -1.1, -0.4, 1.05); bola(g, 0.5, 0xf7f2e2, 0.9, -0.35, 1.05);
}
{ // 8: la granjera diminuta saludando con su hoja
  const g = grupoBeat(7, -20);
  bola(g, 0.62, 0xa85a2e, -0.65, 0.6, 0); bola(g, 0.5, 0xb96a36, 0.25, 0.62, 0); bola(g, 0.55, 0xa85a2e, 1.0, 0.8, 0);
  const hj = bola(g, 1.05, 0x6ac45e, 1.0, 2.1, 0); hj.scale.set(1.25, 0.3, 1);
  const c = FND.prop('cartel', { texto: '¡GRANJA!', semilla: 4 }); c.position.set(-2.2, 0, 0.3); c.scale.setScalar(0.85); g.add(c);
}
// personaje chibi cabeza grande: la niña ENTOMÓLOGA exploradora, sombrero ancho y lupa en mano
const CFG_P = { piel: '#a86a42', iris: '#2e2015', pelo: '#3a2a20', estiloPelo: 'sombreroAncho', sombrero: '#a87c4c', ropa: '#8a9a5e', camisa: '#f7f1de', acento: '#f2a03d', vestido: false, prop: 'lupa', brazos: 'lupa' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'normal', 'preocupada', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.5, 0, -11, 0.95);
FND.sombra(scene, { x: 6.5, z: -11, r: 1.85, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 10], l0: [-1, 3.5, -18], l1: [-1, 3.5, -18] },
  { p0: [5, 4.5, 1], p1: [3.5, 3.9, -2], l0: [-4, 2, -14], l1: [-4, 2, -14] },
  { p0: [10, 8, 5], p1: [8, 7, 1], l0: [3, 2, -20], l1: [3, 2, -20] },
  { p0: [6, 6, 2], p1: [4.5, 5.2, -1], l0: [0, 2.5, -15], l1: [0, 2.5, -15] },
  { p0: [3.5, 4, -3], p1: [2.5, 3.6, -5], l0: [-1, 2.5, -14], l1: [-1, 2.5, -14] },
  { p0: [8, 6, 1], p1: [6, 5.2, -2], l0: [0, 3, -13], l1: [0, 3, -13] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 3.5, -16], l1: [0, 3.5, -16] },
  { p0: [13, 10, 10], p1: [17, 12, 16], l0: [-1, 3.5, -18], l1: [-1, 3.5, -18] },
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
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  animarChar(pers, TEX_P, t, b, PIE * 0.95);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  hero.userData.hormiga.position.y = Math.abs(Math.sin(t * 3.2)) * 0.09;
  hero.userData.hormiga.rotation.y = Math.sin(t * 0.8) * 0.06;
  hero.userData.hoja.rotation.z = Math.sin(t * 2.2) * 0.12;
  hero.userData.hoja.position.y = 3.6 + Math.sin(t * 3.2) * 0.08;
  hero.userData.fila.forEach((h, i) => {
    h.position.x = -11 + ((i * 3.4 + t * 0.55) % 17);
    h.position.y = Math.abs(Math.sin(t * 5 + i * 1.4)) * 0.07;
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
