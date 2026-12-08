// ================= COHETES EN 60 · EL COHETE QUE ATERRIZA DE PIE PARA VOLAR OTRA VEZ =================
// Plataforma junto al mar: el cohete hero despega y su primera etapa regresa encendida, frena en el aire y se posa de pie; un niño con gorra mira con prismáticos.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdcecf5, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5f9fd9', medio: '#c8ecf5', abajo: '#ffe9c4', nubes: 8, semilla: 111 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x3d7bd9, ancho: 380, alto: 46, y: 8, z: -125, semilla: 112 });
  FND.suelo(scene, { color: 0x9aa4ac, radio: 76, x: 0, z: -25, y: -0.02, rep: 7, semilla: 113 });
  const p1 = FND.prop('cartel', { texto: 'PLATAFORMA 1', semilla: 25 }); p1.position.set(-13, 0, -21); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.8 }); p2.position.set(12, 0, -19); entorno.add(p2);
  const p3 = FND.prop('caja', {}); p3.position.set(-16, 0, -12); entorno.add(p3);
  const p4 = FND.prop('caja', {}); p4.position.set(-15, 0, -14.5); p4.rotation.y = 0.4; entorno.add(p4);
  const p5 = FND.prop('cerca', {}); p5.position.set(17, 0, -14); entorno.add(p5);
  const p6 = FND.prop('roca', { r: 0.9, semilla: 9 }); p6.position.set(15, 0, -26); entorno.add(p6);
  const p7 = FND.prop('banderines', { semilla: 27 }); p7.position.set(-19, 0, -20); entorno.add(p7);
  FND.particulas(scene, { n: 40, color: 0xffffff, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 114 });
}
// ---------- prop del tema: plataforma, cohete y etapa que regresa ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9, op: 0.35 });
// plataforma de lanzamiento y de aterrizaje sobre el mar
cil(hero, 7.5, 8.2, 1.1, 0x707880, 0, 0.55, 0, 20);
cil(hero, 3.2, 3.6, 0.7, 0x50565c, 6.8, 0.9, 4.5, 16);
bola(hero, 2.6, 0xf2c53d, 6.8, 1.35, 4.5).scale.y = 0.18;
// torre de servicio
caja(hero, 0.7, 11, 0.7, 0xd2483d, -3.4, 5.5, -1.5);
caja(hero, 2.6, 0.5, 0.5, 0xd2483d, -2.2, 8.6, -1.5);
caja(hero, 2.2, 0.5, 0.5, 0xf7f1de, -2.3, 5.6, -1.5);
// el cohete principal que despega
const cohete = new THREE.Group(); cohete.position.set(0, 1.1, 0); hero.add(cohete);
cil(cohete, 1.05, 1.05, 7.2, 0xf7f1de, 0, 3.6, 0, 16);
cil(cohete, 0.12, 1.05, 2.4, 0xd2483d, 0, 8.4, 0, 16);
bola(cohete, 0.42, 0x3d7bd9, 0, 5.6, 1.0).scale.z = 0.45;
caja(cohete, 2.6, 0.5, 0.4, 0x2e2a26, 0, 4.4, 0);
[-1, 1].forEach(lado => {
  const al = caja(cohete, 0.25, 1.8, 1.1, 0xd2483d, lado * 1.15, 0.9, 0);
  al.rotation.z = -lado * 0.25;
});
const llamaCohete = cil(cohete, 0.15, 0.85, 2.6, 0xf28c3d, 0, -1.5, 0, 12);
bola(cohete, 0.5, 0xf2c53d, 0, -2.2, 0).scale.y = 1.4;
// la primera etapa que regresa y aterriza de pie en la plataforma pequeña
const etapa = new THREE.Group(); etapa.position.set(6.8, 9, 4.5); hero.add(etapa);
cil(etapa, 0.8, 0.8, 5.2, 0xe8e2d2, 0, 2.6, 0, 14);
caja(etapa, 1.7, 0.9, 0.3, 0x2e2a26, 0, 5.0, 0);
[-1, 1].forEach(lado => {
  const pata = caja(etapa, 0.22, 2.0, 0.22, 0x50565c, lado * 0.95, 0.6, 0);
  pata.rotation.z = lado * 0.6;
});
const llamaEtapa = cil(etapa, 0.12, 0.65, 2.0, 0xf28c3d, 0, -1.1, 0, 12);
bola(etapa, 0.4, 0xf2c53d, 0, -1.7, 0).scale.y = 1.3;
hero.userData.cohete = cohete; hero.userData.etapa = etapa;
hero.userData.llamaCohete = llamaCohete; hero.userData.llamaEtapa = llamaEtapa;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  beatGrupos[i] = g; return g;
}
{ // 1 · cohete viejo hundido en el mar
  const g = beatBase(0, -14, -24);
  const v = cil(g, 0.55, 0.55, 2.6, 0xb8b0a0, 0, 0.7, 0, 12); v.rotation.z = 1.1;
  bola(g, 0.8, 0x3d9bd9, -1.2, 0.3, 0.5).scale.y = 0.5;
  bola(g, 0.65, 0x57b8d9, 1.1, 0.28, -0.4).scale.y = 0.5;
  bola(g, 0.5, 0x7fd4e8, 0.2, 0.25, 0.9).scale.y = 0.5;
}
{ // 2 · etapa mini regresando con su llama
  const g = beatBase(1, -9.5, -26);
  cil(g, 0.5, 0.5, 2.4, 0xf7f1de, 0, 2.2, 0, 12);
  const ll = cil(g, 0.08, 0.45, 1.2, 0xf28c3d, 0, 0.45, 0, 10);
  caja(g, 2.2, 0.3, 1.4, 0x707880, 0, 0.15, 0);
}
{ // 3 · aleta rejilla que guía la caída
  const g = beatBase(2, -5, -24);
  caja(g, 1.9, 1.9, 0.16, 0x50565c, 0, 1.7, 0);
  for (let i = 0; i < 3; i++) caja(g, 0.16, 1.7, 0.2, 0xf7f1de, -0.6 + i * 0.6, 1.7, 0);
  cil(g, 0.14, 0.2, 1.1, 0x8a6a44, 0, 0.55, 0, 8);
  const fl = caja(g, 0.5, 0.7, 0.1, 0xf2c53d, 0, 3.1, 0); fl.rotation.z = 0.6;
}
{ // 4 · patas desplegadas al posarse
  const g = beatBase(3, -0.5, -26);
  cil(g, 0.55, 0.55, 1.8, 0xe8e2d2, 0, 1.9, 0, 12);
  [-1, 0, 1].forEach(lado => {
    const p = caja(g, 0.18, 1.5, 0.18, 0x50565c, lado * 0.7, 0.7, lado === 0 ? 0.6 : 0);
    p.rotation.z = lado * 0.55;
  });
  bola(g, 0.35, 0xf28c3d, 0, 0.75, 0).scale.y = 1.3;
}
{ // 5 · moneda gigante: la parte más cara se recupera
  const g = beatBase(4, 4, -24);
  const m = cil(g, 1.25, 1.25, 0.28, 0xf2c53d, 0, 1.8, 0, 22); m.rotation.x = Math.PI / 2;
  bola(g, 0.45, 0xf7f1de, 0, 1.8, 0.2).scale.z = 0.4;
  cil(g, 0.16, 0.22, 1.1, 0x8a6a44, 0, 0.55, 0, 8);
}
{ // 6 · satélite que viajará barato al espacio
  const g = beatBase(5, 8.5, -26);
  caja(g, 1.1, 1.1, 1.1, 0xf2c53d, 0, 1.9, 0);
  caja(g, 2.6, 0.12, 0.9, 0x3d7bd9, -1.9, 1.9, 0);
  caja(g, 2.6, 0.12, 0.9, 0x3d7bd9, 1.9, 1.9, 0);
  bola(g, 0.3, 0xd2483d, 0, 2.75, 0);
  cil(g, 0.14, 0.2, 1.0, 0x8a6a44, 0, 0.5, 0, 8);
}
{ // 7 · pantalla gigante con la celebración
  const g = beatBase(6, 13, -24);
  caja(g, 3.0, 2.0, 0.2, 0x2e2a26, 0, 1.9, 0);
  caja(g, 2.6, 1.6, 0.22, 0x7fd4e8, 0, 1.9, 0);
  cil(g, 0.22, 0.22, 1.3, 0xf7f1de, 0, 1.9, 0.15, 10);
  [0xd2483d, 0xf2c53d, 0x57b84a, 0xb45fd2].forEach((c, i) => bola(g, 0.18, c, -1.2 + i * 0.8, 3.3 + (i % 2) * 0.3, 0.3));
  cil(g, 0.16, 0.22, 1.0, 0x8a6a44, 0, 0.5, 0, 8);
}
{ // 8 · cohete listo para volar otra vez, con cartel
  const g = beatBase(7, 15.5, -20);
  cil(g, 0.5, 0.5, 2.2, 0xf7f1de, 0, 1.5, -0.7, 12);
  cil(g, 0.06, 0.5, 1.0, 0xd2483d, 0, 3.1, -0.7, 12);
  const p = FND.prop('cartel', { texto: '¡OTRA VEZ!', semilla: 29 }); p.position.set(0.6, 0, 0.9); p.scale.setScalar(0.9); g.add(p);
}
// personaje chibi cabeza grande: niño con gorra y sus prismáticos en la roca
const CFG_P = { piel: '#d9905f', iris: '#33200f', pelo: '#3a2312', estiloPelo: 'gorra', ropa: '#d2483d', vestido: '#3d7bd9', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['normal', 'sorpresa', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -8.8);
FND.sombra(scene, { x: -5.6, z: -8.8, r: 1.9, op: 0.4 });
// prismáticos apoyados junto al niño
const prisma = new THREE.Group(); prisma.position.set(-4.2, 0.55, -8.2); scene.add(prisma);
cil(prisma, 0.16, 0.19, 0.55, 0x2e2a26, -0.22, 0, 0, 10).rotation.x = Math.PI / 2;
cil(prisma, 0.16, 0.19, 0.55, 0x2e2a26, 0.22, 0, 0, 10).rotation.x = Math.PI / 2;
caja(prisma, 0.3, 0.18, 0.2, 0x2e2a26, 0, 0, 0);
bola(scene, 0.75, 0x8a8a80, -4.2, 0.2, -8.2).scale.y = 0.55;
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 10], l0: [1, 5, -17], l1: [1, 5, -17] },
  { p0: [6, 5, 1], p1: [4.5, 4.2, -2], l0: [-3, 2.5, -10], l1: [-3, 2.5, -10] },
  { p0: [11, 10, 6], p1: [9, 8.5, 2], l0: [3, 6, -22], l1: [3, 6, -22] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [1, 4, -14], l1: [1, 4, -14] },
  { p0: [4, 4.5, -3], p1: [3, 4, -5], l0: [1, 3, -13], l1: [1, 3, -13] },
  { p0: [9, 7, 2], p1: [7, 6, -1], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [1, 5, -15], l1: [1, 5, -15] },
  { p0: [13, 10, 10], p1: [17, 12, 16], l0: [1, 5, -17], l1: [1, 5, -17] },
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
  pers.position.y = PIE + Math.abs(Math.sin(t * 2.4)) * 0.07;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // el cohete despega y vuelve a su sitio en bucle suave
  const subida = Math.pow(clamp01(Math.sin(t * 0.3) * 0.5 + 0.5), 1.5);
  hero.userData.cohete.position.y = 1.1 + subida * 7;
  hero.userData.llamaCohete.visible = subida > 0.04 && subida < 0.97;
  hero.userData.llamaCohete.scale.y = 0.8 + 0.3 * Math.sin(t * 9);
  // la etapa regresa: desciende frenando hasta posarse de pie
  const ciclo = (Math.sin(t * 0.3 - 1.2) * 0.5 + 0.5);
  const desc = Math.pow(ciclo, 1.6);
  hero.userData.etapa.position.y = 1.25 + desc * 8.5;
  hero.userData.etapa.rotation.z = Math.sin(t * 1.1) * 0.03 * desc;
  hero.userData.llamaEtapa.visible = desc > 0.03;
  hero.userData.llamaEtapa.scale.y = 0.7 + 0.4 * Math.sin(t * 11) * desc;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
