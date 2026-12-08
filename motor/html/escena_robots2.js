// ================= ROBOTS EN 60 · EL ROBOT QUE SE CANTÓ CUMPLEAÑOS A SÍ MISMO EN MARTE =================
// Superficie roja de Marte con rocas y un cráter: el robot explorador Curiosity, hero con brazo y cámara-mástil, se canta el cumpleaños feliz solo en otro planeta.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8c0a0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xffe8d0, 0x6a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe0b8, 1.3); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4a5a8a', medio: '#d98a5a', abajo: '#f7d9ae', nubes: 4, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xb0603c, ancho: 360, alto: 52, y: 14, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0xc1552f, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 73 });
  cil(entorno, 7, 8.5, 0.7, 0xa84a28, -17, 0.3, -30, 20);
  cil(entorno, 5.6, 6.8, 0.75, 0x8a3a20, -17, 0.45, -30, 20);
  bola(entorno, 1.6, 0xfff3d0, 20, 26, -60);
  const p1 = FND.prop('roca', { r: 1.4, semilla: 5 }); p1.position.set(-13, 0, -14); entorno.add(p1);
  const p2 = FND.prop('roca', { r: 0.9, semilla: 9 }); p2.position.set(15, 0, -11); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 2.1, semilla: 14 }); p3.position.set(19, 0, -26); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.6, semilla: 21 }); p4.position.set(-9, 0, -7); entorno.add(p4);
  const p5 = FND.prop('cartel', { texto: 'MARTE', semilla: 7 }); p5.position.set(12, 0, -22); p5.rotation.y = 0.35; entorno.add(p5);
  const p6 = FND.prop('caja', {}); p6.position.set(-16, 0, -20); entorno.add(p6);
  FND.particulas(scene, { n: 46, color: 0xffffff, size: 0.35, centro: [0, 16, -30], dims: [60, 22, 40], vel: 0.12, opacidad: 0.8, semilla: 74 });
  FND.particulas(scene, { n: 30, color: 0xe8a878, size: 0.45, centro: [0, 3, -14], dims: [40, 6, 24], vel: 0.4, opacidad: 0.45, semilla: 75 });
}
// ---------- hero: el robot Curiosity ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
caja(hero, 3.6, 1.9, 2.4, 0xf0ead8, 0, 2.1, 0);
caja(hero, 3.8, 0.5, 2.6, 0xd96f2e, 0, 3.25, 0);
caja(hero, 2.2, 1.1, 0.25, 0x2a3a6a, -2.6, 3.1, 0);
const ruedas = [];
[[-1.7, 1.35], [0, 1.5], [1.7, 1.35], [-1.7, -1.35], [0, -1.5], [1.7, -1.35]].forEach(p => {
  const r = cil(hero, 0.85, 0.85, 0.4, 0xc8b088, p[0], 0.85, p[1], 14); r.rotation.x = Math.PI / 2; ruedas.push(r);
  cil(hero, 0.12, 0.12, 1.3, 0x8a8078, p[0] * 0.8, 1.6, p[1] * 0.8, 8);
});
const mastil = new THREE.Group(); mastil.position.set(0.9, 3.5, 0); hero.add(mastil);
cil(mastil, 0.14, 0.18, 2.6, 0xd8d0c0, 0, 1.3, 0, 8);
caja(mastil, 1.15, 0.6, 0.6, 0xf7f1de, 0, 2.8, 0);
bola(mastil, 0.17, 0x2e2a26, -0.3, 2.8, 0.32);
bola(mastil, 0.17, 0x2e2a26, 0.3, 2.8, 0.32);
const brazo = new THREE.Group(); brazo.position.set(-1.9, 2.2, 0.8); hero.add(brazo);
const b1 = caja(brazo, 0.4, 2.2, 0.4, 0xd8d0c0, 0, -1.0, 0); b1.rotation.z = 0.5;
const b2 = caja(brazo, 0.32, 1.7, 0.32, 0xc8c0b0, -0.85, -2.2, 0); b2.rotation.z = -0.4;
cil(brazo, 0.05, 0.3, 0.7, 0x8a8078, -1.3, -3.2, 0, 8);
const notas = new THREE.Group(); notas.position.set(0, 6.4, 0); hero.add(notas);
[[0, 0, 0], [1.6, 0.7, 0.5], [-1.5, 0.9, -0.4], [0.6, 1.6, -0.6]].forEach((p, i) => {
  bola(notas, 0.3, 0xf2c53d, p[0], p[1], p[2]);
  cil(notas, 0.05, 0.05, 0.85, 0xf2c53d, p[0] + 0.28, p[1] + 0.4, p[2], 6);
});
hero.userData.mastil = mastil; hero.userData.brazo = brazo; hero.userData.ruedas = ruedas; hero.userData.notas = notas;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: el robot llega, notas de bienvenida
  const g = grupoBeat(-11, -22);
  bola(g, 0.4, 0xf2c53d, 0, 2.6, 0); cil(g, 0.06, 0.06, 1.1, 0xf2c53d, 0.38, 3.1, 0, 6);
  bola(g, 0.4, 0xd2483d, 1.4, 3.4, 0); cil(g, 0.06, 0.06, 1.1, 0xd2483d, 1.78, 3.9, 0, 6);
}
{ // 2: el cráter del aterrizaje
  const g = grupoBeat(11, -24);
  cil(g, 1.9, 2.3, 0.5, 0xa84a28, 0, 0.25, 0, 16);
  cil(g, 1.3, 1.7, 0.55, 0x8a3a20, 0, 0.4, 0, 16);
  caja(g, 0.12, 2.2, 0.12, 0xd8d0c0, 0, 1.1, 0); caja(g, 1.3, 0.8, 0.05, 0xd2483d, 0.65, 1.9, 0);
}
{ // 3: rocas antiguas para taladrar
  const g = grupoBeat(-13, -12);
  const r1 = FND.prop('roca', { r: 1.1, semilla: 3 }); g.add(r1);
  const r2 = FND.prop('roca', { r: 0.7, semilla: 8 }); r2.position.set(1.8, 0, 0.4); g.add(r2);
  cil(g, 0.05, 0.28, 1.0, 0x8a8078, -0.6, 1.6, 0, 8);
}
{ // 4: la cámara del mástil
  const g = grupoBeat(13, -13);
  cil(g, 0.14, 0.2, 3.0, 0xd8d0c0, 0, 1.5, 0, 8);
  caja(g, 1.3, 0.7, 0.7, 0xf7f1de, 0, 3.2, 0);
  bola(g, 0.2, 0x2e2a26, 0, 3.2, 0.38);
}
{ // 5: la melodía del cumpleaños
  const g = grupoBeat(-8, -26);
  [[0, 2.2], [1.2, 3.0], [-1.2, 3.1], [0.4, 4.0]].forEach(p => {
    bola(g, 0.42, 0xf2c53d, p[0], p[1], 0); cil(g, 0.06, 0.06, 1.0, 0xf2c53d, p[0] + 0.4, p[1] + 0.45, 0, 6);
  });
}
{ // 6: soledad roja, sin público
  const g = grupoBeat(9, -27);
  const r1 = FND.prop('roca', { r: 1.3, semilla: 17 }); g.add(r1);
  bola(g, 1.1, 0xffe9c4, 0.5, 4.4, -1);
}
{ // 7: huellas que nadie borrará
  const g = grupoBeat(-14, -19);
  for (let i = 0; i < 5; i++) { const h = bola(g, 0.55, 0x8a3a20, -1.6 + i * 0.8, 0.06, (i % 2 ? 0.5 : -0.5)); h.scale.y = 0.15; }
}
{ // 8: señal hacia la Tierra
  const g = grupoBeat(14, -20);
  cil(g, 0.1, 0.16, 3.4, 0xd8d0c0, 0, 1.7, 0, 8);
  const d = cil(g, 1.0, 0.3, 0.5, 0xf7f1de, 0, 3.6, 0, 14); d.rotation.x = 0.7;
  bola(g, 0.45, 0x3d7bd9, 0, 5.2, 0.8);
}
// personaje chibi cabeza grande: la ingeniera que lo sigue desde la Tierra
const CFG_P = { piel: '#c98a5e', iris: '#2e2a26', pelo: '#4a2e1a', estiloPelo: 'coleta', ropa: '#d96f2e', vestido: '#f7f1de', acento: '#3d7bd9', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9);
FND.sombra(scene, { x: -5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 17], p1: [13, 10, 11], l0: [0, 5, -18], l1: [0, 5, -18] },
  { p0: [6, 5, 1], p1: [4.5, 4.5, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [11, 8, 5], p1: [9, 7, 1], l0: [3, 4, -22], l1: [3, 4, -22] },
  { p0: [7, 6.5, 3], p1: [5.5, 5.8, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4, -2], p1: [3, 3.6, -4], l0: [0, 3, -13], l1: [0, 3, -13] },
  { p0: [8, 6, 2], p1: [6.5, 5.4, -1], l0: [-1, 3, -12], l1: [-1, 3, -12] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 5, -15], l1: [0, 5, -15] },
  { p0: [13, 10, 11], p1: [17, 12, 17], l0: [0, 5, -18], l1: [0, 5, -18] },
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
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.mastil.rotation.y = Math.sin(t * 0.7) * 0.5;
  hero.userData.brazo.rotation.z = Math.sin(t * 1.1) * 0.18;
  hero.userData.ruedas.forEach(r => { r.rotation.y = t * 0.8; });
  hero.userData.notas.position.y = 6.4 + Math.sin(t * 1.8) * 0.25;
  hero.userData.notas.visible = (b === 0 || b === 4 || b === 7);
  hero.position.y = Math.sin(t * 1.3) * 0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
