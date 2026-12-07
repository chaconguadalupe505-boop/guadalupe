// ================= MOMIAS1 · ÖTZI, EL HOMBRE DE HIELO DE MÁS DE CINCO MIL AÑOS =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdcecf5, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7ab2d9', medio: '#d8ecf5', abajo: '#ffffff', nubes: 7, semilla: 97 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xaec6d8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 97 });
  FND.suelo(scene, { color: 0xeef4f8, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 97 });
  const pr0 = FND.prop('roca', { r: 1.3, semilla: 16 }); pr0.position.set(-14, 0, -7); entorno.add(pr0);
  const pr1 = FND.prop('roca', { r: 0.85, semilla: 19 }); pr1.position.set(15, 0, -9); entorno.add(pr1);
  const pr2 = FND.prop('arbol', { h: 4.6, semilla: 52 }); pr2.position.set(-19, 0, -24); entorno.add(pr2);
  const pr3 = FND.prop('cartel', { texto: 'ALPES', semilla: 14 }); pr3.position.set(12, 0, -20); entorno.add(pr3);
  const pr4 = FND.prop('caja', { semilla: 21 }); pr4.position.set(-12, 0, -16); entorno.add(pr4);
  const pr5 = FND.prop('arbusto', { semilla: 28 }); pr5.position.set(18, 0, -17); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 55, color: 0xffffff, size: 0.5, centro: [0, 8, -14], dims: [38, 14, 22], vel: 0.7, opacidad: 0.7, semilla: 97 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2.5, 0, -13); scene.add(tema);
{
  const hielo = caja(tema, 5.2, 3.4, 3.0, 0xbfe2f2, 0, 1.9, 0); hielo.material = TOON(0xbfe2f2, { transparent: true, opacity: 0.72 }); tema.userData.hielo = hielo;
  caja(tema, 5.6, 0.4, 3.4, 0xeaf6ff, 0, 3.8, 0);
  const cuerpo = caja(tema, 3.4, 0.9, 1.3, 0x8a6a4a, 0, 1.6, 0.2); cuerpo.rotation.z = 0.08;
  bola(tema, 0.62, 0xc99a6a, 2.15, 1.8, 0.2);
  const hacha = new THREE.Group(); hacha.position.set(4.2, 1.2, 1.8); hacha.rotation.z = 0.7; tema.add(hacha);
  cil(hacha, 0.11, 0.11, 2.6, 0x8a5a2a, 0, 0, 0, 8);
  caja(hacha, 0.9, 0.55, 0.14, 0xd98a3d, 0, 1.25, 0);
  const arco = cil(tema, 0.07, 0.07, 3.4, 0x6e4525, -3.6, 1.9, 1.2, 6); arco.rotation.z = 0.3;
}
FND.sombra(scene, { x: 2.5, z: -13, r: 3.8, op: 0.3 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#d99a63', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorroPanadero', ropa: '#7a5a3a', acento: '#f6ead2', camisa: '#e8dcc4' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'sorpresa', 'normal', 'sorpresa', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -8.4);
FND.sombra(scene, { x: -5.2, z: -8.4, r: 1.9, op: 0.4 });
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

  tema.userData.hielo.material.opacity = 0.72 + Math.sin(t * 1.4) * 0.08;
  tema.userData.hielo.scale.y = 1 + Math.sin(t * 0.8) * 0.015;
  if (b >= 6) tema.position.y = Math.sin(t * 1.2) * 0.06;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
