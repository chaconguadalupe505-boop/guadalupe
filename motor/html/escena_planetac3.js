// ================= PLANETA CURIOSO 60 · EL PEZ QUE CAMINA =================
// Manglar fangoso entre el mar y la tierra: el saltarín del fango salta sobre el barro con sus ojos periscopio y su aleta dorsal de colores.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e8d2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 8, semilla: 111 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x4a90b8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 112 });
  FND.suelo(scene, { color: 0x9a7a52, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 113 });
  const p1 = FND.prop('arbol', { h: 6.0, semilla: 22 }); p1.position.set(-19, 0, -27); p1; entorno.add(p1);
  const p2 = FND.prop('planta', { semilla: 12 }); p2.position.set(14, 0, -9); p2; entorno.add(p2);
  const p3 = FND.prop('planta', { semilla: 19 }); p3.position.set(-12, 0, -13); p3; entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.8, semilla: 6 }); p4.position.set(17, 0, -16); p4; entorno.add(p4);
  const p5 = FND.prop('cartel', { texto: 'MANGLAR', semilla: 6 }); p5.position.set(12, 0, -21); p5.rotation.y = -0.3; entorno.add(p5);
  FND.pasto(entorno, { n: 110, cx: 0, cz: -15, rx: 28, rz: 13, semilla: 115 });
  FND.particulas(scene, { n: 36, color: 0xd8f2ff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 114 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1, r: 5, op: 0.35 });
const charco = cil(hero, 5.2, 5.2, 0.16, 0x7a5c38, 0, 0.08, 1, 20);
const pezG = new THREE.Group(); pezG.position.set(0, 1.0, 0); hero.add(pezG);
const cuerpo = bola(pezG, 1.6, 0x8a9a4a, 0, 0, 0); cuerpo.scale.set(1.5, 0.8, 0.72);
const cola = bola(pezG, 1.0, 0x7a8a3e, -2.5, 0.1, 0); cola.scale.set(1.1, 0.7, 0.25);
const dorsal = caja(pezG, 1.9, 0.95, 0.14, 0xf28a3d, -0.2, 1.35, 0);
for (const ax of [0.9, 1.7]) { const al = caja(pezG, 1.15, 0.3, 0.55, 0xf2c53d, ax, -1.05, 0.55); al.rotation.z = -0.5; }
for (const ex of [0.85, 1.55]) {
  bola(pezG, 0.34, 0xf7f3e8, ex, 1.05, 0.28);
  bola(pezG, 0.16, 0x1c1c22, ex, 1.12, 0.55);
}
hero.userData.pez = pezG; hero.userData.dorsal = dorsal;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0x8a9a4a, 0xf2c53d, 0xf28a3d, 0x7ec3ee, 0x4a90b8, 0xff7a9a, 0x9a7a52, 0x8a9a4a];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#c47a48', iris: '#1e2e1e', pelo: '#1c2e1c', estiloPelo: 'corto', ropa: '#3f9e4d', vestido: '#f2a03d', acento: '#3d9ed9', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'sorpresa', 'normal', 'feliz', 'sorpresa', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -8);
FND.sombra(scene, { x: -5.4, z: -8, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 7];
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
  hero.userData.pez.position.y = 1.0 + ((b === 2 || b === 5) ? Math.abs(Math.sin(t * 3)) * 0.95 : Math.sin(t * 1.4) * 0.12);
  hero.userData.pez.position.x = Math.sin(t * 0.6) * 0.8;
  hero.userData.dorsal.scale.y = (b === 5) ? 1 + 0.35 * Math.sin(t * 5) : 1;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
