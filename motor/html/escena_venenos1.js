// ================= VENENOS EN 60 · LA RANA DORADA =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe8b8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a6a2a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4fae62', medio: '#a8dc9a', abajo: '#f2e8b0', nubes: 8, semilla: 41 });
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

  FND.capaLejana(scene, { tema: 'bosque', color: 0x3f7d33, ancho: 360, alto: 58, y: 16, z: -125, semilla: 31 });
  FND.suelo(scene, { color: 0x4e8f3a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 15 });
  const arb1 = FND.prop('arbusto', { r: 2.6, semilla: 4, flores: 0xf2c53d }); arb1.position.set(-17, 0, -22); mundo.add(arb1);
  const arb2 = FND.prop('arbusto', { r: 3.1, semilla: 9 }); arb2.position.set(19, 0, -24); mundo.add(arb2);
  const arbolV = FND.prop('arbol', { h: 7.2, semilla: 22 }); arbolV.position.set(-23, 0, -30); mundo.add(arbolV);
  const rocaV = FND.prop('roca', { r: 1.2, semilla: 6 }); rocaV.position.set(14, 0, -8); mundo.add(rocaV);
  const plantaV = FND.prop('planta', { semilla: 13 }); plantaV.position.set(7.5, 0, -16); mundo.add(plantaV);
  const florV = FND.prop('flor', { color: 0xe77fb1, h: 1.4 }); florV.position.set(-8, 0, -15); mundo.add(florV);
  FND.pasto(mundo, { n: 180, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 4 }, semilla: 51 });
  FND.floresCampo(mundo, { n: 34, cx: 0, cz: -16, rx: 26, rz: 13, evitar: { x: 0, z: -12, r: 3.4 }, semilla: 61 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a24', semilla: 8 });
  FND.particulas(scene, { n: 40, color: 0xd8ffb0, size: 0.45, centro: [0, 6, -14], dims: [36, 11, 22], vel: 0.3, opacidad: 0.5, semilla: 71 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -12); scene.add(tema);
const hoja = bola(tema, 2.6, 0x3f9e4d, 0, 0.25, 0); hoja.scale.set(1.5, 0.22, 1.1);
const hoja2 = bola(tema, 1.9, 0x57b84a, -2.8, 0.15, 0.8); hoja2.scale.set(1.4, 0.2, 1);
FND.sombra(tema, { x: 0, z: 0, r: 3.4, op: 0.4 });
const rana = new THREE.Group(); rana.position.set(0, 0.75, 0); tema.add(rana);
{
  bola(rana, 1.05, 0xf2c53d, 0, 0.75, 0);
  bola(rana, 0.78, 0xf7d54d, 0, 1.35, 0.35);
  bola(rana, 0.30, 0xffffff, -0.42, 1.85, 0.75);
  bola(rana, 0.30, 0xffffff, 0.42, 1.85, 0.75);
  bola(rana, 0.15, 0x1c1c22, -0.42, 1.88, 0.98);
  bola(rana, 0.15, 0x1c1c22, 0.42, 1.88, 0.98);
  bola(rana, 0.13, 0x8a5a2a, -0.55, 1.0, 0.85);
  bola(rana, 0.11, 0x8a5a2a, 0.6, 0.8, 0.8);
  const p1 = bola(rana, 0.42, 0xe8b64c, -1.05, 0.3, 0.3); p1.scale.set(1.4, 0.5, 0.8);
  const p2 = bola(rana, 0.42, 0xe8b64c, 1.05, 0.3, 0.3); p2.scale.set(1.4, 0.5, 0.8);
}
const dardo = new THREE.Group(); dardo.position.set(4.6, 1.6, -10); dardo.rotation.z = -0.5; scene.add(dardo);
{
  cil(dardo, 0.07, 0.07, 3.4, 0x8a5a2a, 0, 0, 0, 6);
  cil(dardo, 0.02, 0.16, 0.7, 0xf2c53d, 0, 2.0, 0, 6);
  bola(dardo, 0.3, 0xd2483d, 0, -1.8, 0);
}
FND.sombra(scene, { x: 4.6, z: -10, r: 1.2, op: 0.3 });
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#c98a5a', iris: '#3a2a1a', pelo: '#1c1c22', estiloPelo: 'trenzas', ropa: '#d2483d', vestido: '#f2c53d', acento: '#3f9e4d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -8.5);
FND.sombra(scene, { x: -5.2, z: -8.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [17.6, 12.2, 18], p1: [13.6, 10.2, 12], l0: [-2.4, 6.6, -20], l1: [-2.4, 6.6, -20] },
  { p0: [5.6, 4.7, 1], p1: [4.1, 4.0, -2], l0: [-4.0, 2.0, -10.6], l1: [-4.0, 2.0, -10.6] },
  { p0: [10.6, 8.2, 6], p1: [8.6, 7.2, 2], l0: [1.6, 5.6, -30], l1: [1.6, 5.6, -30] },
  { p0: [6.6, 6.2, 3], p1: [5.1, 5.4, -1], l0: [-2.4, 3.6, -13], l1: [-2.4, 3.6, -13] },
  { p0: [3.6, 3.4000000000000004, -2], p1: [2.6, 3.0, -4], l0: [-2.4, 1.8000000000000003, -12], l1: [-2.4, 1.8000000000000003, -12] },
  { p0: [7.6, 5.7, 2], p1: [6.1, 5.0, -1], l0: [-3.4, 3.0, -11], l1: [-3.4, 3.0, -11] },
  { p0: [14.6, 10.2, 12], p1: [11.6, 8.7, 7], l0: [-2.4, 6.6, -14], l1: [-2.4, 6.6, -14] },
  { p0: [13.6, 10.2, 12], p1: [17.6, 12.2, 18], l0: [-2.4, 6.6, -20], l1: [-2.4, 6.6, -20] },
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

  dardo.visible = (b === 5);
  if (b === 0) { const k = suave(clamp01((t - STARTS[0]) / 2.4)); rana.position.y = 3.6 - k * 2.85; rana.rotation.y = Math.sin(t * 2) * 0.2; }
  if (b >= 1) rana.position.y = 0.75 + Math.abs(Math.sin(t * 2.2)) * (b === 4 ? 0.55 : 0.18);
  rana.rotation.y = Math.sin(t * 0.8) * 0.25;
  const esc = (b === 6) ? 1 - suave(clamp01((t - STARTS[6]) / 3)) * 0.25 : 1;
  rana.scale.setScalar(esc);
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
