// ================= PIRATAS EN 60 · BARBANEGRA SE ENCENDÍA MECHAS EN LA BARBA =================
// Puerto caribeño al atardecer: el barco pirata hero con velas negras, el capitán chibi con sombrero y humo de mechas (sin fuego peligroso), cofres y un loro.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2c99a, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xffe8d0, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.4); luz.position.set(-14, 26, 12); scene.add(luz);
FND.cielo(scene, { arriba: '#3d6a9e', medio: '#e8905a', abajo: '#ffd9a0', nubes: 7, semilla: 91 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x2e6a9e, ancho: 380, alto: 40, y: 8, z: -130, semilla: 92 });
  FND.suelo(scene, { color: 0xd8b878, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 93 });
  caja(entorno, 26, 0.5, 5, 0x8a6a44, 0, 0.25, -13);
  for (let i = 0; i < 6; i++) caja(entorno, 0.5, 0.9, 0.5, 0x6a4e30, -11 + i * 4.4, -0.2, -11.2);
  const p1 = FND.prop('cartel', { texto: 'PUERTO', semilla: 15 }); p1.position.set(-13, 0, -20); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.4 }); p2.position.set(13, 0, -19); entorno.add(p2);
  const p3 = FND.prop('caja', {}); p3.position.set(-16, 0, -13); entorno.add(p3);
  const p4 = FND.prop('cubo', {}); p4.position.set(15.5, 0, -12); entorno.add(p4);
  const p5 = FND.prop('cerca', {}); p5.position.set(-20, 0, -24); entorno.add(p5);
  const p6 = FND.prop('arbol', {}); p6.position.set(19, 0, -27); entorno.add(p6);
  const p7 = FND.prop('pala', {}); p7.position.set(-10, 0, -8); entorno.add(p7);
  FND.particulas(scene, { n: 34, color: 0xffe9a0, size: 0.45, centro: [0, 6, -15], dims: [38, 11, 24], vel: 0.3, opacidad: 0.5, semilla: 94 });
}
// ---------- hero: la Venganza de la Reina Ana ----------
const hero = new THREE.Group(); hero.position.set(2.5, 0.4, -21); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 8, op: 0.3 });
caja(hero, 11, 2.6, 3.6, 0x6a4226, 0, 1.6, 0);
const proa = caja(hero, 3.2, 2.2, 3.0, 0x7a4e2c, 6.4, 1.9, 0); proa.rotation.z = 0.25;
caja(hero, 10.6, 0.5, 4.1, 0x8a5f36, 0, 3.1, 0);
caja(hero, 3.4, 1.8, 3.2, 0x5a3a20, -4.4, 4.0, 0);
cil(hero, 0.16, 0.22, 9.5, 0x5a3a20, 0.8, 7.6, 0, 10);
cil(hero, 0.13, 0.18, 7.6, 0x5a3a20, -3.4, 6.7, 0, 10);
const velas = [];
const v1 = caja(hero, 0.18, 4.6, 3.6, 0x23232a, 1.05, 8.2, 0); velas.push(v1);
const v2 = caja(hero, 0.18, 3.6, 3.0, 0x2e2e36, -3.2, 7.2, 0); velas.push(v2);
const v3 = caja(hero, 0.15, 2.4, 2.2, 0x23232a, 1.05, 4.9, 0); velas.push(v3);
caja(hero, 1.5, 0.9, 0.08, 0x17171c, 0.8, 12.6, 0);
for (let i = 0; i < 3; i++) { const cn = cil(hero, 0.22, 0.26, 1.5, 0x3a3a42, -2.5 + i * 2.6, 2.2, 2.0, 10); cn.rotation.x = Math.PI / 2; }
const humo = new THREE.Group(); humo.position.set(-4.4, 5.6, 0); hero.add(humo);
[[0, 0, 0, 0.55], [0.5, 0.6, 0.2, 0.45], [-0.4, 1.1, -0.2, 0.6], [0.3, 1.8, 0.1, 0.5]].forEach(p => {
  const s = bola(humo, p[3], 0xb8b4ac, p[0], p[1], p[2]); s.scale.y = 0.85;
});
hero.userData.velas = velas; hero.userData.humo = humo;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: el barco temido aparece
  const g = grupoBeat(-11, -23);
  caja(g, 3.4, 0.9, 1.2, 0x6a4226, 0, 0.7, 0);
  cil(g, 0.07, 0.09, 3.0, 0x5a3a20, 0, 2.2, 0, 8);
  caja(g, 0.1, 1.5, 1.3, 0x23232a, 0.1, 2.6, 0);
}
{ // 2: el sombrero con las mechas
  const g = grupoBeat(11, -24);
  const s = cil(g, 1.15, 1.3, 0.28, 0x2e2a26, 0, 2.5, 0, 16); s.scale.z = 0.8;
  cil(g, 0.62, 0.72, 0.8, 0x2e2a26, 0, 2.95, 0, 14);
  bola(g, 0.16, 0x9a958c, -0.5, 2.1, 0.5); bola(g, 0.2, 0xb8b4ac, 0.45, 1.9, 0.45);
}
{ // 3: el humo envuelve la cara
  const g = grupoBeat(-13, -13);
  bola(g, 0.55, 0xb8b4ac, 0, 2.2, 0); bola(g, 0.7, 0xa8a49c, 0.7, 2.8, 0.2); bola(g, 0.5, 0xc8c4bc, -0.7, 3.0, -0.2); bola(g, 0.62, 0xa8a49c, 0.1, 3.7, 0);
  bola(g, 0.14, 0xf2a03d, -0.4, 1.7, 0.5);
}
{ // 4: la bandera blanca de rendición
  const g = grupoBeat(13, -14);
  cil(g, 0.08, 0.1, 3.6, 0x8a6a44, 0, 1.8, 0, 8);
  caja(g, 1.5, 1.0, 0.06, 0xf7f7f2, 0.78, 3.1, 0);
}
{ // 5: el cofre del tesoro
  const g = grupoBeat(-9, -27);
  caja(g, 2.2, 1.1, 1.4, 0x7a4e2c, 0, 0.55, 0);
  const tapa = caja(g, 2.2, 0.5, 1.4, 0x8a5f36, 0, 1.35, -0.4); tapa.rotation.x = -0.5;
  bola(g, 0.28, 0xf2c53d, -0.5, 1.15, 0.3); bola(g, 0.24, 0xf2c53d, 0.3, 1.1, 0.2); bola(g, 0.2, 0xd2483d, 0.7, 1.2, 0.35);
}
{ // 6: el loro del capitán
  const g = grupoBeat(9, -27);
  cil(g, 0.09, 0.12, 2.6, 0x8a6a44, 0, 1.3, 0, 8);
  caja(g, 1.8, 0.14, 0.14, 0x8a6a44, 0, 2.6, 0);
  bola(g, 0.42, 0x57b84a, 0.2, 3.15, 0);
  bola(g, 0.3, 0xd2483d, 0.2, 3.6, 0);
  caja(g, 0.34, 0.12, 0.12, 0xf2c53d, 0.2, 3.55, 0.32);
}
{ // 7: el barco encallado en la arena
  const g = grupoBeat(-14, -19);
  const c = caja(g, 3.2, 1.0, 1.3, 0x6a4226, 0, 0.9, 0); c.rotation.z = 0.28;
  caja(g, 4.2, 0.4, 2.2, 0xe8cf9a, 0, 0.2, 0);
  cil(g, 0.06, 0.08, 2.6, 0x5a3a20, -0.4, 2.2, 0, 8); g.children[g.children.length - 1].rotation.z = 0.28;
}
{ // 8: humo y leyenda al atardecer
  const g = grupoBeat(14, -20);
  bola(g, 1.25, 0xf2762e, 0, 3.4, -0.6);
  bola(g, 0.55, 0xb8b4ac, -0.6, 2.2, 0.3); bola(g, 0.7, 0xa8a49c, 0.5, 2.9, 0.4);
  caja(g, 2.6, 0.8, 1.0, 0x23232a, 0, 0.6, 0);
}
// personaje chibi cabeza grande: el capitán Barbanegra
const CFG_P = { piel: '#e0aa72', iris: '#2e2a26', pelo: '#17171c', estiloPelo: 'gorra', ropa: '#3a2e4a', vestido: '#7a2436', acento: '#f2c53d', camisa: '#e8ddc8' };
const CARAS_P = ['normal', 'normal', 'sorpresa', 'feliz', 'normal', 'feliz', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -4.6, 0.5, -12.5, 1.15);
FND.sombra(scene, { x: -4.6, z: -12.5, r: 2.1, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 12, 16], p1: [14, 10, 10], l0: [0, 6, -20], l1: [0, 6, -20] },
  { p0: [5, 5, 0], p1: [3.5, 4.4, -3], l0: [-3, 3, -12], l1: [-3, 3, -12] },
  { p0: [10, 8, 5], p1: [8, 7, 1], l0: [2, 5, -22], l1: [2, 5, -22] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.8, -2], l0: [-1, 4, -14], l1: [-1, 4, -14] },
  { p0: [3.5, 4, -3], p1: [2.5, 3.6, -5], l0: [-1, 2.5, -13], l1: [-1, 2.5, -13] },
  { p0: [7, 6, 1], p1: [5.5, 5.2, -2], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [14, 10, 10], p1: [18, 12, 16], l0: [0, 6, -20], l1: [0, 6, -20] },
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
  pers.position.y = 0.5 + PIE * 1.15 + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.position.y = 0.4 + Math.sin(t * 0.9) * 0.18;
  hero.rotation.z = Math.sin(t * 0.7) * 0.02;
  hero.userData.velas.forEach((v, i) => { v.rotation.x = Math.sin(t * 1.3 + i) * 0.05; });
  hero.userData.humo.position.y = 5.6 + Math.sin(t * 1.7) * 0.2;
  hero.userData.humo.scale.setScalar(1 + Math.sin(t * 1.1) * 0.12);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
