// ================= FENÓMENOS EN 60 · CAÑO CRISTALES, EL RÍO DE LOS CINCO COLORES =================
// Río cristalino en la selva de la Macarena: franjas de colores bajo el agua, plantas rojas sobre las rocas y una niña exploradora cruzando por las piedras.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8eed2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a5a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6fb7d9', medio: '#cfeef2', abajo: '#fff3c4', nubes: 9, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x5f9e52, ancho: 360, alto: 58, y: 16, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x69a84f, radio: 74, x: 0, z: -25, y: -0.02, rep: 9, semilla: 73 });
  const p1 = FND.prop('cartel', { texto: 'LA MACARENA', semilla: 12 }); p1.position.set(-13, 0, -21); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 6.5, semilla: 5 }); p2.position.set(14, 0, -22); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 5.2, semilla: 9 }); p3.position.set(-17, 0, -14); entorno.add(p3);
  const p4 = FND.prop('arbusto', { semilla: 3 }); p4.position.set(11, 0, -9); entorno.add(p4);
  const p5 = FND.prop('planta', { semilla: 7 }); p5.position.set(-9, 0, -7); entorno.add(p5);
  const p6 = FND.prop('flor', { semilla: 2 }); p6.position.set(8, 0, -6); entorno.add(p6);
  const p7 = FND.prop('tronco', { semilla: 4 }); p7.position.set(17, 0, -16); p7.rotation.y = 0.7; entorno.add(p7);
  const p8 = FND.prop('roca', { r: 1.1, semilla: 6 }); p8.position.set(-15, 0, -25); entorno.add(p8);
  FND.particulas(scene, { n: 42, color: 0xd8ffb0, size: 0.45, centro: [0, 6, -14], dims: [38, 12, 24], vel: 0.3, opacidad: 0.5, semilla: 74 });
}
// ---------- prop del tema: el río de colores ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.3 });
// cauce de rocas oscuras y lámina de agua cristalina
caja(hero, 17, 0.5, 7.5, 0x5a5a52, 0, 0.25, 0);
const agua = caja(hero, 15.5, 0.35, 6.2, 0x7fd4e8, 0, 0.62, 0);
agua.material = TOON(0x7fd4e8, { transparent: true, opacity: 0.75 });
// franjas de colores bajo el agua (la planta florecida)
const COLORES_RIO = [0xd2483d, 0xf2c53d, 0x57b84a, 0x3d7bd9, 0x2e2a26];
const franjas = [];
COLORES_RIO.forEach((c, i) => {
  const f = caja(hero, 2.6, 0.16, 5.6, c, -5.8 + i * 2.9, 0.52, 0);
  franjas.push(f);
});
// plantas rojas sobre las rocas de las orillas
const plantasRojas = [];
[-7.6, -4.2, 3.8, 7.4].forEach((px, j) => {
  const g = new THREE.Group(); g.position.set(px, 0.5, j % 2 ? 3.6 : -3.6); hero.add(g);
  bola(g, 0.75, 0x8a8a80, 0, 0.1, 0).scale.y = 0.6;
  for (let k = 0; k < 5; k++) {
    const b = bola(g, 0.3, k % 2 ? 0xd2483d : 0xe86a5a, Math.cos(k * 1.26) * 0.45, 0.55, Math.sin(k * 1.26) * 0.45);
    b.scale.y = 0.75;
  }
  plantasRojas.push(g);
});
// piedras para cruzar el río
const piedras = [];
for (let i = 0; i < 5; i++) {
  const p = cil(hero, 0.85, 1.0, 0.5, 0x9a9a90, -4.6 + i * 2.3, 0.85, 1.6 - (i % 2) * 1.1, 10);
  piedras.push(p);
}
hero.userData.franjas = franjas; hero.userData.plantas = plantasRojas; hero.userData.agua = agua;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  beatGrupos[i] = g; return g;
}
{ // 1 · cinco colores en fila
  const g = beatBase(0, -14, -24);
  cil(g, 2.6, 2.6, 0.35, 0x8a6a44, 0, 0.18, 0, 10).rotation.z = Math.PI / 2;
  COLORES_RIO.forEach((c, i) => bola(g, 0.55, c, -1.6 + i * 0.8, 1.0, 0));
}
{ // 2 · cartel del río
  const g = beatBase(1, -9.5, -26);
  const p = FND.prop('cartel', { texto: 'CAÑO CRISTALES', semilla: 21 }); p.scale.setScalar(1.15); g.add(p);
}
{ // 3 · la planta acuática de cerca
  const g = beatBase(2, -5, -24);
  bola(g, 1.0, 0x8a8a80, 0, 0.25, 0).scale.y = 0.5;
  for (let k = 0; k < 7; k++) bola(g, 0.42, k % 2 ? 0xd2483d : 0x57b84a, Math.cos(k * 0.9) * 0.7, 0.8, Math.sin(k * 0.9) * 0.7);
  bola(g, 0.5, 0xf26a5a, 0, 1.15, 0);
}
{ // 4 · el sol sobre el agua
  const g = beatBase(3, -0.5, -26);
  const s = bola(g, 1.15, 0xf2c53d, 0, 2.6, 0);
  for (let k = 0; k < 6; k++) { const r = caja(g, 0.18, 0.8, 0.18, 0xf2c53d, Math.cos(k * 1.05) * 1.7, 2.6 + Math.sin(k * 1.05) * 1.7, 0); r.rotation.z = -k * 1.05 + Math.PI / 2; }
  caja(g, 3.4, 0.18, 1.6, 0x7fd4e8, 0, 0.35, 0);
}
{ // 5 · pozas verdes, azules y negras
  const g = beatBase(4, 4, -24);
  const pz = [0x57b84a, 0x3d7bd9, 0x2e2a26];
  pz.forEach((c, i) => { const p = cil(g, 0.95, 0.95, 0.3, c, -1.7 + i * 1.7, 0.4, 0, 14); p.position.y = 0.4; });
  caja(g, 4.6, 0.3, 1.8, 0x8a8a80, 0, 0.15, 0);
}
{ // 6 · el planeta: el río más hermoso del mundo
  const g = beatBase(5, 8.5, -26);
  bola(g, 1.35, 0x3d7bd9, 0, 2.0, 0);
  bola(g, 0.55, 0x57b84a, -0.5, 2.5, 0.95).scale.z = 0.5;
  bola(g, 0.45, 0x57b84a, 0.6, 1.7, 1.0).scale.z = 0.5;
  cil(g, 0.14, 0.2, 1.0, 0x8a6a44, 0, 0.5, 0, 8);
}
{ // 7 · sendero de piedras en la selva
  const g = beatBase(6, 13, -24);
  for (let i = 0; i < 4; i++) bola(g, 0.62, 0x9a9a90, -1.5 + i * 1.0, 0.18, (i % 2) * 0.7 - 0.35).scale.y = 0.45;
  const p = FND.prop('pala', {}); p.position.set(1.9, 0, 0.4); p.rotation.z = 0.4; g.add(p);
}
{ // 8 · banderines de colores: la temporada vuelve
  const g = beatBase(7, 15.5, -20);
  const p = FND.prop('banderines', { semilla: 15 }); p.scale.setScalar(1.2); g.add(p);
  COLORES_RIO.forEach((c, i) => bola(g, 0.4, c, -1.4 + i * 0.7, 0.45, 1.2));
}
// personaje chibi cabeza grande: niña exploradora con coleta y sombrero de ala (gorra)
const CFG_P = { piel: '#c67a4a', iris: '#3a2415', pelo: '#1f150e', estiloPelo: 'coleta', ropa: '#57b84a', vestido: '#f2c53d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -3.4, 0.9, -12.6, 0.92);
FND.sombra(scene, { x: -3.4, z: -12.6, r: 1.7, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 10], l0: [0, 3, -16], l1: [0, 3, -16] },
  { p0: [5, 4.5, 0], p1: [3.5, 3.8, -3], l0: [-4, 2, -13], l1: [-4, 2, -13] },
  { p0: [10, 8, 4], p1: [8, 6.5, 0], l0: [-2, 1.5, -19], l1: [-2, 1.5, -19] },
  { p0: [6, 6, 2], p1: [4.5, 5, -1], l0: [0, 2, -15], l1: [0, 2, -15] },
  { p0: [3.5, 3.6, -4], p1: [2.5, 3.2, -6], l0: [1, 1.2, -16], l1: [1, 1.2, -16] },
  { p0: [9, 6, 1], p1: [7, 5.2, -2], l0: [2, 2.5, -18], l1: [2, 2.5, -18] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [13, 10, 10], p1: [17, 12, 16], l0: [0, 3, -16], l1: [0, 3, -16] },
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
  pers.position.y = 0.9 + PIE * 0.92 + Math.abs(Math.sin(t * 2.2)) * 0.12;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.franjas.forEach((f, i) => { f.scale.x = 0.85 + 0.15 * Math.sin(t * 1.6 + i * 1.3); f.position.y = 0.52 + Math.sin(t * 2 + i) * 0.03; });
  hero.userData.plantas.forEach((g, i) => { g.rotation.z = Math.sin(t * 1.4 + i * 1.7) * 0.08; });
  hero.userData.agua.position.y = 0.62 + Math.sin(t * 1.2) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
