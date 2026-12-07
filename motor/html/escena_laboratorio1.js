// ================= LABORATORIO EN 60 · EL PERRO DE PAVLOV Y LA CAMPANA =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8ddc8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e0, 0x7a6248, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffeec0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#b8a888', medio: '#e8ddc4', abajo: '#f7ecd4', nubes: 5, semilla: 31 });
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

  FND.capaLejana(scene, { tema: 'ciudad', color: 0xa89878, ancho: 350, alto: 52, y: 14, z: -124, semilla: 12 });
  FND.suelo(scene, { color: 0xa8845c, manchas: ['#987850', '#b89268', '#8a6c44'], radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 18 });
  const mesaL = FND.prop('mesa', { ancho: 6.4 }); mesaL.position.set(-6, 0, -19); mundo.add(mesaL);
  const sillaL = FND.prop('silla', {}); sillaL.position.set(8.6, 0, -18); sillaL.rotation.y = -0.5; mundo.add(sillaL);
  const librosL = FND.prop('libros', { n: 4 }); librosL.position.set(-8.2, 1.65, -19); mundo.add(librosL);
  const cajaL = FND.prop('caja', { t: 1.7, color: 0x7f9bb3 }); cajaL.position.set(12, 0, -12); mundo.add(cajaL);
  const ventL = FND.prop('ventana', { ancho: 4.4, alto: 5.4, luz: 0xfff0bc }); ventL.position.set(-13, 1.4, -26); mundo.add(ventL);
  const puertaL = FND.prop('puerta', { ancho: 2.6, alto: 4.8 }); puertaL.position.set(14, 0, -26); mundo.add(puertaL);
  const plantaL = FND.prop('planta', { semilla: 24 }); plantaL.position.set(-12.5, 0, -13); mundo.add(plantaL);
  FND.particulas(scene, { n: 30, color: 0xffeec0, size: 0.4, centro: [0, 6, -14], dims: [34, 11, 20], vel: 0.22, opacidad: 0.4, semilla: 47 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(1.5, 0, -12); scene.add(tema);
FND.sombra(tema, { x: 0, z: 0, r: 4.4, op: 0.4 });
const perroL = new THREE.Group(); perroL.position.set(-1.2, 0, 0); tema.add(perroL);
{
  const cuerpo = bola(perroL, 1.55, 0xd8b25a, 0, 1.55, 0); cuerpo.scale.set(1.25, 0.9, 0.9);
  bola(perroL, 1.05, 0xe8c878, 1.9, 2.3, 0);
  const hocico = caja(perroL, 1.0, 0.55, 0.7, 0xf2e2b8, 2.85, 2.0, 0);
  bola(perroL, 0.2, 0x1c1c22, 3.35, 2.2, 0);
  bola(perroL, 0.16, 0x1c1c22, 2.2, 2.65, 0.62);
  bola(perroL, 0.16, 0x1c1c22, 2.2, 2.65, -0.62);
  const oreja = caja(perroL, 0.28, 1.05, 0.6, 0xa8843c, 1.55, 2.5, 0.85); oreja.rotation.z = 0.25;
  const oreja2 = caja(perroL, 0.28, 1.05, 0.6, 0xa8843c, 1.55, 2.5, -0.85); oreja2.rotation.z = 0.25;
  for (const [lx, lz] of [[-0.9, 0.6], [0.9, 0.6], [-0.9, -0.6], [0.9, -0.6]]) cil(perroL, 0.2, 0.24, 1.1, 0xc9a24e, lx, 0.55, lz, 8);
  const cola = cil(perroL, 0.13, 0.2, 1.5, 0xc9a24e, -2.1, 2.1, 0, 8); cola.rotation.z = 1.0; perroL.userData.cola = cola;
}
const gota = bola(perroL, 0.22, 0x7ec3ee, 3.0, 1.35, 0.3); gota.scale.y = 1.5;
const campana = new THREE.Group(); campana.position.set(3.4, 4.6, 0); tema.add(campana);
{
  cil(campana, 0.08, 0.08, 1.5, 0x8a5a2a, 0, 0.9, 0, 6);
  const cuerpo2 = cil(campana, 0.35, 1.05, 1.5, 0xe8b64c, 0, -0.4, 0, 16);
  bola(campana, 0.3, 0xb8862e, 0, -1.3, 0);
  bola(campana, 0.22, 0xf2d06b, 0, 0.45, 0);
}
const plato = new THREE.Group(); plato.position.set(3.2, 0, 1.2); tema.add(plato);
{
  cil(plato, 1.25, 0.8, 0.5, 0x9aa0a6, 0, 0.25, 0, 16);
  bola(plato, 0.5, 0xa5573a, -0.35, 0.6, 0);
  bola(plato, 0.45, 0xb85a2a, 0.4, 0.62, 0.2);
  bola(plato, 0.4, 0x8a4a26, 0, 0.66, -0.35);
}
FND.sombra(tema, { x: 3.2, z: 1.2, r: 1.4, op: 0.3 });
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#8a5a3a', iris: '#2a1c10', pelo: '#1c1c22', estiloPelo: 'corto', ropa: '#f7f1de', vestido: '#f7f1de', acento: '#3d7bd9', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.8, 0, -7.5);
FND.sombra(scene, { x: -6.8, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [21.2, 12.2, 18], p1: [17.2, 10.2, 12], l0: [1.2, 6.6, -20], l1: [1.2, 6.6, -20] },
  { p0: [9.2, 4.7, 1], p1: [7.7, 4.0, -2], l0: [-0.40000000000000013, 2.0, -10.6], l1: [-0.40000000000000013, 2.0, -10.6] },
  { p0: [14.2, 8.2, 6], p1: [12.2, 7.2, 2], l0: [5.2, 5.6, -30], l1: [5.2, 5.6, -30] },
  { p0: [10.2, 6.2, 3], p1: [8.7, 5.4, -1], l0: [1.2, 3.6, -13], l1: [1.2, 3.6, -13] },
  { p0: [7.2, 3.4000000000000004, -2], p1: [6.2, 3.0, -4], l0: [1.2, 1.8000000000000003, -12], l1: [1.2, 1.8000000000000003, -12] },
  { p0: [11.2, 5.7, 2], p1: [9.7, 5.0, -1], l0: [0.19999999999999996, 3.0, -11], l1: [0.19999999999999996, 3.0, -11] },
  { p0: [18.2, 10.2, 12], p1: [15.2, 8.7, 7], l0: [1.2, 6.6, -14], l1: [1.2, 6.6, -14] },
  { p0: [17.2, 10.2, 12], p1: [21.2, 12.2, 18], l0: [1.2, 6.6, -20], l1: [1.2, 6.6, -20] },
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
  pers.visible = [true, true, false, true, true, true, false, true][b];

  const suena = (b === 3 || b === 5);
  campana.rotation.z = suena ? Math.sin(t * 7) * 0.38 : Math.sin(t * 1.2) * 0.05;
  plato.visible = (b >= 1 && b <= 4);
  gota.visible = (b >= 5);
  if (gota.visible) gota.scale.y = 1.2 + Math.sin(t * 3) * 0.35;
  perroL.userData.cola.rotation.x = Math.sin(t * (suena ? 9 : 4)) * 0.3;
  perroL.position.y = (b === 5) ? Math.abs(Math.sin(t * 3)) * 0.15 : 0;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
