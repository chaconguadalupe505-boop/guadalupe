// ================= AVIONES1 · EL ANTONOV AN-225, EL AVIÓN MÁS GRANDE QUE HA EXISTIDO =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe2f2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#3f8ad9', medio: '#a8d4f2', abajo: '#ffe9c2', nubes: 11, semilla: 119 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x9ab2c4, ancho: 360, alto: 56, y: 15, z: -125, semilla: 119 });
  FND.suelo(scene, { color: 0x9aa0a3, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 119 });
  const pr0 = FND.prop('cartel', { texto: 'PISTA 1', semilla: 24 }); pr0.position.set(13, 0, -19); entorno.add(pr0);
  const pr1 = FND.prop('caja', { semilla: 29 }); pr1.position.set(-13, 0, -9); entorno.add(pr1);
  const pr2 = FND.prop('caja', { semilla: 33 }); pr2.position.set(15, 0, -10); entorno.add(pr2);
  const pr3 = FND.prop('farol', { h: 4.8 }); pr3.position.set(-11, 0, -17); entorno.add(pr3);
  const pr4 = FND.prop('cerca', { semilla: 27 }); pr4.position.set(18, 0, -22); entorno.add(pr4);
  const pr5 = FND.prop('ventana', { semilla: 31 }); pr5.position.set(-19, 0, -25); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 30, color: 0xffffff, size: 0.4, centro: [0, 8, -14], dims: [40, 13, 22], vel: 0.45, opacidad: 0.5, semilla: 119 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2, 1.2, -14); scene.add(tema);
{
  const fus = cil(tema, 1.6, 1.3, 11, 0xeef2f5, 0, 3.2, 0, 16); fus.rotation.z = Math.PI / 2;
  bola(tema, 1.55, 0xeef2f5, 5.6, 3.2, 0);
  const nariz = bola(tema, 1.3, 0xd9dee2, 6.9, 3.7, 0); tema.userData.nariz = nariz;
  const ala = caja(tema, 3.0, 0.28, 13.5, 0xb9c2cc, -0.4, 3.9, 0); ala.rotation.x = 0.04;
  caja(tema, 2.2, 2.4, 0.3, 0x3d7bd9, -5.9, 5.2, 0);
  caja(tema, 0.3, 1.1, 4.2, 0x3d7bd9, -5.9, 4.2, 0);
  for (const ez of [-4.6, -2.6, -0.7, 0.7, 2.6, 4.6]) cil(tema, 0.55, 0.55, 1.3, 0x8a94a0, -0.4, 3.0, ez, 10);
  for (let i = 0; i < 6; i++) bola(tema, 0.3, 0x39404d, -2.5 + i * 1.1, 1.15, 1.15);
  for (let i = 0; i < 6; i++) bola(tema, 0.3, 0x39404d, -2.5 + i * 1.1, 1.15, -1.15);
  for (let i = 0; i < 5; i++) bola(tema, 0.26, 0x7ec3ee, 1.2 + i * 1.05, 3.8, 1.58);
}
FND.sombra(scene, { x: 2, z: -14, r: 5.2, op: 0.35 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'sombreroAncho', ropa: '#2c4a73', acento: '#f2a03d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'feliz', 'normal', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -6.0, 0, -7.4);
FND.sombra(scene, { x: -6.0, z: -7.4, r: 1.9, op: 0.4 });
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

  tema.position.y = 1.2 + ((b >= 6) ? suave(clamp01((t - STARTS[6]) / 4)) * 1.6 : 0) + Math.sin(t * 1.1) * 0.08;
  tema.rotation.z = (b >= 6) ? 0.05 : 0;
  tema.userData.nariz.position.y = 3.7 + ((b === 5) ? 0.55 : 0);
  tema.userData.nariz.rotation.z = (b === 5) ? -0.5 : 0;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
