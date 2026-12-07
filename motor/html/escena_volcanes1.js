// ================= VOLCANES1 · POMPEYA, LA CIUDAD QUE EL VESUBIO DETUVO EN EL TIEMPO =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8cfc0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7a6a8a', medio: '#d9b48f', abajo: '#f2d5a0', nubes: 7, semilla: 42 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x8a7a6a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0xa08a6a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 42 });
  const pr0 = FND.prop('roca', { r: 1.2, semilla: 3 }); pr0.position.set(-13.5, 0, -5); entorno.add(pr0);
  const pr1 = FND.prop('roca', { r: 0.75, semilla: 9 }); pr1.position.set(15.5, 0, -16); entorno.add(pr1);
  const pr2 = FND.prop('cartel', { texto: 'POMPEYA', semilla: 7 }); pr2.position.set(11, 0, -20); entorno.add(pr2);
  const pr3 = FND.prop('puerta', { semilla: 5 }); pr3.position.set(-18, 0, -22); entorno.add(pr3);
  const pr4 = FND.prop('ventana', { semilla: 11 }); pr4.position.set(19, 0, -24); entorno.add(pr4);
  const pr5 = FND.prop('tronco', { semilla: 13 }); pr5.position.set(-11, 0, -15); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 52, color: 0xcfc4b4, size: 0.55, centro: [0, 8, -16], dims: [40, 15, 24], vel: 0.55, opacidad: 0.55, semilla: 42 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(3, 0, -14); scene.add(tema);
{
  cil(tema, 1.6, 7.5, 9.5, 0x6e5a4a, 0, 4.75, -6, 18);
  cil(tema, 1.7, 2.1, 0.7, 0xd95f2e, 0, 9.6, -6, 18);
  const humo1 = bola(tema, 1.8, 0xcfc4b4, 0, 11.4, -6); humo1.material = TOON(0xcfc4b4, { transparent: true, opacity: 0.75 }); tema.userData.humo1 = humo1;
  const humo2 = bola(tema, 1.3, 0xbdb0a0, 1.6, 12.6, -6); humo2.material = TOON(0xbdb0a0, { transparent: true, opacity: 0.65 }); tema.userData.humo2 = humo2;
  for (const [hx, hz, hc] of [[-4.5, 2.5, 0xe8dcc4], [-1.5, 3.5, 0xd9c9a8], [2.2, 3.0, 0xe8dcc4], [5.2, 2.2, 0xcbb691]]) {
    caja(tema, 2.6, 2.0, 2.2, hc, hx, 1.0, hz);
    caja(tema, 3.1, 0.35, 2.7, 0xa5522e, hx, 2.2, hz);
  }
  caja(tema, 7.5, 0.25, 1.6, 0x8a7a64, 0, 0.12, 5.5);
}
FND.sombra(scene, { x: 3, z: -14, r: 4.2, op: 0.35 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#f6c89f', iris: '#6e4525', pelo: '#4a2c1a', estiloPelo: 'mono', ropa: '#b5502f', acento: '#f6ead2', vestido: '#e8b64c', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'sorpresa', 'preocupada', 'sorpresa', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -8.0);
FND.sombra(scene, { x: -5.4, z: -8.0, r: 1.9, op: 0.4 });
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

  const erup = (b === 3 || b === 4) ? 1.35 : 1;
  tema.userData.humo1.scale.setScalar(erup + Math.sin(t * 1.8) * 0.15);
  tema.userData.humo2.scale.setScalar(erup * 0.9 + Math.cos(t * 1.5) * 0.12);
  tema.userData.humo1.position.y = 11.4 + Math.sin(t * 0.9) * 0.4;
  if (b === 4) tema.position.y = Math.sin(t * 7) * 0.05;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
