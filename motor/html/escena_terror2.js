// ================= TERROR EN 60 · NAGORO, EL PUEBLO DE LAS MUÑECAS =================
// Misterio suave al atardecer: calle de pueblo japonés, una muñeca tierna y quieta en su banco, la señora Ayano cosiendo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8c9a8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xffe8d8, 0x6a5a7a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffc890, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5f5490', medio: '#e8a37c', abajo: '#ffd9a3', nubes: 7, semilla: 71 });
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
// muñequita de tela reutilizable para los beats
function muneca(padre, x, y, z, colorVestido, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.34, 0.62, 1.15, colorVestido, 0, 0.58, 0, 10);
  bola(g, 0.52, 0xf6e3d3, 0, 1.55, 0);
  const pelo = bola(g, 0.55, 0x2e2a26, 0, 1.68, -0.06); pelo.scale.set(1, 0.82, 1);
  bola(g, 0.09, 0x2e2a26, 0.2, 1.55, 0.48);
  bola(g, 0.09, 0x2e2a26, -0.2, 1.55, 0.48);
  const br1 = cil(g, 0.09, 0.09, 0.8, colorVestido, 0.5, 0.85, 0.1, 8); br1.rotation.z = 0.7;
  const br2 = cil(g, 0.09, 0.09, 0.8, colorVestido, -0.5, 0.85, 0.1, 8); br2.rotation.z = -0.7;
  return g;
}
function casaJap(padre, x, z, ry, colorPared, ancho = 8) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; padre.add(g);
  caja(g, ancho, 4.2, 5.5, colorPared, 0, 2.1, 0);
  const t1 = caja(g, ancho * 0.62, 0.28, 6.6, 0x5a4a5e, -ancho * 0.24, 5, 0); t1.rotation.z = 0.42;
  const t2 = caja(g, ancho * 0.62, 0.28, 6.6, 0x5a4a5e, ancho * 0.24, 5, 0); t2.rotation.z = -0.42;
  caja(g, ancho * 0.9, 0.3, 6.2, 0x4a3d4e, 0, 4.35, 0);
  const puerta = FND.prop('puerta', { ancho: 1.9, alto: 3.4, color: 0x7a4a3a }); puerta.position.set(-ancho * 0.22, 0, 2.85); g.add(puerta);
  const vent = FND.prop('ventana', { ancho: 2.2, alto: 2.6, luz: 0xffd9a0 }); vent.position.set(ancho * 0.26, 0, 2.8); g.add(vent);
  FND.sombra(g, { x: 0, z: 1, r: ancho * 0.55, op: 0.3 });
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'bosque', color: 0x6a6a8a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0xa08a68, manchas: ['#8f7a58', '#b39d74', '#7d6c4e'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 73 });
  // la calle del pueblo
  caja(entorno, 9, 0.08, 90, 0x8a7a66, 0, 0.03, -30);
  casaJap(entorno, -14, -26, 0.25, 0xe8dcc8);
  casaJap(entorno, 15, -30, -0.2, 0xdccbb2, 9);
  casaJap(entorno, -16, -42, 0.1, 0xd8c8e0, 7);
  // la escuela vacía
  const esc = new THREE.Group(); esc.position.set(17, 0, -46); esc.rotation.y = -0.15; entorno.add(esc);
  caja(esc, 14, 6, 7, 0xe4ddcf, 0, 3, 0);
  caja(esc, 15, 0.5, 8.4, 0x7a5a4a, 0, 6.4, 0);
  for (let i = 0; i < 3; i++) { const v = FND.prop('ventana', { ancho: 2.4, alto: 2.8, luz: 0xffe2ae }); v.position.set(-4.6 + i * 4.6, 0, 3.6); esc.add(v); }
  const cartelEsc = FND.prop('cartel', { texto: 'ESCUELA', semilla: 8 }); cartelEsc.position.set(0, 0, 5.5); esc.add(cartelEsc);
  const cartel = FND.prop('cartel', { texto: 'NAGORO', semilla: 6 }); cartel.position.set(-11, 0, -14); cartel.rotation.y = 0.3; entorno.add(cartel);
  const farol1 = FND.prop('farol', { h: 4.4 }); farol1.position.set(6.5, 0, -18); entorno.add(farol1);
  const farol2 = FND.prop('farol', { h: 4.4 }); farol2.position.set(-6.5, 0, -30); entorno.add(farol2);
  const cerca = FND.prop('cerca', { n: 5 }); cerca.position.set(-12, 0, -18); cerca.rotation.y = 0.5; entorno.add(cerca);
  const arbol = FND.prop('arbol', { h: 7.5, semilla: 14, hojas: ['#c96a4a', '#d98a54', '#b85a3e'] }); arbol.position.set(11, 0, -13); entorno.add(arbol);
  const arb = FND.prop('arbusto', { semilla: 8, flores: 0xe8a0b4 }); arb.position.set(-9, 0, -34); entorno.add(arb);
  const banca = FND.prop('silla', {}); banca.position.set(-7.5, 0, -22); banca.rotation.y = 0.9; entorno.add(banca);
  FND.pasto(entorno, { n: 90, cx: 0, cz: -20, rx: 30, rz: 16, colores: [0x9a8a4e, 0x8a7a44, 0xaa9a5e], semilla: 74 });
  FND.particulas(scene, { n: 38, color: 0xffd9a0, size: 0.5, centro: [0, 6, -16], dims: [38, 12, 26], vel: 0.3, opacidad: 0.55, semilla: 75 });
}
// ---------- hero: la muñeca del banco ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 3.4, op: 0.35 });
// banco de madera
caja(hero, 4.6, 0.28, 1.5, 0x8a5f30, 0, 1.15, 0);
caja(hero, 4.6, 1.3, 0.24, 0x8a5f30, 0, 2.1, -0.65);
caja(hero, 4.6, 0.22, 0.2, 0x7a5230, 0, 2.6, -0.65);
for (const lx of [-1.9, 1.9]) { caja(hero, 0.28, 1.05, 1.3, 0x6e4525, lx, 0.55, 0); }
// la muñeca sentada, quieta y tierna
const munecaHero = new THREE.Group(); munecaHero.position.set(0, 1.3, 0.1); hero.add(munecaHero);
cil(munecaHero, 0.55, 1.3, 1.9, 0xc96a8e, 0, 0.95, 0, 14);
caja(munecaHero, 1.15, 0.9, 0.7, 0xd98aa8, 0, 2.25, 0);
const cabezaM = new THREE.Group(); cabezaM.position.set(0, 3.35, 0); munecaHero.add(cabezaM);
bola(cabezaM, 1.08, 0xf6e3d3, 0, 0, 0);
const peloM = bola(cabezaM, 1.12, 0x2e2a26, 0, 0.18, -0.1); peloM.scale.set(1, 0.85, 1);
bola(cabezaM, 0.5, 0x2e2a26, -1, -0.15, 0);
bola(cabezaM, 0.5, 0x2e2a26, 1, -0.15, 0);
bola(cabezaM, 0.11, 0x2e2a26, 0.36, 0.05, 1.02);
bola(cabezaM, 0.11, 0x2e2a26, -0.36, 0.05, 1.02);
bola(cabezaM, 0.16, 0xe8a0a0, 0.62, -0.32, 0.92);
bola(cabezaM, 0.16, 0xe8a0a0, -0.62, -0.32, 0.92);
// sombrero de paja
const sombrero = new THREE.Group(); sombrero.position.set(0, 0.82, 0); cabezaM.add(sombrero);
cil(sombrero, 1.35, 1.35, 0.1, 0xe8cc7e, 0, 0, 0, 18);
cil(sombrero, 0.62, 0.72, 0.5, 0xe8cc7e, 0, 0.28, 0, 14);
cil(sombrero, 0.74, 0.74, 0.14, 0xc96a8e, 0, 0.1, 0, 14);
const brM1 = cil(munecaHero, 0.13, 0.13, 1.5, 0xf6e3d3, 0.95, 1.9, 0.25, 8); brM1.rotation.z = 0.55;
const brM2 = cil(munecaHero, 0.13, 0.13, 1.5, 0xf6e3d3, -0.95, 1.9, 0.25, 8); brM2.rotation.z = -0.55;
const piM1 = cil(munecaHero, 0.14, 0.14, 1.3, 0xf6e3d3, 0.45, -0.35, 0.75, 8); piM1.rotation.x = 1.25;
const piM2 = cil(munecaHero, 0.14, 0.14, 1.3, 0xf6e3d3, -0.45, -0.35, 0.75, 8); piM2.rotation.x = 1.25;
bola(munecaHero, 0.2, 0x8a3a4a, 0.45, -0.85, 1.25);
bola(munecaHero, 0.2, 0x8a3a4a, -0.45, -0.85, 1.25);
hero.userData.cabeza = cabezaM; hero.userData.sombrero = sombrero;
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); beatGrupos.push(g); return g; }
{ // 1 · otra muñequita esperando en su banco
  const g = grupoBeat(-11, -19);
  caja(g, 3.2, 0.24, 1.1, 0x8a5f30, 0, 0.95, 0);
  for (const lx of [-1.3, 1.3]) caja(g, 0.24, 0.9, 0.9, 0x6e4525, lx, 0.45, 0);
  muneca(g, 0, 1.05, 0, 0x5a7ab8, 1.05);
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.3 });
}
{ // 2 · la casa que quedó vacía, con su maleta en la puerta
  const g = grupoBeat(12, -20);
  caja(g, 4.4, 3, 3.4, 0xe8dcc8, 0, 1.5, 0);
  const tt = caja(g, 5.2, 0.26, 4.2, 0x5a4a5e, 0, 3.4, 0); tt.rotation.z = 0.06;
  caja(g, 1.2, 2, 0.25, 0x7a4a3a, -0.8, 1, 1.75);
  caja(g, 1.7, 1.1, 0.8, 0x9a5a3a, 1.2, 0.55, 2.3);
  cil(g, 0.08, 0.08, 0.7, 0x6e4525, 1.2, 1.45, 2.3, 8);
  FND.sombra(g, { x: 0, z: 0, r: 2.8, op: 0.3 });
}
{ // 3 · el ovillo y las agujas de Ayano
  const g = grupoBeat(-10, -26);
  const mesa = FND.prop('mesa', { ancho: 3.4 }); g.add(mesa);
  bola(g, 0.85, 0xc96a8e, -0.7, 2.45, 0);
  const an1 = new THREE.Mesh(new THREE.TorusGeometry(0.86, 0.05, 6, 22), TOON(0xd98aa8)); an1.position.set(-0.7, 2.45, 0); an1.rotation.x = 0.7; g.add(an1);
  const ag1 = cil(g, 0.035, 0.035, 2.4, 0xd8d8de, 0.7, 2.9, 0.2, 6); ag1.rotation.z = 0.7;
  const ag2 = cil(g, 0.035, 0.035, 2.4, 0xd8d8de, 0.95, 2.9, -0.2, 6); ag2.rotation.z = 0.95;
  bola(g, 0.5, 0x5a7ab8, 1.1, 1.95, 0.5);
  FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 });
}
{ // 4 · el abuelo pescador junto al río
  const g = grupoBeat(11, -27);
  cil(g, 2.6, 2.6, 0.15, 0x7ec3ee, 0, 0.08, 1.2, 20);
  muneca(g, -0.6, 0.15, 0, 0x6a8a5a, 1.25);
  const cana = cil(g, 0.04, 0.04, 4.6, 0x8a5f30, 1.2, 2.2, 0.6, 6); cana.rotation.z = -0.9;
  bola(g, 0.3, 0xe8cc7e, -0.6, 2.6, 0);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.3 });
}
{ // 5 · la fila de muñecos que ya son cientos
  const g = grupoBeat(-13, -31);
  muneca(g, -2.6, 0, 0, 0xd2483d, 1.2);
  muneca(g, 0, 0, 0.4, 0x3f9e4d, 1.35);
  muneca(g, 2.6, 0, 0, 0xf2a03d, 1.2);
  muneca(g, -1.3, 0, -1.6, 0x7a5a8e, 1);
  muneca(g, 1.4, 0, -1.7, 0x3d7bd9, 1);
  FND.sombra(g, { x: 0, z: 0, r: 3.4, op: 0.3 });
}
{ // 6 · la puerta de la escuela vacía
  const g = grupoBeat(13, -33);
  const puerta = FND.prop('puerta', { ancho: 2.6, alto: 4.4, color: 0x6e7a8a }); puerta.position.set(0, 0, 0); g.add(puerta);
  const vent = FND.prop('ventana', { ancho: 2.6, alto: 3, luz: 0xffe2ae }); vent.position.set(3.4, 0, 0); g.add(vent);
  muneca(g, -2.8, 0, 0.6, 0xe77fb1, 1.1);
  FND.sombra(g, { x: 0, z: 0, r: 2.6, op: 0.28 });
}
{ // 7 · la maleta y la cámara del visitante
  const g = grupoBeat(-9, -36);
  caja(g, 2.2, 2.8, 0.9, 0x9a5a3a, 0, 1.4, 0);
  caja(g, 2.3, 0.35, 0.95, 0x7a4526, 0, 2.2, 0);
  const asaV = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.07, 8, 16, Math.PI), TOON(0x6e4525)); asaV.position.set(0, 2.85, 0); g.add(asaV);
  caja(g, 1.3, 0.9, 0.6, 0x37424e, 1.9, 2.6, 0.4);
  cil(g, 0.3, 0.34, 0.4, 0x22282e, 1.9, 2.6, 0.85, 12);
  const mesaV = FND.prop('mesa', { ancho: 3 }); mesaV.position.set(1.9, 0, 0.2); g.add(mesaV);
  FND.sombra(g, { x: 0, z: 0, r: 2.4, op: 0.3 });
}
{ // 8 · la luna sale sobre el pueblo dormido
  const g = grupoBeat(10, -38);
  const luna = FND.prop('luna', { r: 2.4 }); luna.position.set(0, 6.5, 0); g.add(luna);
  const farol = FND.prop('farol', { h: 4.2 }); farol.position.set(-2.6, 0, 0.5); g.add(farol);
  muneca(g, 2.2, 0, 0.4, 0x5a7ab8, 1.15);
  FND.sombra(g, { x: 0, z: 0, r: 2.6, op: 0.3 });
}
// personaje chibi cabeza grande: la señora Ayano
const CFG_P = { piel: '#eec39a', iris: '#3a2c22', pelo: '#e8e4da', estiloPelo: 'mono', ropa: '#7a5a8e', vestido: '#a8763e', acento: '#d2483d', camisa: '#f3e9d8' };
const CARAS_P = ['normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.8, 0, -9);
FND.sombra(scene, { x: 6.8, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 11, 15], p1: [13, 9, 9], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [9, 5.5, 1], p1: [7.5, 4.8, -2], l0: [4, 3, -11], l1: [4, 3, -11] },
  { p0: [11, 8, 5], p1: [9, 7, 1], l0: [0, 4, -22], l1: [0, 4, -22] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -1], l0: [1, 3.5, -14], l1: [1, 3.5, -14] },
  { p0: [4, 4.5, -3], p1: [3, 4, -5], l0: [1, 3, -15], l1: [1, 3, -15] },
  { p0: [8, 6, 1], p1: [6.5, 5.2, -2], l0: [-2, 3.5, -14], l1: [-2, 3.5, -14] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [13, 9, 9], p1: [17, 11, 15], l0: [0, 4, -16], l1: [0, 4, -16] },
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
  pers.position.y = PIE + Math.sin(t * 1.4) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la muñeca hero está quieta: solo un balanceo mínimo, casi un suspiro
  hero.userData.cabeza.rotation.z = Math.sin(t * 0.5) * 0.03;
  hero.userData.cabeza.rotation.y = Math.sin(t * 0.22) * 0.06;
  hero.userData.sombrero.rotation.z = Math.sin(t * 0.8) * 0.02;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
