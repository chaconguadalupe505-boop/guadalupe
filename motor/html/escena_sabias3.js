// ================= ¿SABÍAS QUE? 60 · FLAMENCOS QUE NACEN GRISES =================
// Laguna rosa al atardecer: un flamenco adulto de cuello elegante junto a su polluelo gris, que se tiñe de rosa poco a poco comiendo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2d8de, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#e88ab0', medio: '#f7c8d8', abajo: '#ffe9c4', nubes: 7, semilla: 121 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0xd88aa8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 122 });
  FND.suelo(scene, { color: 0xe8cbb0, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 123 });
  const p1 = FND.prop('cartel', { texto: 'LAGUNA ROSA', semilla: 6 }); p1.position.set(-13, 0, -20); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('planta', { semilla: 14 }); p2.position.set(14, 0, -9); p2; entorno.add(p2);
  const p3 = FND.prop('planta', { semilla: 23 }); p3.position.set(-15, 0, -13); p3; entorno.add(p3);
  const p4 = FND.prop('arbol', { h: 5.0, semilla: 29 }); p4.position.set(19, 0, -26); p4; entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.7, semilla: 5 }); p5.position.set(-18, 0, -7); p5; entorno.add(p5);
  FND.floresCampo(entorno, { n: 30, cx: 0, cz: -14, rx: 25, rz: 11, semilla: 125 });
  FND.particulas(scene, { n: 34, color: 0xffd8e8, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 124 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1.5, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1, r: 5.5, op: 0.3 });
const agua = cil(hero, 6.4, 6.4, 0.18, 0xf2a8c4, 0, 0.09, 1.5, 22);
const flamG = new THREE.Group(); flamG.position.set(-1, 0, 0); hero.add(flamG);
cil(flamG, 0.09, 0.09, 2.6, 0xd86a94, -0.5, 1.3, 0, 8);
cil(flamG, 0.09, 0.09, 2.6, 0xd86a94, 0.6, 1.3, 0.3, 8);
const cuerpoF = bola(flamG, 1.7, 0xf28bb4, 0, 3.3, 0); cuerpoF.scale.set(1.25, 0.95, 0.85);
for (const [nx, ny] of [[1.9, 3.9], [2.3, 4.7], [2.15, 5.5], [1.7, 6.1]]) bola(flamG, 0.42, 0xf28bb4, nx, ny, 0);
bola(flamG, 0.58, 0xf7a8c4, 1.45, 6.55, 0);
const pico = cil(flamG, 0.3, 0.07, 0.95, 0xf2c53d, 1.95, 6.3, 0.35, 8); pico.rotation.z = 0.7;
const pollueloPartes = [];
const pol = bola(hero, 0.85, 0x9aa0a3, 4.6, 0.95, 1.6); pollueloPartes.push(pol);
const polC = bola(hero, 0.45, 0x9aa0a3, 5.35, 1.8, 1.6); pollueloPartes.push(polC);
cil(hero, 0.05, 0.05, 0.9, 0x8a8f94, 4.4, 0.45, 1.6, 6);
cil(hero, 0.05, 0.05, 0.9, 0x8a8f94, 4.85, 0.45, 1.6, 6);
hero.userData.flam = flamG; hero.userData.polluelo = pollueloPartes;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0xf28bb4, 0xf2c53d, 0xf7a8c4, 0xd86a94, 0xe87fa5, 0x9aa0a3, 0xff8a5a, 0xf28bb4];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#6a2a3a', pelo: '#b83a5e', estiloPelo: 'trenzas', ropa: '#f28bb4', vestido: '#e87fa5', acento: '#f2c53d', camisa: '#fff2f5' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -9);
FND.sombra(scene, { x: -5.2, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [13, 9, 6], p1: [11, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [6, 4.2, -2], p1: [5, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [17, 11, 12], p1: [14, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
  hero.userData.flam.rotation.y = Math.sin(t * 0.6) * 0.08;
  hero.userData.flam.position.y = Math.sin(t * 1.1) * 0.07;
  hero.userData.polluelo.forEach(m => m.material.color.lerpColors(new THREE.Color(0x9aa0a3), new THREE.Color(0xf28bb4), clamp01(t / DUR * 1.15)));
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
