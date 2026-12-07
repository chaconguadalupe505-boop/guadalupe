// ================= TU CUERPO EN 60 · POR QUÉ BOSTEZAMOS =================
// Rincón acogedor de lectura con un cerebro gigante rosado y un ventilador que lo enfría; una niña de pelo corto bosteza junto a la mesa de libros.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8ddf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8ab8e8', medio: '#cfe4f7', abajo: '#ffe4ee', nubes: 7, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xa8c898, ancho: 360, alto: 56, y: 15, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0xd8b898, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 63 });
  const p1 = FND.prop('mesa', {}); p1.position.set(9, 0, -13); p1; entorno.add(p1);
  const p2 = FND.prop('silla', {}); p2.position.set(12.5, 0, -12); p2.rotation.y = -0.5; entorno.add(p2);
  const p3 = FND.prop('libros', {}); p3.position.set(9, 0, -13.4); p3; entorno.add(p3);
  const p4 = FND.prop('ventana', {}); p4.position.set(-14, 0, -22); p4; entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.2 }); p5.position.set(-10, 0, -16); p5; entorno.add(p5);
  const p6 = FND.prop('planta', { semilla: 15 }); p6.position.set(16, 0, -20); p6; entorno.add(p6);

  FND.particulas(scene, { n: 34, color: 0xffffff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 64 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(2.5, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 5, op: 0.3 });
const cerebroG = new THREE.Group(); cerebroG.position.set(0, 4.6, 0); hero.add(cerebroG);
const cere = bola(cerebroG, 2.6, 0xf28bb4, 0, 0, 0); cere.scale.set(1.15, 0.85, 0.95);
for (const [bx, by, bz] of [[-1.7, 0.9, 0.9], [1.7, 0.9, 0.9], [-1.2, -0.7, 1.2], [1.2, -0.7, 1.2], [0, 1.4, -0.6]]) bola(cerebroG, 1.05, 0xf7a8c4, bx, by, bz);
cil(hero, 0.35, 0.5, 1.8, 0xe87fa5, 0, 1.9, 0, 10);
const aspas = new THREE.Group(); aspas.position.set(-5.5, 3.4, 1.5); hero.add(aspas);
for (let i = 0; i < 3; i++) { const a = caja(aspas, 0.7, 2.4, 0.12, 0x9adbe8, 0, 1.0, 0); const piv = new THREE.Group(); piv.rotation.z = i * 2.09; piv.add(a); aspas.add(piv); a.position.y = 1.0; }
cil(hero, 0.18, 0.24, 3.2, 0x7a8a9a, -5.5, 1.6, 1.5, 8);
hero.userData.cerebro = cerebroG; hero.userData.aspas = aspas;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0xf28bb4, 0x9adbe8, 0xb8a8e8, 0x7ec8e8, 0xf7d774, 0xa8d898, 0xf7a8c4, 0xf28bb4];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#5a3a6a', pelo: '#7a3a8a', estiloPelo: 'corto', ropa: '#8ab8e8', vestido: '#b8a8e8', acento: '#f28bb4', camisa: '#f7f1de' };
const CARAS_P = ['normal', 'feliz', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.0, 0, -9);
FND.sombra(scene, { x: -5.0, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 13, 18], p1: [15, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [7, 5.5, 1], p1: [5.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [12, 9, 6], p1: [10, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [8, 7, 3], p1: [6.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [5, 4.2, -2], p1: [4, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [9, 6.5, 2], p1: [7.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [16, 11, 12], p1: [13, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [15, 11, 12], p1: [19, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
  hero.userData.cerebro.rotation.y = Math.sin(t * 0.5) * 0.15;
  hero.userData.cerebro.scale.setScalar(1 + (b === 3 ? 0.05 * Math.sin(t * 4) : 0.02 * Math.sin(t * 2)));
  hero.userData.aspas.rotation.z = t * (b === 3 ? 7 : 0.6);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
