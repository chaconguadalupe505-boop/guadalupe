// ================= SUPERVIVENCIA 60 · EL HOMBRE QUE SOBREVIVIÓ CIENTO TREINTA Y TRES DÍAS EN UNA BALSA =================
// Mar abierto tranquilo: una balsa hero pequeña con toldo de lona, el náufrago chibi pescando, gaviotas y un barco lejano que al final se acerca.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe8f2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#2e7ab8', medio: '#9fd4e8', abajo: '#ffe9c4', nubes: 8, semilla: 111 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x2e6a9e, ancho: 380, alto: 42, y: 9, z: -130, semilla: 112 });
  FND.suelo(scene, { color: 0x2e7ab8, radio: 78, x: 0, z: -25, y: -0.02, rep: 9, semilla: 113 });
  const n1 = FND.prop('nube', {}); n1.position.set(-18, 12, -40); entorno.add(n1);
  const n2 = FND.prop('nube', {}); n2.position.set(16, 15, -46); entorno.add(n2);
  const r1 = FND.prop('roca', { r: 1.6, semilla: 27 }); r1.position.set(-21, 0, -34); entorno.add(r1);
  bola(entorno, 1.7, 0xf2c53d, 22, 24, -70);
  for (let i = 0; i < 5; i++) { const o = bola(entorno, 1.1, 0xffffff, -14 + i * 7, 0.12, -30 - (i % 2) * 5); o.scale.y = 0.25; }
  FND.particulas(scene, { n: 36, color: 0xffffff, size: 0.4, centro: [0, 2, -16], dims: [44, 4, 26], vel: 0.4, opacidad: 0.5, semilla: 114 });
}
// ---------- hero: la balsa de Pun Lim ----------
const hero = new THREE.Group(); hero.position.set(1.0, 0.3, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6, op: 0.3 });
for (let i = 0; i < 5; i++) { const tr = cil(hero, 0.42, 0.42, 7.2, i % 2 ? 0x9a7448 : 0x8a6a44, -2.2 + i * 1.1, 0.45, 0, 10); tr.rotation.z = Math.PI / 2; }
caja(hero, 5.6, 0.18, 3.4, 0xb08a58, 0, 0.95, 0);
cil(hero, 0.09, 0.11, 3.4, 0x6a4e30, -1.9, 2.6, -1.1, 8);
cil(hero, 0.09, 0.11, 3.4, 0x6a4e30, 1.9, 2.6, -1.1, 8);
const lona = caja(hero, 4.6, 0.14, 2.6, 0xe8ddc8, 0, 4.35, -1.1); lona.rotation.z = 0.06;
caja(hero, 1.1, 0.9, 1.1, 0x7a4e2c, 2.0, 1.45, 1.0);
const barril = cil(hero, 0.5, 0.5, 1.1, 0x3d7bd9, -2.1, 1.5, 1.0, 12);
for (let i = 0; i < 4; i++) caja(hero, 0.1, 0.5, 0.06, 0x4a3826, -1.2 + i * 0.35, 1.25, 1.72);
const cana = new THREE.Group(); cana.position.set(2.6, 1.2, 0.6); hero.add(cana);
const cp = cil(cana, 0.04, 0.06, 4.6, 0x6a4e30, 1.4, 1.2, 0, 6); cp.rotation.z = -1.0;
cil(cana, 0.015, 0.015, 2.0, 0xf7f1de, 3.3, 0.4, 0, 4);
bola(cana, 0.28, 0x8ab8d8, 3.3, -0.7, 0);
const gaviotas = new THREE.Group(); gaviotas.position.set(0, 7.6, -2); hero.add(gaviotas);
[[-3, 0, 0], [0.5, 0.8, -1], [3.4, 0.2, 0.5]].forEach(p => {
  bola(gaviotas, 0.22, 0xffffff, p[0], p[1], p[2]);
  caja(gaviotas, 0.9, 0.07, 0.3, 0xf7f7f2, p[0] - 0.5, p[1] + 0.12, p[2]);
  caja(gaviotas, 0.9, 0.07, 0.3, 0xf7f7f2, p[0] + 0.5, p[1] + 0.12, p[2]);
});
hero.userData.lona = lona; hero.userData.cana = cana; hero.userData.gaviotas = gaviotas;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.25 }); beatGrupos.push(g); return g; }
{ // 1: la balsa en mitad del océano
  const g = grupoBeat(-11, -23);
  for (let i = 0; i < 3; i++) { const tr = cil(g, 0.22, 0.22, 2.8, 0x8a6a44, -0.6 + i * 0.6, 0.4, 0, 8); tr.rotation.z = Math.PI / 2; }
  caja(g, 1.6, 0.1, 1.2, 0xe8ddc8, 0, 1.5, -0.3);
  cil(g, 0.05, 0.06, 1.5, 0x6a4e30, -0.6, 0.9, -0.3, 6); cil(g, 0.05, 0.06, 1.5, 0x6a4e30, 0.6, 0.9, -0.3, 6);
}
{ // 2: el barco que se hunde de noche
  const g = grupoBeat(11, -25);
  const c = caja(g, 3.4, 1.1, 1.2, 0x44525e, 0, 0.8, 0); c.rotation.z = -0.35;
  caja(g, 0.8, 1.0, 0.8, 0x5a6a7a, -1.0, 1.5, 0);
  bola(g, 0.5, 0xf7e8b0, 1.8, 3.6, -0.5);
}
{ // 3: las pocas galletas y el agua
  const g = grupoBeat(-13, -14);
  cil(g, 0.55, 0.55, 0.16, 0xe0b878, 0, 0.5, 0, 12);
  cil(g, 0.55, 0.55, 0.16, 0xd8a868, 0, 0.68, 0, 12);
  cil(g, 0.5, 0.5, 1.0, 0x3d7bd9, 1.3, 0.5, 0.3, 12);
}
{ // 4: pescar con un alambre doblado
  const g = grupoBeat(13, -15);
  const cp2 = cil(g, 0.04, 0.06, 3.6, 0x6a4e30, -0.6, 1.8, 0, 6); cp2.rotation.z = 0.7;
  const pez = bola(g, 0.4, 0xf2a03d, 1.1, 0.7, 0); pez.scale.set(1.5, 0.8, 0.6);
  caja(g, 0.5, 0.35, 0.06, 0xf2762e, 1.75, 0.7, 0);
}
{ // 5: la lona que recoge la lluvia
  const g = grupoBeat(-9, -27);
  const l = caja(g, 3.0, 0.1, 2.0, 0xe8ddc8, 0, 2.0, 0); l.rotation.z = 0.1;
  cil(g, 0.05, 0.06, 2.0, 0x6a4e30, -1.3, 1.0, 0, 6); cil(g, 0.05, 0.06, 2.0, 0x6a4e30, 1.3, 1.0, 0, 6);
  bola(g, 0.14, 0x3d9bd8, -0.7, 2.9, 0); bola(g, 0.14, 0x3d9bd8, 0.3, 3.3, 0.3); bola(g, 0.14, 0x3d9bd8, 0.9, 2.7, -0.3);
}
{ // 6: las marcas de los días en la madera
  const g = grupoBeat(9, -27);
  caja(g, 0.5, 2.6, 2.6, 0x9a7448, 0, 1.3, 0);
  for (let i = 0; i < 5; i++) caja(g, 0.07, 1.6, 0.07, 0x4a3826, 0, 1.5, -1.0 + i * 0.45);
  for (let i = 0; i < 3; i++) { const m = caja(g, 0.07, 1.6, 0.07, 0x4a3826, 0, 1.5, 0.3 + i * 0.45); m.rotation.x = 0.6; }
}
{ // 7: el barco lejano que no lo ve
  const g = grupoBeat(-15, -21);
  caja(g, 3.0, 0.9, 1.0, 0x7a4e2c, 0, 0.8, 0);
  cil(g, 0.06, 0.08, 2.8, 0x5a3a20, 0, 2.2, 0, 8);
  caja(g, 0.08, 1.6, 1.4, 0xf7f1de, 0.1, 2.4, 0);
}
{ // 8: el rescate, caminando por su propio pie
  const g = grupoBeat(14, -21);
  caja(g, 3.6, 1.1, 1.3, 0x3d7bd9, 0, 0.9, 0);
  caja(g, 1.2, 0.9, 1.0, 0xf7f1de, -0.8, 1.9, 0);
  bola(g, 1.0, 0xf2c53d, 1.6, 3.8, -0.6);
  bola(g, 0.2, 0xffffff, 2.6, 2.6, 0.3); bola(g, 0.2, 0xffffff, 3.1, 3.2, 0);
}
// personaje chibi cabeza grande: Pun Lim, el náufrago
const CFG_P = { piel: '#d8a068', iris: '#241a12', pelo: '#17120c', estiloPelo: 'corto', ropa: '#3d7bd9', vestido: '#2e5a8a', acento: '#f2a03d', camisa: '#f7f1de' };
const CARAS_P = ['preocupada', 'preocupada', 'normal', 'feliz', 'normal', 'cansado', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -1.6, 1.15, -16.6, 0.95);
FND.sombra(scene, { x: -1.6, z: -16.6, r: 1.7, op: 0.3 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 15], p1: [12, 9, 10], l0: [0, 3, -19], l1: [0, 3, -19] },
  { p0: [6, 4.5, 0], p1: [4.5, 4, -3], l0: [-1, 2, -13], l1: [-1, 2, -13] },
  { p0: [10, 7.5, 4], p1: [8, 6.5, 0], l0: [2, 3, -21], l1: [2, 3, -21] },
  { p0: [6.5, 6, 2], p1: [5, 5.2, -2], l0: [0, 2.5, -15], l1: [0, 2.5, -15] },
  { p0: [3.5, 3.6, -3], p1: [2.5, 3.2, -5], l0: [0, 2, -14], l1: [0, 2, -14] },
  { p0: [7.5, 5.5, 1], p1: [6, 4.8, -2], l0: [-1, 2.5, -13], l1: [-1, 2.5, -13] },
  { p0: [13, 9.5, 10], p1: [10, 8, 5], l0: [0, 3.5, -16], l1: [0, 3.5, -16] },
  { p0: [12, 9, 10], p1: [16, 11, 15], l0: [0, 3, -19], l1: [0, 3, -19] },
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
  pers.position.y = 1.15 + PIE * 0.95 + Math.sin(t * 1.4) * 0.05;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 1.6 + i) * 0.1; }
  });
  hero.position.y = 0.3 + Math.sin(t * 1.1) * 0.16;
  hero.rotation.z = Math.sin(t * 0.8) * 0.025;
  hero.rotation.x = Math.sin(t * 0.6 + 1) * 0.015;
  hero.userData.cana.rotation.y = Math.sin(t * 0.9) * 0.2;
  hero.userData.cana.visible = (b === 3 || b === 0);
  hero.userData.gaviotas.position.x = Math.sin(t * 0.5) * 2.2;
  hero.userData.gaviotas.children.forEach((s, i) => { s.position.y += Math.sin(t * 3 + i * 2) * 0.002; });
  hero.userData.lona.rotation.z = 0.06 + Math.sin(t * 1.8) * 0.02;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
