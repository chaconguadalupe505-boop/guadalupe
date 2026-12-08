// ================= MENTE EN 20 SEGUNDOS · EL EFECTO PLACEBO =================
// Un consultorio amable: una pastilla blanca gigante sobre la mesa y un cerebro que se ilumina cuando cree que se curará, junto a una doctora chibi con bata.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdff2ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2fffc, 0x44605a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff4d6, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fc4bd', medio: '#d2f0ea', abajo: '#fff3d0', nubes: 8, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xa8ccc4, ancho: 360, alto: 52, y: 14, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0xd8cfc0, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 53 });
  const p1 = FND.prop('cartel', { texto: 'SALUD', semilla: 4 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('ventana', { }); p2.position.set(11, 2.8, -26); entorno.add(p2);
  const p3 = FND.prop('silla', { }); p3.position.set(-12, 0, -12); p3.rotation.y = 0.6; entorno.add(p3);
  const p4 = FND.prop('libros', { }); p4.position.set(14, 0, -16); entorno.add(p4);
  const p5 = FND.prop('planta', { semilla: 7 }); p5.position.set(16, 0, -9); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(-16, 0, -19); entorno.add(p6);
  const p7 = FND.prop('flor', { semilla: 2 }); p7.position.set(-17, 0, -6); entorno.add(p7);
  FND.particulas(scene, { n: 34, color: 0xcff7ec, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 54 });
}
// ---------- prop del tema: la pastilla gigante y el cerebro que se ilumina ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
caja(hero, 9, 0.45, 5, 0x8a6a44, 0, 2.1, 0);
caja(hero, 0.4, 2.1, 0.4, 0x6b4a2e, -4.1, 1.05, -2.1); caja(hero, 0.4, 2.1, 0.4, 0x6b4a2e, 4.1, 1.05, -2.1);
caja(hero, 0.4, 2.1, 0.4, 0x6b4a2e, -4.1, 1.05, 2.1); caja(hero, 0.4, 2.1, 0.4, 0x6b4a2e, 4.1, 1.05, 2.1);
const pastilla = new THREE.Group(); pastilla.position.set(-1.2, 3.6, 0); pastilla.rotation.z = 0.5; hero.add(pastilla);
const mitadA = cil(pastilla, 1.15, 1.15, 1.5, 0xffffff, 0, 0.75, 0, 20);
const puntaA = bola(pastilla, 1.15, 0xffffff, 0, 1.5, 0); puntaA.scale.y = 0.55;
const mitadB = cil(pastilla, 1.15, 1.15, 1.5, 0x57b8a2, 0, -0.75, 0, 20);
const puntaB = bola(pastilla, 1.15, 0x57b8a2, 0, -1.5, 0); puntaB.scale.y = 0.55;
const cerebroHero = new THREE.Group(); cerebroHero.position.set(3.4, 4.6, 0); hero.add(cerebroHero);
const cerMat = TOON(0xf2a0b5);
const cerHero = new THREE.Mesh(new THREE.SphereGeometry(1.6, 18, 14), cerMat); cerHero.scale.y = 0.85; cerebroHero.add(cerHero);
bola(cerebroHero, 0.95, 0xf7b8c8, -0.75, 0.3, 0.7); bola(cerebroHero, 0.95, 0xf7b8c8, 0.75, 0.3, 0.7);
bola(cerebroHero, 0.28, 0xfff2b0, -0.5, 0.5, 1.3); bola(cerebroHero, 0.28, 0xfff2b0, 0.5, 0.5, 1.3); bola(cerebroHero, 0.28, 0xfff2b0, 0, 0.9, 1.35);
cil(cerebroHero, 0.22, 0.3, 1.0, 0xd88aa0, 0, -1.2, 0, 8);
hero.userData.pastilla = pastilla; hero.userData.cerebro = cerebroHero; hero.userData.cerMat = cerMat;

// elementos distintos por beat: cada escena ilustra su frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: cabeza con dolor y la pastilla salvadora
  const g = beatBase(-8, -12);
  bola(g, 1.3, 0xf0b98a, 0, 2.8, 0);
  bola(g, 0.4, 0xd2483d, -0.9, 3.8, 0.4); bola(g, 0.3, 0xd2483d, 0.8, 4.0, 0.3);
  const p = cil(g, 0.55, 0.55, 1.1, 0xffffff, 1.8, 1.2, 0.6, 14); p.rotation.z = 1.1;
}
{ // 2: cartel PLACEBO
  const g = beatBase(9, -22);
  const c = FND.prop('cartel', { texto: 'PLACEBO', semilla: 6 }); g.add(c);
}
{ // 3: los dos grupos del estudio: dos filas de sillas
  const g = beatBase(-11, -20);
  const s1 = FND.prop('silla', { }); s1.position.set(-1.5, 0, 0); g.add(s1);
  const s2 = FND.prop('silla', { }); s2.position.set(1.5, 0, 0); g.add(s2);
  caja(g, 0.9, 0.9, 0.3, 0x57b8a2, -1.5, 3.2, -0.6); caja(g, 0.9, 0.9, 0.3, 0xd8cfc0, 1.5, 3.2, -0.6);
}
{ // 4: dos pastillas: la real y la de azúcar, casi iguales
  const g = beatBase(11, -14);
  const a = cil(g, 0.8, 0.8, 0.5, 0x57b8a2, -1.2, 1.6, 0, 16); a.rotation.x = 0.4;
  const b2 = cil(g, 0.8, 0.8, 0.5, 0xffffff, 1.2, 1.6, 0, 16); b2.rotation.x = 0.4;
  cil(g, 0.14, 0.2, 1.4, 0x8a6a44, -1.2, 0.7, 0, 8); cil(g, 0.14, 0.2, 1.4, 0x8a6a44, 1.2, 0.7, 0, 8);
}
{ // 5: el cerebro libera sus calmantes: destellos dorados
  const g = beatBase(-6, -24);
  const cer = bola(g, 1.4, 0xf2a0b5, 0, 2.6, 0); cer.scale.y = 0.85;
  bola(g, 0.3, 0xf2c53d, -1.6, 3.6, 0.4); bola(g, 0.3, 0xf2c53d, 1.6, 3.6, 0.4); bola(g, 0.3, 0xf2c53d, 0, 4.4, 0.2);
  bola(g, 0.22, 0xfff2b0, -1.0, 4.2, 0.6); bola(g, 0.22, 0xfff2b0, 1.0, 4.2, 0.6);
}
{ // 6: un corazón que se enciende: el cuerpo se recupera
  const g = beatBase(13, -24);
  bola(g, 0.85, 0xd2483d, -0.45, 2.9, 0); bola(g, 0.85, 0xd2483d, 0.45, 2.9, 0);
  const punta = caja(g, 1.15, 1.15, 0.9, 0xd2483d, 0, 2.15, 0); punta.rotation.z = Math.PI / 4;
  cil(g, 0.16, 0.22, 1.4, 0x8a6a44, 0, 0.7, 0, 8);
}
{ // 7: la balanza de la ciencia: medicina contra placebo
  const g = beatBase(-13, -14);
  cil(g, 0.14, 0.2, 3.0, 0x6b4a2e, 0, 1.5, 0, 8);
  caja(g, 4.2, 0.22, 0.4, 0x8a6a44, 0, 3.0, 0);
  caja(g, 1.3, 0.35, 1.0, 0x57b8a2, -1.9, 2.6, 0); caja(g, 1.3, 0.35, 1.0, 0xffffff, 1.9, 2.6, 0);
}
{ // 8: la pastilla de azúcar brilla una última vez
  const g = beatBase(6, -10);
  const p = cil(g, 0.9, 0.9, 0.55, 0xffffff, 0, 2.2, 0, 18); p.rotation.x = 0.5;
  bola(g, 0.28, 0xf2c53d, -1.5, 3.4, 0.3); bola(g, 0.28, 0xf2c53d, 1.5, 3.4, 0.3); bola(g, 0.28, 0xf2c53d, 0, 4.0, 0);
  cil(g, 0.16, 0.22, 1.6, 0x8a6a44, 0, 0.8, 0, 8);
}
// personaje chibi cabeza grande: la doctora
const CFG_P = { piel: '#c97e4e', iris: '#2e2a26', pelo: '#6b3a1e', estiloPelo: 'coleta', ropa: '#eef4f6', vestido: '#57b8a2', acento: '#d2483d', camisa: '#dff2ee' };
const CARAS_P = ['preocupada', 'feliz', 'normal', 'sorpresa', 'normal', 'feliz', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9);
FND.sombra(scene, { x: -5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 19], p1: [13, 10, 13], l0: [0, 6, -18], l1: [0, 6, -18] },
  { p0: [6, 5, 1], p1: [4, 4.4, -2], l0: [-2, 3, -12], l1: [-2, 3, -12] },
  { p0: [10, 8, 7], p1: [8, 7, 3], l0: [3, 5, -24], l1: [3, 5, -24] },
  { p0: [6, 7, 2], p1: [4.5, 6, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4.5, -2], p1: [2.5, 4, -4], l0: [1, 3.5, -13], l1: [1, 3.5, -13] },
  { p0: [8, 6, 2], p1: [6, 5.2, -1], l0: [-1, 3, -12], l1: [-1, 3, -12] },
  { p0: [15, 11, 12], p1: [12, 9, 7], l0: [0, 6, -15], l1: [0, 6, -15] },
  { p0: [13, 10, 13], p1: [17, 12, 19], l0: [0, 6, -18], l1: [0, 6, -18] },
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
  hero.userData.pastilla.rotation.y = Math.sin(t * 0.8) * 0.4;
  hero.userData.pastilla.position.y = 3.6 + Math.sin(t * 1.6) * 0.12;
  const pulso = 1 + Math.sin(t * 2.2) * 0.05;
  hero.userData.cerebro.scale.setScalar(pulso);
  hero.userData.cerMat.color.setHSL(0.96, 0.55, 0.72 + Math.sin(t * 2.2) * 0.1);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
