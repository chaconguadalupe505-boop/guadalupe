// ================= MOMIAS EN 60 · LA MOMIA DE DOS MIL AÑOS CON LA PIEL SUAVE =================
// Sala de museo serena: una vitrina con capas de cajas de madera abiertas como muñeca rusa, rollos de seda y libros antiguos; una arqueóloga chibi observa con guantes.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8e0d0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e0, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe8b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#b8c4cc', medio: '#e8e2d2', abajo: '#f7ecd2', nubes: 5, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xcfc4ae, ancho: 360, alto: 52, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xb0a08c, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const p1 = FND.prop('ventana', {}); p1.position.set(-13, 0, -24); entorno.add(p1);
  const p2 = FND.prop('ventana', {}); p2.position.set(13, 0, -24); entorno.add(p2);
  const p3 = FND.prop('puerta', {}); p3.position.set(19, 0, -18); p3.rotation.y = -0.5; entorno.add(p3);
  const p4 = FND.prop('mesa', {}); p4.position.set(-15, 0, -13); entorno.add(p4);
  const p5 = FND.prop('libros', {}); p5.position.set(-14.6, 0.95, -13); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(10, 0, -10); entorno.add(p6);
  const p7 = FND.prop('cartel', { texto: 'MUSEO', semilla: 8 }); p7.position.set(-18, 0, -22); p7.rotation.y = 0.35; entorno.add(p7);
  const p8 = FND.prop('silla', {}); p8.position.set(15.5, 0, -12); p8.rotation.y = -0.6; entorno.add(p8);
  FND.particulas(scene, { n: 36, color: 0xffeec0, size: 0.4, centro: [0, 6, -14], dims: [36, 11, 22], vel: 0.18, opacidad: 0.45, semilla: 84 });
}
// ---------- prop del tema: la vitrina con las cajas anidadas ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
// pedestal y vitrina de cristal
caja(hero, 9.5, 1.0, 5.5, 0x6a5138, 0, 0.5, 0);
const cristal = caja(hero, 9.0, 4.6, 5.0, 0xbfe4ea, 0, 3.3, 0);
cristal.material = TOON(0xbfe4ea, { transparent: true, opacity: 0.28 });
caja(hero, 9.4, 0.35, 5.4, 0x8a6a44, 0, 5.75, 0);
// capas de cajas abiertas como muñeca rusa, en abanico dentro de la vitrina
const capasCaja = [];
const TONOS_CAJA = [0x9a4a34, 0xb06a3a, 0xc98d4e, 0xe0b96a];
for (let i = 0; i < 4; i++) {
  const g = new THREE.Group(); g.position.set(-3.1 + i * 2.05, 1.0, 0); hero.add(g);
  const s = 1.9 - i * 0.32;
  caja(g, s, s * 0.78, s, TONOS_CAJA[i], 0, s * 0.39, 0);
  const tapa = caja(g, s * 1.05, 0.18, s * 1.05, TONOS_CAJA[i], 0, s * 0.85, -s * 0.4);
  tapa.rotation.x = -0.7;
  capasCaja.push(g);
}
// figura serena dorada en la caja más pequeña (la dama, tono de asombro)
const figura = new THREE.Group(); figura.position.set(3.05, 1.35, 0); hero.add(figura);
bola(figura, 0.42, 0xf2c53d, 0, 0.95, 0);
caja(figura, 0.95, 0.85, 0.6, 0xe0b96a, 0, 0.42, 0);
// rollos de seda y libros antiguos junto a la vitrina
const rollos = [];
[[0xd2483d, -6.3, 1.6], [0x3d7bd9, -6.3, -1.4], [0x57b84a, 6.4, 1.8], [0xb45fd2, 6.4, -1.6]].forEach(([c, px, pz]) => {
  const r = cil(hero, 0.32, 0.32, 2.4, c, px, 0.35, pz, 10);
  r.rotation.z = Math.PI / 2; r.rotation.y = 0.3;
  rollos.push(r);
});
const librosHero = FND.prop('libros', {}); librosHero.position.set(5.6, 0, 3.4); hero.add(librosHero);
hero.userData.capas = capasCaja; hero.userData.figura = figura; hero.userData.rollos = rollos;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  beatGrupos[i] = g; return g;
}
{ // 1 · esfera dorada del tesoro sobre pedestal
  const g = beatBase(0, -14, -24);
  caja(g, 1.4, 1.1, 1.4, 0x6a5138, 0, 0.55, 0);
  bola(g, 0.8, 0xf2c53d, 0, 1.95, 0);
}
{ // 2 · reloj de arena: el tiempo detenido
  const g = beatBase(1, -9.5, -26);
  caja(g, 1.5, 0.18, 1.5, 0x8a6a44, 0, 2.0, 0);
  caja(g, 1.5, 0.18, 1.5, 0x8a6a44, 0, 0.25, 0);
  const ar = cil(g, 0.18, 0.55, 0.8, 0xf2c53d, 0, 0.75, 0, 10); ar.rotation.x = Math.PI;
  cil(g, 0.55, 0.18, 0.8, 0xf2c53d, 0, 1.5, 0, 10);
}
{ // 3 · cajas anidadas en miniatura con carbón y arcilla
  const g = beatBase(2, -5, -24);
  caja(g, 2.2, 1.2, 2.2, 0x9a4a34, 0, 0.6, 0);
  caja(g, 1.5, 0.9, 1.5, 0xc98d4e, 0, 1.6, 0);
  bola(g, 0.4, 0x2e2a26, -1.3, 0.3, 0.9);
  bola(g, 0.45, 0xb06a3a, 1.3, 0.3, 0.9);
}
{ // 4 · frasco con el líquido misterioso
  const g = beatBase(3, -0.5, -26);
  const fr = cil(g, 0.85, 0.95, 2.2, 0xbfe4ea, 0, 1.3, 0, 14);
  fr.material = TOON(0xbfe4ea, { transparent: true, opacity: 0.4 });
  cil(g, 0.78, 0.88, 1.2, 0xd2483d, 0, 0.85, 0, 14);
  caja(g, 0.7, 0.3, 0.7, 0x8a6a44, 0, 2.55, 0);
}
{ // 5 · abanico de sedas de colores
  const g = beatBase(4, 4, -24);
  [0xd2483d, 0xf2c53d, 0x3d7bd9].forEach((c, i) => {
    const s = caja(g, 1.7, 2.0, 0.14, c, (i - 1) * 0.55, 1.15, 0);
    s.rotation.z = (i - 1) * 0.35;
  });
  cil(g, 0.12, 0.12, 0.9, 0x8a6a44, 0, 0.45, 0, 8);
}
{ // 6 · libros y rollo de la tumba
  const g = beatBase(5, 8.5, -26);
  const lb = FND.prop('libros', {}); lb.scale.setScalar(1.3); g.add(lb);
  const r = cil(g, 0.3, 0.3, 2.0, 0xf7f1de, 1.5, 0.35, 0.6, 10); r.rotation.z = Math.PI / 2;
}
{ // 7 · mapa antiguo desenrollado
  const g = beatBase(6, 13, -24);
  caja(g, 3.2, 0.14, 2.2, 0xf2e3b8, 0, 0.6, 0);
  bola(g, 0.28, 0xd2483d, -0.8, 0.75, 0.3);
  bola(g, 0.22, 0x3d7bd9, 0.7, 0.75, -0.4);
  cil(g, 0.14, 0.18, 1.2, 0x8a6a44, -1.8, 0.6, 0, 8);
  cil(g, 0.14, 0.18, 1.2, 0x8a6a44, 1.8, 0.6, 0, 8);
}
{ // 8 · caja sellada con candado dorado: guardar para el futuro
  const g = beatBase(7, 15.5, -20);
  caja(g, 2.0, 1.4, 1.6, 0x9a4a34, 0, 0.7, 0);
  caja(g, 2.15, 0.25, 1.75, 0x6a5138, 0, 1.5, 0);
  bola(g, 0.38, 0xf2c53d, 0, 1.05, 0.85).scale.z = 0.5;
}
// personaje chibi cabeza grande: arqueóloga con moño y ropa caqui
const CFG_P = { piel: '#e8b088', iris: '#4a3220', pelo: '#5a3a22', estiloPelo: 'mono', ropa: '#c9a86a', vestido: '#8a6a44', acento: '#3d7bd9', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9.5);
FND.sombra(scene, { x: -5.4, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 15], p1: [12, 9, 9], l0: [0, 3.5, -16], l1: [0, 3.5, -16] },
  { p0: [5, 4.2, 0], p1: [3.5, 3.6, -3], l0: [-3, 2.2, -11], l1: [-3, 2.2, -11] },
  { p0: [10, 7.5, 5], p1: [8, 6.2, 1], l0: [1, 2.5, -18], l1: [1, 2.5, -18] },
  { p0: [6.5, 6, 2], p1: [5, 5.2, -1], l0: [0, 2.5, -14], l1: [0, 2.5, -14] },
  { p0: [4, 3.8, -3], p1: [3, 3.4, -5], l0: [0.5, 2, -13], l1: [0.5, 2, -13] },
  { p0: [8.5, 6, 2], p1: [6.8, 5.2, -1], l0: [-1, 2.8, -13], l1: [-1, 2.8, -13] },
  { p0: [13, 9.5, 10], p1: [10.5, 8, 5], l0: [0, 3.5, -15], l1: [0, 3.5, -15] },
  { p0: [12, 9, 9], p1: [16, 11, 15], l0: [0, 3.5, -16], l1: [0, 3.5, -16] },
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
  hero.userData.capas.forEach((g, i) => { g.position.x = -3.1 + i * 2.05 + Math.sin(t * 0.9 + i * 1.4) * 0.06; g.rotation.y = Math.sin(t * 0.7 + i) * 0.05; });
  hero.userData.figura.position.y = 1.35 + Math.sin(t * 1.3) * 0.05;
  hero.userData.rollos.forEach((r, i) => { r.rotation.x = Math.sin(t * 1.1 + i * 1.9) * 0.06; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
