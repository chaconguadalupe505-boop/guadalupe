// ================= VIAJES EN 60 · LA CARRETERA PANAMERICANA =================
// Una carretera que serpentea cambiando de paisaje: nieve, desierto, selva y montaña en franjas; una camioneta viajera la recorre.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfe8ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a6a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 8, semilla: 81 });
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
function cactus(padre, x, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.42, 0.5, 3.4, 0x3f9e4d, 0, 1.7, 0, 10);
  const b1 = cil(g, 0.26, 0.26, 1.5, 0x3f9e4d, 0.85, 2.2, 0, 8); b1.rotation.z = 0.5;
  cil(g, 0.24, 0.24, 1.1, 0x3f9e4d, 1.35, 3, 0, 8);
  const b2 = cil(g, 0.26, 0.26, 1.3, 0x3f9e4d, -0.8, 1.9, 0, 8); b2.rotation.z = -0.5;
  cil(g, 0.22, 0.22, 0.9, 0x3f9e4d, -1.2, 2.6, 0, 8);
  bola(g, 0.22, 0xe77fb1, 0, 3.55, 0);
  FND.sombra(g, { x: 0, z: 0, r: 1.2, op: 0.3 });
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'montanas', color: 0x9db3c8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xa8a06a, manchas: ['#99915e', '#bab078', '#8d8552'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  // franja de NIEVE (izquierda)
  caja(entorno, 20, 0.14, 22, 0xf2f7fa, -24, 0.05, -28);
  const pinoN1 = FND.prop('arbol', { h: 7, semilla: 15, hojas: ['#cfe0ea', '#e8f2f8', '#bcd2e2'] }); pinoN1.position.set(-27, 0, -33); entorno.add(pinoN1);
  const pinoN2 = FND.prop('arbol', { h: 5.6, semilla: 16, hojas: ['#e8f2f8', '#cfe0ea', '#dceaf2'] }); pinoN2.position.set(-19, 0, -22); entorno.add(pinoN2);
  // franja de DESIERTO
  caja(entorno, 18, 0.12, 20, 0xe3c184, -8, 0.04, -34);
  cactus(entorno, -12, -30, 1.1);
  cactus(entorno, -4, -38, 0.8);
  const rocaD = FND.prop('roca', { r: 1.3, color: 0xc9a06a, semilla: 7 }); rocaD.position.set(-13, 0, -40); entorno.add(rocaD);
  // franja de SELVA
  caja(entorno, 18, 0.12, 20, 0x5d9a41, 10, 0.04, -34);
  const arbolS1 = FND.prop('arbol', { h: 8.6, semilla: 18, frutos: 0xf2a03d }); arbolS1.position.set(14, 0, -38); entorno.add(arbolS1);
  const arbolS2 = FND.prop('arbol', { h: 6.8, semilla: 19 }); arbolS2.position.set(5, 0, -27); entorno.add(arbolS2);
  const arbS = FND.prop('arbusto', { semilla: 9, flores: 0xe77fb1 }); arbS.position.set(17, 0, -26); entorno.add(arbS);
  // franja de MONTAÑA (derecha)
  const rocaM1 = FND.prop('roca', { r: 3, color: 0x8d9299, semilla: 11 }); rocaM1.position.set(26, 0, -32); entorno.add(rocaM1);
  const rocaM2 = FND.prop('roca', { r: 2.1, color: 0x9aa0a6, semilla: 12 }); rocaM2.position.set(21, 0, -24); entorno.add(rocaM2);
  const cartel = FND.prop('cartel', { texto: 'PANAMERICANA', semilla: 6 }); cartel.position.set(-13, 0, -13); cartel.rotation.y = 0.3; entorno.add(cartel);
  const cerca = FND.prop('cerca', { n: 5 }); cerca.position.set(13, 0, -14); cerca.rotation.y = -0.4; entorno.add(cerca);
  const cajaEq = FND.prop('caja', { t: 1.5 }); cajaEq.position.set(-16, 0, -9); entorno.add(cajaEq);
  FND.pasto(entorno, { n: 80, cx: 4, cz: -18, rx: 30, rz: 14, colores: [0xbab078, 0xa8a06a, 0xc9bd85], semilla: 84 });
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.45, semilla: 85 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3f7a34', x: 0, y: 9, z: 7, semilla: 86 });
}
// ---------- hero: la carretera serpenteante + la camioneta ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9, op: 0.22 });
const VIA = [];
for (let i = 0; i < 9; i++) {
  const sx = -13 + i * 3.3, sz = Math.sin(i * 0.85) * 3.4;
  const seg = caja(hero, 4.4, 0.14, 3.6, 0x4a4a52, sx, 0.07, sz);
  seg.rotation.y = -Math.cos(i * 0.85) * 0.42;
  caja(hero, 1.15, 0.17, 0.34, 0xf7f1de, sx, 0.08, sz).rotation.y = seg.rotation.y;
  VIA.push([sx, sz, seg.rotation.y]);
}
// la camioneta viajera con mochilas
const camioneta = new THREE.Group(); scene.add(camioneta);
{
  caja(camioneta, 3.4, 1.5, 1.9, 0xf2a03d, 0, 1.25, 0);
  caja(camioneta, 1.5, 1.05, 1.8, 0xe8930c, 2.2, 1.05, 0);
  caja(camioneta, 1.1, 0.8, 1.7, 0xbfe3f2, 2.35, 1.35, 0);
  caja(camioneta, 3.5, 0.3, 2, 0xd2483d, 0, 0.42, 0);
  caja(camioneta, 1.5, 0.65, 1.2, 0x3d7bd9, -0.5, 2.35, 0);
  caja(camioneta, 1.1, 0.55, 0.95, 0x3f9e4d, 0.75, 2.3, 0.2);
  caja(camioneta, 0.8, 0.45, 0.7, 0xe77fb1, -1.45, 2.25, -0.2);
  for (const [wx, wz] of [[-1.85, 1], [1.85, 1], [-1.85, -1], [1.85, -1]]) {
    const rueda = cil(camioneta, 0.48, 0.48, 0.3, 0x2c2c30, wx * 0.72, 0.48, wz * 0.98, 14);
    rueda.rotation.x = Math.PI / 2;
    cil(camioneta, 0.2, 0.2, 0.32, 0xd8d8de, wx * 0.72, 0.48, wz * 0.98, 10).rotation.x = Math.PI / 2;
  }
  FND.sombra(camioneta, { x: 0, z: 0, r: 2.4, op: 0.35 });
}
hero.userData.camioneta = camioneta;
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); beatGrupos.push(g); return g; }
{ // 1 · el poste kilométrico del inicio
  const g = grupoBeat(-14, -18);
  cil(g, 0.14, 0.18, 2.6, 0x8a6a44, 0, 1.3, 0, 8);
  caja(g, 1.7, 1.1, 0.18, 0xf7f1de, 0, 2.6, 0);
  bola(g, 0.3, 0xd2483d, 0, 2.6, 0.14);
  FND.sombra(g, { x: 0, z: 0, r: 1.2, op: 0.3 });
}
{ // 2 · el mapa gigante de la ruta
  const g = grupoBeat(13, -17);
  const mapa = caja(g, 4.6, 0.12, 3.2, 0xf7f1de, 0, 1.7, 0); mapa.rotation.x = -0.5;
  cil(g, 0.16, 0.16, 4.6, 0xd8a03c, -2.3, 1.95, -0.75, 8).rotation.z = Math.PI / 2;
  caja(g, 3.4, 0.16, 0.3, 0xd2483d, 0, 1.86, 0.1);
  caja(g, 0.3, 0.16, 2, 0x3d7bd9, -1, 1.86, -0.4);
  bola(g, 0.22, 0xd2483d, 1.8, 1.95, 0.6);
  const mesa = FND.prop('mesa', { ancho: 4.6 }); mesa.position.set(0, 0, 0); g.add(mesa);
  FND.sombra(g, { x: 0, z: 0, r: 2.6, op: 0.3 });
}
{ // 3 · el cactus del desierto
  const g = grupoBeat(-11, -24);
  cactus(g, 0, 0, 1.5);
  const roca = FND.prop('roca', { r: 0.8, color: 0xc9a06a, semilla: 24 }); roca.position.set(1.8, 0, 0.8); g.add(roca);
  bola(g, 0.55, 0xf2c53d, -2.2, 3.4, -0.5);
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.28 });
}
{ // 4 · la tienda de campaña para dormir
  const g = grupoBeat(12, -25);
  const t1 = caja(g, 3.4, 0.18, 3, 0x3d7bd9, -0.95, 1.35, 0); t1.rotation.z = 0.72;
  const t2 = caja(g, 3.4, 0.18, 3, 0x3d7bd9, 0.95, 1.35, 0); t2.rotation.z = -0.72;
  caja(g, 1.3, 1.7, 0.15, 0x274b73, 0, 0.85, 1.45);
  caja(g, 1.8, 0.5, 1.1, 0xd2483d, 2.4, 0.25, 1);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.32 });
}
{ // 5 · el volcán del camino
  const g = grupoBeat(-14, -28);
  cil(g, 0.7, 2.6, 3.6, 0x8d7a68, 0, 1.8, 0, 14);
  cil(g, 0.75, 0.75, 0.4, 0xe86a2a, 0, 3.7, 0, 14);
  bola(g, 0.7, 0xf2f2f2, 0.3, 4.7, 0);
  bola(g, 0.5, 0xe8e8e8, 1, 5.3, 0.2);
  bola(g, 0.38, 0xdedede, 1.6, 5.8, -0.2);
  FND.sombra(g, { x: 0, z: 0, r: 2.8, op: 0.3 });
}
{ // 6 · el barco que cruza el tapón del Darién
  const g = grupoBeat(13, -29);
  cil(g, 3, 3, 0.16, 0x3a7cb2, 0, 0.08, 0.8, 22);
  caja(g, 4.2, 1, 1.6, 0x3d7bd9, 0, 1, 0.8);
  caja(g, 1.6, 1.1, 1.3, 0xf7f1de, -0.8, 2, 0.8);
  caja(g, 1.7, 1, 1.5, 0xf2a03d, 1.1, 1.9, 0.8);
  cil(g, 0.07, 0.1, 3.4, 0x6e4525, 1.6, 3.2, 0.8, 8);
  FND.sombra(g, { x: 0, z: 0, r: 3, op: 0.28 });
}
{ // 7 · el equipaje del viaje largo
  const g = grupoBeat(-10, -33);
  caja(g, 2.3, 1.6, 0.9, 0xd2483d, -0.8, 0.8, 0);
  caja(g, 2.4, 0.3, 0.95, 0xa83226, -0.8, 1.25, 0);
  caja(g, 1.5, 2, 0.9, 0x3f9e4d, 1.5, 1, 0.2);
  caja(g, 1.1, 0.8, 0.25, 0x2e7a38, 1.5, 1.1, 0.72);
  cil(g, 0.28, 0.28, 1, 0xd8d8de, 0.4, 0.5, 1.1, 10);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.3 });
}
{ // 8 · el arco de llegada
  const g = grupoBeat(11, -34);
  const band = FND.prop('banderines', { ancho: 9, alto: 5 }); g.add(band);
  const cartel = FND.prop('cartel', { texto: '¡LLEGASTE!', semilla: 27 }); cartel.position.set(0, 0, 0.8); g.add(cartel);
  FND.sombra(g, { x: 0, z: 0, r: 3, op: 0.26 });
}
// personaje chibi cabeza grande: el niño con el mapa
const CFG_P = { piel: '#c97e4e', iris: '#2e2a26', pelo: '#241a12', estiloPelo: 'gorra', ropa: '#3f9e4d', vestido: '#f2c53d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['feliz', 'sorpresa', 'feliz', 'normal', 'preocupada', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.5, 0, -8);
FND.sombra(scene, { x: -5.5, z: -8, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 12, 16], p1: [14, 10, 10], l0: [0, 3, -16], l1: [0, 3, -16] },
  { p0: [3, 5, 2], p1: [1.5, 4.4, -1], l0: [-5, 3, -9], l1: [-5, 3, -9] },
  { p0: [11, 8, 5], p1: [9, 6.8, 1], l0: [-2, 3, -20], l1: [-2, 3, -20] },
  { p0: [7, 7, 3], p1: [5.5, 6, -1], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [5, 4.5, -2], p1: [3.5, 4, -4], l0: [0, 2.5, -14], l1: [0, 2.5, -14] },
  { p0: [9, 6.5, 2], p1: [7, 5.6, -1], l0: [2, 3, -13], l1: [2, 3, -13] },
  { p0: [15, 11, 12], p1: [12, 9, 7], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [14, 10, 10], p1: [18, 12, 16], l0: [0, 3, -16], l1: [0, 3, -16] },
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
  pers.position.y = PIE + Math.sin(t * 1.6) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la camioneta avanza por la vía, tramo a tramo según el beat
  const s = clamp01((b + kBeat) / 8) * (VIA.length - 1);
  const i0 = Math.min(VIA.length - 2, Math.floor(s)), fr = s - i0;
  const cx = lerp(VIA[i0][0], VIA[i0 + 1][0], fr), cz = lerp(VIA[i0][1], VIA[i0 + 1][1], fr);
  const cry = lerp(VIA[i0][2], VIA[i0 + 1][2], fr);
  camioneta.position.set(cx, 0.15 + Math.abs(Math.sin(t * 7)) * 0.05, -15 + cz);
  camioneta.rotation.y = -cry;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
