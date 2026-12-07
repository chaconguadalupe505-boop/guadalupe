// ================= BICHOS EN 60 · LA LUCIÉRNAGA QUE FABRICA SU PROPIA LUZ =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x14231c, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x6a9a7a, 0x1c2a20, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xa8c8a0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#0a1a24', medio: '#1e3a34', abajo: '#3a5c42', nubes: 4, noche: true, semilla: 59 });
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

  FND.capaLejana(scene, { tema: 'bosque', color: 0x1e3a28, ancho: 360, alto: 58, y: 16, z: -125, semilla: 61 });
  FND.suelo(scene, { color: 0x2e5c33, manchas: ['#26502c', '#386840', '#1e4626'], radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 35 });
  const arbolB1 = FND.prop('arbol', { h: 7, hojas: ['#2e6b35', '#386e3c', '#2a5c30'], semilla: 42 }); arbolB1.position.set(-20, 0, -28); mundo.add(arbolB1);
  const arbolB2 = FND.prop('arbol', { h: 5.8, hojas: ['#2e6b35', '#386e3c', '#2a5c30'], semilla: 48 }); arbolB2.position.set(22, 0, -29); mundo.add(arbolB2);
  const arbustoB = FND.prop('arbusto', { r: 2.4, hojas: ['#2e6b35', '#386e3c'], semilla: 22 }); arbustoB.position.set(-14, 0, -15); mundo.add(arbustoB);
  const rocaB = FND.prop('roca', { r: 1.1, color: 0x5c665e, semilla: 16 }); rocaB.position.set(13, 0, -10); mundo.add(rocaB);
  const florB = FND.prop('flor', { color: 0xf2e6a2, h: 1.2 }); florB.position.set(7, 0, -9); mundo.add(florB);
  const lunaB = FND.prop('luna', { r: 2.6 }); lunaB.position.set(19, 26, -95); scene.add(lunaB);
  FND.pasto(mundo, { n: 150, cx: 0, cz: -17, rx: 29, rz: 14, evitar: { x: 0, z: -12, r: 4 }, semilla: 63, colores: [0x2e6b35, 0x386840, 0x26502c] });
  FND.particulas(scene, { n: 30, color: 0xd8ffb0, size: 0.4, centro: [0, 6, -14], dims: [34, 10, 20], vel: 0.3, opacidad: 0.35, semilla: 83 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -12); scene.add(tema);
const hojaB = bola(tema, 2.8, 0x2e7d3a, 0, 0.2, 0); hojaB.scale.set(1.5, 0.2, 1.1);
FND.sombra(tema, { x: 0, z: 0, r: 3.6, op: 0.45 });
const luc = new THREE.Group(); luc.position.set(0, 2.6, 0); tema.add(luc);
{
  const abd = bola(luc, 0.95, 0x5a4632, -0.7, 0, 0); abd.scale.set(1.3, 0.85, 0.85);
  bola(luc, 0.72, 0x3a2e20, 0.55, 0.15, 0);
  bola(luc, 0.2, 0x0f0f12, 1.05, 0.35, 0.4);
  bola(luc, 0.2, 0x0f0f12, 1.05, 0.35, -0.4);
  const ala1 = bola(luc, 0.85, 0xdfe8ea, -0.1, 0.75, 0.55); ala1.scale.set(1.3, 0.16, 0.6); ala1.rotation.x = 0.5;
  const ala2 = bola(luc, 0.85, 0xdfe8ea, -0.1, 0.75, -0.55); ala2.scale.set(1.3, 0.16, 0.6); ala2.rotation.x = -0.5;
  for (let i = 0; i < 3; i++) { cil(luc, 0.05, 0.05, 0.9, 0x2a2018, 0.3 - i * 0.5, -0.75, 0.45, 5); cil(luc, 0.05, 0.05, 0.9, 0x2a2018, 0.3 - i * 0.5, -0.75, -0.45, 5); }
  cil(luc, 0.04, 0.04, 1, 0x2a2018, 1.1, 0.85, 0.3, 5).rotation.z = -0.7;
  cil(luc, 0.04, 0.04, 1, 0x2a2018, 1.1, 0.85, -0.3, 5).rotation.z = -0.7;
}
const brillo = new THREE.Mesh(new THREE.SphereGeometry(1.05, 16, 12), new THREE.MeshBasicMaterial({ color: 0xeaff8a, transparent: true, opacity: 0.85 }));
brillo.position.set(-1.35, 2.6, 0); brillo.scale.set(1.1, 0.8, 0.8); tema.add(brillo);
const lucs = [];
for (let i = 0; i < 6; i++) {
  const p = bola(tema, 0.3, 0xeaff8a, -12 + i * 4.5, 2.5 + (i % 3) * 1.6, -3 - (i % 2) * 3);
  p.material = new THREE.MeshBasicMaterial({ color: 0xeaff8a, transparent: true, opacity: 0.8 });
  lucs.push(p);
}
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#8a5a3a', iris: '#2a4a2a', pelo: '#101014', estiloPelo: 'gorroPanadero', ropa: '#2e7d4f', vestido: '#2e7d4f', acento: '#f2c53d', camisa: '#e8f2d8' };
const CARAS_P = ['sorpresa', 'feliz', 'sorpresa', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -7.5);
FND.sombra(scene, { x: -5.4, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [22.4, 12.2, 18], p1: [18.4, 10.2, 12], l0: [2.4, 6.6, -20], l1: [2.4, 6.6, -20] },
  { p0: [10.4, 4.7, 1], p1: [8.9, 4.0, -2], l0: [0.7999999999999998, 2.0, -10.6], l1: [0.7999999999999998, 2.0, -10.6] },
  { p0: [15.4, 8.2, 6], p1: [13.4, 7.2, 2], l0: [6.4, 5.6, -30], l1: [6.4, 5.6, -30] },
  { p0: [11.4, 6.2, 3], p1: [9.9, 5.4, -1], l0: [2.4, 3.6, -13], l1: [2.4, 3.6, -13] },
  { p0: [8.4, 3.4000000000000004, -2], p1: [7.4, 3.0, -4], l0: [2.4, 1.8000000000000003, -12], l1: [2.4, 1.8000000000000003, -12] },
  { p0: [12.4, 5.7, 2], p1: [10.9, 5.0, -1], l0: [1.4, 3.0, -11], l1: [1.4, 3.0, -11] },
  { p0: [19.4, 10.2, 12], p1: [16.4, 8.7, 7], l0: [2.4, 6.6, -14], l1: [2.4, 6.6, -14] },
  { p0: [18.4, 10.2, 12], p1: [22.4, 12.2, 18], l0: [2.4, 6.6, -20], l1: [2.4, 6.6, -20] },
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

  const pulso = 0.55 + Math.abs(Math.sin(t * 2.3)) * 0.6;
  brillo.scale.set(1.1 * pulso, 0.8 * pulso, 0.8 * pulso);
  brillo.material.opacity = 0.45 + Math.abs(Math.sin(t * 2.3)) * 0.5;
  luc.position.y = 2.6 + Math.sin(t * 1.7) * 0.35;
  luc.position.x = Math.sin(t * 0.6) * 0.8;
  luc.rotation.y = Math.sin(t * 0.8) * 0.3;
  for (let i = 0; i < lucs.length; i++) {
    lucs[i].material.opacity = 0.25 + Math.abs(Math.sin(t * 1.9 + i * 1.4)) * 0.75;
    lucs[i].position.y = 2.5 + (i % 3) * 1.6 + Math.sin(t * 1.3 + i * 2) * 0.5;
  }
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
