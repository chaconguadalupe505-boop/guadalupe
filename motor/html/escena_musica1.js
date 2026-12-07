// ================= MÚSICA EN 60 · EL ÓRGANO DE LA CUEVA =================
// Interior de las cavernas de Luray: estalactitas milenarias cuelgan sobre un
// teclado de madera, y cada nota hace brillar una piedra distinta. 8 planos
// distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x241e30, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x9a8ac8, 0x2a2018, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe2b0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#17122a', medio: '#33284e', abajo: '#5a4632', nubes: 2, semilla: 53 });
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
// ---------- entorno en 3 capas + ambiente (core_fondo, orden 2026-12-06) ----
const mundo = new THREE.Group(); scene.add(mundo);
{
  FND.capaLejana(scene, { tema: 'montanas', color: 0x241e33, ancho: 360, alto: 56, y: 15, z: -125, semilla: 17 });
  FND.suelo(scene, { color: 0x4a3b2c, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 23 });

  // columnas de piedra y rocas de la cueva
  for (const [cx2, cz, cr] of [[-20, -26, 2.6], [21, -27, 3.1], [-26, -12, 2.0], [26, -11, 2.2]]) {
    cil(mundo, cr * 0.7, cr, 17, 0x6a5138, cx2, 8.5, cz, 10);
    const rk = FND.prop('roca', { r: cr * 0.5, semilla: Math.abs(cx2) }); rk.position.set(cx2 + 3, 0, cz + 4); mundo.add(rk);
  }
  const farolA = FND.prop('farol', { h: 4.4 }); farolA.position.set(-8, 0, -18); mundo.add(farolA);
  const farolB = FND.prop('farol', { h: 4.4 }); farolB.position.set(10, 0, -20); mundo.add(farolB);
  const planta1 = FND.prop('planta', { semilla: 12 }); planta1.position.set(6.5, 0, -8); mundo.add(planta1);

  FND.particulas(scene, { n: 58, color: 0xffd98a, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 37 });
}

// las estalactitas del techo: conos de piedra que suenan como campanas
const estalactitas = [];
for (let i = 0; i < 14; i++) {
  const ex = -20 + i * 3.1, largo = 3.5 + (i % 4) * 1.3;
  const e = cil(scene, 0.06, 0.85, largo, i % 3 ? 0x9a7a52 : 0xb08d5a, ex, 15.5 - largo / 2, -16 - (i % 3) * 3, 9);
  const mazo = caja(scene, 0.5, 0.5, 0.5, 0xd2483d, ex + 1.1, 15.5 - largo + 0.4, -16 - (i % 3) * 3);
  estalactitas.push({ cono: e, mazo, x: ex });
}
// el teclado del Gran Órgano: consola de madera con sus teclas
const organo = new THREE.Group(); organo.position.set(0, 0, -11); scene.add(organo);
const teclas = [];
{
  caja(organo, 6.4, 2.2, 1.6, 0x6a4226, 0, 1.4, 0);
  caja(organo, 6.8, 0.35, 2.0, 0x8a5a34, 0, 2.65, 0);
  for (let i = 0; i < 12; i++) { const tk = caja(organo, 0.42, 0.18, 1.1, 0xf7f1de, -2.6 + i * 0.47, 2.9, 0.35); teclas.push(tk); }
  for (let i = 0; i < 8; i++) caja(organo, 0.26, 0.3, 0.7, 0x2a2a2e, -2.35 + i * 0.66, 3.0, 0.1);
  cil(organo, 0.3, 0.3, 3.4, 0xc9a227, -3.6, 3.4, -0.4, 10); cil(organo, 0.3, 0.3, 4.4, 0xc9a227, 3.6, 3.9, -0.4, 10); // tubos dorados
  FND.sombra(organo, { x: 0, z: 0, r: 4.2, op: 0.45 });
}
// notas doradas que nacen al sonar el órgano
const notas = [];
for (let i = 0; i < 8; i++) {
  const n = bola(scene, 0.34, 0xffd83d, 0, 4, -11);
  n.material = new THREE.MeshBasicMaterial({ color: 0xffd83d, transparent: true, opacity: 0 });
  n.userData.i = i; notas.push(n);
}

// personaje
const CFG_P = { piel: '#f6c89f', iris: '#5a3a6e', pelo: '#2a1c3a', estiloPelo: 'trenzas', ropa: '#7a4a9e', vestido: '#f2c53d', acento: '#4ad2e8', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -5.6, 0, -7.5);
FND.sombra(scene, { x: -5.6, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [-20, 13, 18], p1: [-16, 11, 12], l0: [0, 8, -21], l1: [0, 8, -21] },
  { p0: [-8, 5.5, 1], p1: [-6.5, 4.8, -2], l0: [-5.6, 2.6, -7.5], l1: [-5.6, 2.6, -7.5] },
  { p0: [14, 9, 4], p1: [11, 8, 0], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [-9, 7, 3], p1: [-7.5, 6.2, -1], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [-5, 4.2, -3], p1: [-4, 3.6, -5], l0: [0, 3, -13], l1: [0, 3, -13] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-2.8, 3.3, -10.2], l1: [-2.8, 3.3, -10.2] },
  { p0: [-17, 12, 13], p1: [-14, 10, 8], l0: [0, 6, -15], l1: [0, 6, -15] },
  { p0: [-16, 11, 12], p1: [-20, 13, 18], l0: [0, 8, -21], l1: [0, 8, -21] }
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
  FND.tick(t); // ambiente vivo: partículas, copas que se mecen, farol, nubes
  const b = BEAT(t);
  prota.material.map = TEX_P[b];
  prota.position.y = PIE + Math.sin(t * 1.5) * 0.04;

  prota.visible = (b !== 0);
  // cada beat suena una estalactita distinta: su mazo golpea y el cono vibra
  estalactitas.forEach((e, i) => {
    const suena = (i % 8 === b) && b >= 2;
    e.mazo.position.x = e.x + 1.1 - (suena ? Math.abs(Math.sin(t * 6)) * 0.55 : 0);
    e.cono.scale.setScalar(suena ? 1 + Math.sin(t * 10) * 0.03 : 1);
  });
  // las teclas bajan al tocar y las notas doradas suben hacia el techo
  teclas.forEach((tk, i) => { tk.position.y = 2.9 - ((b >= 2 && i % 8 === b) ? 0.09 : 0); });
  notas.forEach(n => {
    const k = ((t * 0.3 + n.userData.i * 0.13) % 1);
    n.position.set(-3 + n.userData.i * 0.9 + Math.sin(t + n.userData.i) * 0.4, 3.4 + k * 7, -11.5);
    n.material.opacity = (b >= 2 ? 0.85 : 0) * (1 - k);
  });
  luz.intensity = 1.4 + (b >= 2 ? Math.sin(t * 2.4) * 0.12 : 0);

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
