// ================= CRIMEN REAL 60 · EL CASO DE D. B. COOPER =================
// Pista de aeropuerto en una noche lluviosa de mil novecientos setenta y uno:
// un avión espera, la escalera trasera se abre y un paracaídas se pierde en la
// oscuridad. Sin violencia: solo el misterio. 8 planos, el 8 eco del 1.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0c1420, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x5a74a8, 0x0e1622, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xaec6ff, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#0a101f', medio: '#1a2742', abajo: '#33455e', nubes: 7, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x131c2c, ancho: 360, alto: 56, y: 15, z: -125, semilla: 37 });
  FND.suelo(scene, { color: 0x33383f, radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 39 });

  // luces de la pista, la torre lejana y el equipaje esperando
  for (let i = 0; i < 6; i++) { const fr = FND.prop('farol', { h: 3.6 }); fr.position.set(-24 + i * 9.5, 0, -26); mundo.add(fr); }
  caja(mundo, 5, 13, 5, 0x232c3a, 24, 6.5, -34);
  caja(mundo, 5.6, 1, 5.6, 0x33455e, 24, 13.4, -34);
  for (const [bx, bz] of [[-14, -9], [-11.5, -9.5], [15, -7]]) { const cj = FND.prop('caja', {}); cj.position.set(bx, 0, bz); mundo.add(cj); }
  const luna = FND.prop('luna', { t: 5 }); luna.position.set(-30, 38, -110); scene.add(luna);
  const cartel = FND.prop('cartel', { texto: 'VUELO 305', semilla: 3 }); cartel.position.set(12, 0, -16); cartel.rotation.y = -0.35; mundo.add(cartel);

  FND.particulas(scene, { n: 64, color: 0x8ab2e8, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 57 });
}

// el avión: fuselaje, alas, cola y la famosa escalera trasera
const avion = new THREE.Group(); avion.position.set(2, 0, -18); scene.add(avion);
let escalera;
{
  const fus = cil(avion, 2.1, 2.1, 17, 0xd8dde2, 0, 4.4, 0, 18); fus.rotation.z = Math.PI / 2;
  const nariz = bola(avion, 2.1, 0xd8dde2, 8.5, 4.4, 0); nariz.scale.x = 1.3;
  caja(avion, 3.4, 3.2, 0.5, 0x3d7bd9, -8.6, 6.4, 0);                       // cola
  caja(avion, 9, 0.35, 3.2, 0xb8bec6, -0.5, 3.4, 0).rotation.x = 0.0;      // ala central
  const ala1 = caja(avion, 8, 0.3, 2.6, 0xb8bec6, -0.5, 3.6, 4.6); ala1.rotation.x = 0.35;
  const ala2 = caja(avion, 8, 0.3, 2.6, 0xb8bec6, -0.5, 3.6, -4.6); ala2.rotation.x = -0.35;
  for (let i = 0; i < 6; i++) bola(avion, 0.32, 0xffe9a8, -4.5 + i * 2.1, 5.1, 2.05); // ventanillas encendidas
  for (const [wx, wz] of [[4.5, 2.6], [4.5, -2.6], [-5, 2.6], [-5, -2.6]]) cil(avion, 0.5, 0.5, 1.8, 0x3a3f46, wx, 1.2, wz, 10);
  escalera = caja(avion, 3.4, 0.25, 1.6, 0x8a8f96, -9.8, 2.6, 0); escalera.rotation.z = 0.0; // escalera trasera
  FND.sombra(avion, { x: 0, z: 0, r: 8, op: 0.35 });
}
// el paracaídas que se pierde en la noche
const paracaidas = new THREE.Group(); paracaidas.position.set(-6, 16, -22); scene.add(paracaidas);
{
  const copa = bola(paracaidas, 2.6, 0xe8e2d4, 0, 0, 0); copa.scale.y = 0.55;
  for (const dx of [-1.6, 0, 1.6]) cil(paracaidas, 0.035, 0.035, 2.8, 0xd9d4c8, dx * 0.7, -1.9, 0, 5);
  caja(paracaidas, 0.8, 1.1, 0.6, 0x2a2f38, 0, -3.6, 0);                   // la silueta con el maletín
  caja(paracaidas, 0.9, 0.6, 0.35, 0x6a4a2a, 0.75, -3.9, 0);
}
// los billetes que el río devolvió años después, en la orilla
const billetes = new THREE.Group(); billetes.position.set(8, 0.15, -6); scene.add(billetes);
for (let i = 0; i < 5; i++) { const bl = caja(billetes, 1.1, 0.06, 0.55, 0x7a9a6a, i * 0.5 - 1, 0.05 + i * 0.03, (i % 2) * 0.5); bl.rotation.y = i * 0.7; }

// personaje
const CFG_P = { piel: '#f6c89f', iris: '#2a2a2e', pelo: '#4a3220', estiloPelo: 'gorra', ropa: '#33455e', acento: '#f2c53d', camisa: '#e8e2d4' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'normal', 'sorpresa', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -7.6, 0, -7.5);
FND.sombra(scene, { x: -7.6, z: -7.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [-20, 13, 18], p1: [-16, 11, 12], l0: [2, 8, -26], l1: [2, 8, -26] },
  { p0: [-8, 5.5, 1], p1: [-6.5, 4.8, -2], l0: [-7.6, 2.6, -7.5], l1: [-7.6, 2.6, -7.5] },
  { p0: [14, 9, 4], p1: [11, 8, 0], l0: [2, 4, -18], l1: [2, 4, -18] },
  { p0: [-9, 7, 3], p1: [-7.5, 6.2, -1], l0: [2, 4, -18], l1: [2, 4, -18] },
  { p0: [-5, 4.2, -3], p1: [-4, 3.6, -5], l0: [2, 3, -18], l1: [2, 3, -18] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-2.8, 3.3, -12.8], l1: [-2.8, 3.3, -12.8] },
  { p0: [-17, 12, 13], p1: [-14, 10, 8], l0: [2, 6, -20], l1: [2, 6, -20] },
  { p0: [-16, 11, 12], p1: [-20, 13, 18], l0: [2, 8, -26], l1: [2, 8, -26] }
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
  billetes.visible = (b >= 6);
  // la escalera trasera se abre en el beat del salto
  escalera.rotation.z = (b >= 4) ? -0.55 : 0;
  escalera.position.y = (b >= 4) ? 1.9 : 2.6;
  // el avión despega rumbo a la noche en el beat 5 y desaparece
  if (b === 4) { const k = suave(clamp01((t - STARTS[4]) / Math.max(0.001, STARTS[5] - STARTS[4]))); avion.position.x = 2 + k * 26; avion.position.y = k * 9; }
  if (b >= 5) avion.position.set(30, 10, -18);
  // el paracaídas desciende balanceándose y se pierde entre los árboles
  paracaidas.visible = (b >= 4);
  if (b >= 4) {
    const k = clamp01((t - STARTS[4]) / 12);
    paracaidas.position.y = 16 - k * 9;
    paracaidas.position.x = -6 + Math.sin(t * 0.9) * 1.8 - k * 5;
    paracaidas.rotation.z = Math.sin(t * 0.9) * 0.14;
  }

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
