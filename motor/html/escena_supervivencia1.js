// ================= SUPERVIVENCIA1 · JULIANE KOEPCKE, LA CHICA QUE CAYÓ DEL CIELO Y CAMINÓ DÍAS POR LA SELVA =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe4c8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#3f8a5a', medio: '#a8d8a0', abajo: '#f2e8b8', nubes: 8, semilla: 75 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x3f7a3a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 75 });
  FND.suelo(scene, { color: 0x4e8f3a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 75 });
  const pr0 = FND.prop('arbol', { h: 7.0, semilla: 31 }); pr0.position.set(-21, 0, -27); entorno.add(pr0);
  const pr1 = FND.prop('arbol', { h: 5.8, semilla: 36 }); pr1.position.set(22, 0, -28); entorno.add(pr1);
  const pr2 = FND.prop('planta', { semilla: 12 }); pr2.position.set(6, 0, -7); entorno.add(pr2);
  const pr3 = FND.prop('planta', { semilla: 19 }); pr3.position.set(-8, 0, -13); entorno.add(pr3);
  const pr4 = FND.prop('roca', { r: 0.9, semilla: 7 }); pr4.position.set(14, 0, -10); entorno.add(pr4);
  const pr5 = FND.prop('hongo', { semilla: 4 }); pr5.position.set(-13, 0, -16); entorno.add(pr5);
  FND.pasto(entorno, { n: 150, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 79 });
  FND.floresCampo(entorno, { n: 34, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 84 });
  FND.particulas(scene, { n: 48, color: 0xd8f2b0, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.4, opacidad: 0.5, semilla: 75 });
  FND.marcoFrente(scene, { tema: 'hojas', semilla: 6 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(5, 0, -15); scene.add(tema);
{
  const fus = cil(tema, 1.5, 1.5, 7.5, 0xd9dee2, 0, 2.6, 0, 14); fus.rotation.z = Math.PI / 2 - 0.18;
  const ala = caja(tema, 4.4, 0.25, 2.2, 0xb9c2cc, -0.5, 1.4, 1.8); ala.rotation.set(0.3, 0.4, 0.5);
  caja(tema, 1.8, 1.6, 0.25, 0x3d7bd9, -3.4, 3.4, 0);
  for (let i = 0; i < 4; i++) bola(tema, 0.32, 0x39404d, -2.2 + i * 1.4, 3.1, 1.52);
  const arroyo = caja(tema, 16, 0.12, 2.4, 0x3d9bd9, -2, 0.1, 6.5); tema.userData.arroyo = arroyo;
}
FND.sombra(scene, { x: 5, z: -15, r: 4.4, op: 0.35 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#8a5a2a', estiloPelo: 'largo', ropa: '#2aa198', acento: '#ffd83d', vestido: '#f2a03d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'preocupada', 'normal', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -4.8, 0, -8.6);
FND.sombra(scene, { x: -4.8, z: -8.6, r: 1.9, op: 0.4 });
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

  tema.userData.arroyo.position.x = -2 + Math.sin(t * 1.2) * 0.15;
  if (b === 2) tema.rotation.z = Math.sin(t * 6) * 0.02;
  pers.position.x = -4.8 + ((b >= 4 && b <= 6) ? suave(clamp01((t - STARTS[4]) / Math.max(1, STARTS[7] - STARTS[4]))) * 5.5 : 0);

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
