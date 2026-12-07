// ================= CINE EN 60 · EL CABALLO DE MUYBRIDGE =================
// Pista de tierra de mil ochocientos setenta y ocho: doce cámaras en fila esperan
// al caballo Sali Gardner, que cruza galopando, vuela un instante y renace en el
// disco del zoopraxiscopio. 8 planos distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe6d9b8, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x7a6a42, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 9, semilla: 12 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x8fb573, ancho: 360, alto: 56, y: 15, z: -125, semilla: 7 });
  FND.suelo(scene, { color: 0xb59a68, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 15 });

  // la cerca larga de la pista y los postes de los hilos
  for (let i = 0; i < 11; i++) caja(mundo, 0.5, 3.4, 0.5, 0x8a5a2a, -30 + i * 6, 1.7, -30);
  caja(mundo, 62, 0.4, 0.3, 0xa06a38, 0, 3.1, -30);
  caja(mundo, 62, 0.4, 0.3, 0xa06a38, 0, 1.6, -30);
  const cartel = FND.prop('cartel', { texto: 'PISTA 1878', semilla: 9 }); cartel.position.set(-14, 0, -24); cartel.rotation.y = 0.3; mundo.add(cartel);
  const arbolL = FND.prop('arbol', { h: 6.2, semilla: 14 }); arbolL.position.set(-24, 0, -28); mundo.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 5.2, semilla: 21 }); arbolR.position.set(25, 0, -26); mundo.add(arbolR);
  for (const [bx, bz, br] of [[-18, -16, 2.4], [19, -15, 2.8]]) bola(mundo, br, 0x4e8f3a, bx, br * 0.7, bz);
  FND.pasto(mundo, { n: 120, cx: 0, cz: -18, rx: 30, rz: 12, evitar: { x: 0, z: -14, r: 4 }, semilla: 21 });
  const nb = FND.prop('nube', { t: 4.6, semilla: 5 }); nb.position.set(-40, 42, -130); scene.add(nb);

  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 41 });
}

// las doce cámaras antiguas en fila, con su destello
const camaras = [], destellos = [];
for (let i = 0; i < 12; i++) {
  const g = new THREE.Group(); g.position.set(-22 + i * 4, 0, -21); scene.add(g);
  caja(g, 1.1, 1.1, 1.3, 0x4a3220, 0, 2.1, 0);
  cil(g, 0.22, 0.3, 0.7, 0x2a2a2e, 0, 2.1, 0.8, 10).rotation.x = Math.PI / 2;
  for (const dx of [-0.4, 0.4]) { const pata = cil(g, 0.07, 0.07, 1.9, 0x6a4a2a, dx, 0.95, 0, 6); pata.rotation.z = dx * 0.5; }
  const d = bola(g, 0.55, 0xffffff, 0, 2.1, 1.1); d.material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0 });
  camaras.push(g); destellos.push(d);
}
// el caballo: cuerpo, cuello, cabeza, cola y cuatro patas que galopan
const caballo = new THREE.Group(); caballo.position.set(-26, 0, -14); scene.add(caballo);
const patas = [];
{
  const cuerpo = bola(caballo, 1.9, 0x8a5a34, 0, 3.1, 0); cuerpo.scale.set(1.5, 0.95, 0.8);
  const cuello = caja(caballo, 1.5, 0.6, 0.6, 0x8a5a34, 2.4, 3.9, 0); cuello.rotation.z = 0.7;
  caja(caballo, 1.6, 0.55, 0.5, 0x7a4c2a, 3.3, 4.5, 0).rotation.z = 0.25;   // cabeza
  bola(caballo, 0.28, 0x2a2a2e, 3.95, 4.35, 0.28); bola(caballo, 0.28, 0x2a2a2e, 3.95, 4.35, -0.28); // ojos
  const cola = caja(caballo, 1.4, 0.3, 0.3, 0x4a3220, -3.1, 3.3, 0); cola.rotation.z = -0.6;
  caja(caballo, 2.4, 0.35, 1.15, 0xd2483d, 0, 3.6, 0);                      // manta roja de carrera
  for (const [px, pz] of [[1.7, 0.55], [1.7, -0.55], [-1.8, 0.55], [-1.8, -0.55]]) {
    const p = cil(caballo, 0.16, 0.13, 2.6, 0x7a4c2a, px, 1.3, pz, 8); patas.push(p);
  }
  FND.sombra(caballo, { x: 0, z: 0, r: 3.4, op: 0.4 });
}
// el zoopraxiscopio: disco giratorio con el caballo dibujado
const disco = new THREE.Group(); disco.position.set(9, 0, -10); scene.add(disco);
{
  cil(disco, 0.18, 0.24, 3.2, 0x4a3220, 0, 1.6, 0, 10);
  const plato = cil(disco, 2.6, 2.6, 0.18, 0xd9c184, 0, 3.6, 0, 26); plato.rotation.x = 0.5;
  disco.userData.plato = plato;
  for (let i = 0; i < 6; i++) { const mini = bola(disco, 0.34, 0x8a5a34, Math.cos(i * 1.047) * 1.9, 3.6 + Math.sin(i * 1.047) * 0.4, 0.35); mini.scale.set(1.5, 0.9, 0.6); }
}

