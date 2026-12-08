// ================= CRIMEN REAL 60 · EL ROBO DEL MUSEO GARDNER =================
// Salón elegante de museo: los marcos dorados vacíos siguen colgados en la pared mientras una detective los examina con lupa y linterna.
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
const hemi = new THREE.HemisphereLight(0xfff4e0, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe9c4, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8a7a68', medio: '#d8c8a8', abajo: '#f7ead0', nubes: 5, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xa89880, ancho: 360, alto: 50, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x9a6a44, radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 83 });
  const p1 = FND.prop('ventana', {}); p1.position.set(-13, 0, -24); entorno.add(p1);
  const p2 = FND.prop('puerta', {}); p2.position.set(14, 0, -24); entorno.add(p2);
  const p3 = FND.prop('mesa', {}); p3.position.set(-12, 0, -13); entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(-10.5, 0, -11); p4.rotation.y = 0.6; entorno.add(p4);
  const p5 = FND.prop('libros', {}); p5.position.set(-12, 0, -13); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(12, 0, -12); entorno.add(p6);
  const p7 = FND.prop('cartel', { texto: 'MUSEO', semilla: 4 }); p7.position.set(16, 0, -20); p7.rotation.y = -0.4; entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xffe9c4, size: 0.4, centro: [0, 7, -14], dims: [36, 12, 22], vel: 0.18, opacidad: 0.45, semilla: 84 });
}
// ---------- prop del tema: la pared de marcos vacíos ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1.5, r: 8, op: 0.3 });
caja(hero, 17, 10.5, 0.7, 0xe8dcc4, 0, 5.25, 0);
caja(hero, 17.6, 0.7, 0.9, 0xc9a86a, 0, 10.6, 0);
caja(hero, 17.6, 0.7, 0.9, 0x8a4a3a, 0, 0.35, 0);
function marco(padre, w, h, x, y) {
  const g = new THREE.Group(); g.position.set(x, y, 0.45); padre.add(g);
  caja(g, w, 0.35, 0.3, 0xf2c53d, 0, h / 2, 0);
  caja(g, w, 0.35, 0.3, 0xf2c53d, 0, -h / 2, 0);
  caja(g, 0.35, h, 0.3, 0xf2c53d, -w / 2, 0, 0);
  caja(g, 0.35, h, 0.3, 0xf2c53d, w / 2, 0, 0);
  caja(g, w - 0.5, h - 0.5, 0.1, 0x4a4038, 0, 0, -0.05);
  return g;
}
const marcoCentral = marco(hero, 5.4, 6.4, 0, 5.4);
const marcoIzq = marco(hero, 3.4, 4.4, -5.6, 5.2);
const marcoDer = marco(hero, 3.4, 4.4, 5.6, 5.2);
const foco = bola(hero, 0.65, 0xfff2b0, -4, 5, 1.6); foco.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.5 });
hero.userData.marcos = [marcoCentral, marcoIzq, marcoDer]; hero.userData.foco = foco;
// elementos distintos por beat: puerta, gorra de policía, lienzo presente, marco cortado, lupa, cuerda, recompensa, marco con foco
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 0 · la puerta de servicio del museo
  const g = beatBase(-13, -22);
  const p = FND.prop('puerta', {}); p.scale.setScalar(1.3); g.add(p);
}
{ // 1 · la gorra de policía del disfraz
  const g = beatBase(-8.7, -25);
  bola(g, 0.95, 0x2e4a7a, 0, 1.5, 0).scale.y = 0.55;
  caja(g, 1.5, 0.18, 0.7, 0x1e324f, 0, 1.35, 0.6);
  bola(g, 0.22, 0xf2c53d, 0, 1.75, 0.55);
  cil(g, 0.16, 0.22, 1.1, 0x8a6a44, 0, 0.55, -0.6, 8);
}
{ // 2 · el lienzo de Rémbrandt todavía en su marco
  const g = beatBase(-4.4, -22);
  const m = marco(g, 2.2, 2.8, 0, 1.9);
  caja(m, 1.7, 2.3, 0.12, 0x7a5a8a, 0, 0, 0.02);
  bola(m, 0.4, 0xf0c8a0, 0, 0.5, 0.1);
}
{ // 3 · el marco con el lienzo cortado
  const g = beatBase(-0.1, -25);
  const m = marco(g, 2.2, 2.8, 0, 1.9);
  const l = caja(m, 1.6, 0.9, 0.1, 0xd8cfc0, 0, -0.7, 0.05); l.rotation.z = 0.25;
}
{ // 4 · la lupa de la detective
  const g = beatBase(4.2, -22);
  const aro = cil(g, 1.0, 1.0, 0.18, 0xc9a86a, 0, 1.9, 0, 20); aro.rotation.x = Math.PI / 2 - 0.4;
  const cr = cil(g, 0.82, 0.82, 0.1, 0xbfe0f2, 0, 1.9, 0, 20); cr.rotation.x = Math.PI / 2 - 0.4; cr.material = new THREE.MeshBasicMaterial({ color: 0xbfe0f2, transparent: true, opacity: 0.45 });
  const mg = cil(g, 0.14, 0.14, 1.3, 0x8a4a3a, 0.55, 0.85, 0.3, 8); mg.rotation.z = 0.6;
}
{ // 5 · la cuerda de terciopelo de la sala
  const g = beatBase(8.5, -25);
  cil(g, 0.09, 0.13, 1.5, 0xf2c53d, -1.3, 0.75, 0, 8);
  cil(g, 0.09, 0.13, 1.5, 0xf2c53d, 1.3, 0.75, 0, 8);
  const c = cil(g, 0.09, 0.09, 2.6, 0xb03a5a, 0, 1.35, 0, 8); c.rotation.z = Math.PI / 2; c.scale.y = 1;
  bola(g, 0.16, 0xf2c53d, -1.3, 1.55, 0); bola(g, 0.16, 0xf2c53d, 1.3, 1.55, 0);
}
{ // 6 · el cartel de la recompensa
  const g = beatBase(12.8, -22);
  const c = FND.prop('cartel', { texto: 'RECOMPENSA', semilla: 9 }); c.scale.setScalar(1.4); g.add(c);
  for (let i = 0; i < 3; i++) cil(g, 0.3, 0.3, 0.1, 0xf7d154, -0.7 + i * 0.7, 0.35, 0.9, 10);
}
{ // 7 · el marco vacío esperando, con una flor
  const g = beatBase(17.1, -25);
  const m = marco(g, 2.0, 2.6, 0, 1.8);
  const f = FND.prop('flor', { semilla: 7 }); f.position.set(0.8, 0, 0.7); g.add(f);
}
// personaje chibi cabeza grande: la detective con lupa
const CFG_P = { piel: '#e8b088', iris: '#26221e', pelo: '#3a2e28', estiloPelo: 'corto', ropa: '#5a6068', vestido: '#8a4a3a', acento: '#b03a5a', camisa: '#efe6d4' };
const CARAS_P = ['sorpresa', 'preocupada', 'normal', 'sorpresa', 'normal', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -10);
FND.sombra(scene, { x: -5.4, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 15], p1: [12, 9, 10], l0: [0, 5, -19], l1: [0, 5, -19] },
  { p0: [5, 4.6, 1], p1: [3.5, 4, -3], l0: [-3, 3, -12], l1: [-3, 3, -12] },
  { p0: [9, 7.5, 5], p1: [7, 6.5, 1], l0: [1, 5, -20], l1: [1, 5, -20] },
  { p0: [6, 6, 3], p1: [4.5, 5, -1], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [3, 3.6, -1], p1: [2, 3, -4], l0: [0, 3.5, -15], l1: [0, 3.5, -15] },
  { p0: [7.5, 5.5, 2], p1: [5.5, 4.8, -2], l0: [-1, 3, -13], l1: [-1, 3, -13] },
  { p0: [13, 10, 12], p1: [10, 8, 7], l0: [0, 5.5, -17], l1: [0, 5.5, -17] },
  { p0: [12, 9, 10], p1: [16, 11, 15], l0: [0, 5, -19], l1: [0, 5, -19] },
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
  hero.userData.marcos.forEach((m, i) => { m.rotation.z = Math.sin(t * 0.8 + i * 1.7) * 0.02; });
  hero.userData.foco.position.x = -5 + 10 * (0.5 + 0.5 * Math.sin(t * 0.55));
  hero.userData.foco.material.opacity = 0.35 + 0.2 * Math.sin(t * 2.2);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
