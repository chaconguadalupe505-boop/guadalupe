// ================= FUGAS EN 60 · LA GRAN FUGA: EL TÚNEL SECRETO =================
// Maqueta en corte: arriba un campamento tranquilo de noche; abajo, un túnel subterráneo con vigas de madera, rieles y vagoneta. Un explorador ingeniero chibi con mapa y lámpara dirige la obra secreta.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x33415c, 65, 250);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xbdd2ea, 0x2a2118, 1.7); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xd8e4ff, 1.9); luz.position.set(-10, 30, 10); scene.add(luz);
FND.cielo(scene, { arriba: '#232f4d', medio: '#40537a', abajo: '#7a8aa8', nubes: 5, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x24382c, ancho: 360, alto: 52, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x8a7a5e, radio: 74, x: 0, z: -25, y: -0.02, rep: 8, semilla: 83 });
  const luna = FND.prop('luna', {}); luna.position.set(16, 15, -60); entorno.add(luna);
  const p1 = FND.prop('cartel', { texto: 'CAMPO', semilla: 6 }); p1.position.set(-14, 0, -22); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('cerca', {}); p2.position.set(-19, 0, -26); entorno.add(p2);
  const p3 = FND.prop('cerca', {}); p3.position.set(19, 0, -26); entorno.add(p3);
  const p4 = FND.prop('farol', { h: 4.4 }); p4.position.set(13, 0, -12); entorno.add(p4);
  const p4b = FND.prop('farol', { h: 4.4 }); p4b.position.set(-13, 0, -12); entorno.add(p4b);
  const p5 = FND.prop('arbol', { h: 6, semilla: 7 }); p5.position.set(-18, 0, -10); entorno.add(p5);
  const p6 = FND.prop('arbol', { h: 7, semilla: 12 }); p6.position.set(18, 0, -18); entorno.add(p6);
  const p7 = FND.prop('caja', {}); p7.position.set(15, 0, -7); entorno.add(p7);
  // cajas de colores y matas del campamento: rompen el suelo plano
  caja(entorno, 1.4, 1.4, 1.4, 0xd2483d, 13.5, 0.7, -4.5);
  caja(entorno, 1.2, 1.2, 1.2, 0x3d7bd9, 14.8, 0.6, -5.5);
  caja(entorno, 1.3, 1.0, 1.3, 0xf2c53d, -13.5, 0.5, -5);
  for (const [rx, rz] of [[-8, -6], [9, -8], [-2, -5.5], [5, -13.5]]) {
    bola(entorno, 0.5, 0x9a938a, rx, 0.18, rz).scale.y = 0.55;
    cil(entorno, 0.05, 0.09, 0.7, 0x4a7a41, rx + 1.2, 0.35, rz + 0.8, 6);
  }
  // banderines de colores y barriles frente al campamento
  for (const [bx, bz, bc] of [[-6, -8, 0xd2483d], [0, -7, 0xf2c53d], [6, -8, 0x3d7bd9]]) {
    cil(entorno, 0.06, 0.06, 3.6, 0x6a4a2a, bx, 1.8, bz, 6);
    const pen = caja(entorno, 0.95, 0.5, 0.06, bc, bx + 0.45, 3.3, bz); pen.rotation.z = 0.15;
  }
  cil(entorno, 0.55, 0.55, 1.1, 0xd2483d, -9, 0.55, -6.5, 12);
  cil(entorno, 0.55, 0.55, 1.1, 0x3d7bd9, 10.5, 0.55, -6, 12);
  // sendero de piedras hacia la boca del túnel y matas en primer plano
  for (let i = 0; i < 5; i++) {
    const s = caja(entorno, 1.5, 0.12, 1.0, i % 2 ? 0xb8b0a0 : 0xa89e8c, 1.2 - i * 0.5, 0.06, -6.5 - i * 1.3);
    s.rotation.y = (i % 3 - 1) * 0.3;
  }
  for (const [gx, gz] of [[-4.5, -7.5], [-1.5, -9], [3.5, -8], [5.5, -11], [-3, -12], [0.5, -11.5]]) {
    cil(entorno, 0.06, 0.12, 0.8, 0x4a7a41, gx, 0.4, gz, 6);
    cil(entorno, 0.05, 0.1, 0.6, 0x5a8a4a, gx + 0.25, 0.3, gz + 0.2, 6);
  }
  FND.particulas(scene, { n: 36, color: 0xffe9a8, size: 0.4, centro: [0, 6, -14], dims: [38, 11, 24], vel: 0.2, opacidad: 0.55, semilla: 84 });
}
// ---------- hero: la maqueta en corte con el túnel y el campamento encima ----------
const hero = new THREE.Group(); hero.position.set(0, 3.5, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 3, r: 10, op: 0.35 });
// bloque de tierra en corte: con ventana real al túnel (el pasillo se ve de verdad)
caja(hero, 3.5, 5.5, 9, 0x8a6a48, -10.25, -2.4, 0);
caja(hero, 3.5, 5.5, 9, 0x8a6a48, 10.25, -2.4, 0);
caja(hero, 17, 1.25, 9, 0x8a6a48, 0, -0.275, 0);
caja(hero, 17, 1.65, 9, 0x8a6a48, 0, -4.325, 0);
caja(hero, 24, 0.7, 9.6, 0x9a7a52, 0, 0.65, 0);
// estratos y piedras en la cara del corte: textura en la tierra plana
caja(hero, 17, 0.4, 0.2, 0x6a4a30, 0, -0.45, 4.55);
caja(hero, 17, 0.4, 0.2, 0x9a7a52, 0, -4.0, 4.55);
caja(hero, 17, 0.4, 0.2, 0x5e4028, 0, -4.7, 4.55);
for (const [px, py] of [[-3, -3.9], [4, -4.5], [-10.5, -2], [10.5, -2.2]]) {
  bola(hero, 0.42, 0x9a938a, px, py, 4.55).scale.set(1, 0.8, 0.4);
}
// el túnel: pasillo hueco con vigas de madera (suelo, techo y pared trasera)
caja(hero, 21, 0.3, 3.4, 0x3d2c1c, 0, -3.5, 0.6);
caja(hero, 21, 0.3, 3.4, 0x3d2c1c, 0, -0.9, 0.6);
caja(hero, 21, 2.6, 0.3, 0x4a3823, 0, -2.2, -1.1);
for (let i = 0; i < 6; i++) {
  const x = -8.75 + i * 3.5;
  caja(hero, 0.45, 2.6, 0.45, 0xa87c4c, x, -2.2, 2.15);
  caja(hero, 0.45, 2.6, 0.45, 0xa87c4c, x, -2.2, -0.95);
  caja(hero, 0.45, 0.45, 3.6, 0xa87c4c, x, -0.95, 0.6);
}
// lámparas cálidas dentro del túnel: luz y color en el pasillo oscuro
for (let i = 0; i < 5; i++) {
  const lamp = bola(hero, 0.45, 0xffe9a8, -7 + i * 3.5, -1.15, 0.6);
  lamp.material = new THREE.MeshBasicMaterial({ color: 0xffe9a8 });
}
// rieles y vagoneta animada
caja(hero, 20, 0.16, 0.3, 0x9aa2ae, 0, -3.27, 1.3);
caja(hero, 20, 0.16, 0.3, 0x9aa2ae, 0, -3.27, -0.1);
const vagoneta = new THREE.Group(); vagoneta.position.set(-6, -3.3, 0.6); hero.add(vagoneta);
caja(vagoneta, 2.4, 0.9, 1.9, 0x8a4a3a, 0, 0.6, 0);
caja(vagoneta, 1.9, 0.5, 1.4, 0x9a7a52, 0, 1.25, 0);
[[-0.85, 0.75], [0.85, 0.75], [-0.85, -0.75], [0.85, -0.75]].forEach(p => { const r = cil(vagoneta, 0.32, 0.32, 0.16, 0x3a3f47, p[0], 0.1, p[1], 12); r.rotation.x = Math.PI / 2; });
// barracones tranquilos del campamento, arriba
function barracon(x, z, ry) {
  const g = new THREE.Group(); g.position.set(x, 1, z); g.rotation.y = ry; hero.add(g);
  caja(g, 5.5, 2.4, 3.4, 0x8a7a5e, 0, 1.2, 0);
  caja(g, 6.1, 0.4, 4, 0x5e4a36, 0, 2.6, 0);
  caja(g, 0.9, 1.1, 0.15, 0xffe9a8, -1.4, 1.3, 1.75);
  caja(g, 0.9, 1.1, 0.15, 0xffe9a8, 1.4, 1.3, 1.75);
  return g;
}
barracon(-7.5, -1.5, 0.08); barracon(2, -2.2, -0.05); barracon(9.5, -1.2, 0.12);
// torre de vigilancia lejana y dormida
caja(hero, 0.5, 6.5, 0.5, 0x6a563e, -11.5, 4.2, -3); caja(hero, 0.5, 6.5, 0.5, 0x6a563e, -9.9, 4.2, -3);
caja(hero, 2.6, 1.9, 2.2, 0x7a6248, -10.7, 8.2, -3);
caja(hero, 1.3, 0.8, 0.06, 0xd2483d, -10.7, 9.9, -3);
cil(hero, 0.05, 0.05, 1.6, 0x6a4a2a, -10.7, 9.4, -3, 6);
hero.userData.vagoneta = vagoneta;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.35 }); beatGrupos.push(g); return g; }
{ // 1: cucharas y latas convertidas en herramientas
  const g = grupoBeat(-13, -10);
  const p = FND.prop('pala', {}); p.position.set(-0.8, 0, 0.3); p.rotation.z = 0.5; g.add(p);
  cil(g, 0.55, 0.45, 1.1, 0xb8bcc2, 0.8, 0.55, 0, 12); cil(g, 0.55, 0.45, 1.1, 0x9aa2ae, 1.7, 0.55, 0.5, 12);
  caja(g, 0.15, 0.9, 0.3, 0xd8dce2, -1.6, 0.6, -0.3);
}
{ // 2: tres túneles con nombres de broma: tres letreros
  const g = grupoBeat(-8.5, -8);
  ['UNO', 'DOS', 'TRES'].forEach((n, i) => { const p = FND.prop('cartel', { texto: n, semilla: i + 2 }); p.position.set(-2 + i * 2, 0, 0); p.scale.setScalar(0.85); g.add(p); });
}
{ // 3: vigas de las camas y tierra escondida
  const g = grupoBeat(-3.5, -7);
  caja(g, 3.2, 0.35, 1.1, 0xa87c4c, 0, 1.5, 0, 0.2); caja(g, 3.2, 0.35, 1.1, 0xa87c4c, 0.2, 1.0, 0.3, -0.15); caja(g, 3.2, 0.35, 1.1, 0xa87c4c, -0.2, 0.5, -0.2, 0.1);
  bola(g, 0.85, 0x7a5c3e, 1.9, 0.5, 0.8); bola(g, 0.6, 0x8a6a44, 2.5, 0.35, 0);
}
{ // 4: la bomba de aire hecha a mano: fuelle grande
  const g = grupoBeat(5.5, -7);
  caja(g, 2.2, 0.3, 1.4, 0xa87c4c, 0, 0.5, 0); caja(g, 2.2, 0.3, 1.4, 0xa87c4c, 0, 1.7, 0);
  caja(g, 1.8, 0.95, 1.1, 0xd2483d, 0, 1.1, 0);
  cil(g, 0.16, 0.16, 2.6, 0x9aa2ae, 1.9, 1.1, 0, 8).rotation.z = Math.PI / 2;
}
{ // 5: la noche de la fuga: luna, estrellas y maletas falsas
  const g = grupoBeat(10, -9);
  const l = FND.prop('luna', {}); l.position.set(0, 3.4, -0.5); l.scale.setScalar(0.8); g.add(l);
  caja(g, 1.3, 0.9, 0.45, 0x8a4a3a, -1.2, 0.45, 0.6); caja(g, 1.1, 0.75, 0.4, 0x3d7bd9, 0.2, 0.38, 0.7);
  bola(g, 0.16, 0xffffff, -1.8, 3.2, 0); bola(g, 0.13, 0xffffff, 1.6, 4.1, 0); bola(g, 0.12, 0xffffff, 0.6, 2.8, 0);
}
{ // 6: avanzar acostado: una camilla-vagoneta baja
  const g = grupoBeat(12.5, -14);
  caja(g, 3.4, 0.35, 1.5, 0x8a4a3a, 0, 0.6, 0);
  [[-1.3, 0.6], [1.3, 0.6], [-1.3, -0.6], [1.3, -0.6]].forEach(p => { const r = cil(g, 0.3, 0.3, 0.15, 0x3a3f47, p[0], 0.28, p[1], 12); r.rotation.x = Math.PI / 2; });
  caja(g, 2.6, 0.3, 1.0, 0xf2ede2, 0, 0.95, 0);
}
{ // 7: símbolo de ingenio: un trofeo de madera y una estrella
  const g = grupoBeat(-11, -16);
  cil(g, 0.35, 0.55, 1.1, 0xf2c53d, 0, 1.5, 0, 10); caja(g, 1.1, 0.3, 1.1, 0x8a6a44, 0, 0.85, 0); caja(g, 1.5, 0.3, 1.5, 0x8a6a44, 0, 0.2, 0);
  bola(g, 0.45, 0xf2c53d, 0, 2.6, 0);
}
{ // 8: la película famosa: un telón de cine y rollo de película
  const g = grupoBeat(7.5, -18);
  caja(g, 4.2, 3.0, 0.25, 0xd2483d, 0, 1.9, 0);
  caja(g, 4.6, 0.35, 0.4, 0xf2c53d, 0, 3.55, 0);
  const r = cil(g, 0.85, 0.85, 0.3, 0x3a3f47, 2.9, 1.1, 0.4, 18); r.rotation.x = Math.PI / 2;
  bola(g, 0.2, 0xf2ede2, 2.9, 1.1, 0.6);
}
// personaje chibi cabeza grande: el explorador ingeniero con mapa y lámpara
const CFG_P = { piel: '#e8b088', iris: '#24303e', pelo: '#5a4632', estiloPelo: 'fedora', sombrero: '#6a5232', ropa: '#8a7a52', chaleco: '#6a5a3a', camisa: '#e8e0cc', acento: '#f2c53d', vestido: false, prop: 'papel', brazos: 'papel' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'preocupada', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 1.0, -13);
FND.sombra(scene, { x: -5.4, z: -13, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 17], p1: [14, 11, 11], l0: [0, 3, -19], l1: [0, 3, -19] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [-2, 1, -14], l1: [-2, 1, -14] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [2, 2, -24], l1: [2, 2, -24] },
  { p0: [7, 6, 3], p1: [5.5, 5.2, -1], l0: [0, 0, -16], l1: [0, 0, -16] },
  { p0: [4, 4.5, -4], p1: [3, 4.2, -6], l0: [0, 1.3, -17], l1: [0, 1.3, -17] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 1.5, -14], l1: [-1, 1.5, -14] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 3, -17], l1: [0, 3, -17] },
  { p0: [14, 11, 11], p1: [18, 13, 17], l0: [0, 3, -19], l1: [0, 3, -19] },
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
  animarChar(pers, TEX_P, t, b, PIE + 1.0);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  hero.userData.vagoneta.position.x = -7 + 14 * (0.5 + 0.5 * Math.sin(t * 0.45));
  hero.userData.vagoneta.position.y = -3.3 + Math.abs(Math.sin(t * 6)) * 0.04;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
