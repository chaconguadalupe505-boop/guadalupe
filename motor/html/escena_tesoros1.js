// ================= TESOROS PERDIDOS EN 60 · EL TESORO DE LA ISLA OAK =================
// Isla verde rodeada de mar: el famoso pozo del dinero con su plataforma de
// troncos, la polea, la piedra grabada y el agua que siempre lo inunda todo.
// 8 planos distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e8dd, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4aa3d8', medio: '#a8d8ee', abajo: '#ffeec2', nubes: 9, semilla: 67 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x3a6e8a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 31 });
  FND.suelo(scene, { color: 0xcdb87e, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 33 });

  // pinos de la isla, rocas de la costa y el campamento de los buscadores
  const arbolL = FND.prop('arbol', { h: 7.2, semilla: 14 }); arbolL.position.set(-22, 0, -28); mundo.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 6.0, semilla: 27 }); arbolR.position.set(23, 0, -27); mundo.add(arbolR);
  const arbolC = FND.prop('arbol', { h: 5.4, semilla: 8 }); arbolC.position.set(-27, 0, -14); mundo.add(arbolC);
  for (const [rx, rz, rr] of [[18, -6, 1.1], [-16, -5, 0.9], [24, -16, 1.5]]) { const rk = FND.prop('roca', { r: rr, semilla: Math.abs(rx) }); rk.position.set(rx, 0, rz); mundo.add(rk); }
  const mesa = FND.prop('mesa', {}); mesa.position.set(11, 0, -9); mundo.add(mesa);
  const cartel = FND.prop('cartel', { texto: 'ISLA OAK', semilla: 6 }); cartel.position.set(-11, 0, -20); cartel.rotation.y = 0.35; mundo.add(cartel);
  const pala = FND.prop('pala', {}); pala.position.set(3.6, 0, -6.6); pala.rotation.y = 0.7; mundo.add(pala);
  for (const [bx, bz] of [[-8, -7], [13.5, -13]]) { const cj = FND.prop('caja', {}); cj.position.set(bx, 0, bz); mundo.add(cj); }
  FND.pasto(mundo, { n: 110, cx: 0, cz: -18, rx: 29, rz: 13, evitar: { x: 0, z: -12, r: 4.5 }, semilla: 21 });

  FND.particulas(scene, { n: 38, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 51 });
}

// el pozo del dinero: anillo de troncos, plataforma y la polea con el cubo
const pozo = new THREE.Group(); pozo.position.set(0, 0, -12); scene.add(pozo);
let cuboPozo, aguaPozo;
{
  for (let n = 0; n < 3; n++) for (let i = 0; i < 4; i++) {
    const tr = cil(pozo, 0.32, 0.32, 4.6, 0x7a5230, (i % 2 ? 2.1 : -2.1), 0.5 + n * 0.62, (i < 2 ? 2.1 : -2.1), 8);
    tr.rotation.z = Math.PI / 2; tr.rotation.y = (i < 2 ? 0 : Math.PI / 2);
  }
  caja(pozo, 6.4, 0.35, 6.4, 0xa06a38, 0, 2.2, 0);                        // plataforma de trabajo
  cil(pozo, 0.28, 0.34, 6.4, 0x6a4a2a, -2.8, 5.2, 0, 10);                 // poste de la polea
  const rueda = cil(pozo, 0.8, 0.8, 0.3, 0x4a3220, -2.8, 8.2, 0, 16); rueda.rotation.x = Math.PI / 2;
  cil(pozo, 0.05, 0.05, 4.6, 0xd9c184, -1.4, 5.9, 0, 6);                  // la cuerda
  cuboPozo = FND.prop('cubo', {}); cuboPozo.position.set(-1.4, 3.4, 0); pozo.add(cuboPozo);
  aguaPozo = caja(pozo, 4.4, 0.5, 4.4, 0x3d7bd9, 0, 0.4, 0);              // el agua de la trampa
  aguaPozo.material = new THREE.MeshBasicMaterial({ color: 0x3d7bd9, transparent: true, opacity: 0.75 });
  FND.sombra(pozo, { x: 0, z: 0, r: 4.6, op: 0.4 });
}
// la piedra de los símbolos grabados
const piedra = new THREE.Group(); piedra.position.set(6.8, 0, -8.5); scene.add(piedra);
{
  caja(piedra, 2.2, 2.8, 0.6, 0x8a8f96, 0, 1.4, 0).rotation.x = -0.12;
  for (const [sx, sy] of [[-0.5, 2.1], [0.4, 1.7], [-0.2, 1.2], [0.55, 0.8]]) bola(piedra, 0.14, 0x3a3f46, sx, sy, 0.34);
  FND.sombra(piedra, { x: 0, z: 0, r: 1.8, op: 0.4 });
}
// montoncitos de tierra de doscientos años de excavación
for (const [tx, tz, tr2] of [[-6, -15, 2.2], [7.5, -16, 1.7], [-9, -10, 1.4]]) {
  const mont = bola(scene, tr2, 0x8a6a42, tx, -tr2 * 0.45, tz); mont.scale.y = 0.5;
}

// personaje
const CFG_P = { piel: '#e8b088', iris: '#3a5a2a', pelo: '#6e4520', estiloPelo: 'sombreroAncho', ropa: '#8a6a42', vestido: '#3f9e4d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'sorpresa', 'sorpresa', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -4.8, 0, -7);
FND.sombra(scene, { x: -4.8, z: -7, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 6.5, -20], l1: [0, 6.5, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-4.8, 2.6, -7], l1: [-4.8, 2.6, -7] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [0, 2.5, -12], l1: [0, 2.5, -12] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 2.5, -12], l1: [0, 2.5, -12] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [0, 1.5, -12], l1: [0, 1.5, -12] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [-2.4, 2.5, -9.5], l1: [-2.4, 2.5, -9.5] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [0, 4.5, -14], l1: [0, 4.5, -14] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 6.5, -20], l1: [0, 6.5, -20] }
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

  prota.visible = (b !== 6);
  piedra.rotation.y = Math.sin(t * 0.8) * 0.08;
  // el cubo baja al pozo buscando el tesoro (beats 3 y 7) y sube vacío
  if (b === 2 || b === 6) cuboPozo.position.y = 3.4 - Math.sin(clamp01((t - STARTS[b]) / Math.max(0.001, (b + 1 < STARTS.length ? STARTS[b + 1] : DUR) - STARTS[b])) * Math.PI) * 2.2;
  else cuboPozo.position.y = 3.4;
  // la trampa: el agua sube e inunda el pozo en su beat
  const nivel = (b === 5) ? clamp01((t - STARTS[5]) / 4) : (b > 5 ? 1 : 0.15);
  aguaPozo.position.y = 0.4 + nivel * 1.5;
  aguaPozo.scale.y = 1 + nivel * 2.4;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
