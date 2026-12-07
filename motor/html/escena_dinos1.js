// ================= DINOSAURIOS EN 60 · EL T. REX NO PODÍA CORRER =================
// Bosque prehistórico de helechos gigantes: el rey de los dinosaurios camina
// despacio, paso a paso, porque sus huesos no aguantarían una carrera. 8 planos
// distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd4e6c2, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a6e34, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#c2e8c8', abajo: '#ffedb8', nubes: 8, semilla: 83 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x3f6e3a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 43 });
  FND.suelo(scene, { color: 0x5da244, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 47 });

  // helechos y árboles prehistóricos alrededor del claro
  for (const [px, pz, ps] of [[-14, -18, 12], [15, -20, 19], [-20, -8, 5], [21, -9, 23], [7, -24, 31]]) {
    const pl = FND.prop('planta', { semilla: ps }); pl.position.set(px, 0, pz); pl.scale.setScalar(2.6); mundo.add(pl);
  }
  const arbolL = FND.prop('arbol', { h: 8.2, semilla: 14 }); arbolL.position.set(-25, 0, -27); mundo.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 7.0, semilla: 27 }); arbolR.position.set(26, 0, -25); mundo.add(arbolR);
  for (const [rx, rz, rr] of [[-9, -6, 1.0], [13, -5, 0.8]]) { const rk = FND.prop('roca', { r: rr, semilla: Math.abs(rx) }); rk.position.set(rx, 0, rz); mundo.add(rk); }
  const tronco = FND.prop('tronco', { semilla: 9 }); tronco.position.set(-17, 0, -13); mundo.add(tronco);
  FND.pasto(mundo, { n: 190, cx: 0, cz: -16, rx: 30, rz: 14, evitar: { x: 4, z: -14, r: 6 }, semilla: 21 });
  FND.floresCampo(mundo, { n: 26, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 4, z: -14, r: 5.5 }, semilla: 33 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a24', x: 0, y: 9, z: 7, semilla: 4 });

  FND.particulas(scene, { n: 44, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 67 });
}

// el tiranosaurio rex: cuerpo enorme, cabeza gigante, bracitos y cola larga
const rex = new THREE.Group(); rex.position.set(7, 0, -16); scene.add(rex);
let pataI, pataD, mandibula, cabezaRex;
{
  const cuerpo = bola(rex, 3.1, 0x7a8a4a, 0, 5.2, 0); cuerpo.scale.set(1.45, 1.0, 0.85);
  const cola = cil(rex, 0.35, 1.5, 6.4, 0x7a8a4a, -6.6, 5.6, 0, 10); cola.rotation.z = 1.25;
  cabezaRex = new THREE.Group(); cabezaRex.position.set(4.6, 6.6, 0); rex.add(cabezaRex);
  caja(cabezaRex, 3.6, 1.7, 1.9, 0x84945a, 0.9, 0.5, 0);
  bola(cabezaRex, 0.3, 0xf2c53d, 1.3, 1.05, 0.95); bola(cabezaRex, 0.3, 0xf2c53d, 1.3, 1.05, -0.95); // ojos
  mandibula = caja(cabezaRex, 3.2, 0.55, 1.7, 0x6e7f42, 0.8, -0.55, 0);
  for (let i = 0; i < 6; i++) { bola(cabezaRex, 0.14, 0xffffff, -0.5 + i * 0.5, -0.15, 0.8); bola(cabezaRex, 0.14, 0xffffff, -0.5 + i * 0.5, -0.15, -0.8); } // dientes
  pataI = cil(rex, 0.62, 0.5, 4.4, 0x6e7f42, 1.6, 2.2, 1.15, 10);
  pataD = cil(rex, 0.62, 0.5, 4.4, 0x6e7f42, 1.6, 2.2, -1.15, 10);
  cil(rex, 0.2, 0.16, 1.6, 0x7a8a4a, 3.4, 4.2, 1.2, 8).rotation.z = 0.7;  // bracito
  cil(rex, 0.2, 0.16, 1.6, 0x7a8a4a, 3.4, 4.2, -1.2, 8).rotation.z = 0.7; // bracito
  FND.sombra(rex, { x: 0, z: 0, r: 5.4, op: 0.45 });
}
// las huellas gigantes que deja al caminar
for (let i = 0; i < 5; i++) FND.sombra(scene, { x: -12 + i * 4.4, z: -13.5 + (i % 2) * 2.2, r: 1.5, op: 0.3 });
// un dinosaurio pequeño que huye despavorido en su beat
const mini = new THREE.Group(); mini.position.set(-16, 0, -9); scene.add(mini);
{
  const cm = bola(mini, 0.9, 0xd98a4a, 0, 1.5, 0); cm.scale.set(1.4, 0.95, 0.8);
  caja(mini, 1.0, 0.4, 0.4, 0xd98a4a, 1.2, 2.0, 0).rotation.z = 0.5;
  const col = cil(mini, 0.1, 0.45, 2.2, 0xd98a4a, -1.9, 1.7, 0, 8); col.rotation.z = 1.2;
  cil(mini, 0.13, 0.11, 1.3, 0xc47a3a, 0.6, 0.65, 0.35, 7); cil(mini, 0.13, 0.11, 1.3, 0xc47a3a, 0.6, 0.65, -0.35, 7);
  FND.sombra(mini, { x: 0, z: 0, r: 1.5, op: 0.35 });
}

// personaje
const CFG_P = { piel: '#c98a5a', iris: '#2a4a1c', pelo: '#241a10', estiloPelo: 'corto', ropa: '#b5502e', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -6.2, 0, -6.5);
FND.sombra(scene, { x: -6.2, z: -6.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [5, 9, -24], l1: [5, 9, -24] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-6.2, 2.6, -6.5], l1: [-6.2, 2.6, -6.5] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [5, 5, -16], l1: [5, 5, -16] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [5, 5, -16], l1: [5, 5, -16] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [5, 4, -16], l1: [5, 4, -16] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [-0.6, 3.8, -11.2], l1: [-0.6, 3.8, -11.2] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [5, 7, -18], l1: [5, 7, -18] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [5, 9, -24], l1: [5, 9, -24] }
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

  prota.visible = (b !== 1);
  // el rex camina: pasos lentos y pesados, sin correr jamás (beats 2 a 4)
  const camina = (b >= 1 && b <= 3);
  pataI.rotation.z = camina ? Math.sin(t * 1.7) * 0.22 : 0;
  pataD.rotation.z = camina ? Math.sin(t * 1.7 + Math.PI) * 0.22 : 0;
  rex.position.y = camina ? Math.abs(Math.sin(t * 1.7)) * 0.16 : 0;
  if (b === 1) rex.position.x = 7 - clamp01((t - STARTS[1]) / Math.max(0.001, STARTS[2] - STARTS[1])) * 3;
  if (b >= 2) rex.position.x = 4;
  cabezaRex.rotation.z = Math.sin(t * 0.7) * 0.05 - (b === 5 ? 0.22 : 0);
  mandibula.rotation.z = (b === 5) ? -0.28 - Math.sin(t * 2.2) * 0.1 : -0.04; // la mordida trituradora
  // el pequeño huye corriendo en el beat 5: él sí puede correr
  mini.visible = (b === 4);
  if (b === 4) mini.position.x = -16 + clamp01((t - STARTS[4]) / Math.max(0.001, STARTS[5] - STARTS[4])) * 34;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
