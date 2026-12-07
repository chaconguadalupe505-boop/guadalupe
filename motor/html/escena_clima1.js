// ================= CLIMA EXTREMO 60 · EL RAYO DEL CATATUMBO =================
// Noche cerrada sobre el lago de Maracaibo: un palafito iluminado, una nube
// gigante y rayos que caen sin descanso sobre el agua. 8 planos distintos, el 8
// eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x0e1626, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0x5a74a8, 0x101c2e, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xaec6ff, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#0a1226', medio: '#1c2c50', abajo: '#3a4a6e', nubes: 12, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x14263f, ancho: 360, alto: 56, y: 15, z: -125, semilla: 25 });
  FND.suelo(scene, { color: 0x1c3a5e, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 29 });

  // la orilla: rocas, arbustos y la vegetación baja del lago
  for (const [rx, rz, rr] of [[-18, -6, 1.3], [19, -8, 1.6], [-23, -16, 2.0]]) { const rk = FND.prop('roca', { r: rr, semilla: Math.abs(rx) }); rk.position.set(rx, 0, rz); mundo.add(rk); }
  for (const [ax, az] of [[-13, -4], [14, -5], [22, -18]]) { const ab = FND.prop('arbusto', { semilla: Math.abs(ax) }); ab.position.set(ax, 0, az); mundo.add(ab); }
  const farolA = FND.prop('farol', { h: 4.2 }); farolA.position.set(-7.5, 0, -9); mundo.add(farolA);
  FND.marcoFrente(scene, { tema: 'hojas', color: '#12233c', x: 0, y: 9, z: 7, semilla: 6 });

  FND.particulas(scene, { n: 70, color: 0x9ac2ff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 43 });
}

// el palafito: casa de madera sobre pilotes con la ventana encendida
const palafito = new THREE.Group(); palafito.position.set(-11, 0, -17); scene.add(palafito);
{
  for (const [px, pz] of [[-2.6, -1.6], [2.6, -1.6], [-2.6, 1.6], [2.6, 1.6]]) cil(palafito, 0.22, 0.22, 3.4, 0x5a4028, px, 1.7, pz, 8);
  caja(palafito, 7, 3.6, 4.6, 0x8a5f36, 0, 5, 0);
  const techo = caja(palafito, 8, 0.4, 5.6, 0xb5502e, 0, 7.2, 0); techo.rotation.z = 0.06;
  const vent = FND.prop('ventana', {}); vent.position.set(1.2, 5.1, 2.35); palafito.add(vent);
  FND.sombra(palafito, { x: 0, z: 0, r: 4.6, op: 0.4 });
}
// la gran nube de tormenta sobre el lago
const nube = new THREE.Group(); nube.position.set(4, 27, -46); scene.add(nube);
{
  for (const [nx, ny, nr] of [[0, 0, 7], [-6, -1, 5.4], [6, -1.2, 5.8], [-2, 2.4, 5], [3, 2, 4.6], [-9, -2.4, 4], [9, -2.6, 4.2]])
    bola(nube, nr, 0x2c3a55, nx, ny, 0);
}
// los rayos: zigzags luminosos que parpadean sobre el agua
const rayos = [];
for (let r = 0; r < 3; r++) {
  const g = new THREE.Group(); g.position.set(-4 + r * 7, 0, -44 - r * 3); scene.add(g);
  let px = 0, py = 24;
  for (let s = 0; s < 5; s++) {
    const seg = caja(g, 0.5, 3.4, 0.5, 0xfff6a8, px, py - 1.6, 0);
    seg.material = new THREE.MeshBasicMaterial({ color: 0xfff6a8, transparent: true, opacity: 0 });
    seg.rotation.z = (s % 2 ? -0.4 : 0.35); px += (s % 2 ? -1 : 1.1); py -= 3.1;
    g.userData['s' + s] = seg;
  }
  g.userData.fase = r * 2.1; rayos.push(g);
}
// la lluvia fina que acompaña a la tormenta
const lluvia = new THREE.Group(); scene.add(lluvia);
const gotas = [];
for (let i = 0; i < 50; i++) {
  const g = cil(lluvia, 0.045, 0.045, 1.0, 0x7ec3ee, -16 + Math.random() * 32, 6 + Math.random() * 14, -20 + Math.random() * 14, 6);
  g.material = new THREE.MeshBasicMaterial({ color: 0x7ec3ee, transparent: true, opacity: 0.6 });
  g.userData.v = 10 + Math.random() * 6; g.userData.y0 = g.position.y; gotas.push(g);
}

// personaje
const CFG_P = { piel: '#a06a3a', iris: '#2a1c10', pelo: '#14100c', estiloPelo: 'corto', ropa: '#f2c53d', acento: '#e83a30', camisa: '#f2c53d' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], 3.4, 0, -8);
FND.sombra(scene, { x: 3.4, z: -8, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [2, 12, -38], l1: [2, 12, -38] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [3.4, 2.6, -8], l1: [3.4, 2.6, -8] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [2, 8, -30], l1: [2, 8, -30] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [2, 8, -30], l1: [2, 8, -30] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [2, 7, -30], l1: [2, 7, -30] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [2.7, 5.3, -19], l1: [2.7, 5.3, -19] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [2, 10, -32], l1: [2, 10, -32] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [2, 12, -38], l1: [2, 12, -38] }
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
  nube.position.x = 4 + Math.sin(t * 0.24) * 1.6; // la tormenta respira sobre el lago
  // los rayos parpadean por turnos, más intensos en los beats centrales
  rayos.forEach(g => {
    const encendido = (Math.sin(t * 2.6 + g.userData.fase) > (b >= 2 && b <= 5 ? 0.55 : 0.86));
    for (let s = 0; s < 5; s++) g.userData['s' + s].material.opacity = encendido ? 0.95 : 0;
    if (encendido) luz.intensity = 2.1; else luz.intensity = 1.15;
  });
  lluvia.visible = (b === 3 || b === 4);
  if (lluvia.visible) for (const g of gotas) { g.position.y = g.userData.y0 - ((t * g.userData.v) % 16); if (g.position.y < 0.4) g.position.y += 16; }

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