// personaje
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#5a3a1a', estiloPelo: 'sombreroAncho', ropa: '#3d7bd9', vestido: '#e77fb1', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -6.4, 0, -8);
FND.sombra(scene, { x: -6.4, z: -8, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [-20, 13, 18], p1: [-16, 11, 12], l0: [0, 7, -23], l1: [0, 7, -23] },
  { p0: [-8, 5.5, 1], p1: [-6.5, 4.8, -2], l0: [-6.4, 2.6, -8], l1: [-6.4, 2.6, -8] },
  { p0: [14, 9, 4], p1: [11, 8, 0], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [-9, 7, 3], p1: [-7.5, 6.2, -1], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [-5, 4.2, -3], p1: [-4, 3.6, -5], l0: [0, 2, -15], l1: [0, 2, -15] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-3.2, 2.8, -11.5], l1: [-3.2, 2.8, -11.5] },
  { p0: [-17, 12, 13], p1: [-14, 10, 8], l0: [0, 5, -17], l1: [0, 5, -17] },
  { p0: [-16, 11, 12], p1: [-20, 13, 18], l0: [0, 7, -23], l1: [0, 7, -23] }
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
  // galope: las patas oscilan y el cuerpo sube y baja
  const galope = (b === 3 || b === 4);
  patas.forEach((p, i) => { p.rotation.z = galope ? Math.sin(t * 9 + i * 1.7) * 0.55 : Math.sin(t * 1.2 + i) * 0.05; });
  caballo.position.y = galope ? Math.abs(Math.sin(t * 9)) * 0.5 : 0;
  if (b <= 2) caballo.position.x = -26;
  if (b === 3) caballo.position.x = -26 + suave(clamp01((t - STARTS[3]) / Math.max(0.001, STARTS[4] - STARTS[3]))) * 52;
  if (b === 4) { // el instante del vuelo: avance lento y patas recogidas
    caballo.position.x = -4 + clamp01((t - STARTS[4]) / Math.max(0.001, STARTS[5] - STARTS[4])) * 8;
    patas.forEach(p => { p.rotation.z = 0.5; }); caballo.position.y = 0.65;
  }
  if (b >= 5) caballo.position.x = 26;
  // destellos de las cámaras cuando el caballo pasa (beats 4 y 5)
  destellos.forEach((d, i) => {
    const cerca = Math.abs(caballo.position.x - (-22 + i * 4)) < 2.4;
    d.material.opacity = (galope && cerca) ? 0.95 : Math.max(0, d.material.opacity - 0.08);
  });
  // el disco gira y proyecta el galope en su beat
  disco.visible = (b >= 5);
  if (b === 5) disco.userData.plato.rotation.y = (t - STARTS[5]) * 2.4;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
