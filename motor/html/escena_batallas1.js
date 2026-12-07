// ================= BATALLAS EN 60 · LA BATALLA DE TREINTA Y OCHO MINUTOS =================
// Amanecer en la costa de Zanzíbar, mil ochocientos noventa y seis: el palacio
// blanco, cinco buques en el puerto y un reloj cuyas agujas vuelan. 8 planos
// distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddba, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xffe8c8, 0x6a5a42, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7a6aa8', medio: '#e8a37c', abajo: '#ffe2ae', nubes: 8, semilla: 79 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x4a6e8a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 41 });
  FND.suelo(scene, { color: 0xcbb287, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 43 });

  // el muelle, palmeras bajas y los cañones del puerto
  for (let i = 0; i < 7; i++) caja(mundo, 1.4, 0.5, 5, 0x8a6a42, -18 + i * 6, 0.25, -6);
  const arbolL = FND.prop('arbol', { h: 6.4, semilla: 14 }); arbolL.position.set(-24, 0, -20); mundo.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 5.6, semilla: 19 }); arbolR.position.set(25, 0, -18); mundo.add(arbolR);
  for (const bx of [-13, 13]) { cil(mundo, 0.5, 0.6, 2.6, 0x3a3f46, bx, 0.8, -9, 12).rotation.x = 1.1; }
  const farolA = FND.prop('farol', { h: 4.4 }); farolA.position.set(-8, 0, -12); mundo.add(farolA);
  const cartel = FND.prop('cartel', { texto: 'ZANZÍBAR', semilla: 5 }); cartel.position.set(16, 0, -11); cartel.rotation.y = -0.3; mundo.add(cartel);

  FND.particulas(scene, { n: 36, color: 0xffe2a8, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 61 });
}

// el palacio del sultán: muros blancos, torre y cúpula, con su bandera
const palacio = new THREE.Group(); palacio.position.set(0, 0, -24); scene.add(palacio);
let bandera;
{
  caja(palacio, 15, 6.5, 5, 0xf2ead8, 0, 3.25, 0);
  caja(palacio, 15.8, 0.7, 5.8, 0xd9c9a8, 0, 6.8, 0);
  caja(palacio, 3.4, 10.5, 3.4, 0xf2ead8, -5.4, 5.25, 0);
  const cup = bola(palacio, 2.1, 0x3d9e8a, -5.4, 11.4, 0); cup.scale.y = 0.85;
  for (const wx of [-2.5, 0.5, 3.5]) { const v = FND.prop('ventana', {}); v.position.set(wx, 3.8, 2.55); palacio.add(v); }
  const puerta = FND.prop('puerta', {}); puerta.position.set(1.5, 0, 2.55); palacio.add(puerta);
  cil(palacio, 0.09, 0.09, 5.4, 0x8a8f96, 5.6, 9.4, 0, 8);
  bandera = caja(palacio, 2.6, 1.6, 0.08, 0xd2483d, 6.95, 11.2, 0);
  FND.sombra(palacio, { x: 0, z: 2, r: 8, op: 0.35 });
}
// los cinco buques en el puerto
const buques = [];
for (let i = 0; i < 5; i++) {
  const g = new THREE.Group(); g.position.set(-20 + i * 10, 0.4, -44 - (i % 2) * 5); scene.add(g);
  caja(g, 6.4, 1.6, 2.2, 0x4a3a2c, 0, 0.8, 0);
  caja(g, 6.9, 0.5, 2.5, 0x6a5138, 0, 1.8, 0);
  cil(g, 0.09, 0.09, 4.6, 0x6a5138, -1, 4, 0, 7);
  const vela = caja(g, 0.12, 3.2, 2.2, 0xf7f1de, -1, 4.2, 0.3); vela.rotation.y = 0.2;
  buques.push(g);
}
// el gran reloj: de las nueve y dos a las nueve y cuarenta
const reloj = new THREE.Group(); reloj.position.set(-9.5, 0, -10); scene.add(reloj);
let agujaMin, agujaHor;
{
  cil(reloj, 0.24, 0.3, 3.4, 0x6a4a2a, 0, 1.7, 0, 10);
  const cara = cil(reloj, 1.9, 1.9, 0.3, 0xf7f1de, 0, 4.6, 0, 24); cara.rotation.x = Math.PI / 2;
  const borde = cil(reloj, 2.05, 2.05, 0.2, 0xc9a227, 0, 4.6, -0.06, 24); borde.rotation.x = Math.PI / 2;
  agujaHor = caja(reloj, 0.16, 1.0, 0.1, 0x2a2a2e, 0, 5.0, 0.2);
  agujaMin = caja(reloj, 0.12, 1.5, 0.1, 0x2a2a2e, 0, 5.25, 0.24);
  FND.sombra(reloj, { x: 0, z: 0, r: 1.8, op: 0.4 });
}
// el humo sobre el palacio al final de la batalla
const humoP = [];
for (let i = 0; i < 5; i++) { const h = bola(scene, 1.1, 0x9a958c, -3 + i * 1.6, 10.5, -24); h.material = new THREE.MeshBasicMaterial({ color: 0xb0aba0, transparent: true, opacity: 0 }); h.userData.i = i; humoP.push(h); }

// personaje
const CFG_P = { piel: '#8a5a34', iris: '#241a10', pelo: '#14100c', estiloPelo: 'mono', ropa: '#3d7bd9', vestido: '#e8e2d4', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'sorpresa', 'normal', 'sorpresa', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], 5.6, 0, -6.5);
FND.sombra(scene, { x: 5.6, z: -6.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 8, -32], l1: [0, 8, -32] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [5.6, 2.6, -6.5], l1: [5.6, 2.6, -6.5] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [0, 4, -24], l1: [0, 4, -24] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 4, -24], l1: [0, 4, -24] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [0, 3, -24], l1: [0, 3, -24] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [2.8, 3.3, -15.2], l1: [2.8, 3.3, -15.2] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [0, 6, -26], l1: [0, 6, -26] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 8, -32], l1: [0, 8, -32] }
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

  prota.visible = (b !== 5);
  // la bandera ondea hasta que cae al final del bombardeo
  bandera.rotation.y = Math.sin(t * 3.2) * 0.3;
  if (b >= 6) { bandera.rotation.z = -1.2; bandera.position.y = 9.4; }
  // las agujas vuelan: treinta y ocho minutos en un solo beat
  const avance = (b === 5) ? clamp01((t - STARTS[5]) / Math.max(0.001, STARTS[6] - STARTS[5])) : (b > 5 ? 1 : 0);
  agujaMin.rotation.z = -avance * (38 / 60) * Math.PI * 2 - 0.2;
  agujaMin.position.set(Math.sin(agujaMin.rotation.z) * -0.72, 4.6 + Math.cos(agujaMin.rotation.z) * 0.72, 0.24);
  agujaHor.rotation.z = -2.85 - avance * 0.35;
  agujaHor.position.set(Math.sin(agujaHor.rotation.z) * -0.48, 4.6 + Math.cos(agujaHor.rotation.z) * 0.48, 0.2);
  // los buques se mecen y el humo aparece sobre el palacio
  buques.forEach((g, i) => { g.position.y = 0.4 + Math.sin(t * 1.3 + i) * 0.16; g.rotation.z = Math.sin(t * 0.9 + i) * 0.02; });
  humoP.forEach(h => {
    const k = ((t * 0.25 + h.userData.i * 0.2) % 1);
    h.position.y = 10.5 + k * 4; h.scale.setScalar(0.8 + k * 1.6);
    h.material.opacity = (b >= 5 ? 0.4 : 0) * (1 - k);
  });

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
