// ================= FUGAS EN 60 · LA FUGA DE ALCATRAZ =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2a3444, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x8aa8c8, 0x2a3038, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xc8d8f0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#16233c', medio: '#33456a', abajo: '#7a86a0', nubes: 6, noche: true, semilla: 37 });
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

  FND.capaLejana(scene, { tema: 'mar', color: 0x3a5a7a, ancho: 360, alto: 54, y: 13, z: -125, semilla: 41 });
  FND.suelo(scene, { color: 0x5c6066, manchas: ['#50545a', '#6a6e74', '#464a50'], radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 23 });
  const farolF1 = FND.prop('farol', { h: 5, luz: 0xffd98a }); farolF1.position.set(-13, 0, -14); mundo.add(farolF1);
  const farolF2 = FND.prop('farol', { h: 5, luz: 0xffd98a }); farolF2.position.set(14, 0, -20); mundo.add(farolF2);
  const rocaF = FND.prop('roca', { r: 1.6, color: 0x6a6e74, semilla: 8 }); rocaF.position.set(-18, 0, -22); mundo.add(rocaF);
  const cercaF = FND.prop('cerca', { n: 7, color: 0x5a6068, color2: 0x4a5058, semilla: 13 }); cercaF.position.set(4, 0, -26); mundo.add(cercaF);
  const lunaF = FND.prop('luna', { r: 3.2 }); lunaF.position.set(20, 26, -95); scene.add(lunaF);
  FND.particulas(scene, { n: 34, color: 0xaac4e8, size: 0.45, centro: [0, 7, -15], dims: [38, 12, 22], vel: 0.28, opacidad: 0.4, semilla: 55 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(-2, 0, -19); scene.add(tema);
FND.sombra(tema, { x: 0, z: 0, r: 9, op: 0.45 });
{
  caja(tema, 17, 8, 5, 0x8a8d85, 0, 4, 0);
  caja(tema, 17.6, 0.8, 5.6, 0x6a6e68, 0, 8.4, 0);
  cil(tema, 1.6, 1.9, 11, 0x9a9d95, 7.6, 5.5, 0, 14);
  cil(tema, 0.1, 2.2, 2.6, 0x4a5058, 7.6, 12.3, 0, 14);
  for (let v = 0; v < 4; v++) {
    const win = FND.prop('ventana', { ancho: 1.6, alto: 2.2, luz: 0xffc46b, color: 0x3a3f45 }); win.position.set(-6 + v * 3.4, 3.6, 2.6); tema.add(win);
  }
}
const celda = new THREE.Group(); celda.position.set(3.4, 2.2, -15.5); scene.add(celda);
const barras = [];
for (let i = 0; i < 5; i++) { const bar = cil(celda, 0.11, 0.11, 4.6, 0x2c343c, -1.6 + i * 0.8, 2.3, 0, 8); barras.push(bar); }
cil(celda, 0.11, 0.11, 4.2, 0x2c343c, 0, 4.4, 0, 8).rotation.z = Math.PI / 2;
cil(celda, 0.11, 0.11, 4.2, 0x2c343c, 0, 0.3, 0, 8).rotation.z = Math.PI / 2;
const balsa = new THREE.Group(); balsa.position.set(6, 0.3, -8); scene.add(balsa);
{
  caja(balsa, 4.8, 0.7, 3, 0xd8b25a, 0, 0.35, 0);
  caja(balsa, 4.2, 0.5, 2.4, 0xc9a24e, 0, 0.85, 0);
  const remo = caja(balsa, 2.6, 0.14, 0.3, 0x8a5a2a, 1.8, 0.7, 1.8); remo.rotation.y = 0.6;
}
FND.sombra(scene, { x: 6, z: -8, r: 2.8, op: 0.35 });
const foco = bola(tema, 0.55, 0xfff2b0, 7.6, 10.6, 2.8);
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#2a2a33', pelo: '#5a3a1a', estiloPelo: 'corto', ropa: '#37424e', vestido: '#37424e', acento: '#f2c53d', camisa: '#c8ccd2' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'normal', 'sorpresa', 'normal', 'sorpresa', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -7.4, 0, -7);
FND.sombra(scene, { x: -7.4, z: -7, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [18.8, 12.2, 18], p1: [14.8, 10.2, 12], l0: [-1.2, 6.6, -20], l1: [-1.2, 6.6, -20] },
  { p0: [6.8, 4.7, 1], p1: [5.3, 4.0, -2], l0: [-2.8, 2.0, -10.6], l1: [-2.8, 2.0, -10.6] },
  { p0: [11.8, 8.2, 6], p1: [9.8, 7.2, 2], l0: [2.8, 5.6, -30], l1: [2.8, 5.6, -30] },
  { p0: [7.8, 6.2, 3], p1: [6.3, 5.4, -1], l0: [-1.2, 3.6, -13], l1: [-1.2, 3.6, -13] },
  { p0: [4.8, 3.4000000000000004, -2], p1: [3.8, 3.0, -4], l0: [-1.2, 1.8000000000000003, -12], l1: [-1.2, 1.8000000000000003, -12] },
  { p0: [8.8, 5.7, 2], p1: [7.3, 5.0, -1], l0: [-2.2, 3.0, -11], l1: [-2.2, 3.0, -11] },
  { p0: [15.8, 10.2, 12], p1: [12.8, 8.7, 7], l0: [-1.2, 6.6, -14], l1: [-1.2, 6.6, -14] },
  { p0: [14.8, 10.2, 12], p1: [18.8, 12.2, 18], l0: [-1.2, 6.6, -20], l1: [-1.2, 6.6, -20] },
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
  pers.visible = [true, true, false, true, true, false, true, true][b];

  for (let i = 0; i < barras.length; i++) barras[i].position.x = (-1.6 + i * 0.8) * (b >= 4 ? 1.55 : 1);
  balsa.visible = (b >= 5);
  if (balsa.visible) {
    const k = suave(clamp01((t - STARTS[5]) / Math.max(0.001, DUR - STARTS[5])));
    balsa.position.x = 6 + k * 7; balsa.position.z = -8 - k * 5;
    balsa.position.y = 0.3 + Math.sin(t * 1.6) * 0.14;
  }
  foco.scale.setScalar(1 + Math.sin(t * 2.4) * 0.15);
  celda.position.y = 2.2 + Math.sin(t * 0.7) * 0.05;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
