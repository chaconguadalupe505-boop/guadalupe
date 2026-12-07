// ================= CIVILIZACIONES EN 60 · LOS MAYAS Y EL CERO =================
// Selva luminosa con una pirámide escalonada: una niña señala la estela donde
// brilla el glifo del cero, el número que los mayas usaron siglos antes que
// Europa. 8 planos distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdcecc8, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4aa8d8', medio: '#b8e6ee', abajo: '#ffe9b0', nubes: 9, semilla: 89 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x4e8f5a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 53 });
  FND.suelo(scene, { color: 0x77a04e, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 59 });

  // la selva que rodea la plaza: árboles, plantas y banderines de fiesta
  const arbolL = FND.prop('arbol', { h: 7.6, semilla: 14 }); arbolL.position.set(-23, 0, -26); mundo.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 6.6, semilla: 27, frutos: 0xf2a03d }); arbolR.position.set(24, 0, -24); mundo.add(arbolR);
  for (const [px, pz, ps] of [[-15, -14, 12], [16, -13, 19], [-19, -6, 5]]) { const pl = FND.prop('planta', { semilla: ps }); pl.position.set(px, 0, pz); pl.scale.setScalar(1.8); mundo.add(pl); }
  const band = FND.prop('banderines', { semilla: 8 }); band.position.set(-12, 0, -19); band.scale.setScalar(1.8); mundo.add(band);
  for (const [rx, rz, rr] of [[19, -6, 1.0], [-11, -5, 0.8]]) { const rk = FND.prop('roca', { r: rr, semilla: Math.abs(rx) }); rk.position.set(rx, 0, rz); mundo.add(rk); }
  FND.pasto(mundo, { n: 150, cx: 0, cz: -16, rx: 29, rz: 13, evitar: { x: 3, z: -16, r: 7 }, semilla: 21 });
  FND.floresCampo(mundo, { n: 34, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 3, z: -16, r: 6.5 }, semilla: 33 });
  // el sol alto de la selva
  const sol = new THREE.Group(); sol.position.set(26, 32, -90); scene.add(sol);
  const discoS = new THREE.Mesh(new THREE.CircleGeometry(5.5, 26), new THREE.MeshBasicMaterial({ color: 0xffd83d, fog: false })); sol.add(discoS);
  const haloS = new THREE.Mesh(new THREE.CircleGeometry(9, 26), new THREE.MeshBasicMaterial({ color: 0xffe98a, transparent: true, opacity: 0.35, fog: false })); haloS.position.z = -1; sol.add(haloS);

  FND.particulas(scene, { n: 42, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 71 });
}

// la pirámide escalonada con su templo y su escalinata
const piramide = new THREE.Group(); piramide.position.set(5, 0, -22); scene.add(piramide);
{
  const niveles = [[15, 2.2], [12, 2.2], [9, 2.2], [6.4, 2.2]];
  niveles.forEach(([an, al], i) => caja(piramide, an, al, an * 0.8, i % 2 ? 0xb8a888 : 0xc4b494, 0, al / 2 + i * 2.2, 0));
  caja(piramide, 4.6, 2.8, 4, 0xa89878, 0, 10.2, 0);                        // el templo
  caja(piramide, 5.2, 0.5, 4.6, 0x8a7a5c, 0, 11.9, 0);
  const esc = caja(piramide, 2.6, 0.4, 11.5, 0xd9c9a8, 0, 4.4, 5.6); esc.rotation.x = 0.72; // la escalinata
  FND.sombra(piramide, { x: 0, z: 3, r: 9, op: 0.35 });
}
// la estela del cero: piedra tallada con el glifo en forma de concha
const estela = new THREE.Group(); estela.position.set(-4.5, 0, -11); scene.add(estela);
let glifoCero;
{
  caja(estela, 2.6, 4.6, 0.7, 0x9a9484, 0, 2.3, 0);
  caja(estela, 3.0, 0.5, 0.9, 0x8a8474, 0, 4.85, 0);
  glifoCero = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.3, 10, 22), TOON(0xf2c53d));
  glifoCero.position.set(0, 3.1, 0.45); glifoCero.scale.y = 0.78; estela.add(glifoCero); // el cero, como un ojo
  bola(estela, 0.22, 0x3a3f46, 0, 3.1, 0.5);
  for (const [gx, gy] of [[-0.7, 1.5], [0.7, 1.5], [0, 0.8]]) bola(estela, 0.15, 0x5a544a, gx, gy, 0.4);
  FND.sombra(estela, { x: 0, z: 0, r: 2.1, op: 0.42 });
}
// el disco del calendario que gira despacio junto a la estela
const calendario = new THREE.Group(); calendario.position.set(8.5, 0, -9); scene.add(calendario);
{
  const discoC = cil(calendario, 2.3, 2.3, 0.35, 0xb8a888, 0, 2.6, 0, 26); discoC.rotation.x = Math.PI / 2 - 0.25;
  calendario.userData.disco = discoC;
  for (let i = 0; i < 8; i++) caja(calendario, 0.4, 0.4, 0.42, 0x8a7a5c, Math.cos(i * 0.785) * 1.7, 2.6 + Math.sin(i * 0.785) * 1.7, 0.42);
  cil(calendario, 0.22, 0.28, 2.2, 0x8a7a5c, 0, 1.1, -0.3, 9);
  FND.sombra(calendario, { x: 0, z: 0, r: 2.2, op: 0.4 });
}

// personaje
const CFG_P = { piel: '#a06a3a', iris: '#2a1c10', pelo: '#1c1410', estiloPelo: 'trenzas', ropa: '#3f9e4d', vestido: '#e8572a', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -8.6, 0, -7.5);
FND.sombra(scene, { x: -8.6, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [-20, 13, 18], p1: [-16, 11, 12], l0: [0, 7, -22], l1: [0, 7, -22] },
  { p0: [-8, 5.5, 1], p1: [-6.5, 4.8, -2], l0: [-8.6, 2.6, -7.5], l1: [-8.6, 2.6, -7.5] },
  { p0: [14, 9, 4], p1: [11, 8, 0], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [-9, 7, 3], p1: [-7.5, 6.2, -1], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [-5, 4.2, -3], p1: [-4, 3.6, -5], l0: [0, 2, -14], l1: [0, 2, -14] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-4.3, 2.8, -10.8], l1: [-4.3, 2.8, -10.8] },
  { p0: [-17, 12, 13], p1: [-14, 10, 8], l0: [0, 5, -16], l1: [0, 5, -16] },
  { p0: [-16, 11, 12], p1: [-20, 13, 18], l0: [0, 7, -22], l1: [0, 7, -22] }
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

  prota.visible = (b !== 3);
  // el glifo del cero brilla y late cuando se habla de él (beats 2 y 3)
  const brilla = (b === 1 || b === 2);
  glifoCero.scale.set(1 + (brilla ? Math.sin(t * 3.4) * 0.1 + 0.12 : 0), 0.78 + (brilla ? Math.sin(t * 3.4) * 0.08 : 0), 1);
  glifoCero.rotation.z = Math.sin(t * 1.1) * 0.05;
  // el calendario gira despacio, contando los días de los mayas
  calendario.userData.disco.rotation.z = t * 0.15;
  calendario.rotation.y = Math.sin(t * 0.4) * 0.1;
  estela.position.y = (b === 7) ? Math.sin(t * 1.5) * 0.03 : 0;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
