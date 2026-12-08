// ================= DINERO EN 60 · LA ISLA DONDE EL DINERO ERA DE PIEDRA =================
// Isla tropical de Yap: una rueda de piedra gigante junto a las palmeras, aldeanos que la señalan y otra rueda brillando bajo el agua.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4fa8e0', medio: '#aee2f2', abajo: '#ffedb8', nubes: 8, semilla: 101 });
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
function palmera(padre, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  const t1 = cil(g, 0.3, 0.42, 2.6, 0x8a5f30, 0, 1.3, 0, 8);
  const t2 = cil(g, 0.24, 0.3, 2.4, 0x96703c, 0.45, 3.6, 0, 8); t2.rotation.z = -0.22;
  const t3 = cil(g, 0.18, 0.24, 2.2, 0xa5763f, 1.05, 5.7, 0, 8); t3.rotation.z = -0.3;
  for (let i = 0; i < 6; i++) {
    const a = i / 6 * Math.PI * 2;
    const hoja = bola(g, 1.5, i % 2 ? 0x3f9e4d : 0x57b84a, 1.35 + Math.cos(a) * 1.5, 6.9 + Math.sin(a * 2) * 0.15, Math.sin(a) * 1.5);
    hoja.scale.set(1.5, 0.22, 0.5); hoja.rotation.y = -a; hoja.rotation.z = Math.cos(a) * 0.35;
  }
  bola(g, 0.32, 0x7a9a3a, 1.1, 6.45, 0.4);
  bola(g, 0.28, 0x8aa844, 1.6, 6.4, -0.3);
  FND.sombra(g, { x: 0, z: 0, r: 1.8, op: 0.3 });
  return g;
}
function ruedaPiedra(padre, x, y, z, r, tubo, color = 0x9aa0a6) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tubo, 12, 28), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x3a7aa8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xe6d29a, manchas: ['#d9c284', '#f2e2ac', '#cbb878'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 103 });
  for (const [nx, ny, nz, nt] of [[-40, 44, -120, 4.2], [36, 48, -130, 5.2], [80, 38, -115, 3.2]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); entorno.add(nb);
  }
  palmera(entorno, -15, -24, 1.1);
  palmera(entorno, 16, -27, 0.95);
  palmera(entorno, -21, -13, 0.8);
  palmera(entorno, 22, -16, 1.2);
  // la laguna donde brilla la rueda hundida
  cil(entorno, 6.5, 6.5, 0.14, 0x3a9ad2, 11, 0.05, -3, 26);
  cil(entorno, 5.6, 5.6, 0.18, 0x5ab2e2, 11, 0.07, -3, 26);
  const arb = FND.prop('arbusto', { semilla: 8, flores: 0xe77fb1 }); arb.position.set(-11, 0, -30); entorno.add(arb);
  const arb2 = FND.prop('arbusto', { semilla: 10 }); arb2.position.set(19, 0, -33); entorno.add(arb2);
  const flor1 = FND.prop('flor', { color: 0xe77fb1, h: 1.3 }); flor1.position.set(-8, 0, -7); entorno.add(flor1);
  const flor2 = FND.prop('flor', { color: 0xf2c53d, h: 1.1 }); flor2.position.set(6, 0, -6); entorno.add(flor2);
  const cartel = FND.prop('cartel', { texto: 'ISLA DE YAP', semilla: 6 }); cartel.position.set(-14, 0, -19); cartel.rotation.y = 0.3; entorno.add(cartel);
  const cerca = FND.prop('cerca', { n: 4 }); cerca.position.set(14, 0, -21); cerca.rotation.y = -0.5; entorno.add(cerca);
  FND.floresCampo(entorno, { n: 30, cx: 0, cz: -18, rx: 27, rz: 13, evitar: { x: 0, z: -15, r: 4.5 }, semilla: 104 });
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 105 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e7a34', x: 0, y: 9, z: 7, semilla: 106 });
}
// ---------- hero: la rueda de piedra gigante ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 4.6, op: 0.38 });
const ruedaHero = ruedaPiedra(hero, 0, 3.1, 0, 2.75, 0.98, 0x9aa0a6);
ruedaPiedra(hero, 0, 3.1, 0.25, 2.2, 0.3, 0x8b9096);
// apoyos de troncos
const ap1 = cil(hero, 0.32, 0.32, 4.6, 0x8a5f30, -2.5, 1.1, 0.6, 10); ap1.rotation.z = 0.65;
const ap2 = cil(hero, 0.32, 0.32, 4.6, 0x8a5f30, 2.5, 1.1, 0.6, 10); ap2.rotation.z = -0.65;
const ap3 = cil(hero, 0.28, 0.28, 4.2, 0x96703c, 0, 0.7, 1.1, 10); ap3.rotation.x = 0.5;
// musgo y flores sobre la piedra antigua
bola(hero, 0.4, 0x57b84a, -1.9, 5.3, 0.75);
bola(hero, 0.3, 0x3f9e4d, 2.2, 4.9, 0.7);
bola(hero, 0.18, 0xe77fb1, -2.3, 4.7, 0.85);
bola(hero, 0.18, 0xf2c53d, 2.5, 4.3, 0.8);
hero.userData.rueda = ruedaHero;
// la segunda rueda, brillando bajo el agua de la laguna
const ruedaMar = ruedaPiedra(entorno, 11, 0.55, -3, 1.8, 0.65, 0xb9c2c9);
ruedaMar.rotation.x = 0.25;
bola(entorno, 0.16, 0xffffff, 9.8, 0.5, -1.6);
bola(entorno, 0.12, 0xffffff, 12.4, 0.6, -4.2);
bola(entorno, 0.1, 0xffffff, 10.6, 0.45, -4.8);
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); beatGrupos.push(g); return g; }
{ // 1 · una rueda pequeña que ya pesa muchísimo
  const g = grupoBeat(-12, -21);
  caja(g, 2.2, 0.5, 1.2, 0x8a5f30, 0, 0.25, 0);
  ruedaPiedra(g, 0, 1.75, 0, 0.95, 0.38);
  FND.sombra(g, { x: 0, z: 0, r: 1.8, op: 0.32 });
}
{ // 2 · las piedras calizas de la isla
  const g = grupoBeat(13, -20);
  const r1 = FND.prop('roca', { r: 1.5, color: 0xd8d2c2, semilla: 31 }); r1.position.set(-1, 0, 0); g.add(r1);
  const r2 = FND.prop('roca', { r: 1, color: 0xcac4b2, semilla: 32 }); r2.position.set(1.6, 0, 0.6); g.add(r2);
  const cubo = FND.prop('cubo', { color: 0x7f9bb3 }); cubo.position.set(0.4, 0, 1.8); g.add(cubo);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.3 });
}
{ // 3 · otra rueda gigante junto a su palmera
  const g = grupoBeat(-14, -27);
  ruedaPiedra(g, 0, 2.2, 0, 1.55, 0.6, 0xa8adb3);
  palmera(g, 3.4, -0.5, 0.55);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.32 });
}
{ // 4 · la cantera y las herramientas
  const g = grupoBeat(12, -26);
  const r1 = FND.prop('roca', { r: 1.7, color: 0xd8d2c2, semilla: 33 }); g.add(r1);
  const pala = FND.prop('pala', {}); pala.position.set(2, 0, 0.8); pala.rotation.y = -0.5; g.add(pala);
  ruedaPiedra(g, -2.4, 1, 0.5, 0.7, 0.3, 0xcac4b2);
  FND.sombra(g, { x: 0, z: 0, r: 2.6, op: 0.3 });
}
{ // 5 · la balsa que traía las ruedas navegando
  const g = grupoBeat(-11, -32);
  cil(g, 3.4, 3.4, 0.14, 0x3a9ad2, 0, 0.05, 0.6, 22);
  for (let i = 0; i < 3; i++) { const tr = cil(g, 0.3, 0.3, 4.6, 0x8a5f30, -1 + i, 0.45, 0.6, 8); tr.rotation.z = Math.PI / 2; tr.rotation.y = Math.PI / 2; }
  cil(g, 0.07, 0.1, 3.6, 0x6e4525, 0, 2.4, 0.6, 8);
  caja(g, 0.08, 2.2, 1.7, 0xf7f1de, 0.15, 2.6, 0.6);
  ruedaPiedra(g, -0.9, 1.35, 0.6, 0.65, 0.27, 0xa8adb3);
  FND.sombra(g, { x: 0, z: 0, r: 3, op: 0.28 });
}
{ // 6 · la fila de ruedas a la vista de todo el pueblo
  const g = grupoBeat(13, -32);
  ruedaPiedra(g, -3, 1.6, 0, 1.05, 0.42);
  ruedaPiedra(g, 0, 1.95, 0.3, 1.3, 0.5, 0xa8adb3);
  ruedaPiedra(g, 3, 1.6, 0, 1.05, 0.42);
  FND.sombra(g, { x: 0, z: 0, r: 3.6, op: 0.3 });
}
{ // 7 · dos manos intercambian una piedrita: el pago sin mover la rueda
  const g = grupoBeat(-13, -36);
  const mesa = FND.prop('mesa', { ancho: 3.2 }); g.add(mesa);
  ruedaPiedra(g, 0, 2.35, 0, 0.55, 0.22, 0xd8d2c2);
  bola(g, 0.22, 0xf2c53d, -1.1, 1.8, 0.5);
  bola(g, 0.22, 0xf2c53d, 1.1, 1.8, 0.5);
  FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 });
}
{ // 8 · la rueda hundida que sigue valiendo, con su brillo
  const g = grupoBeat(11, -36);
  cil(g, 3, 3, 0.16, 0x3a9ad2, 0, 0.08, 0.4, 22);
  const rm = ruedaPiedra(g, 0, 0.5, 0.4, 1.25, 0.48, 0xb9c2c9); rm.rotation.x = 0.3;
  bola(g, 0.5, 0xf2c53d, 2.6, 3.4, -0.6);
  bola(g, 0.14, 0xffffff, -1, 0.6, 1.2);
  bola(g, 0.11, 0xffffff, 0.8, 0.8, -0.6);
  bola(g, 0.09, 0xffffff, 0.2, 1.05, 0.9);
  FND.sombra(g, { x: 0, z: 0, r: 2.8, op: 0.28 });
}
// personajes chibi cabeza grande: los aldeanos de Yap
const CFG_P = { piel: '#a06a3c', iris: '#241a12', pelo: '#1c1410', estiloPelo: 'corto', ropa: '#e2574c', vestido: '#f2c53d', acento: '#3d7bd9', camisa: '#f7e8c8' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6, 0, -9);
FND.sombra(scene, { x: -6, z: -9, r: 1.9, op: 0.4 });
const CFG_P2 = { piel: '#8a5a30', iris: '#241a12', pelo: '#1c1410', estiloPelo: 'coleta', ropa: '#3f9e4d', vestido: '#e77fb1', acento: '#f2c53d', camisa: '#f7e8c8' };
const CARAS_P2 = ['feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'feliz', 'normal', 'feliz'];
const TEX_P2 = CARAS_P2.map(c => texCfg({ ...CFG_P2, cara: c }));
const pers2 = persona(scene, TEX_P2[0], 7.5, 0, -10, 0.95);
FND.sombra(scene, { x: 7.5, z: -10, r: 1.8, op: 0.4 });
const CFG_P3 = { piel: '#b57a44', iris: '#241a12', pelo: '#241a12', estiloPelo: 'gorra', ropa: '#3d7bd9', vestido: '#f2a03d', acento: '#d2483d', camisa: '#eef3f6' };
const CARAS_P3 = ['normal', 'feliz', 'feliz', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz'];
const TEX_P3 = CARAS_P3.map(c => texCfg({ ...CFG_P3, cara: c }));
const pers3 = persona(scene, TEX_P3[0], -10.5, 0, -13, 0.8);
FND.sombra(scene, { x: -10.5, z: -13, r: 1.5, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
const VISIBLES2 = [0, 2, 4, 5, 7];
const VISIBLES3 = [1, 3, 4, 6];
// ---- cámara
const PLANOS = [
  { p0: [17, 11, 14], p1: [13, 9, 8], l0: [0, 3.5, -15], l1: [0, 3.5, -15] },
  { p0: [3, 5, 2], p1: [1.5, 4.4, -1], l0: [-6, 3, -10], l1: [-6, 3, -10] },
  { p0: [11, 8, 4], p1: [9, 6.8, 0], l0: [2, 3.5, -19], l1: [2, 3.5, -19] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -1], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [4.5, 4.5, -2], p1: [3.2, 4, -4], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [9, 6, 1], p1: [7, 5.2, -2], l0: [3, 3, -12], l1: [3, 3, -12] },
  { p0: [15, 11, 12], p1: [12, 9, 7], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [13, 9, 8], p1: [17, 11, 14], l0: [0, 3.5, -15], l1: [0, 3.5, -15] },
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
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  pers2.material.map = TEX_P2[b];
  pers2.position.y = PIE * 0.95 + Math.sin(t * 1.5 + 2) * 0.04;
  pers2.visible = VISIBLES2.includes(b);
  pers3.material.map = TEX_P3[b];
  pers3.position.y = PIE * 0.8 + Math.sin(t * 1.7 + 4) * 0.03;
  pers3.visible = VISIBLES3.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la rueda gigante se mece apenas, orgullosa, y la hundida respira bajo el agua
  hero.userData.rueda.rotation.z = Math.sin(t * 0.6) * 0.045;
  hero.userData.rueda.position.y = 3.1 + Math.sin(t * 1.1) * 0.05;
  ruedaMar.position.y = 0.55 + Math.sin(t * 1.3 + 1) * 0.06;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
