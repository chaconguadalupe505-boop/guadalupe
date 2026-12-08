// ================= GIGANTES EN 60 · LA BALLENA AZUL =================
// Océano profundo azul: una ballena azul hero inmensa nada serena entre peces pequeños y rayos de sol, con un buzo chibi diminuto a su lado para comparar tamaños.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2a6a94, 55, 230);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xbfe8ff, 0x1c3a54, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xeaf6ff, 1.5); luz.position.set(8, 30, 10); scene.add(luz);
FND.cielo(scene, { arriba: '#1c5a8a', medio: '#2e7ab8', abajo: '#7fc4dd', nubes: 5, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x1c4a6e, ancho: 360, alto: 60, y: 16, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x2f6076, manchas: ['#26505f', '#3a7086', '#1f4456'], radio: 76, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const p1 = FND.prop('roca', { r: 1.8, color: 0x3a5a6a, semilla: 4 }); p1.position.set(-16, 0, -14); entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.2, color: 0x46687a, semilla: 9 }); p2.position.set(17, 0, -20); entorno.add(p2);
  const p3 = FND.prop('planta', { semilla: 18 }); p3.position.set(-10, 0, -24); p3.scale.setScalar(1.8); entorno.add(p3);
  const p4 = FND.prop('planta', { semilla: 27 }); p4.position.set(12, 0, -26); p4.scale.setScalar(2.1); entorno.add(p4);
  const p5 = FND.prop('arbusto', { r: 2.4, color: 0xe86a7a, semilla: 12 }); p5.position.set(-19, 0, -26); entorno.add(p5);
  const p6 = FND.prop('arbusto', { r: 1.9, color: 0xf2a03d, semilla: 15 }); p6.position.set(20, 0, -12); entorno.add(p6);
  const p7 = FND.prop('hongo', { semilla: 8 }); p7.position.set(8, 0, -11); p7.scale.setScalar(1.6); entorno.add(p7);
  // detalle del fondo marino en primer plano: corales, conchas y estrella de mar
  const cor1 = FND.prop('arbusto', { r: 1.4, color: 0xe86a7a, semilla: 31 }); cor1.position.set(-3.5, 0, -9.5); entorno.add(cor1);
  const cor2 = FND.prop('arbusto', { r: 1.1, color: 0xf2a03d, semilla: 32 }); cor2.position.set(4.5, 0, -12); entorno.add(cor2);
  const cor3 = FND.prop('arbusto', { r: 1.2, color: 0xb45ae0, semilla: 33 }); cor3.position.set(0.5, 0, -14.5); entorno.add(cor3);
  for (const [sx, sz, sc] of [[-1.5, -10.5, 0xf7f1de], [2.5, -9, 0xf2a0b8], [6, -14, 0xf7f1de], [-5.5, -13, 0xf2c53d]]) {
    const con = bola(entorno, 0.42, sc, sx, 0.12, sz); con.scale.y = 0.45;
  }
  const est = new THREE.Group(); est.position.set(2.5, 0.1, -11); est.rotation.y = 0.5; entorno.add(est);
  for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; const br = caja(est, 0.9, 0.16, 0.32, 0xf27a1d, Math.cos(a) * 0.5, 0, Math.sin(a) * 0.5); br.rotation.y = -a; }
  bola(est, 0.3, 0xf27a1d, 0, 0.05, 0).scale.y = 0.5;
  const rocaF = FND.prop('roca', { r: 0.9, color: 0x46687a, semilla: 41 }); rocaF.position.set(-6.5, 0, -11); entorno.add(rocaF);
  FND.particulas(scene, { n: 60, color: 0xbfe8ff, size: 0.5, centro: [0, 10, -17], dims: [40, 18, 26], vel: 0.45, opacidad: 0.55, semilla: 84 });
}
// rayos de sol que bajan por el agua
const rayos = new THREE.Group(); scene.add(rayos);
for (let i = 0; i < 4; i++) {
  const r = caja(rayos, 1.6, 30, 0.3, 0xbfe8ff, -12 + i * 8, 16, -30 - i * 3);
  r.material = new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.13 });
  r.rotation.z = 0.28;
}
// ---------- hero: la ballena azul gigante ----------
const hero = new THREE.Group(); hero.position.set(0, 7.5, -19); scene.add(hero);
FND.sombra(scene, { x: 0, z: -19, r: 11, op: 0.35 });
{
  const cuerpo = bola(hero, 3.1, 0x4a86b8, 0, 0, 0); cuerpo.scale.set(2.9, 1, 1);
  const panza = bola(hero, 2.9, 0xbcd8ea, 0.4, -0.85, 0); panza.scale.set(2.7, 0.75, 0.9);
  const cabeza = bola(hero, 2.6, 0x4a86b8, 7.6, 0.1, 0); cabeza.scale.set(1.25, 0.9, 1.05);
  bola(hero, 0.32, 0x1c1c22, 8.6, 0.6, 2.35);
  bola(hero, 0.32, 0x1c1c22, 8.6, 0.6, -2.35);
  const aletaI = caja(hero, 2.6, 0.22, 1.1, 0x3a76a8, 3.4, -1.6, 3.1); aletaI.rotation.x = 0.5; aletaI.rotation.z = -0.25;
  const aletaD = caja(hero, 2.6, 0.22, 1.1, 0x3a76a8, 3.4, -1.6, -3.1); aletaD.rotation.x = -0.5; aletaD.rotation.z = -0.25;
  caja(hero, 1.4, 0.9, 0.25, 0x3a76a8, -7.6, 1.6, 0);
}
const cola = new THREE.Group(); cola.position.set(-8.6, 0, 0); hero.add(cola);
{
  const ped = caja(cola, 2.2, 0.7, 0.9, 0x4a86b8, -0.8, 0, 0);
  const l1 = caja(cola, 2.6, 0.2, 1.6, 0x3a76a8, -2.6, 0.3, 1.2); l1.rotation.y = 0.5;
  const l2 = caja(cola, 2.6, 0.2, 1.6, 0x3a76a8, -2.6, 0.3, -1.2); l2.rotation.y = -0.5;
}
hero.userData.cola = cola;
// chorro de burbujas de la ballena
const burbujas = [];
for (let i = 0; i < 6; i++) {
  const bu = bola(scene, 0.22 + (i % 3) * 0.1, 0xd8f2fa, 8.5, 10 + i * 1.1, -19 + (i % 2) * 0.8);
  bu.material = new THREE.MeshBasicMaterial({ color: 0xd8f2fa, transparent: true, opacity: 0.6 });
  burbujas.push(bu);
}
// banco de peces pequeños que acompaña a la ballena
const peces = new THREE.Group(); scene.add(peces);
const pecesLista = [];
for (let i = 0; i < 9; i++) {
  const pez = new THREE.Group();
  const c = bola(pez, 0.42, i % 2 ? 0xf2a03d : 0xf2c53d, 0, 0, 0); c.scale.set(1.5, 0.8, 0.6);
  const col = caja(pez, 0.4, 0.5, 0.08, 0xe8890c, -0.65, 0, 0); col.rotation.z = 0.4;
  bola(pez, 0.08, 0x1c1c22, 0.4, 0.1, 0.22);
  peces.add(pez);
  pecesLista.push({ pez, fase: i * 0.9, radio: 6 + (i % 3) * 2.2, alt: 5.5 + (i % 4) });
}
// elementos por beat: uno distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); beatGrupos.push(g); return g; }
{ const g = beatBase(-9, 3.5, -13); const cu = bola(g, 0.9, 0x57b84a, 0, 0, 0); cu.scale.set(1.6, 0.9, 0.8); cil(g, 0.22, 0.28, 1.6, 0x57b84a, 1.6, 0.7, 0, 8); caja(g, 1.8, 0.5, 0.5, 0x4e9e42, -1.6, 0.2, 0); bola(g, 0.14, 0x1c1c22, 1.9, 0.5, 0.3); }
{ const g = beatBase(9, 3, -12); caja(g, 3.6, 1.5, 1.4, 0x3d7bd9, 0, 0.8, 0); caja(g, 3.2, 0.7, 1.3, 0xbfe8f2, 0, 1.9, 0); for (let i = 0; i < 3; i++) { const ru = cil(g, 0.42, 0.42, 0.25, 0x2e2a26, -1.2 + i * 1.2, 0.1, 0.75, 12); ru.rotation.x = Math.PI / 2; } }
{ const g = beatBase(-8, 8, -12); const c1 = bola(g, 0.85, 0xd2483d, -0.45, 0.35, 0); const c2 = bola(g, 0.85, 0xd2483d, 0.45, 0.35, 0); const punta = cil(g, 0.05, 0.75, 1.3, 0xd2483d, 0, -0.55, 0, 4); punta.rotation.x = Math.PI; }
{ const g = beatBase(8, 8.5, -13); const cu = bola(g, 1.0, 0x9a938a, 0, 0, 0); cu.scale.set(1.15, 0.95, 0.9); bola(g, 0.62, 0x9a938a, 1.15, 0.25, 0.5); bola(g, 0.62, 0x9a938a, 1.15, 0.25, -0.5); const tr = cil(g, 0.16, 0.24, 1.3, 0x8a8478, 1.7, -0.5, 0, 8); tr.rotation.z = 1.1; }
{ const g = beatBase(-10, 9, -16); for (let i = 0; i < 3; i++) { bola(g, 0.55 - i * 0.13, 0x7fc4dd, i * 1.5, Math.sin(i * 1.2) * 0.5, 0); } bola(g, 0.2, 0x7fc4dd, 4.2, 0.4, 0); }
{ const g = beatBase(8, 6, -15); for (let i = 0; i < 8; i++) { const k = bola(g, 0.34, 0xf2a0b8, (i % 4 - 1.5) * 1.0, Math.floor(i / 4) * 0.9, (i % 3 - 1) * 0.7); } }
{ const g = beatBase(-6, 5, -10); bola(g, 2.0, 0x4a86b8, 1.2, 0, 0).scale.set(1.4, 0.8, 0.8); bola(g, 0.16, 0xf2a03d, -2.6, 0.4, 0); }
{ const g = beatBase(6, 9.5, -11); bola(g, 1.15, 0xf7f1de, 0, 0, 0); bola(g, 0.62, 0x3a76a8, 0, 0, 0.8); bola(g, 0.3, 0x1c1c22, 0, 0, 1.3); bola(g, 0.1, 0xffffff, 0.18, 0.2, 1.45); }
// personaje chibi cabeza grande: el buzo diminuto junto a la ballena
const CFG_P = { piel: '#a86a3a', iris: '#1c2a3a', pelo: '#1c1c22', estiloPelo: 'gorra', gorra: '#f2a03d', ropa: '#2c4a6e', chaleco: '#f2a03d', camisa: '#3d7bd9', acento: '#f2c53d', vestido: false, gafas: true };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.5, 4.5, -13, 0.55);
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 12], p1: [13, 10, 6], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [7, 8, -2], p1: [5, 7, -5], l0: [2, 7, -19], l1: [2, 7, -19] },
  { p0: [11, 10, 4], p1: [9, 8.5, 0], l0: [5, 7.5, -19], l1: [5, 7.5, -19] },
  { p0: [6, 6.5, -4], p1: [4, 5.5, -7], l0: [6, 5, -14], l1: [6, 5, -14] },
  { p0: [13, 9, 8], p1: [10, 8, 4], l0: [-2, 8, -20], l1: [-2, 8, -20] },
  { p0: [8, 7, 0], p1: [6, 6, -3], l0: [0, 5.8, -18], l1: [0, 5.8, -18] },
  { p0: [15, 11, 10], p1: [12, 9.5, 5], l0: [0, 7.5, -19], l1: [0, 7.5, -19] },
  { p0: [13, 10, 6], p1: [17, 12, 12], l0: [0, 7, -19], l1: [0, 7, -19] },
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
  animarChar(pers, TEX_P, t, b, 4.5 + PIE * 0.55);
  pers.position.x = 6.5 + Math.sin(t * 0.4) * 0.5;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { const s = 0.7 + 0.3 * kBeat; g.scale.setScalar(s); }
  });
  hero.position.y = 7.5 + Math.sin(t * 0.55) * 0.6;
  hero.position.x = Math.sin(t * 0.22) * 1.4;
  hero.rotation.y = Math.sin(t * 0.22 + 0.4) * 0.1;
  hero.userData.cola.rotation.y = Math.sin(t * 1.5) * 0.35;
  pecesLista.forEach((p) => {
    const a = t * 0.5 + p.fase;
    p.pez.position.set(Math.cos(a) * p.radio, p.alt + Math.sin(t * 1.6 + p.fase) * 0.4, -19 + Math.sin(a) * 4.5);
    p.pez.rotation.y = -a;
  });
  burbujas.forEach((bu, i) => { bu.position.y = 10 + ((t * 0.9 + i * 1.7) % 7); bu.position.x = 8.5 + Math.sin(t * 2 + i) * 0.3; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
