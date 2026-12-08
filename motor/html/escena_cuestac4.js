// ================= ¿CUÁNTO CUESTA? · EL SELLO DE UN CENTAVO QUE VALE MILLONES =================
// Sala de subastas elegante: una lupa gigante examina el sello Magenta diminuto sobre su vitrina mientras un coleccionista con guantes blancos observa.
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
const luz = new THREE.DirectionalLight(0xffe9b0, 1.4); luz.position.set(10, 30, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#8fb6cf', medio: '#dcebf2', abajo: '#ffedc9', nubes: 7, semilla: 141 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xb0a58e, ancho: 360, alto: 50, y: 14, z: -125, semilla: 142 });
  FND.suelo(scene, { color: 0x9a7a54, radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 143 });
  // baldosas de dos tonos alternados bajo la vitrina: rompen el piso liso del plano general
  for (let bx = -3; bx <= 3; bx++) for (let bz = 0; bz < 4; bz++) {
    caja(entorno, 2.6, 0.06, 2.6, (bx + bz) % 2 ? 0x8a6844 : 0xb08c5e, 1.5 + bx * 2.65, 0.03, -8 - bz * 2.65);
  }
  // alfombra roja con borde dorado frente a la vitrina
  caja(entorno, 9.5, 0.07, 4.6, 0x7a2e35, 1.5, 0.05, -10.5);
  caja(entorno, 8.3, 0.09, 3.4, 0x93383f, 1.5, 0.06, -10.5);
  caja(entorno, 9.5, 0.08, 0.35, 0xd9b45b, 1.5, 0.06, -8.35);
  caja(entorno, 9.5, 0.08, 0.35, 0xd9b45b, 1.5, 0.06, -12.65);
  const p1 = FND.prop('cartel', { texto: 'SUBASTA', semilla: 8 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.25; entorno.add(p1);
  const p2 = FND.prop('mesa', { }); p2.position.set(12, 0, -20); entorno.add(p2);
  const p3 = FND.prop('silla', { }); p3.position.set(10.4, 0, -18); p3.rotation.y = 0.7; entorno.add(p3);
  const p4 = FND.prop('libros', { }); p4.position.set(-15, 0, -13); entorno.add(p4);
  const p5 = FND.prop('ventana', { }); p5.position.set(17, 0, -24); p5.rotation.y = -0.4; entorno.add(p5);
  const p6 = FND.prop('banderines', { }); p6.position.set(0, 6.5, -26); entorno.add(p6);
  const p7 = FND.prop('farol', { h: 4.4 }); p7.position.set(-19, 0, -19); entorno.add(p7);
  const p8 = FND.prop('mesa', { }); p8.position.set(-9, 0, -28); p8.rotation.y = 0.5; entorno.add(p8);
  const p9 = FND.prop('planta', { }); p9.position.set(8, 0, -9); entorno.add(p9);
  const p10 = FND.prop('planta', { }); p10.position.set(-18, 0, -27); entorno.add(p10);
  const p11 = FND.prop('libros', { }); p11.position.set(15.5, 0, -15); p11.rotation.y = -0.4; entorno.add(p11);
  const p12 = FND.prop('ventana', { }); p12.position.set(-21, 0, -31); p12.rotation.y = 0.45; entorno.add(p12);
  const p13 = FND.prop('farol', { h: 5 }); p13.position.set(20, 0, -29); entorno.add(p13);
  const p14 = FND.prop('cartel', { texto: 'MAGENTA 1856', semilla: 11 }); p14.position.set(11, 0, -30); p14.rotation.y = 0.3; entorno.add(p14);
  const p15 = FND.prop('silla', { }); p15.position.set(-11.5, 0, -27); p15.rotation.y = -0.6; entorno.add(p15);
  FND.particulas(scene, { n: 60, color: 0xffe9a8, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.55, semilla: 144 });
}
// ---------- hero: vitrina con el sello y la lupa gigante ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7, op: 0.35 });
caja(hero, 5.4, 2.6, 3.6, 0x5a3d26, 0, 1.3, 0);
caja(hero, 6.0, 0.35, 4.2, 0xd9b45b, 0, 2.75, 0);
const cristal = caja(hero, 4.6, 2.6, 3.0, 0xcfe8f2, 0, 4.2, 0); cristal.material.transparent = true; cristal.material.opacity = 0.28;
caja(hero, 1.7, 0.18, 1.3, 0xf7f1de, 0, 3.05, 0);
const selloHero = caja(hero, 1.45, 0.14, 1.05, 0xd23b3b, 0, 3.2, 0);
cil(hero, 0.28, 0.28, 0.5, 0x3d7bd9, -0.3, 3.45, 0, 10);
const lupa = new THREE.Group(); lupa.position.set(2.6, 6.4, 0.6); lupa.rotation.z = -0.5; hero.add(lupa);
const aro = cil(lupa, 2.3, 2.3, 0.22, 0xd9b45b, 0, 0, 0, 28); aro.rotation.x = Math.PI / 2;
const vidrio = cil(lupa, 2.05, 2.05, 0.08, 0xdff2fa, 0, 0, 0, 28); vidrio.rotation.x = Math.PI / 2; vidrio.material.transparent = true; vidrio.material.opacity = 0.3;
const mango = caja(lupa, 0.45, 2.6, 0.45, 0x5a3d26, 1.9, -2.2, 0); mango.rotation.z = 0.7;
hero.userData.lupa = lupa; hero.userData.sello = selloHero;
// elementos por beat: un objeto distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-13, -10); caja(g, 1.5, 0.16, 1.1, 0xf7f1de, 0, 1.0, 0); caja(g, 1.25, 0.14, 0.88, 0xd23b3b, 0, 1.12, 0); cil(g, 0.1, 0.14, 1.0, 0x8a6a44, 0, 0.5, 0, 8); }
{ const g = beatBase(-8.5, -22); caja(g, 2.2, 0.5, 0.8, 0x8a4a3a, 0, 0.5, 0); cil(g, 0.07, 0.07, 2.2, 0x5a3d26, 0, 1.5, 0, 8); caja(g, 1.1, 1.3, 0.08, 0xf7f1de, 0.35, 1.6, 0); }
{ const g = beatBase(9, -24); caja(g, 2.6, 1.1, 1.4, 0x3a3f4a, 0, 0.55, 0); cil(g, 0.45, 0.45, 0.5, 0xd9b45b, -0.7, 1.35, 0, 14); caja(g, 1.3, 0.1, 0.9, 0xd23b3b, 0.7, 1.2, 0); }
{ const g = beatBase(14, -11); caja(g, 1.9, 0.5, 1.3, 0xe8dcc0, 0, 0.9, 0, 0.2); caja(g, 1.9, 0.5, 1.3, 0xd8cba8, 0, 1.4, 0, -0.15); caja(g, 1.9, 0.5, 1.3, 0xf0e6cc, 0, 1.9, 0, 0.1); }
{ const g = beatBase(-16, -20); caja(g, 2.0, 0.12, 1.4, 0xf7f1de, 0, 1.1, 0); const pluma = cil(g, 0.05, 0.16, 1.6, 0x3d7bd9, 0.4, 1.6, 0, 8); pluma.rotation.z = -0.7; }
{ const g = beatBase(16, -21); const lam = bola(g, 0.7, 0xffe9a8, 0, 2.2, 0); lam.scale.y = 0.9; cil(g, 0.08, 0.08, 1.6, 0x3a3f4a, 0, 0.8, 0, 8); caja(g, 1.2, 0.12, 0.9, 0xd23b3b, 0, 0.35, 0); }
{ const g = beatBase(-10, -25); const mazo = cil(g, 0.32, 0.32, 1.0, 0x5a3d26, 0, 1.5, 0, 12); mazo.rotation.z = Math.PI / 2; const mango2 = cil(g, 0.09, 0.09, 1.7, 0x8a6a44, 0.5, 0.9, 0, 8); mango2.rotation.z = 0.5; caja(g, 1.8, 0.25, 1.8, 0xd9b45b, 0, 0.13, 0); }
{ const g = beatBase(11, -14); caja(g, 2.2, 1.4, 1.5, 0xd9b45b, 0, 0.7, 0); caja(g, 2.4, 0.3, 1.7, 0xb8923e, 0, 1.55, 0); bola(g, 0.5, 0xffe9a8, 0, 2.2, 0); }
// personaje chibi cabeza grande: coleccionista elegante con camisa clara
const CFG_P = { piel: '#f0c8a0', iris: '#3a2e22', pelo: '#6a6a72', estiloPelo: 'corto', ropa: '#3a3f4a', vestido: '#7a2e35', acento: '#d9b45b', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'feliz', 'preocupada', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9.5);
FND.sombra(scene, { x: -5.4, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [11, 9, 7], p1: [8.5, 7.5, 3], l0: [1.5, 5, -17], l1: [1.5, 5, -17] },
  { p0: [5, 4.5, 0], p1: [3.5, 4, -3], l0: [1, 3.5, -16], l1: [1, 3.5, -16] },
  { p0: [12, 8, 5], p1: [10, 7, 1], l0: [-6, 3, -22], l1: [-6, 3, -22] },
  { p0: [-8, 6, 2], p1: [-10, 5, -2], l0: [8, 3, -18], l1: [8, 3, -18] },
  { p0: [4, 3.6, -3], p1: [2.5, 3.2, -5], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [9, 7, 3], p1: [7, 6, -1], l0: [-2, 4, -13], l1: [-2, 4, -13] },
  { p0: [15, 11, 13], p1: [12, 9, 8], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [8.5, 7.5, 3], p1: [11, 9, 7], l0: [1.5, 5, -17], l1: [1.5, 5, -17] },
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
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  hero.userData.lupa.position.x = 2.6 + Math.sin(t * 0.9) * 0.9;
  hero.userData.lupa.position.y = 6.4 + Math.sin(t * 1.3) * 0.35;
  hero.userData.lupa.rotation.z = -0.5 + Math.sin(t * 0.7) * 0.12;
  hero.userData.sello.rotation.y = Math.sin(t * 0.6) * 0.15;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
