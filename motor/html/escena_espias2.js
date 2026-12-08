// ================= ESPÍAS EN 60 · EL CÓDIGO NAVAJO QUE NADIE PUDO ROMPER =================
// Campamento amable del desierto: una radio antigua hero con ondas saliendo, un soldado navajo chibi con auriculares, mapa y códigos en un cartel. Tono de respeto, sin combate.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddba, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x6a5a44, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4a7ab8', medio: '#cfe0ea', abajo: '#ffe0b0', nubes: 6, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xc98a5a, ancho: 360, alto: 50, y: 13, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xd8a868, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 103 });
  const p1 = FND.prop('cartel', { texto: 'CÓDIGO', semilla: 23 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('mesa', {}); p2.position.set(12, 0, -18); entorno.add(p2);
  const p3 = FND.prop('silla', {}); p3.position.set(14.5, 0, -17); entorno.add(p3);
  const p4 = FND.prop('caja', {}); p4.position.set(-16, 0, -13); entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.9, semilla: 11 }); p5.position.set(17, 0, -10); entorno.add(p5);
  const p6 = FND.prop('planta', {}); p6.position.set(-10, 0, -8); entorno.add(p6);
  const p7 = FND.prop('planta', {}); p7.position.set(19, 0, -26); entorno.add(p7);
  const p8 = FND.prop('cerca', {}); p8.position.set(-20, 0, -25); entorno.add(p8);
  // desierto con textura: rocas, matorrales secos, hierba seca y cactus
  FND.pasto(scene, { n: 200, cx: 0, cz: -12, rx: 26, rz: 16, colores: [0xc8a85e, 0xb89a4e, 0xd8c48e], semilla: 105 });
  for (const [rx, rz, rr, rc] of [[-19, -6, 1.2, 0x8d7a5a], [14, -5, 1.0, 0x9a8a6a], [-6, -28, 1.5, 0x8d7a5a], [20, -28, 1.3, 0x9a8a6a], [8, -24, 0.8, 0x7a6a4a], [-22, -18, 0.9, 0x9a8a6a], [24, -14, 1.1, 0x8d7a5a], [-13, -30, 1.0, 0x7a6a4a]]) {
    const ro = FND.prop('roca', { r: rr, color: rc, semilla: 31 }); ro.position.set(rx, 0, rz); entorno.add(ro);
  }
  for (const [bx, bz, bs] of [[-17, -8, 1.6], [16, -7, 1.8], [-8, -30, 1.5], [12, -29, 1.7], [22, -20, 1.4], [-24, -13, 1.5]]) {
    const ar = FND.prop('arbusto', { r: bs, hojas: ['#b89a4e', '#a88a3e'], semilla: 33 }); ar.position.set(bx, 0, bz); entorno.add(ar);
  }
  for (const [cx, cz] of [[-16, -20], [17, -23]]) { // cactus del desierto
    const ca = new THREE.Group(); ca.position.set(cx, 0, cz); entorno.add(ca);
    cil(ca, 0.35, 0.4, 3.4, 0x4e8f3a, 0, 1.7, 0, 10);
    const b1 = cil(ca, 0.22, 0.22, 1.2, 0x4e8f3a, -0.7, 1.4, 0, 8); b1.rotation.z = 0.9;
    const b2 = cil(ca, 0.22, 0.22, 1.0, 0x57a047, 0.7, 1.9, 0, 8); b2.rotation.z = -0.9;
    bola(ca, 0.3, 0xf2c53d, 0, 3.6, 0);
  }
  const cerca2 = FND.prop('cerca', {}); cerca2.position.set(18, 0, -22); cerca2.rotation.y = -0.4; entorno.add(cerca2);
  FND.particulas(scene, { n: 30, color: 0xfff2b0, size: 0.4, centro: [0, 5, -15], dims: [40, 9, 24], vel: 0.35, opacidad: 0.45, semilla: 104 });
}
// nubes 3D y pájaros: rompen el cielo degradado del desierto
const nubes3d = new THREE.Group(); scene.add(nubes3d);
for (const [nx, ny, nz] of [[-38, 22, -70], [-18, 25, -85], [2, 21, -60], [22, 24, -80], [42, 22, -65], [-55, 25, -55], [55, 26, -75], [-8, 20, -50]]) {
  const nub = new THREE.Group(); nub.position.set(nx, ny, nz);
  bola(nub, 3.2, 0xffffff, 0, 0, 0); bola(nub, 2.4, 0xf7f3ea, -3, -0.5, 0.5); bola(nub, 2.4, 0xf7f3ea, 3, -0.4, -0.5); bola(nub, 2.0, 0xffffff, 0, 1.2, 0);
  nub.scale.set(1.6, 0.8, 1); nubes3d.add(nub);
}
const pajaros = new THREE.Group(); scene.add(pajaros);
for (const [px, py, pz] of [[-14, 23, -45], [6, 26, -55], [18, 22, -48]]) {
  const pa = new THREE.Group(); pa.position.set(px, py, pz);
  const a1 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, -0.5, 0, 0); a1.rotation.z = 0.5;
  const a2 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, 0.5, 0, 0); a2.rotation.z = -0.5;
  pajaros.add(pa);
}
// ---------- hero: la radio de campaña ----------
const hero = new THREE.Group(); hero.position.set(2.0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 5.5, op: 0.35 });
caja(hero, 3.2, 0.5, 2.2, 0x8a6a44, 0, 0.25, 0);
caja(hero, 4.4, 3.0, 1.9, 0x5a6a3e, 0, 2.0, 0);
caja(hero, 4.5, 0.35, 2.0, 0x44522e, 0, 3.65, 0);
caja(hero, 1.7, 1.1, 0.15, 0xf2e3b0, -1.0, 2.5, 0.98);
const aguja = caja(hero, 0.08, 0.8, 0.06, 0xd2483d, -1.0, 2.5, 1.08); aguja.rotation.z = 0.4;
const dial1 = cil(hero, 0.42, 0.42, 0.25, 0x2e2a26, 1.15, 2.4, 0.95, 14); dial1.rotation.x = Math.PI / 2;
const dial2 = cil(hero, 0.42, 0.42, 0.25, 0x2e2a26, 1.15, 1.3, 0.95, 14); dial2.rotation.x = Math.PI / 2;
// rejillas de ventilación en los laterales de la radio (su cara verde era un plano)
for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) caja(hero, 0.08, 0.14, 1.3, 0x2e2a26, sx * 2.24, 1.5 + i * 0.35, 0);
for (let i = 0; i < 4; i++) bola(hero, 0.11, 0xf2c53d, -1.7 + i * 0.45, 1.35, 0.98);
const antena = cil(hero, 0.045, 0.07, 5.6, 0xb8b4ac, 1.9, 6.2, 0, 8); antena.rotation.z = -0.16;
bola(hero, 0.14, 0xd2483d, 2.35, 9.0, 0);
const ondas = new THREE.Group(); ondas.position.set(2.35, 9.0, 0); hero.add(ondas);
const ondaBol = [];
for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; const s = bola(ondas, 0.13, 0x3d7bd9, Math.cos(a) * 1.1, Math.sin(a) * 1.1, 0); ondaBol.push(s); }
hero.userData.ondas = ondas; hero.userData.aguja = aguja; hero.userData.dial1 = dial1;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: la radio y el código perfecto
  const g = grupoBeat(-11, -23);
  caja(g, 2.0, 1.4, 0.9, 0x5a6a3e, 0, 1.0, 0);
  const d = cil(g, 0.3, 0.3, 0.2, 0x2e2a26, 0.5, 1.1, 0.5, 12); d.rotation.x = Math.PI / 2;
  cil(g, 0.04, 0.05, 2.4, 0xb8b4ac, 0.8, 2.6, 0, 6);
}
{ // 2: el mapa de operaciones (junto a la operadora, a la vista)
  const g = grupoBeat(-1, -14.5);
  const m = FND.prop('mesa', {}); g.add(m);
  caja(g, 2.8, 0.08, 2.0, 0xf2e3b0, 0, 1.55, 0);
  bola(g, 0.14, 0xd2483d, -0.8, 1.62, 0.4); bola(g, 0.14, 0x3d7bd9, 0.7, 1.62, -0.5); bola(g, 0.14, 0x57b84a, 0.2, 1.62, 0.6);
  caja(g, 0.08, 0.7, 0.08, 0x6a4a2a, -0.8, 2.0, 0.4);
  caja(g, 0.5, 0.35, 0.05, 0xd2483d, -0.8, 2.4, 0.4);
}
{ // 3: la lengua sin libros, guardada en la memoria
  const g = grupoBeat(-13, -13);
  caja(g, 1.5, 1.9, 0.5, 0x7a4e2c, 0, 1.2, 0);
  caja(g, 0.9, 0.5, 0.2, 0xf2c53d, 0, 1.5, 0.3);
  bola(g, 0.35, 0xb8b4ac, 0, 2.9, 0);
}
{ // 4: el ave veloz era un avión
  const g = grupoBeat(13, -14);
  const c = caja(g, 1.9, 0.4, 0.5, 0xb8c4cc, 0, 2.8, 0); c.rotation.z = 0.15;
  caja(g, 2.2, 0.12, 0.7, 0x8a9aa4, 0, 2.9, 0);
  caja(g, 0.5, 0.6, 0.12, 0xd2483d, -1.0, 3.2, 0);
}
{ // 5: el pez de hierro era un submarino (grande y a la vista, con la operadora)
  const g = grupoBeat(-6, -15);
  const s = bola(g, 1.05, 0x5a6a7a, 0, 1.3, 0); s.scale.set(2.2, 0.8, 0.8);
  caja(g, 0.9, 0.8, 0.7, 0x44525e, 0.3, 2.3, 0);
  cil(g, 0.07, 0.07, 1.1, 0x2e2a26, 0.3, 3.1, 0, 6);
  bola(g, 0.3, 0xd2483d, -1.6, 1.6, 0.5);
  const mont = FND.prop('roca', { r: 0.7, color: 0x8d7a5a, semilla: 41 }); mont.position.set(-2.6, 0, 1.2); g.add(mont);
  const mont2 = FND.prop('roca', { r: 0.55, color: 0x9a8a6a, semilla: 42 }); mont2.position.set(2.8, 0, -1.0); g.add(mont2);
}
{ // 6: los auriculares del operador
  const g = grupoBeat(9, -27);
  bola(g, 0.5, 0x2e2a26, -0.95, 2.2, 0); bola(g, 0.5, 0x2e2a26, 0.95, 2.2, 0);
  const banda = caja(g, 2.2, 0.22, 0.3, 0x2e2a26, 0, 2.75, 0); banda.rotation.z = 0;
  cil(g, 0.05, 0.05, 1.4, 0x2e2a26, 0.9, 1.5, 0.3, 6);
}
{ // 7: el secreto guardado durante años
  const g = grupoBeat(-14, -19);
  caja(g, 1.6, 1.2, 0.8, 0x8a6a44, 0, 0.9, 0);
  caja(g, 1.7, 0.3, 0.9, 0x6a4e30, 0, 1.6, 0);
  bola(g, 0.22, 0xf2c53d, 0, 1.15, 0.45);
}
{ // 8: la medalla del respeto
  const g = grupoBeat(14, -20);
  caja(g, 0.5, 1.3, 0.08, 0xd2483d, -0.3, 2.9, 0); caja(g, 0.5, 1.3, 0.08, 0x3d7bd9, 0.3, 2.9, 0);
  const med = cil(g, 0.65, 0.65, 0.14, 0xf2c53d, 0, 1.9, 0, 18); med.rotation.x = Math.PI / 2;
  bola(g, 0.2, 0xf7f1de, 0, 1.9, 0.1);
}
// personaje chibi cabeza grande: el soldado navajo operador de radio
// soldado navajo operador de radio: gorra militar oliva, uniforme verde y su hoja de códigos en las manos
const CFG_P = { piel: '#a06a3c', iris: '#241a12', pelo: '#17120c', estiloPelo: 'oficial', sombrero: '#4a5a34', ropa: '#5a6a3e', vestido: false, acento: '#c8502e', camisa: '#d8cba8', prop: 'papel', brazos: 'papel' };
const CARAS_P = ['normal', 'normal', 'feliz', 'sorpresa', 'normal', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -4.8, 0, -11);
FND.sombra(scene, { x: -4.8, z: -11, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 11], l0: [0, 5, -18], l1: [0, 5, -18] },
  { p0: [9, 6, 5], p1: [7, 5.5, 1], l0: [-3.5, 2.5, -12], l1: [-3.5, 2.5, -12] },
  { p0: [11, 8.5, 5], p1: [9, 7.5, 1], l0: [3, 5, -23], l1: [3, 5, -23] },
  { p0: [7, 6.5, 3], p1: [5.5, 5.8, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [9, 6, 5], p1: [7, 5.5, 1], l0: [-3, 2, -14.5], l1: [-3, 2, -14.5] },
  { p0: [8, 6, 2], p1: [6.5, 5.4, -1], l0: [-1, 3, -12], l1: [-1, 3, -12] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 5, -16], l1: [0, 5, -16] },
  { p0: [13, 10, 11], p1: [17, 12, 16], l0: [0, 5, -18], l1: [0, 5, -18] },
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
  hero.userData.ondas.scale.setScalar(1 + (t % 1.6) / 1.6 * 1.5);
  hero.userData.ondas.rotation.z = t * 0.8;
  hero.userData.aguja.rotation.z = 0.4 + Math.sin(t * 2.2) * 0.3;
  hero.userData.dial1.rotation.z = t * 0.6;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
