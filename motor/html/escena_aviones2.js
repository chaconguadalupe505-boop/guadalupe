// ================= AVIONES EN 60 · EL VUELO MÁS LARGO DEL MUNDO DURA CASI DIECINUEVE HORAS =================
// Un avión hero vuela sobre un mar de nubes al atardecer, con ventanillas iluminadas; una niña pasajera mira por la ventana entre la luna y el sol del mismo vuelo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2cf9e, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xffe8d8, 0x6a5a7a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7f6fb8', medio: '#f2a56b', abajo: '#ffd9a0', nubes: 7, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0xd9a0b8, ancho: 360, alto: 40, y: 6, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xf4ece2, radio: 80, x: 0, z: -25, y: -0.02, rep: 5, semilla: 103 });
  const n1 = FND.prop('nube', { semilla: 3 }); n1.position.set(-14, 3.5, -26); n1.scale.setScalar(1.6); entorno.add(n1);
  const n2 = FND.prop('nube', { semilla: 7 }); n2.position.set(13, 5, -30); n2.scale.setScalar(2.0); entorno.add(n2);
  const n3 = FND.prop('nube', { semilla: 11 }); n3.position.set(-19, 1.5, -16); n3.scale.setScalar(1.2); entorno.add(n3);
  const n4 = FND.prop('nube', { semilla: 15 }); n4.position.set(18, 2.5, -14); n4.scale.setScalar(1.3); entorno.add(n4);
  const n5 = FND.prop('nube', { semilla: 19 }); n5.position.set(4, 1, -34); n5.scale.setScalar(2.3); entorno.add(n5);
  const ln = FND.prop('luna', {}); ln.position.set(16, 9, -40); entorno.add(ln);
  FND.particulas(scene, { n: 44, color: 0xffd9a0, size: 0.5, centro: [0, 8, -16], dims: [40, 14, 26], vel: 0.4, opacidad: 0.55, semilla: 104 });
}
// ---------- prop del tema: el avión de largo recorrido ----------
const hero = new THREE.Group(); hero.position.set(0, 6.5, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 6, r: 8, op: 0.18 });
// fuselaje horizontal con nariz y cola
const fuselaje = cil(hero, 1.35, 1.35, 11, 0xf7f1de, 0, 0, 0, 18);
fuselaje.rotation.z = Math.PI / 2;
bola(hero, 1.35, 0xf7f1de, 5.5, 0, 0).scale.x = 1.25;
const cola = cil(hero, 0.5, 1.3, 2.6, 0xe8e2d2, -6.2, 0.3, 0, 12);
cola.rotation.z = Math.PI / 2 + 0.35;
caja(hero, 0.35, 2.6, 1.6, 0xd2483d, -6.6, 1.6, 0);
caja(hero, 0.3, 0.9, 3.6, 0xd2483d, -6.4, -0.4, 0);
// alas y motores
const ala = caja(hero, 3.2, 0.28, 10.5, 0xe8e2d2, -0.4, -0.7, 0);
[-3.2, 3.2].forEach(pz => {
  const mot = cil(hero, 0.55, 0.55, 1.9, 0x3d7bd9, 0.5, -1.25, pz, 12);
  mot.rotation.z = Math.PI / 2;
});
// ventanillas iluminadas en fila
const ventanillas = [];
for (let i = 0; i < 7; i++) {
  const v = bola(hero, 0.21, 0xffd76a, -3.4 + i * 1.15, 0.35, 1.32);
  v.scale.z = 0.4; ventanillas.push(v);
}
// ventanilla grande de la niña pasajera
const ventGrande = bola(hero, 0.55, 0xffe89a, 2.6, 0.4, 1.3);
ventGrande.scale.z = 0.35;
// franja de la aerolínea y sol del amanecer al fondo del hero
caja(hero, 10.6, 0.5, 0.1, 0x3d7bd9, 0, -0.55, 1.36);
const solHero = bola(hero, 2.2, 0xf28c3d, -11, 3.5, -4);
hero.userData.ventanillas = ventanillas; hero.userData.sol = solHero; hero.userData.ala = ala;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 2.2, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.22 });
  beatGrupos[i] = g; return g;
}
{ // 1 · reloj gigante del vuelo eterno
  const g = beatBase(0, -14, -24);
  const r = cil(g, 1.3, 1.3, 0.3, 0xf7f1de, 0, 1.9, 0, 20); r.rotation.x = Math.PI / 2;
  caja(g, 0.14, 0.9, 0.1, 0x2e2a26, 0, 2.2, 0.2);
  const ag = caja(g, 0.7, 0.14, 0.1, 0xd2483d, 0.28, 1.9, 0.2); ag.rotation.z = 0.8;
  cil(g, 0.16, 0.22, 1.1, 0x8a6a44, 0, 0.55, 0, 8);
}
{ // 2 · globo terráqueo con la ruta curva
  const g = beatBase(1, -9.5, -26);
  bola(g, 1.35, 0x3d7bd9, 0, 1.8, 0);
  bola(g, 0.5, 0x57b84a, -0.55, 2.2, 1.0).scale.z = 0.5;
  bola(g, 0.42, 0x57b84a, 0.65, 1.5, 1.05).scale.z = 0.5;
  bola(g, 0.2, 0xd2483d, -0.9, 2.6, 0.8);
  bola(g, 0.2, 0xf2c53d, 0.9, 2.7, 0.6);
  cil(g, 0.14, 0.2, 0.9, 0x8a6a44, 0, 0.45, 0, 8);
}
{ // 3 · las camitas secretas de la tripulación
  const g = beatBase(2, -5, -24);
  caja(g, 2.6, 0.35, 1.3, 0x3d7bd9, 0, 0.6, 0);
  caja(g, 2.6, 0.35, 1.3, 0x57b84a, 0, 1.5, 0);
  bola(g, 0.35, 0xf7f1de, -0.9, 0.85, 0).scale.y = 0.6;
  bola(g, 0.35, 0xf7f1de, -0.9, 1.75, 0).scale.y = 0.6;
  caja(g, 0.25, 1.6, 1.3, 0x8a6a44, 1.45, 0.8, 0);
}
{ // 4 · maleta pesada en la báscula
  const g = beatBase(3, -0.5, -26);
  caja(g, 2.2, 0.3, 1.6, 0x707880, 0, 0.3, 0);
  caja(g, 1.7, 1.3, 1.1, 0xd2483d, 0, 1.1, 0);
  cil(g, 0.09, 0.09, 0.8, 0x2e2a26, 0, 2.0, 0, 8).rotation.z = Math.PI / 2;
  bola(g, 0.3, 0xf2c53d, 1.5, 0.75, 0.6);
}
{ // 5 · sol naciente tras la ventanilla
  const g = beatBase(4, 4, -24);
  caja(g, 2.6, 2.6, 0.2, 0x3d7bd9, 0, 1.6, 0);
  bola(g, 0.95, 0xf28c3d, 0, 1.3, 0.25);
  caja(g, 2.2, 0.9, 0.22, 0xf4ece2, 0, 0.75, 0.26);
}
{ // 6 · pasajero estirando en el pasillo
  const g = beatBase(5, 8.5, -26);
  cil(g, 0.34, 0.4, 1.05, 0xb45fd2, 0, 0.55, 0, 10);
  bola(g, 0.36, 0xe8a878, 0, 1.4, 0);
  const br = caja(g, 0.16, 1.1, 0.16, 0xe8a878, -0.45, 1.75, 0); br.rotation.z = 0.5;
  const br2 = caja(g, 0.16, 1.1, 0.16, 0xe8a878, 0.45, 1.75, 0); br2.rotation.z = -0.5;
  caja(g, 3.0, 0.16, 1.2, 0x8a6a44, 0, 0.1, 0);
}
{ // 7 · la luna y el sol en el mismo vuelo
  const g = beatBase(6, 13, -24);
  const ln = FND.prop('luna', {}); ln.position.set(-1.3, 1.6, 0); ln.scale.setScalar(0.9); g.add(ln);
  bola(g, 0.95, 0xf2c53d, 1.4, 1.9, 0);
  caja(g, 2.2, 0.35, 0.9, 0xf7f1de, 0, 0.5, 0);
}
{ // 8 · pista de aterrizaje con luces
  const g = beatBase(7, 15.5, -20);
  caja(g, 4.2, 0.25, 1.8, 0x50565c, 0, 0.35, 0);
  for (let i = 0; i < 4; i++) { bola(g, 0.16, 0xffd76a, -1.6 + i * 1.05, 0.55, 0.95); bola(g, 0.16, 0xffd76a, -1.6 + i * 1.05, 0.55, -0.95); }
  caja(g, 1.1, 0.3, 0.55, 0xd2483d, 0, 0.75, 0);
}
// personaje chibi cabeza grande: niña pasajera de pelo largo sobre su nube
const CFG_P = { piel: '#f0bd90', iris: '#5a3421', pelo: '#7a4a26', estiloPelo: 'largo', ropa: '#e86a9a', vestido: '#b45fd2', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'cansado', 'normal', 'feliz', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const nubePers = FND.prop('nube', { semilla: 23 }); nubePers.position.set(-6.2, 1.4, -10.5); nubePers.scale.setScalar(1.35); scene.add(nubePers);
const pers = persona(scene, TEX_P[0], -6.2, 2.6, -10.5, 0.95);
FND.sombra(scene, { x: -6.2, z: -10.5, r: 1.8, op: 0.25 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 13, 15], p1: [13, 11, 9], l0: [0, 6.5, -17], l1: [0, 6.5, -17] },
  { p0: [5, 7.5, 0], p1: [3.5, 6.8, -3], l0: [-4, 5, -12], l1: [-4, 5, -12] },
  { p0: [10, 10, 5], p1: [8, 9, 1], l0: [2, 6, -20], l1: [2, 6, -20] },
  { p0: [7, 8.5, 3], p1: [5.5, 7.8, 0], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [4, 7, -3], p1: [3, 6.6, -5], l0: [1, 6.5, -15], l1: [1, 6.5, -15] },
  { p0: [8.5, 8, 2], p1: [6.8, 7.4, -1], l0: [-1, 6, -14], l1: [-1, 6, -14] },
  { p0: [14, 11, 11], p1: [11, 9.8, 6], l0: [0, 6.5, -16], l1: [0, 6.5, -16] },
  { p0: [13, 11, 9], p1: [17, 13, 15], l0: [0, 6.5, -17], l1: [0, 6.5, -17] },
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
  pers.position.y = 2.6 + PIE * 0.95 + Math.sin(t * 1.3) * 0.06;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = 2.2 + Math.sin(t * 2 + i) * 0.1; }
  });
  hero.position.y = 6.5 + Math.sin(t * 0.9) * 0.35;
  hero.rotation.z = Math.sin(t * 0.6) * 0.02;
  hero.userData.ventanillas.forEach((v, i) => { v.material.opacity = 1; v.scale.setScalar(1 + 0.12 * Math.sin(t * 3 + i)); });
  hero.userData.sol.position.y = 3.5 + Math.sin(t * 0.5) * 0.4;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
