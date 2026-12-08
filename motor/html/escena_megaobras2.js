// ================= MEGAOBRAS EN 60 · EL CANAL DE PANAMÁ, DOS OCÉANOS UNIDOS A PULSO =================
// Una esclusa gigante con compuertas de acero: el barco sube por la escalera de agua entre muros de concreto, con la selva a los lados y una ingeniera chibi con casco.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd6ecd8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a5a44, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fa8d9', medio: '#c8ecf2', abajo: '#ffefc4', nubes: 8, semilla: 91 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x5f9e52, ancho: 360, alto: 60, y: 17, z: -125, semilla: 92 });
  FND.suelo(scene, { color: 0x74ac58, radio: 76, x: 0, z: -25, y: -0.02, rep: 9, semilla: 93 });
  const p1 = FND.prop('cartel', { texto: 'CANAL DE PANAMÁ', semilla: 17 }); p1.position.set(-14, 0, -22); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 6.8, semilla: 11 }); p2.position.set(15, 0, -23); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 5.4, semilla: 13 }); p3.position.set(-18, 0, -15); entorno.add(p3);
  const p4 = FND.prop('arbusto', { semilla: 6 }); p4.position.set(12, 0, -8); entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.8 }); p5.position.set(-11, 0, -9); entorno.add(p5);
  const p6 = FND.prop('cerca', {}); p6.position.set(19, 0, -20); entorno.add(p6);
  const p7 = FND.prop('roca', { r: 0.9, semilla: 8 }); p7.position.set(-16, 0, -26); entorno.add(p7);
  const p8 = FND.prop('planta', { semilla: 4 }); p8.position.set(9, 0, -6); entorno.add(p8);
  FND.pasto(scene, { n: 220, cx: -16, cz: -12, rx: 9, rz: 14, semilla: 95 });
  FND.pasto(scene, { n: 220, cx: 16, cz: -12, rx: 9, rz: 14, semilla: 96 });
  FND.pasto(scene, { n: 180, cx: 0, cz: 4, rx: 20, rz: 5, semilla: 98 });
  FND.floresCampo(scene, { n: 60, cx: 0, cz: 3, rx: 18, rz: 5, semilla: 97 });
  const arb1 = FND.prop('arbusto', { r: 2.0, flores: 0xf2c53d, semilla: 21 }); arb1.position.set(-10, 0, -5); entorno.add(arb1);
  const arb2 = FND.prop('arbusto', { r: 1.7, flores: 0xd2483d, semilla: 22 }); arb2.position.set(11, 0, -4); entorno.add(arb2);
  FND.particulas(scene, { n: 38, color: 0xeaffd8, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 94 });
}
// nubes 3D y pájaros: rompen el cielo degradado en los planos cerrados
const nubes3d = new THREE.Group(); scene.add(nubes3d);
for (const [nx, ny, nz] of [[-38, 21, -70], [-18, 24, -85], [2, 20, -60], [22, 23, -80], [42, 21, -65], [-55, 24, -55], [55, 25, -75], [-8, 19, -50]]) {
  const nub = new THREE.Group(); nub.position.set(nx, ny, nz);
  bola(nub, 3.2, 0xffffff, 0, 0, 0); bola(nub, 2.4, 0xf2f6f8, -3, -0.5, 0.5); bola(nub, 2.4, 0xf2f6f8, 3, -0.4, -0.5); bola(nub, 2.0, 0xffffff, 0, 1.2, 0);
  nub.scale.set(1.6, 0.8, 1); nubes3d.add(nub);
}
const pajaros = new THREE.Group(); scene.add(pajaros);
for (const [px, py, pz] of [[-14, 22, -45], [6, 25, -55], [18, 21, -48], [-28, 26, -60]]) {
  const pa = new THREE.Group(); pa.position.set(px, py, pz);
  const a1 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, -0.5, 0, 0); a1.rotation.z = 0.5;
  const a2 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, 0.5, 0, 0); a2.rotation.z = -0.5;
  pajaros.add(pa);
}
// ---------- prop del tema: la esclusa con su barco ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9.5, op: 0.32 });
// muros de la cámara de la esclusa
caja(hero, 1.8, 5.2, 15, 0xb8b0a0, -4.6, 2.6, 0);
caja(hero, 1.8, 5.2, 15, 0xb8b0a0, 4.6, 2.6, 0);
caja(hero, 11, 0.7, 15.5, 0x9a9284, 0, 0.35, 0);
// textura de los muros: franjas, juntas, barandilla y bolardos (rompen el gris plano)
for (const sx of [-1, 1]) {
  const xe = sx * 5.56, xi = sx * 3.64;
  for (const [fy, fc] of [[1.2, 0x9a9284], [2.6, 0xc8c0b0], [4.0, 0x9a9284]])
    caja(hero, 0.12, 0.5, 14.6, fc, xe, fy, 0);
  for (const jz of [-6, -3, 0, 3, 6]) caja(hero, 0.12, 5.0, 0.16, 0x8a8274, xe, 2.6, jz);
  caja(hero, 0.14, 0.18, 14.8, 0xf2c53d, sx * 5.5, 5.15, 0);
  for (const pz of [-7, -2, 0.5, 3, 5.5]) cil(hero, 0.06, 0.06, 0.9, 0x50565c, sx * 4.6, 5.65, pz, 6);
  caja(hero, 0.1, 0.1, 14.9, 0x707880, sx * 4.6, 6.1, 0);
  for (const bz of [-6, 0, 6]) cil(hero, 0.22, 0.26, 0.5, 0xf2c53d, sx * 4.6, 5.45, bz, 10);
  for (const [fy, fc] of [[3.6, 0x9a9284], [4.4, 0xa8a094]]) caja(hero, 0.12, 0.45, 14.6, fc, xi, fy, 0);
  caja(hero, 0.12, 0.35, 14.6, 0x5a7a8a, xi, 3.0, 0);
  for (const jz of [-6, -3, 0, 3, 6]) caja(hero, 0.12, 5.0, 0.16, 0x8a8274, xi, 2.6, jz);
}
// agua de la cámara (sube y baja en posar)
const aguaCamara = caja(hero, 7.4, 1.2, 14.4, 0x3d9bd9, 0, 1.2, 0);
aguaCamara.material = TOON(0x3d9bd9, { transparent: true, opacity: 0.85 });
// boyas y espuma sobre el agua de la cámara (flotan con el nivel)
for (const [bx, bz, bc] of [[-3, -5, 0xd2483d], [3, -5, 0xf7f1de], [-3, 5, 0xf7f1de], [3, 5, 0xd2483d]]) {
  const b = bola(aguaCamara, 0.32, bc, bx, 0.75, bz); b.scale.y = 0.8;
  cil(aguaCamara, 0.08, 0.08, 0.5, 0x2e2a26, bx, 1.1, bz, 6);
}
for (const [fx, fz] of [[-1.5, -3], [1.8, 2], [0, -6.5], [-2.2, 4.5]]) caja(aguaCamara, 1.4, 0.06, 0.5, 0xd8f2ff, fx, 0.62, fz);
// compuertas de acero en el extremo cercano
const compuertaL = caja(hero, 3.9, 4.6, 0.5, 0x707880, -1.95, 2.9, 7.6);
const compuertaR = caja(hero, 3.9, 4.6, 0.5, 0x707880, 1.95, 2.9, 7.6);
caja(hero, 0.5, 5.4, 0.5, 0x50565c, -3.9, 3.2, 7.6);
caja(hero, 0.5, 5.4, 0.5, 0x50565c, 3.9, 3.2, 7.6);
// caseta de control y faros de señal
caja(hero, 2.2, 2.0, 2.0, 0xf7f1de, -4.6, 6.2, -4);
caja(hero, 2.5, 0.3, 2.3, 0xd2483d, -4.6, 7.35, -4);
bola(hero, 0.28, 0x57b84a, 4.6, 5.6, 6.8);
bola(hero, 0.28, 0xd2483d, -4.6, 5.6, 6.8);
// el barco que sube la escalera de agua
const barco = new THREE.Group(); barco.position.set(0, 1.9, -1); hero.add(barco);
caja(barco, 4.6, 1.5, 9.5, 0xd2483d, 0, 0.75, 0);
caja(barco, 4.9, 0.4, 9.8, 0x2e2a26, 0, 1.65, 0);
caja(barco, 1.8, 1.7, 2.2, 0xf7f1de, 0, 2.7, -3.2);
const CONTENEDORES = [0x3d7bd9, 0xf2a03d, 0x57b84a, 0xb45fd2, 0xf2c53d, 0xd2483d];
CONTENEDORES.forEach((c, i) => {
  caja(barco, 1.9, 1.1, 2.4, c, (i % 2 ? 1.05 : -1.05), 2.4 + Math.floor(i / 2) * 0.0 + (i > 3 ? 1.15 : 0), 0.6 + (i % 3) * 1.4);
});
cil(barco, 0.16, 0.16, 3.4, 0x8a8a80, 0, 3.4, -4.4, 8);
// lago creado para el canal, detrás de la esclusa
const lago = caja(hero, 26, 0.5, 9, 0x57b8d9, 0, 0.6, -13.5);
lago.material = TOON(0x57b8d9, { transparent: true, opacity: 0.8 });
for (const [fx, fz] of [[-8, -2], [-3, 2.5], [4, -3], [9, 1.5], [0, 0]]) caja(lago, 1.8, 0.06, 0.6, 0xd8f2ff, fx, 0.28, fz);
for (const [rx, rz] of [[-11, 0], [11, -1]]) { // juncos en la orilla del lago
  for (let i = 0; i < 4; i++) cil(lago, 0.05, 0.07, 1.6, 0x3f8f35, rx + (i - 1.5) * 0.5, 0.9, rz + (i % 2) * 0.4, 5);
}
hero.userData.barco = barco; hero.userData.agua = aguaCamara;
hero.userData.compuertaL = compuertaL; hero.userData.compuertaR = compuertaR;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  beatGrupos[i] = g; return g;
}
{ // 1 · la montaña partida en dos
  const g = beatBase(0, -14, -24);
  bola(g, 1.3, 0x8a8a80, -1.1, 0.7, 0).scale.y = 0.9;
  bola(g, 1.3, 0x8a8a80, 1.1, 0.7, 0).scale.y = 0.9;
  caja(g, 0.7, 0.5, 1.6, 0x3d9bd9, 0, 0.25, 0);
}
{ // 2 · dos océanos y un barquito (junto a la ingeniera, a la vista)
  const g = beatBase(1, -10, -12);
  bola(g, 1.6, 0x3d7bd9, -1.9, 1.1, 0).scale.y = 0.7;
  bola(g, 1.6, 0x57b8d9, 1.9, 1.1, 0).scale.y = 0.7;
  caja(g, 2.0, 0.7, 1.0, 0xd2483d, 0, 1.7, 0);
  caja(g, 0.9, 0.9, 0.7, 0xf7f1de, 0, 2.4, 0);
  cil(g, 0.08, 0.08, 1.8, 0x6a4a2a, 0.5, 2.9, 0, 6);
  caja(g, 1.8, 0.1, 0.5, 0xd8f2ff, -1.9, 2.0, 0.3);
  caja(g, 1.8, 0.1, 0.5, 0xd8f2ff, 1.9, 2.0, -0.3);
}
{ // 3 · la escalera de agua en tres peldaños
  const g = beatBase(2, -5, -24);
  caja(g, 3.4, 0.5, 1.4, 0x3d9bd9, -0.8, 0.25, 0);
  caja(g, 3.4, 0.5, 1.4, 0x57b8d9, 0, 0.85, 0);
  caja(g, 3.4, 0.5, 1.4, 0x7fd4e8, 0.8, 1.45, 0);
}
{ // 4 · medidor de altura con marca alta (junto a la esclusa, a la vista)
  const g = beatBase(3, -7, -12);
  caja(g, 1.6, 0.9, 1.2, 0x8a6a44, 0, 0.45, 0);
  caja(g, 0.7, 4.6, 0.7, 0xf7f1de, 0, 2.3, 0);
  for (let i = 0; i < 6; i++) caja(g, 1.15, 0.18, 0.75, i % 2 ? 0xd2483d : 0x2e2a26, 0, 0.7 + i * 0.7, 0);
  caja(g, 0.9, 0.5, 0.12, 0xf2c53d, 0, 4.3, 0.4);
  bola(g, 0.5, 0xd2483d, 0, 4.3, 0.55);
}
{ // 5 · el lago artificial entre la selva
  const g = beatBase(4, 4, -24);
  const l = cil(g, 2.2, 2.2, 0.4, 0x3d9bd9, 0, 0.4, 0, 18);
  bola(g, 0.7, 0x57b84a, -2.3, 0.6, 0.8).scale.y = 0.8;
  bola(g, 0.6, 0x57b84a, 2.3, 0.55, -0.6).scale.y = 0.8;
  bola(g, 0.85, 0xf2c53d, 0, 3.1, -0.8);
  caja(g, 1.6, 0.1, 0.5, 0xd8f2ff, -1.2, 0.75, 1.2);
  caja(g, 1.6, 0.1, 0.5, 0xd8f2ff, 1.4, 0.75, -1.0);
}
{ // 6 · reloj del cruce de diez horas (junto a la esclusa, a la vista)
  const g = beatBase(5, 9.5, -9);
  caja(g, 1.2, 0.4, 1.0, 0x6a4e30, 0, 0.2, 0);
  cil(g, 0.2, 0.28, 1.5, 0x8a6a44, 0, 0.75, 0, 8);
  const aro = cil(g, 1.72, 1.72, 0.12, 0x2e2a26, 0, 2.6, -0.12, 20); aro.rotation.x = Math.PI / 2;
  const r = cil(g, 1.6, 1.6, 0.3, 0xf7f1de, 0, 2.6, 0, 20); r.rotation.x = Math.PI / 2;
  caja(g, 0.18, 1.1, 0.12, 0x2e2a26, 0, 2.95, 0.2);
  const ag = caja(g, 0.85, 0.18, 0.12, 0xd2483d, 0.32, 2.6, 0.2); ag.rotation.z = -0.7;
  bola(g, 0.18, 0x2e2a26, 0, 2.6, 0.22);
}
{ // 7 · tres trabajadores con casco
  const g = beatBase(6, 13, -24);
  [-1.2, 0, 1.2].forEach((px, i) => {
    cil(g, 0.32, 0.38, 1.0, [0xf2a03d, 0x3d7bd9, 0x57b84a][i], px, 0.5, 0, 10);
    bola(g, 0.34, 0xe8a878, px, 1.3, 0);
    bola(g, 0.4, 0xf2c53d, px, 1.5, 0).scale.y = 0.5;
  });
}
{ // 8 · compuertas en miniatura que se abren
  const g = beatBase(7, 15.5, -20);
  const a = caja(g, 1.5, 2.0, 0.25, 0x707880, -0.8, 1.0, 0); a.rotation.y = 0.5;
  const b2 = caja(g, 1.5, 2.0, 0.25, 0x707880, 0.8, 1.0, 0); b2.rotation.y = -0.5;
  caja(g, 0.9, 0.35, 0.5, 0xd2483d, 0, 0.5, 0.9);
}
// personaje chibi cabeza grande: ingeniera con casco (gorra) y chaleco naranja
// ingeniera del canal: gorra amarilla de obra, chaleco naranja reflectivo y los planos en las manos
const CFG_P = { piel: '#a8663c', iris: '#2e1c10', pelo: '#241207', estiloPelo: 'gorra', gorra: '#f2c53d', ropa: '#3d5a80', vestido: false, chaleco: '#f2a03d', acento: '#f2c53d', camisa: '#f7f1de', prop: 'papel', brazos: 'papel' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.8, 0, -8.5);
FND.sombra(scene, { x: -6.8, z: -8.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 17], p1: [14, 11, 11], l0: [0, 4, -17], l1: [0, 4, -17] },
  { p0: [2, 6, 6], p1: [0, 5, 2], l0: [-8, 3, -11], l1: [-8, 3, -11] },
  { p0: [11, 9, 7], p1: [9, 7.5, 3], l0: [2, 4, -22], l1: [2, 4, -22] },
  { p0: [4, 6, 3], p1: [2.5, 5, 0], l0: [-5, 2.5, -13], l1: [-5, 2.5, -13] },
  { p0: [-10, 11, 6], p1: [-8, 10, 2], l0: [2, 2, -20], l1: [2, 2, -20] },
  { p0: [13, 7, 3], p1: [11, 6, 0], l0: [7, 3, -11], l1: [7, 3, -11] },
  { p0: [15, 11, 13], p1: [12, 9.5, 8], l0: [0, 4.5, -16], l1: [0, 4.5, -16] },
  { p0: [14, 11, 11], p1: [18, 13, 17], l0: [0, 4, -17], l1: [0, 4, -17] },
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
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // el barco sube la escalera de agua con el nivel de la cámara
  const nivel = 0.5 + 0.5 * Math.sin(t * 0.35);
  hero.userData.barco.position.y = 1.6 + nivel * 1.7;
  hero.userData.barco.position.z = -1 + Math.sin(t * 0.5) * 0.15;
  hero.userData.barco.rotation.z = Math.sin(t * 0.8) * 0.012;
  hero.userData.agua.position.y = 0.9 + nivel * 1.5;
  const abre = clamp01(Math.sin(t * 0.35) * 0.5 + 0.5);
  hero.userData.compuertaL.rotation.y = -abre * 0.55;
  hero.userData.compuertaR.rotation.y = abre * 0.55;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
