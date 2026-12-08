// ================= VENENOS EN 60 · LA AVISPA DE MAR =================
// Playa australiana con red de baño: una medusa hero casi transparente flota con tentáculos ondulantes mientras un guardavidas chibi vigila con su bandera y la botella de vinagre.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a6a7a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4fa8dd', medio: '#bfe6f2', abajo: '#ffe9c4', nubes: 9, semilla: 41 });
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
  m.position.set(x, y + PIE * s, z); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x3f7fa8, ancho: 360, alto: 52, y: 13, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0xe8d29a, manchas: ['#dcc488', '#f2e2ae', '#d0b878'], radio: 74, x: 0, z: -25, y: -0.02, rep: 7, semilla: 43 });
  const p1 = FND.prop('cartel', { texto: 'CUIDADO MEDUSAS', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.4 }); p2.position.set(14, 0, -20); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.1, semilla: 4 }); p3.position.set(17, 0, -9); entorno.add(p3);
  const p4 = FND.prop('planta', { semilla: 15 }); p4.position.set(-17, 0, -13); entorno.add(p4);
  const p5 = FND.prop('arbusto', { r: 2.0, semilla: 9 }); p5.position.set(19, 0, -26); entorno.add(p5);
  const p6 = FND.prop('banderines', { }); p6.position.set(-9, 0, -26); entorno.add(p6);
  const p7 = FND.prop('cerca', { }); p7.position.set(20, 0, -24); entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xffffff, size: 0.45, centro: [0, 8, -15], dims: [38, 14, 24], vel: 0.3, opacidad: 0.5, semilla: 44 });
}
// ---------- hero: la medusa avispa de mar ----------
const hero = new THREE.Group(); hero.position.set(0, 4.6, -17); scene.add(hero);
FND.sombra(scene, { x: 0, z: -17, r: 5.5, op: 0.3 });
const campana = bola(hero, 2.6, 0xbfe8f2, 0, 0.6, 0);
campana.material = new THREE.MeshToonMaterial({ color: 0xbfe8f2, gradientMap: gradMap, transparent: true, opacity: 0.55 });
campana.scale.set(1, 0.92, 1);
bola(hero, 1.1, 0xf2b8d0, 0, 1.1, 0).material = new THREE.MeshToonMaterial({ color: 0xf2b8d0, gradientMap: gradMap, transparent: true, opacity: 0.6 });
const tentaculos = [];
for (let i = 0; i < 10; i++) {
  const a = (i / 10) * Math.PI * 2;
  const tx = Math.cos(a) * 1.9, tz = Math.sin(a) * 1.9;
  const t1 = cil(hero, 0.09, 0.06, 3.4, 0xd8f2fa, tx, -2.2, tz, 6);
  const t2 = cil(hero, 0.06, 0.03, 2.6, 0xd8f2fa, tx, -5.0, tz, 6);
  tentaculos.push({ t1, t2, fase: i * 0.7, x: tx, z: tz });
}
for (let i = 0; i < 4; i++) {
  const brazo = cil(hero, 0.16, 0.1, 3.0, 0xf2c9a0, (i - 1.5) * 0.7, -1.8, 0, 6);
  brazo.rotation.x = 0.25; tentaculos.push({ t1: brazo, t2: null, fase: i * 1.1, x: 0, z: 0 });
}
hero.userData.tentaculos = tentaculos;
// puesto del guardavidas con bandera y botella de vinagre
const puesto = new THREE.Group(); puesto.position.set(-8.5, 0, -11); scene.add(puesto);
{
  caja(puesto, 3.4, 0.25, 2.0, 0xd2483d, 0, 2.2, 0);
  cil(puesto, 0.09, 0.09, 2.2, 0x8a6a44, -1.5, 1.1, -0.8, 8);
  cil(puesto, 0.09, 0.09, 2.2, 0x8a6a44, 1.5, 1.1, -0.8, 8);
  cil(puesto, 0.09, 0.09, 2.2, 0x8a6a44, -1.5, 1.1, 0.8, 8);
  cil(puesto, 0.09, 0.09, 2.2, 0x8a6a44, 1.5, 1.1, 0.8, 8);
  const bot = cil(puesto, 0.28, 0.32, 1.0, 0xf7f1de, 0.7, 2.85, 0, 10);
  cil(puesto, 0.16, 0.16, 0.3, 0x57b84a, 0.7, 3.5, 0, 8);
  caja(puesto, 0.5, 0.4, 0.05, 0x57b84a, 0.7, 2.85, 0.3);
  cil(puesto, 0.07, 0.07, 3.4, 0x8a6a44, -2.4, 1.7, 0, 8);
  const band = caja(puesto, 1.5, 0.95, 0.06, 0xf2c53d, -1.6, 3.0, 0); puesto.userData.bandera = band;
  FND.sombra(puesto, { x: 0, z: 0, r: 2.6, op: 0.35 });
}
// red de baño: fila de boyas rojas sobre el agua
const boyas = [];
for (let i = 0; i < 7; i++) {
  const b = bola(scene, 0.55, i % 2 ? 0xd2483d : 0xf7f1de, -15 + i * 5, 0.35, -30);
  boyas.push(b);
}
// elementos por beat: uno distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-6, -24); const c = FND.prop('cartel', { texto: 'AVISPA DE MAR', semilla: 3 }); g.add(c); }
{ const g = beatBase(7, -25); const cubo = caja(g, 2.2, 2.2, 2.2, 0xbfe8f2, 0, 1.6, 0); cubo.material = new THREE.MeshToonMaterial({ color: 0xbfe8f2, gradientMap: gradMap, transparent: true, opacity: 0.55 }); }
{ const g = beatBase(-11, -19); for (let i = 0; i < 4; i++) { const t = cil(g, 0.1, 0.05, 3.2, 0xd8f2fa, -0.9 + i * 0.6, 1.6, 0, 6); t.rotation.z = (i - 1.5) * 0.15; } bola(g, 0.8, 0xbfe8f2, 0, 3.4, 0); }
{ const g = beatBase(11, -18); caja(g, 1.3, 2.2, 0.5, 0x2e3a44, 0, 1.5, 0); caja(g, 2.4, 0.45, 0.45, 0x2e3a44, 0, 2.2, 0); caja(g, 0.45, 1.6, 0.45, 0x2e3a44, -0.45, 0.8, 0); caja(g, 0.45, 1.6, 0.45, 0x2e3a44, 0.45, 0.8, 0); }
{ const g = beatBase(-4, -27); cil(g, 0.55, 0.62, 2.0, 0xf7f1de, 0, 1.0, 0, 12); cil(g, 0.3, 0.3, 0.5, 0x57b84a, 0, 2.25, 0, 10); caja(g, 0.95, 0.8, 0.06, 0x57b84a, 0, 1.1, 0.6); }
{ const g = beatBase(4, -28); for (let i = 0; i < 4; i++) bola(g, 0.5, i % 2 ? 0xd2483d : 0xf7f1de, -1.8 + i * 1.2, 0.6, 0); }
{ const g = beatBase(-14, -25); bola(g, 1.0, 0xf7f1de, 0, 1.6, 0); bola(g, 0.5, 0x3d7bd9, 0, 1.6, 0.75); bola(g, 0.22, 0x1c1c22, 0, 1.6, 1.2); }
{ const g = beatBase(13, -24); const c = FND.prop('cartel', { texto: '¿NADARÍAS?', semilla: 8 }); g.add(c); }
// personaje chibi cabeza grande: el guardavidas
const CFG_P = { piel: '#c97e4e', iris: '#2e2a26', pelo: '#1c1c22', estiloPelo: 'gorra', ropa: '#d2483d', vestido: '#d2483d', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9.5);
FND.sombra(scene, { x: -5.6, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [13, 9, 6], p1: [10, 7.5, 1], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [5, 6, -4], p1: [3.5, 5.2, -7], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [8, 5, -2], p1: [6, 4.2, -5], l0: [-2, 3, -19], l1: [-2, 3, -19] },
  { p0: [10, 6.5, 2], p1: [8, 5.5, -2], l0: [4, 3, -18], l1: [4, 3, -18] },
  { p0: [4, 4.5, -3], p1: [2.5, 4, -6], l0: [-7, 2, -11], l1: [-7, 2, -11] },
  { p0: [12, 8, 8], p1: [9, 6.5, 3], l0: [0, 2, -26], l1: [0, 2, -26] },
  { p0: [6, 7, 0], p1: [4.5, 6, -3], l0: [0, 5, -17], l1: [0, 5, -17] },
  { p0: [10, 7.5, 1], p1: [13, 9, 6], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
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
  hero.position.y = 4.6 + Math.sin(t * 0.9) * 0.45;
  hero.position.x = Math.sin(t * 0.35) * 1.2;
  campana.scale.set(1 + Math.sin(t * 1.8) * 0.05, 0.92 + Math.sin(t * 1.8) * 0.04, 1 + Math.sin(t * 1.8) * 0.05);
  hero.userData.tentaculos.forEach((tn) => {
    tn.t1.rotation.z = Math.sin(t * 1.6 + tn.fase) * 0.22;
    tn.t1.rotation.x = Math.cos(t * 1.3 + tn.fase) * 0.15;
    if (tn.t2) { tn.t2.rotation.z = Math.sin(t * 1.6 + tn.fase + 0.6) * 0.3; tn.t2.position.x = tn.x + Math.sin(t * 1.6 + tn.fase) * 0.35; }
  });
  puesto.userData.bandera.rotation.y = Math.sin(t * 2.2) * 0.25;
  boyas.forEach((by, i) => { by.position.y = 0.35 + Math.sin(t * 1.4 + i * 0.8) * 0.15; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
