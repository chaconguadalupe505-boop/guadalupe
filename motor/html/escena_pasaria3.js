// ================= ¿QUÉ PASARÍA SI…? · LA TIERRA DEJA DE GIRAR =================
// Escenario cósmico nocturno: la Tierra gigante gira y se frena sobre un valle oscuro, con la Luna mirando y una niña de trenzas como testigo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x1c2440, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#101736', medio: '#2c3a6e', abajo: '#5a4a7a', nubes: 5, semilla: 41 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x2c3a5e, ancho: 360, alto: 56, y: 15, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0x3a4a3a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 43 });
  const p1 = FND.prop('luna', {}); p1.position.set(18, 0, -30); p1; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.6, semilla: 8 }); p2.position.set(-19, 0, -26); p2; entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.3, semilla: 5 }); p3.position.set(15, 0, -10); p3; entorno.add(p3);
  const p4 = FND.prop('farol', { h: 4.4 }); p4.position.set(-11, 0, -17); p4; entorno.add(p4);
  const p5 = FND.prop('nube', { t: 4.2, semilla: 9 }); p5.position.set(-30, 38, -60); p5; entorno.add(p5);
  FND.pasto(entorno, { n: 90, cx: 0, cz: -16, rx: 28, rz: 13, semilla: 45 });
  FND.particulas(scene, { n: 70, color: 0xcfe0ff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 44 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(2, 6.0, -21); scene.add(hero);
const tierraG = new THREE.Group(); hero.add(tierraG);
bola(tierraG, 4.8, 0x2e6fd9, 0, 0, 0);
for (const [cx, cy, cz, cs] of [[-1.9, 1.3, 4.1, 1.5], [1.8, -0.8, 4.2, 1.2], [0.4, 2.6, 3.8, 1.0], [-2.6, -1.6, 3.6, 1.1]]) {
  const cont = bola(tierraG, cs, 0x4e9e4a, cx, cy, cz); cont.scale.set(1.2, 0.9, 0.45);
}
const lunaP = bola(hero, 1.5, 0xd8dce8, 8.6, 3.2, -2); lunaP.scale.z = 0.6;
hero.userData.tierraG = tierraG;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0x2e6fd9, 0xd2483d, 0x3d9ed9, 0xf2c53d, 0xff8a3d, 0x9ab8ff, 0x8a6ae8, 0x2e6fd9];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#3a2a4a', pelo: '#4a2a18', estiloPelo: 'trenzas', ropa: '#5a4a9e', vestido: '#8a6ae8', acento: '#f2c53d', camisa: '#e8e4f7' };
const CARAS_P = ['sorpresa', 'sorpresa', 'sorpresa', 'normal', 'sorpresa', 'normal', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9);
FND.sombra(scene, { x: -5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [21, 13, 18], p1: [17, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [9, 5.5, 1], p1: [7.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [14, 9, 6], p1: [12, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [10, 7, 3], p1: [8.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [7, 4.2, -2], p1: [6, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [11, 6.5, 2], p1: [9.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [18, 11, 12], p1: [15, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [17, 11, 12], p1: [21, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
  hero.userData.tierraG.rotation.y = t * (b < 2 ? 0.85 : (b < 4 ? 0.3 : 0.03));
  hero.position.y = 6.0 + Math.sin(t * 0.8) * 0.3;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
