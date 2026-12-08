// ================= EL UNIVERSO EN 60 SEGUNDOS · VENUS: UN DÍA MÁS LARGO QUE UN AÑO =================
// Venus amarillo gira lentísimo entre estrellas, junto a un reloj gigante y una órbita que el Sol completa mucho antes que el día venusiano.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1c2340, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xdfe8ff, 0x2a3050, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#141a38', medio: '#2c3a6e', abajo: '#6a5a9e', nubes: 5, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x3a4470, ancho: 360, alto: 48, y: 12, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0x4a3a5e, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 63 });
  const p1 = FND.prop('cartel', { texto: 'VENUS', semilla: 5 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.1, semilla: 4 }); p2.position.set(14, 0, -12); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 0.7, semilla: 9 }); p3.position.set(-15, 0, -11); entorno.add(p3);
  const p4 = FND.prop('luna', { }); p4.position.set(16, 9, -30); entorno.add(p4);
  const p5 = FND.prop('nube', { semilla: 3 }); p5.position.set(-14, 10, -28); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(17, 0, -19); entorno.add(p6);
  FND.particulas(scene, { n: 60, color: 0xffffff, size: 0.45, centro: [0, 9, -16], dims: [44, 16, 26], vel: 0.15, opacidad: 0.85, semilla: 64 });
}
// ---------- prop del tema: Venus, el reloj gigante y la órbita ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9, op: 0.35 });
const venus = new THREE.Group(); venus.position.set(-2.5, 6.4, 0); hero.add(venus);
bola(venus, 3.6, 0xf2c53d, 0, 0, 0);
const banda1 = bola(venus, 3.62, 0xe8a83d, 0, 1.1, 0); banda1.scale.y = 0.28;
const banda2 = bola(venus, 3.62, 0xffe08a, 0, -0.9, 0); banda2.scale.y = 0.24;
const banda3 = bola(venus, 3.62, 0xe8a83d, 0, -2.0, 0); banda3.scale.y = 0.18;
bola(venus, 0.8, 0xd98a2e, 1.8, 1.9, 2.6); bola(venus, 0.55, 0xd98a2e, -2.2, -0.4, 2.9);
const flecha = caja(venus, 1.6, 0.35, 0.35, 0xd2483d, 0, 4.4, 0); flecha.rotation.z = 0.0;
// reloj gigante: marca el día que nunca termina
const relojG = new THREE.Group(); relojG.position.set(6.4, 0, -1); hero.add(relojG);
cil(relojG, 0.2, 0.26, 3.2, 0x8a6a44, 0, 1.6, 0, 8);
const caraR = cil(relojG, 1.7, 1.7, 0.35, 0x3d7bd9, 0, 4.6, 0, 24); caraR.rotation.x = Math.PI / 2;
const fondoR = cil(relojG, 1.45, 1.45, 0.4, 0xf7f1de, 0, 4.6, 0.03, 24); fondoR.rotation.x = Math.PI / 2;
const manR = caja(relojG, 0.14, 1.1, 0.06, 0x2e2a26, 0, 4.95, 0.3); manR.geometry.translate(0, 0.45, 0);
FND.sombra(relojG, { x: 0, z: 0, r: 1.6, op: 0.3 });
// órbita: un anillo de piedritas con un sol pequeño que la recorre rápido
const orbita = new THREE.Group(); orbita.position.set(-2.5, 6.4, 0); hero.add(orbita);
for (let i = 0; i < 14; i++) { const a = i / 14 * Math.PI * 2; bola(orbita, 0.16, 0xcfd8ff, Math.cos(a) * 6.4, Math.sin(a) * 1.4, Math.sin(a) * 6.4 * 0.35); }
const solOrb = bola(orbita, 0.85, 0xffdf6b, 6.4, 0, 0);
bola(solOrb, 1.05, 0xfff2b0, 0, 0, 0);
hero.userData.venus = venus; hero.userData.manR = manR; hero.userData.orbita = orbita; hero.userData.solOrb = solOrb;

