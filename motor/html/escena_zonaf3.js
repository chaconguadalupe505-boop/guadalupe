// ================= ZONA FUTURA · LA CASA QUE SE IMPRIME EN UN DÍA =================
// Obra futurista al amanecer: un pórtico impresor gigante construye una casa de concreto capa a capa mientras un niño con gorra supervisa.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfe8ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fb2d9', medio: '#cfe8f2', abajo: '#ffe9c4', nubes: 8, semilla: 31 });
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
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x9fb4c8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 32 });
  FND.suelo(scene, { color: 0xb8a888, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 33 });
  const p1 = FND.prop('cartel', { texto: 'CASA 3D', semilla: 6 }); p1.position.set(-12, 0, -20); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.6 }); p2.position.set(13, 0, -19); p2; entorno.add(p2);
  const p3 = FND.prop('caja', {}); p3.position.set(-16, 0, -12); p3; entorno.add(p3);
  const p4 = FND.prop('caja', {}); p4.position.set(-15, 0, -14.5); p4.rotation.y = 0.4; entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.8, semilla: 4 }); p5.position.set(17, 0, -8); p5; entorno.add(p5);
  const p6 = FND.prop('cerca', { }); p6.position.set(-20, 0, -24); p6; entorno.add(p6);

  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 34 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.35 });
const capasCasa = [];
for (let i = 0; i < 6; i++) capasCasa.push(caja(hero, 7 - i * 0.15, 0.85, 5.5, i % 2 ? 0xd8cfc0 : 0xc4b096, 0, 0.45 + i * 0.87, 0));
caja(hero, 7.6, 0.5, 6.1, 0x8a4a3a, 0, 5.75, 0);
caja(hero, 0.55, 8.8, 0.55, 0x3d7bd9, -5.4, 4.4, -3.6);
caja(hero, 0.55, 8.8, 0.55, 0x3d7bd9, 5.4, 4.4, -3.6);
caja(hero, 11.4, 0.6, 0.6, 0x3d7bd9, 0, 8.8, -3.6);
const cabezal = new THREE.Group(); cabezal.position.set(0, 7.9, -3.6); hero.add(cabezal);
caja(cabezal, 1.5, 1.1, 1.3, 0xf2a03d, 0, 0, 0);
cil(cabezal, 0.1, 0.45, 1.1, 0xd2483d, 0, -1.0, 0, 10);
hero.userData.capas = capasCasa; hero.userData.cabezal = cabezal;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0x3d7bd9, 0xf2a03d, 0xd8cfc0, 0xd2483d, 0x8a4a3a, 0x57b84a, 0xf2c53d, 0x3d7bd9];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#2e2a26', estiloPelo: 'gorra', ropa: '#3d7bd9', vestido: '#f2a03d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -9);
FND.sombra(scene, { x: -5.2, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.cabezal.position.x = -4.2 + 8.4 * (b % 2 ? kBeat : 1 - kBeat);
  hero.userData.capas.forEach((c, i) => { const p = clamp01(t / DUR * 1.2 - i * 0.1); c.visible = p > 0.02; c.scale.x = Math.max(0.05, p); });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
