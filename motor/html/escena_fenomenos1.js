// ================= FENOMENOS1 · EL LAGO HILLIER, EL LAGO COMPLETAMENTE ROSA DE AUSTRALIA =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2d8e2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#cfeef2', abajo: '#ffe8d8', nubes: 9, semilla: 86 });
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
// ---------- entorno en 3 capas + ambiente vivo (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x3d8ab0, ancho: 360, alto: 56, y: 15, z: -125, semilla: 86 });
  FND.suelo(scene, { color: 0xe77fb1, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 86 });
  const pr0 = FND.prop('arbol', { h: 5.6, semilla: 41 }); pr0.position.set(-20, 0, -25); entorno.add(pr0);
  const pr1 = FND.prop('arbol', { h: 4.8, semilla: 47 }); pr1.position.set(20, 0, -26); entorno.add(pr1);
  const pr2 = FND.prop('arbusto', { semilla: 21 }); pr2.position.set(-15, 0, -14); entorno.add(pr2);
  const pr3 = FND.prop('arbusto', { semilla: 25 }); pr3.position.set(16, 0, -13); entorno.add(pr3);
  const pr4 = FND.prop('roca', { r: 0.8, semilla: 12 }); pr4.position.set(12, 0, -6); entorno.add(pr4);
  const pr5 = FND.prop('cartel', { texto: 'LAGO ROSA', semilla: 8 }); pr5.position.set(-12, 0, -19); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 40, color: 0xffffff, size: 0.45, centro: [0, 6, -14], dims: [38, 11, 22], vel: 0.35, opacidad: 0.55, semilla: 86 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2, 0, -13); scene.add(tema);
{
  const agua = new THREE.Mesh(new THREE.CircleGeometry(6.2, 28), TOON(0xf27bb0)); agua.rotation.x = -Math.PI / 2; agua.position.y = 0.16; tema.add(agua); tema.userData.agua = agua;
  const orilla = new THREE.Mesh(new THREE.RingGeometry(6.2, 7.1, 28), TOON(0xf7ead2)); orilla.rotation.x = -Math.PI / 2; orilla.position.y = 0.12; tema.add(orilla);
  for (const [sx, sz] of [[-4, 2], [3.5, -3], [5, 2.5], [-2, -4]]) bola(tema, 0.5, 0xffffff, sx, 0.35, sz);
  const flam = new THREE.Group(); flam.position.set(1.5, 0, 1.5); tema.add(flam); tema.userData.flam = flam;
  const fcuerpo = bola(flam, 0.85, 0xe86a9a, 0, 1.5, 0); fcuerpo.scale.set(1.25, 1, 0.9);
  const cuello = cil(flam, 0.16, 0.16, 1.5, 0xe86a9a, 0.85, 2.1, 0, 8); cuello.rotation.z = -0.5;
  bola(flam, 0.34, 0xf28ab5, 1.35, 2.7, 0);
  cil(flam, 0.07, 0.07, 1.5, 0xd95f8a, -0.3, 0.75, 0.2, 6);
  cil(flam, 0.07, 0.07, 1.5, 0xd95f8a, 0.35, 0.75, -0.2, 6);
}
FND.sombra(scene, { x: 2, z: -13, r: 4.2, op: 0.3 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#e8a878', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'trenzas', ropa: '#e86a9a', acento: '#ffffff', vestido: '#ffffff', camisa: '#fff3f8' };
const CARAS_P = ['sorpresa', 'feliz', 'sorpresa', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -7.8);
FND.sombra(scene, { x: -5.6, z: -7.8, r: 1.9, op: 0.4 });
// ---- camara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [14, 10, 8], p1: [11, 8.5, 3], l0: [3, 7, -28], l1: [3, 7, -28] },
  { p0: [-11, 7, 2], p1: [-8.5, 6, -2], l0: [1, 4, -13], l1: [1, 4, -13] },
  { p0: [5.5, 3.8, -3], p1: [4.6, 3.4, -5.5], l0: [1.5, 2.6, -12.5], l1: [1.5, 2.6, -12.5] },
  { p0: [-14, 6, 6], p1: [-11, 5.2, 2], l0: [0, 4.5, -14], l1: [0, 4.5, -14] },
  { p0: [18, 12, 13], p1: [14.5, 10, 8], l0: [0, 7.5, -15], l1: [0, 7.5, -15] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },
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
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = (b !== 3);

  tema.userData.agua.scale.setScalar(1 + Math.sin(t * 1.1) * 0.02);
  tema.userData.flam.position.y = Math.sin(t * 1.6) * 0.1;
  tema.userData.flam.rotation.y = Math.sin(t * 0.8) * 0.3;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
