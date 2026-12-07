// ================= TU MASCOTA EN 60 · POR QUÉ TU PERRO INCLINA LA CABEZA =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecc8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 10, semilla: 51 });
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

  FND.capaLejana(scene, { tema: 'colinas', color: 0x9cc184, ancho: 360, alto: 56, y: 15, z: -125, semilla: 53 });
  FND.suelo(scene, { color: 0x77b255, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 31 });
  const cercaM = FND.prop('cerca', { n: 8, semilla: 21 }); cercaM.position.set(0, 0, -30); mundo.add(cercaM);
  const arbolM = FND.prop('arbol', { h: 6.2, semilla: 36, frutos: 0xf2a03d }); arbolM.position.set(21, 0, -27); mundo.add(arbolM);
  const plantaM = FND.prop('planta', { semilla: 28 }); plantaM.position.set(-9, 0, -14); mundo.add(plantaM);
  const florM = FND.prop('flor', { color: 0xd2483d, h: 1.3 }); florM.position.set(9.5, 0, -11); mundo.add(florM);
  const cuboM = FND.prop('cubo', { color: 0x3d7bd9 }); cuboM.position.set(-13, 0, -9); mundo.add(cuboM);
  FND.pasto(mundo, { n: 170, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 4.5 }, semilla: 57 });
  FND.floresCampo(mundo, { n: 38, cx: 0, cz: -16, rx: 27, rz: 13, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 67 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a24', semilla: 14 });
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.45, centro: [0, 6, -14], dims: [36, 11, 22], vel: 0.32, opacidad: 0.5, semilla: 77 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0.8, 0, -12); scene.add(tema);
FND.sombra(tema, { x: 0, z: 0, r: 4.2, op: 0.4 });
const perroM = new THREE.Group(); perroM.position.set(0, 0, 0); tema.add(perroM);
{
  const cuerpo = bola(perroM, 1.6, 0xf2e6d0, 0, 1.6, 0); cuerpo.scale.set(1.25, 0.9, 0.9);
  bola(perroM, 0.55, 0xd8b28a, -0.9, 2.1, 0.9);
  for (const [lx, lz] of [[-0.95, 0.62], [0.95, 0.62], [-0.95, -0.62], [0.95, -0.62]]) cil(perroM, 0.21, 0.25, 1.15, 0xe8dcc2, lx, 0.57, lz, 8);
  const cola = cil(perroM, 0.13, 0.2, 1.6, 0xe8dcc2, -2.2, 2.2, 0, 8); cola.rotation.z = 1.0; perroM.userData.cola = cola;
  cil(perroM, 0.55, 0.62, 0.5, 0xd2483d, 1.65, 2.6, 0, 12);
}
const cabezaM = new THREE.Group(); cabezaM.position.set(1.95, 2.95, 0); perroM.add(cabezaM);
{
  bola(cabezaM, 1.1, 0xf7ecd9, 0, 0, 0);
  const hocico = caja(cabezaM, 1.0, 0.55, 0.72, 0xffffff, 0.95, -0.3, 0);
  bola(cabezaM, 0.21, 0x1c1c22, 1.45, -0.12, 0);
  bola(cabezaM, 0.17, 0x1c1c22, 0.3, 0.38, 0.66);
  bola(cabezaM, 0.17, 0x1c1c22, 0.3, 0.38, -0.66);
  bola(cabezaM, 0.07, 0xffffff, 0.36, 0.44, 0.7);
  bola(cabezaM, 0.07, 0xffffff, 0.36, 0.44, -0.62);
  const o1 = caja(cabezaM, 0.3, 1.1, 0.62, 0xb85a2a, -0.35, 0.25, 0.9); o1.rotation.z = 0.2;
  const o2 = caja(cabezaM, 0.3, 1.1, 0.62, 0xb85a2a, -0.35, 0.25, -0.9); o2.rotation.z = 0.2;
  bola(cabezaM, 0.5, 0xb85a2a, -0.3, 0.75, 0);
}
const pelota = bola(tema, 0.62, 0xd2483d, 3.6, 0.62, 2.2);
const hueso = new THREE.Group(); hueso.position.set(-3.4, 0.35, 2); hueso.rotation.y = 0.6; tema.add(hueso);
{
  caja(hueso, 1.9, 0.32, 0.32, 0xf7f1de, 0, 0, 0);
  bola(hueso, 0.3, 0xf7f1de, -0.95, 0.18, 0); bola(hueso, 0.3, 0xf7f1de, -0.95, -0.18, 0);
  bola(hueso, 0.3, 0xf7f1de, 0.95, 0.18, 0); bola(hueso, 0.3, 0xf7f1de, 0.95, -0.18, 0);
}
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#7a3a5c', pelo: '#7a3a1a', estiloPelo: 'trenzas', ropa: '#3d7bd9', vestido: '#f2a03d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -8);
FND.sombra(scene, { x: -5.6, z: -8, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [21.2, 13.8, 18], p1: [17.2, 11.8, 12], l0: [1.2, 7.4, -20], l1: [1.2, 7.4, -20] },
  { p0: [9.2, 6.3, 1], p1: [7.7, 5.6, -2], l0: [-0.40000000000000013, 2.8, -10.6], l1: [-0.40000000000000013, 2.8, -10.6] },
  { p0: [14.2, 9.8, 6], p1: [12.2, 8.8, 2], l0: [5.2, 6.4, -30], l1: [5.2, 6.4, -30] },
  { p0: [10.2, 7.8, 3], p1: [8.7, 7.0, -1], l0: [1.2, 4.4, -13], l1: [1.2, 4.4, -13] },
  { p0: [7.2, 5.0, -2], p1: [6.2, 4.6, -4], l0: [1.2, 2.6, -12], l1: [1.2, 2.6, -12] },
  { p0: [11.2, 7.3, 2], p1: [9.7, 6.6, -1], l0: [0.19999999999999996, 3.8, -11], l1: [0.19999999999999996, 3.8, -11] },
  { p0: [18.2, 11.8, 12], p1: [15.2, 10.3, 7], l0: [1.2, 7.4, -14], l1: [1.2, 7.4, -14] },
  { p0: [17.2, 11.8, 12], p1: [21.2, 13.8, 18], l0: [1.2, 7.4, -20], l1: [1.2, 7.4, -20] },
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
  pers.visible = [true, true, true, true, true, true, true, true][b];

  const inclina = (b === 0 || b === 1 || b === 3 || b === 5 || b === 7);
  const objetivo = inclina ? 0.42 : 0.04;
  cabezaM.rotation.z += (objetivo - cabezaM.rotation.z) * 0.08;
  cabezaM.rotation.y = Math.sin(t * 0.9) * 0.08;
  perroM.userData.cola.rotation.x = Math.sin(t * (b === 6 ? 10 : 5)) * 0.32;
  pelota.position.y = 0.62 + Math.abs(Math.sin(t * 2.4)) * (b === 3 ? 0.8 : 0.25);
  perroM.position.y = (b === 6) ? Math.abs(Math.sin(t * 3.2)) * 0.18 : 0;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
