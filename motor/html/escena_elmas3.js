// ================= RÉCORDS Y EXTREMOS · CIENTO VEINTIDÓS AÑOS =================
// Calle antigua de Arlés con banderines y faroles: una bicicleta clásica y un reloj de torre marcan el paso de más de un siglo de vida.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe6dcc8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7aa8d8', medio: '#c8e0ee', abajo: '#ffe9c4', nubes: 8, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xc8a888, ancho: 360, alto: 56, y: 15, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xcbb693, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 103 });
  const p1 = FND.prop('cartel', { texto: 'ARLÉS', semilla: 6 }); p1.position.set(-13, 0, -20); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.6 }); p2.position.set(13, 0, -18); p2; entorno.add(p2);
  const p3 = FND.prop('mesa', {}); p3.position.set(-11, 0, -12); p3; entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(-8.6, 0, -11.6); p4.rotation.y = 0.5; entorno.add(p4);
  const p5 = FND.prop('banderines', {}); p5.position.set(0, 0, -24); p5; entorno.add(p5);
  const p6 = FND.prop('ventana', {}); p6.position.set(16, 0, -22); p6; entorno.add(p6);

  FND.particulas(scene, { n: 30, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 104 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.3 });
caja(hero, 3.4, 8.6, 3.0, 0xd8b078, 6.4, 4.3, -2);
const reloj = bola(hero, 1.35, 0xf7f1de, 6.4, 7.2, -0.4); reloj.scale.z = 0.35;
bola(hero, 0.18, 0x2e2a26, 6.4, 7.2, 0.15);
const bici = new THREE.Group(); bici.position.set(-1, 0, 1.5); hero.add(bici);
for (const rx of [-1.7, 1.7]) { const rueda = cil(bici, 0.9, 0.9, 0.14, 0x2e2a26, rx, 0.9, 0, 18); rueda.rotation.x = Math.PI / 2; }
const barra1 = caja(bici, 3.0, 0.16, 0.16, 0xc23a2e, 0, 1.55, 0); barra1.rotation.z = 0.18;
const barra2 = caja(bici, 0.16, 1.3, 0.16, 0xc23a2e, -1.35, 1.15, 0); barra2.rotation.z = 0.35;
caja(bici, 0.9, 0.14, 0.3, 0x6a4a2a, -0.5, 1.95, 0);
caja(bici, 1.1, 0.14, 0.14, 0x2e2a26, 1.75, 2.0, 0);
hero.userData.bici = bici;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0xc8a03a, 0xd8b078, 0xe8b4c8, 0xc23a2e, 0x8ab8e8, 0xf7f1de, 0x9ec49a, 0xc8a03a];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#4a2e1e', pelo: '#e8e2d2', estiloPelo: 'mono', ropa: '#7a4a6a', vestido: '#a86a8a', acento: '#f2c53d', camisa: '#f7ecec' };
const CARAS_P = ['sorpresa', 'feliz', 'feliz', 'feliz', 'normal', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9);
FND.sombra(scene, { x: -5.6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [22, 13, 18], p1: [18, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [10, 5.5, 1], p1: [8.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [15, 9, 6], p1: [13, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [11, 7, 3], p1: [9.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [8, 4.2, -2], p1: [7, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [12, 6.5, 2], p1: [10.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [19, 11, 12], p1: [16, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [18, 11, 12], p1: [22, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
  hero.userData.bici.position.x = -1 + (b === 3 ? (kBeat * 3.4 - 1.7) : Math.sin(t * 0.5) * 0.4);
  hero.userData.bici.position.y = Math.abs(Math.sin(t * 2.2)) * 0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
