// ================= VIDEOJUEGOS EN 60 · PAC-MAN NACIÓ DE UNA PIZZA =================
// Sala de recreativos nocturna con neón: un laberinto azul, puntitos brillantes,
// cuatro fantasmas de colores y un héroe amarillo que no para de comer. 8 planos
// distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x141428, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x8a9ae8, 0x1c1c38, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xb8c4ff, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#101030', medio: '#26306e', abajo: '#4a2a6e', nubes: 4, semilla: 47 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x1c2440, ancho: 360, alto: 56, y: 15, z: -125, semilla: 13 });
  FND.suelo(scene, { color: 0x23233f, radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 19 });

  // máquinas recreativas laterales con pantallas encendidas y banderines de neón
  for (const [mx, mz, mc] of [[-16, -22, 0xd2483d], [17, -23, 0x3d7bd9], [-21, -12, 0x3f9e4d]]) {
    caja(mundo, 3.4, 5.6, 2.4, mc, mx, 2.8, mz);
    const pan = caja(mundo, 2.6, 2.2, 0.2, 0x9adfff, mx, 3.9, mz + 1.25); pan.material = new THREE.MeshBasicMaterial({ color: 0x9adfff });
    caja(mundo, 2.6, 0.5, 0.9, 0x2a2a3e, mx, 1.9, mz + 1.3);
  }
  const band = FND.prop('banderines', { semilla: 8 }); band.position.set(0, 0, -26); band.scale.setScalar(2.2); mundo.add(band);
  const cartel = FND.prop('cartel', { texto: 'ARCADE', semilla: 4 }); cartel.position.set(12, 0, -18); cartel.rotation.y = -0.4; mundo.add(cartel);
  const farolA = FND.prop('farol', { h: 4.2 }); farolA.position.set(-9, 0, -19); mundo.add(farolA);

  FND.particulas(scene, { n: 52, color: 0x9adfff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 29 });
}

// el laberinto azul y sus puntitos comestibles
const lab = new THREE.Group(); scene.add(lab);
const puntitos = [];
{
  for (const [wx, wz, ww] of [[-11, -19, 9], [11, -19, 9], [-11, -8, 9], [11, -8, 9], [0, -24, 13], [-16, -13.5, 0.8], [16, -13.5, 0.8]])
    caja(lab, ww, 1.5, 0.8, 0x2a3fd9, wx, 0.75, wz);
  for (let i = 0; i < 16; i++) { const p = bola(lab, 0.3, 0xfff2b0, -14 + i * 1.85, 0.55, -13.5); puntitos.push(p); }
  for (let i = 0; i < 8; i++) { const p = bola(lab, 0.3, 0xfff2b0, -14 + i * 1.85, 0.55, -21.5); puntitos.push(p); }
  FND.sombra(lab, { x: 0, z: -14, r: 6, op: 0.3 });
}
// Pac-Man: bola amarilla con la boca que se abre y se cierra
const pac = new THREE.Group(); pac.position.set(-14, 1.1, -13.5); scene.add(pac);
let bocaPac;
{
  bola(pac, 1.15, 0xf7d038, 0, 0, 0);
  bocaPac = caja(pac, 1.3, 0.85, 2.0, 0x14142c, 0.85, 0, 0);
  bola(pac, 0.16, 0x14142c, -0.2, 0.55, 0.75);
}
// los cuatro fantasmas: rojo, rosa, celeste y naranja
const fantasmas = [];
for (const [fc, fx] of [[0xe83a30, 6], [0xf2a0c0, 9.5], [0x4ad2e8, 13], [0xf79a2e, 16.5]]) {
  const g = new THREE.Group(); g.position.set(fx, 0, -13.5); scene.add(g);
  const cab = bola(g, 1.0, fc, 0, 1.9, 0); cab.scale.y = 1.15;
  caja(g, 1.9, 1.1, 1.9, fc, 0, 0.85, 0);
  bola(g, 0.24, 0xffffff, -0.35, 2.2, 0.85); bola(g, 0.24, 0xffffff, 0.35, 2.2, 0.85);
  bola(g, 0.12, 0x2430c8, -0.35, 2.2, 1.05); bola(g, 0.12, 0x2430c8, 0.35, 2.2, 1.05);
  fantasmas.push(g);
}
// la pizza que lo inspiró todo, sobre una mesa
const pizza = new THREE.Group(); pizza.position.set(-8.5, 0, -7); scene.add(pizza);
{
  const mesaP = FND.prop('mesa', {}); pizza.add(mesaP);
  const base = cil(pizza, 1.5, 1.5, 0.22, 0xf2c53d, 0, 1.12, 0, 20);
  cil(pizza, 1.55, 1.55, 0.1, 0xd98a3d, 0, 1.06, 0, 20);
  for (const [px, pz] of [[0.6, 0.4], [-0.7, 0.5], [0.1, -0.8], [-0.4, -0.2]]) bola(pizza, 0.24, 0xc23a2e, px, 1.28, pz);
  const falta = caja(pizza, 1.5, 0.3, 1.1, 0x23233f, 1.15, 1.14, -0.5); falta.rotation.y = 0.6; // la rebanada que falta
}

// personaje
const CFG_P = { piel: '#c98a5a', iris: '#2a2a2e', pelo: '#1c1c22', estiloPelo: 'gorra', ropa: '#e83a30', acento: '#f7d038', camisa: '#2a2a3e' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], 4.8, 0, -6.5);
FND.sombra(scene, { x: 4.8, z: -6.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 5.5, -22], l1: [0, 5.5, -22] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [4.8, 2.6, -6.5], l1: [4.8, 2.6, -6.5] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [0, 1.5, -14], l1: [0, 1.5, -14] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 1.5, -14], l1: [0, 1.5, -14] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [0, 0.5, -14], l1: [0, 0.5, -14] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [2.4, 2.0, -10.2], l1: [2.4, 2.0, -10.2] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [0, 3.5, -16], l1: [0, 3.5, -16] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 5.5, -22], l1: [0, 5.5, -22] }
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

  prota.visible = (b !== 4);
  pizza.visible = (b <= 1 || b === 7);
  // Pac-Man recorre la fila comiendo puntitos (beats 3 y 4)
  const come = (b === 2 || b === 3);
  if (b < 2) pac.position.x = -14;
  if (come) pac.position.x = -14 + suave(clamp01((t - STARTS[b]) / Math.max(0.001, (b + 1 < STARTS.length ? STARTS[b + 1] : DUR) - STARTS[b]))) * (b === 2 ? 14 : 14);
  if (b >= 4) pac.position.x = 14;
  bocaPac.scale.y = 0.4 + Math.abs(Math.sin(t * 7)) * 0.9; // paku paku
  puntitos.forEach((p, i) => { p.visible = !(come && pac.position.x > p.position.x - 0.5) && !(b >= 4 && i < 20); });
  // los fantasmas flotan y persiguen; en el beat 5 huyen despacio
  fantasmas.forEach((g, i) => {
    g.position.y = Math.sin(t * 2.2 + i * 1.4) * 0.22;
    if (b === 3) g.position.x = 6 + i * 3.5 - clamp01((t - STARTS[3]) / 5) * 4;
    if (b === 4) g.position.x = 6 + i * 3.5 + clamp01((t - STARTS[4]) / 5) * 5;
  });

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
