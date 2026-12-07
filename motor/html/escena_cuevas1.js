// ================= CUEVAS EN 60 · SON DOONG, LA CUEVA CON SELVA Y RÍO =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x9ab09a, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xd8ecc8, 0x3a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffeeb0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4a7a5c', medio: '#8ab894', abajo: '#e8ddb0', nubes: 7, semilla: 29 });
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
const mundo = new THREE.Group(); scene.add(mundo);
{

  FND.capaLejana(scene, { tema: 'montanas', color: 0x4a6a52, ancho: 360, alto: 58, y: 16, z: -126, semilla: 33 });
  FND.suelo(scene, { color: 0x6a7a58, manchas: ['#5c6c4c', '#78866a', '#4e5e42'], radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 21 });
  const rocaU1 = FND.prop('roca', { r: 2, color: 0x7a7d75, semilla: 5 }); rocaU1.position.set(-16, 0, -12); mundo.add(rocaU1);
  const rocaU2 = FND.prop('roca', { r: 1.4, color: 0x8a8d85, semilla: 11 }); rocaU2.position.set(17, 0, -14); mundo.add(rocaU2);
  const plantaU = FND.prop('planta', { semilla: 17, hojas: 0x2e7d4f }); plantaU.position.set(-8, 0, -9); mundo.add(plantaU);
  const farolU = FND.prop('farol', { h: 4.2, luz: 0xffc46b }); farolU.position.set(10.5, 0, -10); mundo.add(farolU);
  FND.pasto(mundo, { n: 120, cx: 0, cz: -16, rx: 28, rz: 14, evitar: { x: 0, z: -14, r: 7 }, semilla: 44, colores: [0x4e7d3a, 0x5da244, 0x3f7030] });
  FND.particulas(scene, { n: 48, color: 0xb0ffd8, size: 0.5, centro: [0, 7, -14], dims: [36, 12, 22], vel: 0.35, opacidad: 0.5, semilla: 66 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -17); scene.add(tema);
FND.sombra(tema, { x: 0, z: 2, r: 9, op: 0.4 });
{
  const fondo = caja(tema, 24, 15, 1.5, 0x2e3430, 0, 7.5, -3.5);
  const lado1 = caja(tema, 5.5, 13, 6, 0x5c6058, -9.5, 6.5, 0); lado1.rotation.z = 0.1;
  const lado2 = caja(tema, 5.5, 13, 6, 0x64685e, 9.5, 6.5, 0); lado2.rotation.z = -0.1;
  const techo = caja(tema, 25, 4, 6.5, 0x52564e, 0, 14.2, 0); techo.rotation.z = 0.02;
  for (const [sx, sh] of [[-6.5, 5.5], [-3.4, 7.5], [4.2, 6.4], [7, 4.6]]) {
    const est = cil(tema, 0.08, 0.85, sh, 0xb8bcae, sx, sh / 2, 1.2, 10);
  }
  for (const [sx2, sh2] of [[-5, 3.4], [5.6, 2.8]]) {
    const est2 = cil(tema, 0.8, 0.08, sh2, 0xa8aca0, sx2, 14 - sh2 / 2 - 1.8, 1.2, 10);
  }
}
const rio = caja(tema, 20, 0.35, 3.4, 0x3d9ec9, 0, 0.2, 5.4);
rio.material = TOON(0x3d9ec9, { transparent: true, opacity: 0.9 });
const arbolU = FND.prop('arbol', { h: 6.2, semilla: 26 }); arbolU.position.set(-4.5, 0, -15.5); scene.add(arbolU);
const haz = new THREE.Mesh(new THREE.PlaneGeometry(7, 17), new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.22, side: THREE.DoubleSide, depthWrite: false }));
haz.position.set(2.5, 8.5, -14); haz.rotation.z = 0.35; scene.add(haz);
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#a86a3c', iris: '#1c2a1c', pelo: '#0f0f12', estiloPelo: 'corto', ropa: '#f2a03d', vestido: '#f2a03d', acento: '#3d7bd9', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'feliz', 'feliz', 'normal', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.6, 0, -7);
FND.sombra(scene, { x: 6.6, z: -7, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [17.6, 13.8, 18], p1: [13.6, 11.8, 12], l0: [-2.4, 7.4, -20], l1: [-2.4, 7.4, -20] },
  { p0: [5.6, 6.3, 1], p1: [4.1, 5.6, -2], l0: [-4.0, 2.8, -10.6], l1: [-4.0, 2.8, -10.6] },
  { p0: [10.6, 9.8, 6], p1: [8.6, 8.8, 2], l0: [1.6, 6.4, -30], l1: [1.6, 6.4, -30] },
  { p0: [6.6, 7.8, 3], p1: [5.1, 7.0, -1], l0: [-2.4, 4.4, -13], l1: [-2.4, 4.4, -13] },
  { p0: [3.6, 5.0, -2], p1: [2.6, 4.6, -4], l0: [-2.4, 2.6, -12], l1: [-2.4, 2.6, -12] },
  { p0: [7.6, 7.3, 2], p1: [6.1, 6.6, -1], l0: [-3.4, 3.8, -11], l1: [-3.4, 3.8, -11] },
  { p0: [14.6, 11.8, 12], p1: [11.6, 10.3, 7], l0: [-2.4, 7.4, -14], l1: [-2.4, 7.4, -14] },
  { p0: [13.6, 11.8, 12], p1: [17.6, 13.8, 18], l0: [-2.4, 7.4, -20], l1: [-2.4, 7.4, -20] },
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
  pers.visible = [true, false, true, true, true, true, true, true][b];

  rio.position.x = Math.sin(t * 0.9) * 0.5;
  rio.material.opacity = 0.82 + Math.sin(t * 2.2) * 0.1;
  haz.material.opacity = (b === 3 || b === 4) ? 0.34 + Math.sin(t * 1.4) * 0.05 : 0.18;
  arbolU.scale.setScalar(b === 4 ? 0.5 + suave(clamp01((t - STARTS[4]) / 3)) * 0.5 : 1);
  tema.position.y = (b === 0) ? -1.2 + suave(clamp01((t - STARTS[0]) / 2.6)) * 1.2 : 0;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
