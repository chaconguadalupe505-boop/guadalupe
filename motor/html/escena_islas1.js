// ================= ISLAS EN 60 · SURTSEY, LA ISLA QUE NACIÓ DE UN VOLCÁN =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e2e8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a6a72, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe8c8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7a9cc0', medio: '#c8dde8', abajo: '#f2ddb8', nubes: 9, semilla: 23 });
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

  FND.capaLejana(scene, { tema: 'mar', color: 0x5a86a8, ancho: 360, alto: 56, y: 14, z: -125, semilla: 17 });
  FND.suelo(scene, { color: 0x8a7a5c, manchas: ['#7a6a4e', '#9a8a66', '#6a5c42'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 25 });
  const rocaI1 = FND.prop('roca', { r: 1.5, color: 0x5a5a60, semilla: 3 }); rocaI1.position.set(-15, 0, -10); mundo.add(rocaI1);
  const rocaI2 = FND.prop('roca', { r: 0.9, color: 0x6a6a70, semilla: 8 }); rocaI2.position.set(16, 0, -18); mundo.add(rocaI2);
  const plantaI = FND.prop('planta', { semilla: 19, maceta: 0x5a707e }); plantaI.position.set(8, 0, -20); mundo.add(plantaI);
  const cartelI = FND.prop('cartel', { texto: 'SURTSEY', semilla: 6 }); cartelI.position.set(-11, 0, -22); cartelI.rotation.y = 0.3; mundo.add(cartelI);
  const nb1 = FND.prop('nube', { t: 4.2, x: -40, semilla: 5 }); nb1.position.set(-40, 38, -120); scene.add(nb1);
  const nb2 = FND.prop('nube', { t: 5.2, x: 44, semilla: 9 }); nb2.position.set(44, 44, -130); scene.add(nb2);
  FND.particulas(scene, { n: 42, color: 0xcfd8dc, size: 0.5, centro: [0, 8, -16], dims: [38, 14, 24], vel: 0.4, opacidad: 0.45, semilla: 37 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -16); scene.add(tema);
const baseIsla = cil(tema, 9.5, 12.5, 1.6, 0x4a4238, 0, 0.4, 0, 22);
FND.sombra(tema, { x: 0, z: 0, r: 9, op: 0.3 });
const volcan = new THREE.Group(); volcan.position.set(0, 1.1, 0); tema.add(volcan);
{
  cil(volcan, 1.7, 5.2, 5.4, 0x6a625a, 0, 2.7, 0, 18);
  cil(volcan, 1.75, 1.7, 0.5, 0x3a342e, 0, 5.5, 0, 18);
  const lavaTop = bola(volcan, 1.35, 0xff6a26, 0, 5.6, 0); lavaTop.scale.y = 0.35; volcan.userData.lavaTop = lavaTop;
  const rio1 = caja(volcan, 0.85, 4.4, 0.3, 0xff7d33, 1.9, 3.1, 3.4); rio1.rotation.x = 0.5;
  const rio2 = caja(volcan, 0.7, 3.8, 0.3, 0xff8c42, -2.2, 3.2, 3.2); rio2.rotation.x = 0.5; rio2.rotation.y = 0.4;
  bola(volcan, 0.5, 0xffa04d, 2.6, 1.2, 4.6);
  bola(volcan, 0.38, 0xffa04d, -3.0, 1.5, 4.2);
}
const humo = new THREE.Group(); humo.position.set(0, 7, -16); scene.add(humo);
const humoP = [];
for (let i = 0; i < 6; i++) {
  const h = bola(humo, 1.1 + i * 0.28, i % 2 ? 0x9aa0a6 : 0xb8bec4, (i % 3 - 1) * 1.3, i * 1.7, 0);
  h.material = new THREE.MeshBasicMaterial({ color: i % 2 ? 0x8d9299 : 0xb0b6bc, transparent: true, opacity: 0.55 });
  humoP.push(h);
}
const barco = new THREE.Group(); barco.position.set(-14, 0.4, -26); scene.add(barco);
{
  caja(barco, 4.6, 1.1, 1.7, 0xc9452f, 0, 0.5, 0);
  caja(barco, 1.7, 1.3, 1.3, 0xf7f1de, -0.6, 1.6, 0);
  cil(barco, 0.09, 0.09, 2.6, 0x37424e, 1.2, 2.2, 0, 6);
}
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#d8b25a', estiloPelo: 'gorra', ropa: '#3d7bd9', vestido: '#3d7bd9', acento: '#c9452f', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.8, 0, -7.5);
FND.sombra(scene, { x: 6.8, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [18.8, 13.0, 18], p1: [14.8, 11.0, 12], l0: [-1.2, 7.0, -20], l1: [-1.2, 7.0, -20] },
  { p0: [6.8, 5.5, 1], p1: [5.3, 4.8, -2], l0: [-2.8, 2.4, -10.6], l1: [-2.8, 2.4, -10.6] },
  { p0: [11.8, 9.0, 6], p1: [9.8, 8.0, 2], l0: [2.8, 6.0, -30], l1: [2.8, 6.0, -30] },
  { p0: [7.8, 7.0, 3], p1: [6.3, 6.2, -1], l0: [-1.2, 4.0, -13], l1: [-1.2, 4.0, -13] },
  { p0: [4.8, 4.2, -2], p1: [3.8, 3.8, -4], l0: [-1.2, 2.2, -12], l1: [-1.2, 2.2, -12] },
  { p0: [8.8, 6.5, 2], p1: [7.3, 5.8, -1], l0: [-2.2, 3.4, -11], l1: [-2.2, 3.4, -11] },
  { p0: [15.8, 11.0, 12], p1: [12.8, 9.5, 7], l0: [-1.2, 7.0, -14], l1: [-1.2, 7.0, -14] },
  { p0: [14.8, 11.0, 12], p1: [18.8, 13.0, 18], l0: [-1.2, 7.0, -20], l1: [-1.2, 7.0, -20] },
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
  pers.visible = [true, true, true, true, false, true, true, true][b];

  const erup = (b === 1 || b === 3);
  volcan.scale.y = b === 0 ? 0.35 + suave(clamp01((t - STARTS[0]) / 3)) * 0.65 : 1;
  volcan.userData.lavaTop.scale.setScalar(erup ? 1.15 + Math.sin(t * 5) * 0.12 : 1);
  for (let i = 0; i < humoP.length; i++) {
    const h = humoP[i];
    h.position.y = ((i * 1.7 + t * (erup ? 2.4 : 1.1)) % 11);
    h.position.x = (i % 3 - 1) * 1.3 + Math.sin(t * 0.9 + i) * 0.5 + h.position.y * 0.22;
    h.material.opacity = erup ? 0.65 : 0.4;
  }
  barco.position.y = 0.4 + Math.sin(t * 1.3) * 0.18;
  barco.rotation.z = Math.sin(t * 1.1) * 0.04;
  barco.visible = (b === 2 || b === 7);
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
