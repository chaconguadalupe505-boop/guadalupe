// ================= PLANETA EXTREMO · DANAKIL, OTRO PLANETA EN LA TIERRA =================
// Desierto de colores al mediodía: terrazas de azufre amarillo, verde y naranja, un volcán con lago de lava y bloques de sal bajo un sol brutal.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddb8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#e8a84a', medio: '#f7d9a0', abajo: '#f2e3c0', nubes: 4, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xc47a3a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0xe8d9a8, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 53 });
  const p1 = FND.prop('roca', { r: 1.4, semilla: 3 }); p1.position.set(-17, 0, -14); p1; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 0.9, semilla: 7 }); p2.position.set(18, 0, -18); p2; entorno.add(p2);
  const p3 = FND.prop('cartel', { texto: 'DANAKIL', semilla: 6 }); p3.position.set(-13, 0, -21); p3.rotation.y = 0.3; entorno.add(p3);
  const p4 = FND.prop('planta', { semilla: 12 }); p4.position.set(14, 0, -7); p4; entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.7, semilla: 11 }); p5.position.set(-8, 0, -6); p5; entorno.add(p5);

  FND.particulas(scene, { n: 36, color: 0xffe9b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 54 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.3 });
cil(hero, 5.4, 6.0, 0.8, 0xf2c53d, -2, 0.4, 0, 18);
cil(hero, 4.2, 4.8, 0.8, 0x7ec850, -2, 1.2, 0, 18);
cil(hero, 3.0, 3.6, 0.8, 0xff8a3d, -2, 2.0, 0, 18);
const vapor = new THREE.Group(); vapor.position.set(-2, 3.2, 0); hero.add(vapor);
for (let i = 0; i < 4; i++) { const v = bola(vapor, 0.7 + i * 0.18, 0xf7f3e8, (i % 2 ? 0.8 : -0.8), i * 0.8, 0); v.material.transparent = true; v.material.opacity = 0.55; }
const volcan = new THREE.Mesh(new THREE.CylinderGeometry(0.7, 3.6, 4.6, 14), TOON(0x6a4a3a));
volcan.position.set(8, 2.3, -2); hero.add(volcan);
const lava = bola(hero, 0.95, 0xff5a1e, 8, 4.75, -2); lava.scale.y = 0.4;
for (let i = 0; i < 3; i++) caja(hero, 1.6, 0.9, 1.2, 0xf7f3e8, -7 + i * 1.9, 0.45, 4.5, i * 0.3);
hero.userData.lava = lava; hero.userData.vapor = vapor;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0xf2c53d, 0xff8a3d, 0x7ec850, 0xf7f3e8, 0xff5a1e, 0xd8b078, 0x57c8a8, 0xf2c53d];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#c47a48', iris: '#2e1c10', pelo: '#1c1410', estiloPelo: 'mono', ropa: '#f2a03d', vestido: '#d2483d', acento: '#f7f3e8', camisa: '#ffe9c4' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'feliz', 'sorpresa', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -8);
FND.sombra(scene, { x: -5.6, z: -8, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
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
  hero.userData.lava.scale.setScalar(1 + Math.sin(t * 4) * 0.12); hero.userData.lava.scale.y = 0.4;
  hero.userData.vapor.position.y = 3.2 + Math.sin(t * 1.2) * 0.35;
  hero.userData.vapor.rotation.y = t * 0.4;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
