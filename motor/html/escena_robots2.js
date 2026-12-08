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
  // REWORK: el cielo naranja liso (uni_cielo 0.93-0.95 en planos 2 y 6) se rompe
  // con sol pálido + nubes 3D; el suelo rojo liso, con rocas y manchas de color.
  const solR = new THREE.Group(); solR.position.set(-26, 30, -90); scene.add(solR);
  const discoR = new THREE.Mesh(new THREE.CircleGeometry(5, 26), new THREE.MeshBasicMaterial({ color: 0xfff3d0, fog: false })); solR.add(discoR);
  const haloR = new THREE.Mesh(new THREE.CircleGeometry(8.5, 26), new THREE.MeshBasicMaterial({ color: 0xffe9c4, transparent: true, opacity: 0.35, fog: false })); haloR.position.z = -1; solR.add(haloR);
  for (const [nx, ny, nz, nt] of [[-28, 22, -70, 4.5], [2, 25, -85, 5.5], [26, 21, -60, 4]]) {
    const nb = FND.prop('nube', { t: nt, x: nx }); nb.position.set(nx, ny, nz); nb.scale.setScalar(1.6); entorno.add(nb);
  }
  FND.marcoFrente(scene, { tema: 'ramas', color: '#8a5a30', x: 0, y: 9, z: 7, semilla: 5 });
  // manchas de color en el suelo marciano
  for (const [lx, lz, lr, lc] of [[-12, -14, 3.4, 0x8a3a20], [6, -8, 3.0, 0xe8a878], [-16, -24, 3.8, 0x6a2a18], [16, -20, 3.2, 0xa84a28], [0, -30, 3.6, 0xd96f2e], [-2, -4, 2.8, 0x8a3a20]]) {
    cil(entorno, lr, lr, 0.12, lc, lx, 0.06, lz, 18);
  }
  // rocas repartidas por el medio plano (colores y tamaños distintos)
  for (const [px, pz, pr, ps, pc] of [[-20, -8, 1.2, 51, 0x8a3a20], [18, -6, 0.9, 52, 0xd96f2e], [-22, -20, 1.5, 53, 0xc8b088], [22, -16, 1.1, 54, 0x6a2a18], [-4, -30, 1.3, 55, 0xa84a28], [14, -30, 0.8, 56, 0xe8a878]]) {
    const rk = FND.prop('roca', { r: pr, semilla: ps, color: pc }); rk.position.set(px, 0, pz); entorno.add(rk);
  }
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
{ // 2: el cráter del aterrizaje — REWORK: delante del rover (antes z=-24,
  // tapado y lejos), más grande, con bandera, rocas y huellas de ruedas
  const g = grupoBeat(11, -11);
  cil(g, 3.0, 3.6, 0.6, 0xa84a28, 0, 0.3, 0, 16);
  cil(g, 2.2, 2.8, 0.65, 0x6a2a18, 0, 0.35, 0, 16);
  cil(g, 1.2, 1.6, 0.2, 0x4a2012, 0, 0.7, 0, 14);
  caja(g, 0.12, 3.0, 0.12, 0xd8d0c0, 0, 1.5, 0); caja(g, 1.6, 1.0, 0.05, 0xd2483d, 0.8, 2.5, 0);
  bola(g, 0.5, 0xc8b088, -2.6, 0.5, 1.2); bola(g, 0.35, 0xe8a878, 2.4, 0.4, -1.4); bola(g, 0.28, 0xf2c53d, 1.8, 0.3, 1.6);
  for (let i = 0; i < 4; i++) { const h = cil(g, 0.5, 0.5, 0.1, 0x6a2a18, -4.2 + i * 1.1, 0.08, 2.6, 10); }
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
{ // 6: soledad roja, sin público — REWORK: el rover canta solo en primer plano
  // (antes: una roca y una bola pálida lejos, con el cielo vacío dominando)
  const g = grupoBeat(-8, -11);
  cil(g, 2.6, 2.8, 0.3, 0xd96f2e, 0, 0.15, 0, 18);
  // notas grandes de colores flotando sobre la plataforma
  [[0, 2.4, 0xf2c53d], [1.4, 3.2, 0xd2483d], [-1.4, 3.3, 0x3d7bd9], [0.5, 4.3, 0xf2a03d], [-0.6, 4.6, 0xe77fb1]].forEach(p => {
    bola(g, 0.65, p[2], p[0], p[1], 0); cil(g, 0.08, 0.08, 1.5, p[2], p[0] + 0.6, p[1] + 0.7, 0, 6);
  });
  bola(g, 0.35, 0xfff3d0, 2.2, 2.6, 0.5); bola(g, 0.28, 0xfff3d0, -2.3, 3.8, -0.4);
  // altavoz azul con luces doradas: la música sale de aquí
  caja(g, 1.8, 2.2, 1.2, 0x2a3a6a, -3.6, 1.1, 0.4);
  bola(g, 0.18, 0xf2c53d, -3.6, 1.6, 1.05); bola(g, 0.18, 0xf2c53d, -3.6, 1.1, 1.05); bola(g, 0.18, 0xf2c53d, -3.6, 0.6, 1.05);
  const r1 = FND.prop('roca', { r: 1.0, semilla: 61, color: 0x8a3a20 }); r1.position.set(2.8, 0, 1.0); g.add(r1);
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
// personaje chibi cabeza grande: la ingeniera de misión que sigue al rover
// desde la Tierra (coleta, gafas, chaleco naranja sobre camisa blanca, azul NASA)
const CFG_P = { piel: '#c98a5e', iris: '#2e2a26', pelo: '#4a2e1a', estiloPelo: 'coleta', ropa: '#3d5a80', vestido: false, chaleco: '#d96f2e', acento: '#3d7bd9', camisa: '#ffffff', gafas: '#2e2a26' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9);
FND.sombra(scene, { x: -5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 17], p1: [13, 10, 11], l0: [0, 5, -18], l1: [0, 5, -18] },
  { p0: [16, 9, 11], p1: [13, 7.5, 7], l0: [6, 2.5, -14], l1: [6, 2.5, -14] },
  { p0: [11, 8, 5], p1: [9, 7, 1], l0: [3, 4, -22], l1: [3, 4, -22] },
  { p0: [7, 6.5, 3], p1: [5.5, 5.8, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4, -2], p1: [3, 3.6, -4], l0: [0, 3, -13], l1: [0, 3, -13] },
  { p0: [-12, 8, 10], p1: [-10, 7, 6], l0: [-4, 2.5, -12], l1: [-4, 2.5, -12] },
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
  animarChar(pers, TEX_P, t, b, PIE);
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
