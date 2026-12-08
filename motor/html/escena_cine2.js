// ================= CINE EN 60 · LA PRIMERA PELÍCULA DE TERROR =================
// Teatro antiguo de mil ochocientos noventa y seis: sobre el escenario, una mansión de
// cartón donde un murciélago simpático se convierte en diablo. Misterio amable, sin sustos.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2e2438, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xd8c8f0, 0x3a2a44, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe2b0, 1.5); luz.position.set(6, 30, 18); scene.add(luz);
FND.cielo(scene, { arriba: '#2e2a4a', medio: '#4a3a66', abajo: '#7a5a7a', nubes: 6, noche: true, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x4a3a5e, ancho: 360, alto: 56, y: 15, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0x6a4a34, manchas: ['#7a5a3a', '#5a3f28', '#86644a', '#4e3420'], radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 53 });
  // el escenario: tarima, telones laterales y fondo estrellado de teatro
  caja(entorno, 34, 1.2, 20, 0x8a5f3d, 0, 0.6, -22);
  const telonL = caja(entorno, 5.5, 17, 1.2, 0x9e2b3c, -13.5, 8.5, -24); telonL.rotation.y = 0.25;
  const telonR = caja(entorno, 5.5, 17, 1.2, 0x9e2b3c, 13.5, 8.5, -24); telonR.rotation.y = -0.25;
  caja(entorno, 32, 3.2, 1.2, 0x9e2b3c, 0, 16.4, -24);
  const luna1 = FND.prop('luna', {}); luna1.position.set(11, 13, -30); entorno.add(luna1);
  const cartel1 = FND.prop('cartel', { texto: 'CINE', semilla: 5 }); cartel1.position.set(-16, 0, -12); cartel1.rotation.y = 0.4; entorno.add(cartel1);
  const farol1 = FND.prop('farol', { h: 4.6 }); farol1.position.set(-11, 0, -8); entorno.add(farol1);
  const farol2 = FND.prop('farol', { h: 4.6 }); farol2.position.set(11, 0, -8); entorno.add(farol2);
  // filas de sillas del público en primer plano
  for (const [sx, sz] of [[-8, -2], [-4, -2], [4, -2], [8, -2], [-6, 2.5], [0, 2.5], [6, 2.5]]) { const s = FND.prop('silla', {}); s.position.set(sx, 0, sz); s.rotation.y = Math.PI; entorno.add(s); }
  const band = FND.prop('banderines', {}); band.position.set(-9, 9.5, -10); entorno.add(band);
  const planta1 = FND.prop('planta', {}); planta1.position.set(-15, 0, -6); entorno.add(planta1);
  const planta2 = FND.prop('planta', {}); planta2.position.set(15, 0, -6); entorno.add(planta2);
  // guirnalda de banderines cruzando el arco del escenario
  const band2 = FND.prop('banderines', { ancho: 24, alto: 5.5 }); band2.position.set(0, 12.6, -19); entorno.add(band2);
  // luna creciente a la izquierda y farolillos dorados colgando sobre el patio de
  // butacas: rompen el cielo oscuro en los planos del director (beats 2 y 5)
  const luna2 = FND.prop('luna', { r: 3.6 }); luna2.position.set(-23, 17, -38); entorno.add(luna2);
  for (const [lx, ly, lz] of [[-12, 10, -13], [-7, 11.5, -15], [-3, 9.5, -12], [-15, 12, -17], [2, 11, -14]]) {
    cil(entorno, 0.03, 0.03, 4.5, 0x2a2130, lx, ly + 2.6, lz, 5);
    bola(entorno, 0.48, 0xffd76a, lx, ly, lz);
    bola(entorno, 0.2, 0xfff3c4, lx, ly + 0.1, lz + 0.3);
    bola(entorno, 0.3, 0xc9a227, lx, ly - 0.55, lz);
  }
  FND.particulas(scene, { n: 40, color: 0xffffff, size: 0.3, centro: [-11, 23, -36], dims: [42, 15, 8], vel: 0.12, opacidad: 0.95, semilla: 57 });
  // estrellas titilantes sobre el teatro (rompen el cielo oscuro y plano)
  FND.particulas(scene, { n: 70, color: 0xffffff, size: 0.34, centro: [0, 30, -48], dims: [84, 22, 8], vel: 0.12, opacidad: 0.95, semilla: 55 });
  FND.particulas(scene, { n: 30, color: 0xffe9a0, size: 0.4, centro: [0, 20, -30], dims: [60, 14, 10], vel: 0.18, opacidad: 0.8, semilla: 56 });
  // candilejas: fila de luces cálidas al borde del escenario
  for (let fx = -14; fx <= 14; fx += 3.5) {
    bola(entorno, 0.3, 0xffd76a, fx, 1.5, -11.9);
    bola(entorno, 0.13, 0xfff3c4, fx, 1.56, -11.65);
    caja(entorno, 0.5, 0.28, 0.5, 0x37424e, fx, 1.28, -11.9);
  }
  // alfombra roja del pasillo, con ribete dorado, de las sillas al escenario
  caja(entorno, 5, 0.07, 17, 0x8a2432, 0, 0.035, -4.5);
  caja(entorno, 0.35, 0.09, 17, 0xc9a227, -2.6, 0.045, -4.5);
  caja(entorno, 0.35, 0.09, 17, 0xc9a227, 2.6, 0.045, -4.5);
  caja(entorno, 7, 0.07, 3.4, 0x7c1f2c, 0, 0.035, 3.4);
  // más butacas del público, con giros variados
  for (const [sx, sz, sr] of [[-10.5, 4.6, 0.15], [10.5, 4.6, -0.2], [-2.5, 5.2, 0.1], [3, -4.6, -0.12], [-11, -3.4, 0.25]]) { const s = FND.prop('silla', {}); s.position.set(sx, 0, sz); s.rotation.y = Math.PI + sr; entorno.add(s); }
  FND.particulas(scene, { n: 44, color: 0xd8b8ff, size: 0.45, centro: [0, 8, -18], dims: [36, 14, 22], vel: 0.25, opacidad: 0.5, semilla: 54 });
}
// ---------- hero: la mansión de cartón sobre el escenario ----------
const hero = new THREE.Group(); hero.position.set(0, 1.2, -24); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
let murcielago, diablo;
{
  caja(hero, 10, 6.5, 1.2, 0x8d99ae, 0, 3.25, 0);                       // fachada pintada
  caja(hero, 11, 1.0, 1.6, 0x4a3a5e, 0, 7.0, 0);                         // tejado
  caja(hero, 3.2, 8.6, 1.2, 0x77879c, 4.6, 4.3, 0);                      // torreón
  const punta = cil(hero, 0.05, 1.9, 2.6, 0x4a3a5e, 4.6, 10.2, 0, 4); punta.rotation.y = Math.PI / 4;
  caja(hero, 2.0, 3.2, 0.3, 0x5a3a26, 0, 1.6, 0.7);                      // puerta
  // marcos oscuros y barrotes sobre las ventanas (ya no son rectángulos lisos)
  caja(hero, 1.85, 2.05, 0.18, 0x3a2e44, -3.2, 4.2, 0.62);
  caja(hero, 1.6, 1.8, 0.3, 0xffd76a, -3.2, 4.2, 0.7);                   // ventana iluminada
  caja(hero, 0.12, 1.8, 0.1, 0x3a2e44, -3.2, 4.2, 0.86);
  caja(hero, 1.6, 0.12, 0.1, 0x3a2e44, -3.2, 4.2, 0.86);
  caja(hero, 1.65, 1.85, 0.18, 0x3a2e44, 4.6, 5.6, 0.62);
  caja(hero, 1.4, 1.6, 0.3, 0xffd76a, 4.6, 5.6, 0.7);                    // ventana de la torre
  caja(hero, 0.12, 1.6, 0.1, 0x3a2e44, 4.6, 5.6, 0.86);
  caja(hero, 1.45, 1.65, 0.18, 0x3a2e44, 2.6, 4.4, 0.62);
  caja(hero, 1.2, 1.4, 0.3, 0xb8d4e8, 2.6, 4.4, 0.7);                    // ventana azul
  caja(hero, 0.12, 1.4, 0.1, 0x3a2e44, 2.6, 4.4, 0.86);
  // chimenea torcida con su humo en espiral
  caja(hero, 1.0, 2.4, 1.0, 0x6e4a3a, -3.6, 8.3, -0.1);
  caja(hero, 1.3, 0.35, 1.3, 0x4a3a5e, -3.6, 9.6, -0.1);
  bola(hero, 0.42, 0xcfc8d8, -3.6, 10.6, -0.1);
  bola(hero, 0.55, 0xc9c2d4, -3.3, 11.6, -0.1);
  bola(hero, 0.7, 0xbfb8ce, -2.9, 12.7, -0.1);
  // hiedra trepando por la fachada izquierda
  for (const [hx, hy, hr] of [[-4.9, 0.8, 0.5], [-4.6, 2.1, 0.42], [-5.0, 3.3, 0.55], [-4.4, 4.4, 0.38], [-4.8, 5.5, 0.45], [-4.2, 6.2, 0.35], [1.6, 0.7, 0.4], [1.9, 1.8, 0.45], [1.5, 2.9, 0.35]]) {
    bola(hero, hr, (hx + hy) % 2 ? 0x3f7a3a : 0x4e8f3a, hx, hy, 0.72);
  }
  // árbol muerto y retorcido junto a la torre
  const muerto = new THREE.Group(); muerto.position.set(8.6, 0, 0.4); hero.add(muerto);
  const tr = cil(muerto, 0.16, 0.34, 4.6, 0x3a2e3a, 0, 2.3, 0, 8); tr.rotation.z = 0.22;
  const r1 = cil(muerto, 0.07, 0.12, 2.2, 0x3a2e3a, 0.9, 4.2, 0, 6); r1.rotation.z = -0.9;
  const r2 = cil(muerto, 0.06, 0.1, 1.8, 0x3a2e3a, -0.8, 4.6, 0, 6); r2.rotation.z = 0.8;
  const r3 = cil(muerto, 0.05, 0.09, 1.5, 0x3a2e3a, 1.3, 5.4, 0, 6); r3.rotation.z = -0.5;
  // lápidas y verja baja delante de la mansión
  for (const [lx, lz, lr] of [[-5.6, 2.6, 0.12], [5.9, 2.9, -0.1], [-7.0, 1.9, 0.2], [7.4, 1.6, -0.16]]) {
    const lap = caja(hero, 0.85, 1.25, 0.18, 0x9aa4ae, lx, 0.62, lz); lap.rotation.z = lr;
    const cruz = caja(hero, 0.7, 0.16, 0.2, 0x9aa4ae, lx, 1.0, lz); cruz.rotation.z = lr;
  }
  const vj1 = FND.prop('cerca', { n: 4, color: 0x4a3a4a }); vj1.position.set(-7.6, 0, 3.6); vj1.rotation.y = 0.25; hero.add(vj1);
  const vj2 = FND.prop('cerca', { n: 4, color: 0x4a3a4a }); vj2.position.set(7.6, 0, 3.6); vj2.rotation.y = -0.25; hero.add(vj2);
  // el murciélago simpático: cuerpo redondo, orejas y alas de cartón
  murcielago = new THREE.Group(); murcielago.position.set(-3.2, 6.4, 2.2); hero.add(murcielago);
  const cuerpo = bola(murcielago, 0.85, 0x5a4a72, 0, 0, 0); cuerpo.scale.y = 0.9;
  bola(murcielago, 0.16, 0xffffff, -0.3, 0.15, 0.72); bola(murcielago, 0.16, 0xffffff, 0.3, 0.15, 0.72);
  cil(murcielago, 0.02, 0.22, 0.5, 0x5a4a72, -0.4, 0.95, 0, 6); cil(murcielago, 0.02, 0.22, 0.5, 0x5a4a72, 0.4, 0.95, 0, 6);
  const alaL = caja(murcielago, 1.9, 0.9, 0.08, 0x6e5a88, -1.5, 0.25, 0); alaL.rotation.z = 0.5;
  const alaR = caja(murcielago, 1.9, 0.9, 0.08, 0x6e5a88, 1.5, 0.25, 0); alaR.rotation.z = -0.5;
  murcielago.userData.alaL = alaL; murcielago.userData.alaR = alaR;
  // el diablo de cartón pintado: capa roja, cuernos y sonrisa amable
  diablo = new THREE.Group(); diablo.position.set(-3.2, 3.4, 2.2); hero.add(diablo);
  const capa = cil(diablo, 0.5, 1.5, 3.4, 0xc03a4a, 0, 0.2, -0.25, 12); capa.rotation.x = 0.15;
  bola(diablo, 0.95, 0xd95f4a, 0, 2.2, 0);
  cil(diablo, 0.03, 0.2, 0.8, 0x8a2a34, -0.55, 3.2, 0, 6).rotation.z = 0.5;
  cil(diablo, 0.03, 0.2, 0.8, 0x8a2a34, 0.55, 3.2, 0, 6).rotation.z = -0.5;
  caja(diablo, 1.1, 1.9, 0.7, 0xa03040, 0, 0.6, 0.25);
  diablo.scale.setScalar(0.01);
}
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
{
  const defs = [
    g => { const c = FND.prop('cartel', { texto: 'ESTRENO', semilla: 4 }); g.add(c); },
    g => { const l = FND.prop('luna', {}); l.position.set(0, 2.6, 0); g.add(l); },
    g => { const b = bola(g, 0.7, 0x5a4a72, 0, 1.6, 0); b.scale.y = 0.9; const a1 = caja(g, 1.5, 0.7, 0.08, 0x6e5a88, -1.2, 1.85, 0); a1.rotation.z = 0.5; const a2 = caja(g, 1.5, 0.7, 0.08, 0x6e5a88, 1.2, 1.85, 0); a2.rotation.z = -0.5; },
    g => { const s = FND.prop('silla', {}); g.add(s); const s2 = FND.prop('silla', {}); s2.position.set(1.4, 0, 0.3); s2.rotation.y = 0.7; g.add(s2); },
    g => { caja(g, 1.3, 1.1, 1.3, 0xd2483d, 0, 0.9, 0); bola(g, 0.42, 0xfff4d6, -0.3, 1.6, 0.2); bola(g, 0.42, 0xfff4d6, 0.3, 1.65, -0.15); bola(g, 0.42, 0xfff4d6, 0, 1.75, 0.3); },
    g => { caja(g, 2.4, 1.8, 0.15, 0xb8a888, 0, 1.4, 0); caja(g, 2.0, 1.4, 0.15, 0x8d99ae, 0.4, 1.3, 0.25); },
    g => { caja(g, 1.8, 1.3, 1.1, 0x3a3f46, 0, 1.1, 0); const ob = cil(g, 0.42, 0.55, 1.0, 0x22242a, 0, 1.15, 0.95, 14); ob.rotation.x = Math.PI / 2; cil(g, 0.3, 0.3, 0.5, 0x8a8f96, -0.6, 2.0, 0, 10); },
    g => { const b = FND.prop('banderines', {}); g.add(b); }
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 1.2, -17 - (i % 2) * 2.5); scene.add(g);
    defs[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande: el director de 1896 — fedora, barba, traje con
// corbata y su cámara de cine en las manos, filmando la primera película de terror
const CFG_P = { piel: '#e8b088', iris: '#2e2a26', pelo: '#2e2a26', estiloPelo: 'fedora', sombrero: '#33261e', barba: '#2e2118', ropa: '#3a3049', corbata: '#8a2432', acento: '#c9a227', camisa: '#f2efe8', prop: 'camara', brazos: 'camara' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0][0], -4.6, 0, -6);
FND.sombra(scene, { x: -4.6, z: -6, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 14], p1: [13, 10, 8], l0: [0, 6, -22], l1: [0, 6, -22] },
  { p0: [7, 5.5, 2], p1: [5.5, 4.8, -1], l0: [-4.6, 2.6, -6], l1: [-4.6, 2.6, -6] },
  { p0: [8, 8, -6], p1: [6, 7, -9], l0: [-3, 6.5, -22], l1: [-3, 6.5, -22] },
  { p0: [-8, 7, -8], p1: [-6, 6.2, -11], l0: [0, 4, -22], l1: [0, 4, -22] },
  { p0: [5, 4.5, 0], p1: [4, 4, -3], l0: [-4.6, 2.4, -6], l1: [-4.6, 2.4, -6] },
  { p0: [-11, 9, -2], p1: [-9, 8, -5], l0: [0, 5, -23], l1: [0, 5, -23] },
  { p0: [14, 11, 10], p1: [11, 9.5, 6], l0: [0, 6, -21], l1: [0, 6, -21] },
  { p0: [13, 10, 8], p1: [17, 12, 14], l0: [0, 6, -22], l1: [0, 6, -22] },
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
  animarChar(pers, TEX_P, t, b, PIE);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = 1.2 + Math.sin(t * 2 + i) * 0.08; }
  });
  // el murciélago vuela y se balancea; en el beat 2 se transforma en diablo
  const vuelo = Math.sin(t * 2.2) * 0.5;
  murcielago.position.y = 6.4 + vuelo;
  murcielago.position.x = -3.2 + Math.sin(t * 0.9) * 1.2;
  murcielago.userData.alaL.rotation.z = 0.5 + Math.sin(t * 9) * 0.35;
  murcielago.userData.alaR.rotation.z = -0.5 - Math.sin(t * 9) * 0.35;
  const esDiablo = (b === 2 || b === 3);
  murcielago.scale.setScalar(esDiablo ? Math.max(0.01, 1 - kBeat) : 1);
  diablo.scale.setScalar(esDiablo ? 0.4 + 0.6 * kBeat : Math.max(0.01, diablo.scale.x - 0.05));
  diablo.rotation.y = esDiablo ? Math.sin(t * 2) * 0.15 : 0;
  hero.position.y = 1.2 + Math.sin(t * 1.2) * 0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
