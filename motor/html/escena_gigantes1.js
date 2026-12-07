// ================= GIGANTES EN 60 · EL GENERAL SHERMAN =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd0e4c0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a6a34, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 9, semilla: 19 });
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

  FND.capaLejana(scene, { tema: 'bosque', color: 0x3f7d33, ancho: 360, alto: 58, y: 16, z: -126, semilla: 27 });
  FND.suelo(scene, { color: 0x5d8a42, radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 11 });
  const arbG1 = FND.prop('arbol', { h: 5.6, semilla: 16 }); arbG1.position.set(-19, 0, -26); mundo.add(arbG1);
  const arbG2 = FND.prop('arbol', { h: 6.4, semilla: 33 }); arbG2.position.set(20, 0, -28); mundo.add(arbG2);
  const rocaG = FND.prop('roca', { r: 1.3, semilla: 7 }); rocaG.position.set(11, 0, -9); mundo.add(rocaG);
  const arbustoG = FND.prop('arbusto', { r: 2.2, semilla: 12 }); arbustoG.position.set(-13, 0, -14); mundo.add(arbustoG);
  const cartelG = FND.prop('cartel', { texto: 'SHERMAN', semilla: 4 }); cartelG.position.set(9, 0, -21); cartelG.rotation.y = -0.3; mundo.add(cartelG);
  const troncoG = FND.prop('tronco', { largo: 4.2 }); troncoG.position.set(-9, 0, -20); troncoG.rotation.y = 0.5; mundo.add(troncoG);
  FND.pasto(mundo, { n: 160, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -16, r: 6 }, semilla: 39 });
  FND.floresCampo(mundo, { n: 26, cx: 0, cz: -15, rx: 25, rz: 12, evitar: { x: 0, z: -16, r: 5 }, semilla: 49 });
  FND.particulas(scene, { n: 44, color: 0xfff2b0, size: 0.5, centro: [0, 9, -16], dims: [38, 16, 24], vel: 0.3, opacidad: 0.5, semilla: 59 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -18); scene.add(tema);
FND.sombra(tema, { x: 0, z: 0, r: 7.5, op: 0.42 });
{
  cil(tema, 3.1, 4.4, 15, 0x8a5a34, 0, 7.5, 0, 18);
  cil(tema, 3.3, 3.5, 1.2, 0x6e4525, 0, 0.6, 0, 18);
  for (let i = 0; i < 5; i++) {
    const a = (i / 5) * Math.PI * 2;
    const raiz = caja(tema, 3.6, 1.1, 1.3, 0x7a4a28, Math.cos(a) * 3.9, 0.45, Math.sin(a) * 3.9);
    raiz.rotation.y = -a;
  }
  const rama = cil(tema, 0.5, 0.8, 6, 0x7a4a28, 3.4, 12.5, 0, 10); rama.rotation.z = -0.8;
}
const copaG = new THREE.Group(); copaG.position.set(0, 15.5, -18); scene.add(copaG);
{
  bola(copaG, 5.6, 0x3f7d33, 0, 2.4, 0);
  bola(copaG, 4.2, 0x4e8f3a, -4.2, 0.8, 0.4);
  bola(copaG, 4.4, 0x57a047, 4.3, 1, -0.3);
  bola(copaG, 3.4, 0x3f9e4d, 0.8, 5.6, 0.5);
  bola(copaG, 0.5, 0x8a5a2a, -2, -0.6, 4.6);
  bola(copaG, 0.45, 0x8a5a2a, 2.6, 0.2, 4.4);
}
const cercaG = FND.prop('cerca', { n: 5, semilla: 9 }); cercaG.position.set(-2, 0, -9.5); scene.add(cercaG);
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#5a3a1a', pelo: '#3a2a1a', estiloPelo: 'sombreroAncho', ropa: '#3f9e4d', vestido: '#3f9e4d', acento: '#d2483d', camisa: '#f2e2b8' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 5.6, 0, -8);
FND.sombra(scene, { x: 5.6, z: -8, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [22.4, 13.0, 18], p1: [18.4, 11.0, 12], l0: [2.4, 7.0, -20], l1: [2.4, 7.0, -20] },
  { p0: [10.4, 5.5, 1], p1: [8.9, 4.8, -2], l0: [0.7999999999999998, 2.4, -10.6], l1: [0.7999999999999998, 2.4, -10.6] },
  { p0: [15.4, 9.0, 6], p1: [13.4, 8.0, 2], l0: [6.4, 6.0, -30], l1: [6.4, 6.0, -30] },
  { p0: [11.4, 7.0, 3], p1: [9.9, 6.2, -1], l0: [2.4, 4.0, -13], l1: [2.4, 4.0, -13] },
  { p0: [8.4, 4.2, -2], p1: [7.4, 3.8, -4], l0: [2.4, 2.2, -12], l1: [2.4, 2.2, -12] },
  { p0: [12.4, 6.5, 2], p1: [10.9, 5.8, -1], l0: [1.4, 3.4, -11], l1: [1.4, 3.4, -11] },
  { p0: [19.4, 11.0, 12], p1: [16.4, 9.5, 7], l0: [2.4, 7.0, -14], l1: [2.4, 7.0, -14] },
  { p0: [18.4, 11.0, 12], p1: [22.4, 13.0, 18], l0: [2.4, 7.0, -20], l1: [2.4, 7.0, -20] },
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
  pers.visible = [true, true, true, false, true, true, true, true][b];

  tema.scale.y = b === 0 ? 0.5 + suave(clamp01((t - STARTS[0]) / 3.4)) * 0.5 : 1;
  copaG.scale.y = tema.scale.y;
  copaG.position.y = 15.5 * tema.scale.y;
  copaG.rotation.z = Math.sin(t * 0.6) * 0.015;
  copaG.visible = !(b === 0 && t - STARTS[0] < 0.6);
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
