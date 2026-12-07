// ================= OVNIS EN 60 · ROSWELL, MIL NOVECIENTOS CUARENTA Y SIETE =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1e2a3c, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x7a9cc8, 0x232c38, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xb8ccee, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#0e1830', medio: '#2a3c5e', abajo: '#6a5a7a', nubes: 5, noche: true, semilla: 43 });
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

  FND.capaLejana(scene, { tema: 'colinas', color: 0x2e4034, ancho: 360, alto: 54, y: 14, z: -125, semilla: 47 });
  FND.suelo(scene, { color: 0x8a6c4c, manchas: ['#7a5e40', '#987856', '#6a5238'], radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 27 });
  const cercaO = FND.prop('cerca', { n: 7, semilla: 15 }); cercaO.position.set(-6, 0, -24); mundo.add(cercaO);
  const cartelO = FND.prop('cartel', { texto: 'ROSWELL', semilla: 10 }); cartelO.position.set(11, 0, -20); cartelO.rotation.y = -0.35; mundo.add(cartelO);
  const rocaO = FND.prop('roca', { r: 1.3, color: 0x7a6a58, semilla: 6 }); rocaO.position.set(-15, 0, -11); mundo.add(rocaO);
  const arbustoO = FND.prop('arbusto', { r: 1.9, hojas: ['#3a5c33', '#446e3c'], semilla: 18 }); arbustoO.position.set(17, 0, -13); mundo.add(arbustoO);
  const lunaO = FND.prop('luna', { r: 2.8 }); lunaO.position.set(-21, 27, -95); scene.add(lunaO);
  FND.pasto(mundo, { n: 90, cx: 0, cz: -16, rx: 28, rz: 13, evitar: { x: 0, z: -13, r: 5 }, semilla: 48, colores: [0x6a7a44, 0x7a8a52, 0x5c6c3a] });
  FND.particulas(scene, { n: 50, color: 0xcfe0ff, size: 0.4, centro: [0, 9, -16], dims: [40, 16, 24], vel: 0.25, opacidad: 0.55, semilla: 72 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -14); scene.add(tema);
const restos = new THREE.Group(); restos.position.set(-3, 0, 1); tema.add(restos);
{
  const r1 = caja(restos, 2.6, 0.14, 1.6, 0xb8bec8, 0, 0.35, 0); r1.rotation.set(0.2, 0.5, 0.12);
  const r2 = caja(restos, 1.8, 0.12, 1.1, 0x9aa2ae, 2.2, 0.25, 0.8); r2.rotation.set(-0.15, -0.4, 0.2);
  cil(restos, 0.09, 0.09, 2.8, 0x8a929e, -1.8, 0.5, 0.6, 6).rotation.z = 1.2;
  bola(restos, 0.5, 0xaab2be, 1, 0.3, -0.9);
}
FND.sombra(tema, { x: -3, z: 1, r: 3, op: 0.4 });
const ovni = new THREE.Group(); ovni.position.set(3, 10.5, -6); tema.add(ovni);
const lucesOvni = [];
{
  const disco = bola(ovni, 3.6, 0x9aa2ae, 0, 0, 0); disco.scale.y = 0.32;
  const cupula = bola(ovni, 1.5, 0x7ec3ee, 0, 0.85, 0); cupula.scale.y = 0.75;
  cil(ovni, 1.1, 1.6, 0.7, 0x7a828e, 0, -0.55, 0, 14);
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * Math.PI * 2;
    const l = bola(ovni, 0.3, i % 2 ? 0x7dffce : 0xffe98a, Math.cos(a) * 3.1, -0.25, Math.sin(a) * 3.1);
    lucesOvni.push(l);
  }
}
const hazO = cil(ovni, 0.7, 2.6, 6.5, 0xb0ffd8, 0, -3.8, 0, 16);
hazO.material = new THREE.MeshBasicMaterial({ color: 0xb0ffd8, transparent: true, opacity: 0.3 });
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#c98a5a', iris: '#1c2a3a', pelo: '#241a12', estiloPelo: 'sombreroAncho', ropa: '#8a5a2a', vestido: '#8a5a2a', acento: '#3d7bd9', camisa: '#e8ddc4' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'normal', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.4, 0, -6.5);
FND.sombra(scene, { x: 6.4, z: -6.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20.0, 13.0, 18], p1: [16.0, 11.0, 12], l0: [0.0, 7.0, -20], l1: [0.0, 7.0, -20] },
  { p0: [8.0, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [13.0, 9.0, 6], p1: [11.0, 8.0, 2], l0: [4.0, 6.0, -30], l1: [4.0, 6.0, -30] },
  { p0: [9.0, 7.0, 3], p1: [7.5, 6.2, -1], l0: [0.0, 4.0, -13], l1: [0.0, 4.0, -13] },
  { p0: [6.0, 4.2, -2], p1: [5.0, 3.8, -4], l0: [0.0, 2.2, -12], l1: [0.0, 2.2, -12] },
  { p0: [10.0, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-1.0, 3.4, -11], l1: [-1.0, 3.4, -11] },
  { p0: [17.0, 11.0, 12], p1: [14.0, 9.5, 7], l0: [0.0, 7.0, -14], l1: [0.0, 7.0, -14] },
  { p0: [16.0, 11.0, 12], p1: [20.0, 13.0, 18], l0: [0.0, 7.0, -20], l1: [0.0, 7.0, -20] },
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

  ovni.position.y = 10.5 + Math.sin(t * 1.1) * 0.6;
  ovni.position.x = 3 + Math.sin(t * 0.35) * (b >= 5 ? 3.4 : 1.2);
  ovni.rotation.y = t * 0.25;
  hazO.visible = (b >= 2 && b <= 5);
  hazO.material.opacity = 0.22 + Math.abs(Math.sin(t * 1.8)) * 0.14;
  for (let i = 0; i < lucesOvni.length; i++) lucesOvni[i].scale.setScalar(0.8 + Math.abs(Math.sin(t * 3 + i * 1.1)) * 0.55);
  restos.visible = (b <= 2 || b === 7);
  restos.rotation.y = Math.sin(t * 0.5) * 0.06;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