// elementos distintos por beat: cada escena ilustra su frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: un calendario y un reloj: el día gana al año
  const g = beatBase(-9, -12);
  caja(g, 2.4, 3.0, 0.3, 0xf7f1de, -1.2, 2.2, 0);
  caja(g, 2.4, 0.7, 0.35, 0xd2483d, -1.2, 3.85, 0);
  const c = cil(g, 1.1, 1.1, 0.3, 0x3d7bd9, 1.7, 2.6, 0, 18); c.rotation.x = Math.PI / 2;
}
{ // 2: Venus girando a cámara lenta: flecha casi quieta
  const g = beatBase(10, -22);
  bola(g, 1.7, 0xf2c53d, 0, 2.6, 0);
  caja(g, 2.6, 0.3, 0.3, 0xd2483d, 0, 4.7, 0);
  caja(g, 0.7, 0.7, 0.3, 0xd2483d, 1.5, 4.7, 0);
}
{ // 3: la órbita se completa: anillo con sol
  const g = beatBase(-11, -21);
  for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; bola(g, 0.14, 0xcfd8ff, Math.cos(a) * 1.9, 2.6 + Math.sin(a) * 0.5, Math.sin(a) * 0.8); }
  bola(g, 0.55, 0xffdf6b, 1.9, 2.6, 0);
  bola(g, 0.8, 0xf2c53d, 0, 2.6, 0);
}
{ // 4: cartel OESTE: el Sol sale al revés
  const g = beatBase(11, -14);
  const c = FND.prop('cartel', { texto: 'OESTE', semilla: 7 }); g.add(c);
  bola(g, 0.9, 0xffdf6b, 0, 5.2, -1);
}
{ // 5: calor para derretir plomo: una barra que se dobla
  const g = beatBase(-6, -25);
  caja(g, 3.0, 0.45, 0.45, 0x9aa4ae, -0.6, 2.2, 0, 0); 
  const doblada = caja(g, 1.4, 0.45, 0.45, 0x9aa4ae, 1.5, 1.7, 0); doblada.rotation.z = -0.7;
  bola(g, 0.5, 0xd2483d, -1.8, 3.4, 0); bola(g, 0.38, 0xf2a03d, -1.2, 3.9, 0.3);
}
{ // 6: el invernadero gigante: cúpula que atrapa el calor
  const g = beatBase(13, -25);
  const cup = bola(g, 2.0, 0xf2c53d, 0, 1.2, 0); cup.scale.y = 0.75;
  bola(g, 0.5, 0xd2483d, -0.8, 3.3, 0.3); bola(g, 0.4, 0xf2a03d, 0.4, 3.7, 0.2); bola(g, 0.5, 0xd2483d, 1.1, 3.2, 0.4);
}
{ // 7: la colisión antigua: dos rocas espaciales chocando
  const g = beatBase(-13, -15);
  const r1 = FND.prop('roca', { r: 1.2, semilla: 11 }); r1.position.set(-1.4, 3.0, 0); g.add(r1);
  const r2 = FND.prop('roca', { r: 0.9, semilla: 12 }); r2.position.set(1.4, 3.4, 0); g.add(r2);
  bola(g, 0.45, 0xfff2b0, 0, 3.2, 0.6); bola(g, 0.3, 0xf2a03d, 0.5, 2.8, 0.5); bola(g, 0.3, 0xf2a03d, -0.5, 3.7, 0.5);
}
{ // 8: el telescopio apunta a Venus una vez más
  const g = beatBase(6, -10);
  const tubo = cil(g, 0.45, 0.6, 3.0, 0x3d7bd9, 0, 2.4, 0, 12); tubo.rotation.z = 0.7;
  cil(g, 0.12, 0.12, 1.8, 0x8a6a44, -0.5, 0.9, 0, 8); cil(g, 0.12, 0.12, 1.8, 0x8a6a44, 0.5, 0.9, 0.4, 8);
  bola(g, 0.5, 0xf2c53d, 1.8, 4.6, -0.6);
}
// personaje chibi cabeza grande: pequeño explorador espacial
const CFG_P = { piel: '#8a5a34', iris: '#2e2a26', pelo: '#14100c', estiloPelo: 'gorra', ropa: '#f2a03d', vestido: '#3d7bd9', acento: '#ffffff', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'preocupada', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.2, 0, -10);
FND.sombra(scene, { x: -6.2, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 14, 20], p1: [15, 12, 14], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [6, 6, 2], p1: [4.5, 5, -2], l0: [-3, 5, -14], l1: [-3, 5, -14] },
  { p0: [12, 10, 6], p1: [10, 9, 2], l0: [2, 6, -25], l1: [2, 6, -25] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 5, -16], l1: [0, 5, -16] },
  { p0: [4, 5, -1], p1: [3, 4.4, -3], l0: [0, 5, -15], l1: [0, 5, -15] },
  { p0: [9, 7, 2], p1: [7, 6, -1], l0: [-1, 5, -14], l1: [-1, 5, -14] },
  { p0: [16, 12, 13], p1: [13, 10, 8], l0: [0, 7, -17], l1: [0, 7, -17] },
  { p0: [15, 12, 14], p1: [19, 14, 20], l0: [0, 7, -20], l1: [0, 7, -20] },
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
  hero.userData.venus.rotation.y = -t * 0.03;
  hero.userData.venus.position.y = 6.4 + Math.sin(t * 0.7) * 0.25;
  hero.userData.manR.rotation.z = -t * 0.05;
  const a = t * 0.9;
  hero.userData.solOrb.position.set(Math.cos(a) * 6.4, Math.sin(a) * 1.4, Math.sin(a) * 6.4 * 0.35);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
