// ================= AUTOS EN 60 · EL PRIMER AUTO DE LA HISTORIA =================
// Calle empedrada de mil ochocientos ochenta y seis al atardecer: un niño con gorra
// presenta el carruaje de tres ruedas de Karl Benz, que entra rodando, arranca a
// manivela y se marcha echando humo. 8 planos distintos, el 8 eco del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf0dcb2, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff2d8, 0x8a6a42, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6f97c4', medio: '#f2cf92', abajo: '#ffe9c0', nubes: 8, semilla: 31 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x9a8266, ancho: 360, alto: 56, y: 15, z: -125, semilla: 4 });
  FND.suelo(scene, { color: 0x9a8a72, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 8 });

  // casas bajas de la calle, faroles y el taller de Benz al fondo
  for (const [hx, hz, hc] of [[-26, -34, 0xc9a06a], [26, -36, 0xb5854d], [-34, -22, 0xd9b47c]]) {
    caja(mundo, 12, 9, 8, hc, hx, 4.5, hz);
    caja(mundo, 13, 1.2, 9, 0x8a4a32, hx, 9.6, hz);
  }
  const farolA = FND.prop('farol', { h: 4.6 }); farolA.position.set(-10, 0, -20); mundo.add(farolA);
  const farolB = FND.prop('farol', { h: 4.6 }); farolB.position.set(13, 0, -24); mundo.add(farolB);
  const cartel = FND.prop('cartel', { texto: 'TALLER', semilla: 6 }); cartel.position.set(10, 0, -27); cartel.rotation.y = -0.3; mundo.add(cartel);
  const mesa = FND.prop('mesa', {}); mesa.position.set(-13, 0, -14); mundo.add(mesa);
  const libros = FND.prop('libros', {}); libros.position.set(-13, 1.05, -14); mundo.add(libros);
  for (const [bx, bz] of [[16, -12], [18.5, -13], [-19, -18]]) { const cj = FND.prop('caja', {}); cj.position.set(bx, 0, bz); mundo.add(cj); }
  const roca1 = FND.prop('roca', { r: 0.8, semilla: 3 }); roca1.position.set(20, 0, -6); mundo.add(roca1);
  FND.marcoFrente(scene, { tema: 'ramas', color: '#7a5a30', x: 0, y: 9, z: 7, semilla: 5 });

  FND.particulas(scene, { n: 40, color: 0xffe2a8, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 23 });
}

// el carruaje de Benz: tres ruedas, asiento alto, motor trasero y manivela
const auto = new THREE.Group(); auto.position.set(-14, 0, -13); scene.add(auto);
let manivela, ruedaDel;
const humo = [];
{
  caja(auto, 5.6, 0.5, 2.6, 0x5a3a22, 0, 1.5, 0);                    // chasis de madera
  caja(auto, 2.6, 1.1, 2.2, 0x2e4a68, -0.6, 2.3, 0);                 // asiento tapizado
  caja(auto, 2.6, 1.6, 0.35, 0x2e4a68, -1.95, 2.9, 0);               // respaldo
  cil(auto, 0.55, 0.55, 1.6, 0x3a3f46, 2.1, 1.6, 0, 14);             // motor trasero
  bola(auto, 0.5, 0xc9a227, 2.1, 2.6, 0);                            // depósito dorado
  const mkRueda = (x, z, r) => {
    const g = new THREE.Group(); g.position.set(x, r, z); auto.add(g);
    const ll = cil(g, r, r, 0.22, 0x2a2a2e, 0, 0, 0, 18); ll.rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const rayo = caja(g, 0.12, r * 1.8, 0.1, 0xd9c184, 0, 0, 0.02); rayo.rotation.z = i * Math.PI / 6; }
    return g;
  };
  mkRueda(1.9, 1.45, 1.05); mkRueda(1.9, -1.45, 1.05);
  ruedaDel = mkRueda(-2.2, 0, 0.8);
  manivela = caja(auto, 0.16, 1.5, 0.16, 0x8a8f96, 2.95, 1.6, 0.9);  // manivela de arranque
  const palanca = caja(auto, 0.14, 1.7, 0.14, 0x8a5a2a, -0.2, 2.6, 0.9); palanca.rotation.z = 0.4; // palanca-timón
  FND.sombra(auto, { x: 0, z: 0, r: 3.6, op: 0.4 });
  for (let i = 0; i < 6; i++) { const h = bola(scene, 0.5, 0xd9d4c8, 4, 3 + i * 0.8, -13); h.material = new THREE.MeshBasicMaterial({ color: 0xe8e2d4, transparent: true, opacity: 0.0 }); h.userData.i = i; humo.push(h); }
}

// personaje
const CFG_P = { piel: '#e8b088', iris: '#4a3220', pelo: '#3a2a1a', estiloPelo: 'gorra', ropa: '#7a4a2a', acento: '#c9a227', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const prota = persona(scene, TEX_P[0], -5.2, 0, -8.5);
FND.sombra(scene, { x: -5.2, z: -8.5, r: 1.9, op: 0.4 });
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 6, -21], l1: [0, 6, -21] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-5.2, 2.6, -8.5], l1: [-5.2, 2.6, -8.5] },
  { p0: [-14, 9, 4], p1: [-11, 8, 0], l0: [0, 2, -13], l1: [0, 2, -13] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 2, -13], l1: [0, 2, -13] },
  { p0: [5, 4.2, -3], p1: [4, 3.6, -5], l0: [0, 1, -13], l1: [0, 1, -13] },
  { p0: [-10, 6.5, 2], p1: [-8.5, 5.8, -1], l0: [-2.6, 2.3, -10.8], l1: [-2.6, 2.3, -10.8] },
  { p0: [17, 12, 13], p1: [14, 10, 8], l0: [0, 4, -15], l1: [0, 4, -15] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 6, -21], l1: [0, 6, -21] }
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
  // el auto entra rodando en el gancho y se coloca en el centro
  if (b === 0) auto.position.x = -14 + suave(clamp01((t - STARTS[0]) / 3)) * 14;
  if (b >= 1) auto.position.x = 0;
  // la manivela gira al arrancar (beat 4) y las ruedas acompañan
  const gira = (b === 3) ? (t - STARTS[3]) * 5 : 0;
  manivela.rotation.x = gira;
  ruedaDel.rotation.x = Math.sin(t * 1.2) * 0.06;
  // en el viaje de Bertha (beat 6) el auto avanza y se aleja un poco
  if (b === 5) { auto.position.x = suave(clamp01((t - STARTS[5]) / 4)) * 7; auto.position.z = -13 - suave(clamp01((t - STARTS[5]) / 4)) * 3; }
  if (b >= 6) { auto.position.x = 7; auto.position.z = -16; }
  // humo del motor: bocanadas que suben y se desvanecen desde el beat 2
  for (const h of humo) {
    const k = ((t * 0.45 + h.userData.i * 0.17) % 1);
    h.position.set(2.2 + auto.position.x + k * 2.4, 3.2 + k * 3.4, auto.position.z + 0.4);
    h.scale.setScalar(0.5 + k * 1.5);
    h.material.opacity = (b >= 1 ? 0.4 : 0.12) * (1 - k);
  }

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
