// ================= COMIDA DEL MUNDO 60 · LA PIZZA DE NÁPOLES =================
// Pizzería clásica al aire libre: horno de leña con llamas amables, una margarita girando en el aire y el pizzero con delantal.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddc4, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff4e0, 0x7a5a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fb2d9', medio: '#d8ecf4', abajo: '#ffe3b8', nubes: 8, semilla: 91 });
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
function pizzaMini(padre, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 1.5, 1.5, 0.16, 0xeec27e, 0, 0, 0, 22);
  cil(g, 1.28, 1.28, 0.2, 0xd2483d, 0, 0.04, 0, 22);
  for (const [qx, qz] of [[-0.6, 0.4], [0.5, 0.6], [0.1, -0.6], [0.7, -0.3], [-0.5, -0.4]])
    bola(g, 0.3, 0xf7f1de, qx, 0.16, qz);
  for (const [ax, az] of [[0, 0.7], [-0.8, -0.1], [0.8, 0.15]])
    caja(g, 0.42, 0.08, 0.3, 0x3f9e4d, ax, 0.2, az, ax * 2);
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xc9a689, ancho: 360, alto: 56, y: 15, z: -125, semilla: 92 });
  FND.suelo(scene, { color: 0xb5854d, manchas: ['#a5763f', '#c49a5e', '#966f38'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 93 });
  const cartel = FND.prop('cartel', { texto: 'PIZZERIA', semilla: 6 }); cartel.position.set(-13, 0, -20); cartel.rotation.y = 0.3; entorno.add(cartel);
  const band = FND.prop('banderines', { ancho: 13, alto: 5.4, colores: [0x3f9e4d, 0xf7f1de, 0xd2483d, 0x3f9e4d, 0xf7f1de] }); band.position.set(6, 0, -24); entorno.add(band);
  const mesa1 = FND.prop('mesa', { ancho: 3.6 }); mesa1.position.set(-11, 0, -11); entorno.add(mesa1);
  pizzaMini(entorno, -11, 1.72, -11, 0.85);
  const silla1 = FND.prop('silla', {}); silla1.position.set(-13.5, 0, -10); silla1.rotation.y = 1.2; entorno.add(silla1);
  const silla2 = FND.prop('silla', {}); silla2.position.set(-8.5, 0, -12); silla2.rotation.y = -1.1; entorno.add(silla2);
  const mesa2 = FND.prop('mesa', { ancho: 3.2 }); mesa2.position.set(13, 0, -12); entorno.add(mesa2);
  pizzaMini(entorno, 13, 1.72, -12, 0.75);
  const planta = FND.prop('planta', { semilla: 12 }); planta.position.set(8.5, 0, -8); entorno.add(planta);
  const planta2 = FND.prop('planta', { semilla: 13, maceta: 0x3d7bd9 }); planta2.position.set(-7.5, 0, -19); entorno.add(planta2);
  const farol = FND.prop('farol', { h: 4.6 }); farol.position.set(16, 0, -19); entorno.add(farol);
  const libros = FND.prop('libros', { n: 4 }); libros.position.set(11.8, 1.66, -11.6); entorno.add(libros);
  const leno1 = FND.prop('tronco', { largo: 3 }); leno1.position.set(-9, 0, -17); entorno.add(leno1);
  const leno2 = FND.prop('tronco', { largo: 2.6 }); leno2.position.set(-8.6, 0.8, -17.4); leno2.rotation.y = 0.5; entorno.add(leno2);
  FND.particulas(scene, { n: 34, color: 0xffd9a0, size: 0.45, centro: [0, 6, -14], dims: [36, 12, 24], vel: 0.35, opacidad: 0.5, semilla: 94 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#7a4a2a', x: 0, y: 9, z: 7, semilla: 95 });
}
// ---------- hero: el horno de leña + la pizza que gira ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 5.5, op: 0.35 });
caja(hero, 7.4, 1.1, 6.2, 0x9a8a7a, 0, 0.55, 0);
const cupula = bola(hero, 3.3, 0xb0a08e, 0, 2.4, 0); cupula.scale.set(1.05, 0.88, 0.95);
bola(hero, 1.1, 0xc0b09c, -2.2, 3.4, 0.8);
cil(hero, 0.55, 0.7, 2.2, 0x8a7a68, 0, 5.9, -0.6, 12);
cil(hero, 0.85, 0.85, 0.35, 0x7a6a58, 0, 7.05, -0.6, 12);
// boca del horno
const boca = new THREE.Mesh(new THREE.CircleGeometry(1.45, 22), new THREE.MeshBasicMaterial({ color: 0x2a1608 }));
boca.position.set(0, 2.1, 3.06); hero.add(boca);
const arcoB = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.22, 8, 20, Math.PI), TOON(0x8a7a68)); arcoB.position.set(0, 2.1, 3.05); hero.add(arcoB);
caja(hero, 3.8, 0.35, 0.5, 0x8a7a68, 0, 0.95, 3.1);
// llamas amables dentro de la boca
const llamas = new THREE.Group(); llamas.position.set(0, 1.15, 2.75); hero.add(llamas);
cil(llamas, 0.06, 0.55, 1.7, 0xe86a2a, -0.5, 0.85, 0, 8);
cil(llamas, 0.05, 0.45, 2.1, 0xf2a03d, 0.1, 1.05, 0, 8);
cil(llamas, 0.04, 0.32, 1.3, 0xf2c53d, 0.6, 0.65, 0, 8);
cil(llamas, 0.05, 0.4, 1.5, 0xe86a2a, -0.05, 0.75, -0.3, 8);
caja(hero, 2, 0.35, 0.4, 0x6e4525, 0, 0.2, 2.7);
// repisa con tomates y albahaca
caja(hero, 4.6, 0.22, 1.1, 0x8a5f30, -4.6, 1.5, 2);
for (let i = 0; i < 3; i++) bola(hero, 0.34, 0xd2483d, -5.6 + i * 0.85, 1.85, 2);
bola(hero, 0.4, 0x3f9e4d, -3.4, 1.85, 2);
// la pizza margarita girando en el aire sobre el horno
const pizzaAire = pizzaMini(hero, 0, 8.3, 0.5, 1.25);
const pala = FND.prop('pala', {}); pala.position.set(4.6, 0, 2.6); pala.rotation.z = -0.4; hero.add(pala);
hero.userData.llamas = llamas; hero.userData.pizza = pizzaAire;
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); beatGrupos.push(g); return g; }
{ // 1 · el trofeo del arte protegido
  const g = grupoBeat(-13, -22);
  cil(g, 0.8, 0.45, 1.6, 0xf2c53d, 0, 2.2, 0, 14);
  cil(g, 0.14, 0.14, 0.8, 0xd8a03c, 0, 1, 0, 8);
  cil(g, 0.7, 0.8, 0.22, 0xf2c53d, 0, 0.3, 0, 14);
  const a1 = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.09, 8, 16), TOON(0xf2c53d)); a1.position.set(0.95, 2.4, 0); g.add(a1);
  const a2 = a1.clone(); a2.position.x = -0.95; g.add(a2);
  bola(g, 0.24, 0xd2483d, 0, 3.2, 0);
  FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 });
}
{ // 2 · el pergamino de la Unesco
  const g = grupoBeat(13, -21);
  const mesa = FND.prop('mesa', { ancho: 3.6 }); g.add(mesa);
  caja(g, 3, 0.1, 2, 0xf7f1de, 0, 1.75, 0);
  cil(g, 0.14, 0.14, 3, 0xd8a03c, -1.5, 1.8, 0, 8).rotation.z = Math.PI / 2;
  cil(g, 0.14, 0.14, 3, 0xd8a03c, 1.5, 1.8, 0, 8).rotation.z = Math.PI / 2;
  bola(g, 0.3, 0xd2483d, 0.9, 1.86, 0.5);
  caja(g, 1.6, 0.06, 0.22, 0x8a7a68, -0.4, 1.83, -0.4);
  caja(g, 1.2, 0.06, 0.22, 0x8a7a68, -0.6, 1.83, 0.05);
  FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 });
}
{ // 3 · el saco de harina y la masa que reposa
  const g = grupoBeat(-12, -28);
  const saco = bola(g, 1.15, 0xe8dcc0, 0, 0.85, 0); saco.scale.set(1, 0.78, 1);
  cil(g, 0.5, 0.62, 0.5, 0xd8c8a4, 0, 1.85, 0, 12);
  caja(g, 0.9, 0.6, 0.1, 0xd2483d, 0, 0.9, 1.06);
  bola(g, 0.75, 0xf2e3c2, 1.7, 0.5, 0.6);
  bola(g, 0.3, 0xf7f1de, -1.5, 1.6, 0.3);
  FND.sombra(g, { x: 0, z: 0, r: 1.9, op: 0.3 });
}
{ // 4 · el disco de masa volando
  const g = grupoBeat(12, -27);
  cil(g, 0.35, 0.45, 2.2, 0x8a5f30, 0, 1.1, 0, 10);
  const disco = cil(g, 1.6, 1.6, 0.14, 0xf2e3c2, 0, 3.6, 0, 22); disco.rotation.z = 0.25;
  const borde = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.13, 8, 24), TOON(0xeec27e)); borde.rotation.x = Math.PI / 2; borde.rotation.z = 0.25; borde.position.set(0.44, 3.6, 0); g.add(borde);
  FND.sombra(g, { x: 0, z: 0, r: 1.4, op: 0.3 });
}
{ // 5 · los leños y la llama grande
  const g = grupoBeat(-14, -33);
  const l1 = FND.prop('tronco', { largo: 3 }); l1.position.set(0, 0, 0); g.add(l1);
  const l2 = FND.prop('tronco', { largo: 2.6 }); l2.position.set(0.2, 0.7, 0.3); l2.rotation.y = 0.7; g.add(l2);
  cil(g, 0.05, 0.6, 2.4, 0xe86a2a, 0, 2.2, 0, 8);
  cil(g, 0.04, 0.42, 1.8, 0xf2c53d, 0.3, 1.9, 0.2, 8);
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.3 });
}
{ // 6 · la margarita con los colores de Italia
  const g = grupoBeat(13, -32);
  const mesa = FND.prop('mesa', { ancho: 3.8 }); g.add(mesa);
  cil(g, 1.9, 1.9, 0.12, 0xf7f1de, 0, 1.68, 0, 24);
  pizzaMini(g, 0, 1.78, 0, 1.15);
  FND.sombra(g, { x: 0, z: 0, r: 2.3, op: 0.3 });
}
{ // 7 · la corona de la reina Margarita
  const g = grupoBeat(-11, -37);
  cil(g, 0.5, 0.55, 0.5, 0x8a5f30, 0, 0.25, 0, 10);
  caja(g, 1.6, 0.5, 1.6, 0xd2483d, 0, 0.75, 0);
  const cor = cil(g, 0.95, 1.05, 0.85, 0xf2c53d, 0, 1.9, 0, 14);
  for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2; cil(g, 0.02, 0.16, 0.55, 0xf2c53d, Math.cos(a) * 0.92, 2.55, Math.sin(a) * 0.92, 6); }
  bola(g, 0.2, 0x3f9e4d, 0, 2.35, 0.95);
  bola(g, 0.2, 0xd2483d, 0.95, 2.35, 0);
  bola(g, 0.2, 0x3d7bd9, -0.95, 2.35, 0);
  FND.sombra(g, { x: 0, z: 0, r: 1.7, op: 0.3 });
}
{ // 8 · la bandera de Italia ondeando en la fiesta
  const g = grupoBeat(12, -37);
  cil(g, 0.09, 0.12, 5.2, 0x8a6a44, 0, 2.6, 0, 8);
  caja(g, 0.95, 1.9, 0.08, 0x3f9e4d, 0.5, 4.2, 0);
  caja(g, 0.95, 1.9, 0.08, 0xf7f1de, 1.45, 4.2, 0);
  caja(g, 0.95, 1.9, 0.08, 0xd2483d, 2.4, 4.2, 0);
  bola(g, 0.16, 0xf2c53d, 0, 5.35, 0);
  pizzaMini(g, 1.4, 0.1, 1.4, 0.9);
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.3 });
}
// personaje chibi cabeza grande: el pizzero
const CFG_P = { piel: '#f0b98a', iris: '#2e2a26', pelo: '#3a2a1c', estiloPelo: 'gorra', ropa: '#f7f1de', vestido: '#d2483d', acento: '#3f9e4d', camisa: '#ffffff', delantal: '#d2483d' };
const CARAS_P = ['feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6, 0, -9);
FND.sombra(scene, { x: -6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 11, 14], p1: [13, 9, 8], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [3, 5.5, 1], p1: [1.5, 4.8, -2], l0: [-5, 3, -10], l1: [-5, 3, -10] },
  { p0: [10, 8, 4], p1: [8, 6.8, 0], l0: [1, 4.5, -19], l1: [1, 4.5, -19] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -1], l0: [-2, 3.5, -13], l1: [-2, 3.5, -13] },
  { p0: [4.5, 4.5, -3], p1: [3.2, 4, -5], l0: [0.5, 2.5, -15], l1: [0.5, 2.5, -15] },
  { p0: [8, 6, 2], p1: [6.5, 5.2, -1], l0: [0, 5, -14], l1: [0, 5, -14] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [13, 9, 8], p1: [17, 11, 14], l0: [0, 4, -16], l1: [0, 4, -16] },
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
  // la pizza gira en el aire y las llamas bailan sin quemar a nadie
  hero.userData.pizza.rotation.y = t * 1.6;
  hero.userData.pizza.position.y = 8.3 + Math.sin(t * 1.8) * 0.3;
  hero.userData.pizza.rotation.z = Math.sin(t * 1.8) * 0.12;
  hero.userData.llamas.scale.y = 1 + Math.sin(t * 9) * 0.1 + Math.sin(t * 23) * 0.04;
  hero.userData.llamas.rotation.y = Math.sin(t * 3) * 0.15;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
