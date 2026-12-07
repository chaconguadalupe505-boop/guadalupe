// ================= MISTERIOS DEL MAR · EL BARCO FANTASMA BAYCHIMO =================
// Mar ártico gris azulado: el carguero Baychimo, con velas rotas y mástiles altos, deriva entre témpanos de hielo bajo un cielo frío.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xc8d8e4, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7a9ec4', medio: '#bcd2e6', abajo: '#eef2ee', nubes: 8, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x5a82a8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xdceaf2, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const p1 = FND.prop('nube', { t: 4.6, semilla: 7 }); p1.position.set(-34, 40, -70); p1; entorno.add(p1);
  const p2 = FND.prop('nube', { t: 5.4, semilla: 13 }); p2.position.set(30, 44, -80); p2; entorno.add(p2);
  const p3 = FND.prop('cartel', { texto: 'ÁRTICO', semilla: 6 }); p3.position.set(-14, 0, -20); p3.rotation.y = 0.3; entorno.add(p3);
  const p4 = FND.prop('roca', { r: 1.0, semilla: 9 }); p4.position.set(17, 0, -10); p4; entorno.add(p4);

  FND.particulas(scene, { n: 52, color: 0xffffff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 84 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1, 0.6, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 7, op: 0.3 });
caja(hero, 9.5, 2.3, 3.2, 0x4a3a30, 0, 1.6, 0);
const proa = caja(hero, 2.6, 2.1, 2.9, 0x4a3a30, 5.6, 1.6, 0); proa.rotation.y = 0.6;
caja(hero, 8.6, 0.5, 3.4, 0x8a6a4a, 0, 2.95, 0);
caja(hero, 2.6, 1.6, 2.2, 0x6a4a38, -2.6, 3.9, 0);
cil(hero, 0.16, 0.2, 7.6, 0x6a4a38, 1.8, 6.6, 0, 8);
cil(hero, 0.16, 0.2, 6.4, 0x6a4a38, -3.4, 6.0, 0, 8);
const vela1 = caja(hero, 0.14, 3.6, 2.9, 0xe8e2d2, 2.05, 6.8, 0); vela1.rotation.z = 0.06;
const vela2 = caja(hero, 0.14, 3.0, 2.4, 0xd8d0ba, -3.15, 6.1, 0); vela2.rotation.z = -0.08;
const olas = [];
for (let i = 0; i < 5; i++) { const o = bola(hero, 1.15, 0xeef6fa, -6 + i * 3.1, 0.1, 3.4); o.scale.set(1.3, 0.5, 0.8); olas.push(o); }
hero.userData.olas = olas;

// marcadores por beat: un tótem con esfera de color que aparece en su escena
const beatGrupos = [];
const COLORES_BEAT = [0x5a82a8, 0x8a6a4a, 0xdceaf2, 0xe8e2d2, 0x9ac2dc, 0x6a7a8a, 0xbcd2e6, 0x5a82a8];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -23 - (i % 2) * 3); scene.add(g);
  cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8);
  const s = bola(g, 0.85, COLORES_BEAT[i], 0, 2.7, 0); s.scale.y = 0.85;
  FND.sombra(g, { x: 0, z: 0, r: 1.1, op: 0.3 });
  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#1e3a4a', pelo: '#8a2a1e', estiloPelo: 'gorroPanadero', ropa: '#2e5a78', vestido: '#3d7b9e', acento: '#f2c53d', camisa: '#eef2ee' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'feliz', 'normal', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -8);
FND.sombra(scene, { x: -5.2, z: -8, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 5, 7];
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
  hero.position.y = 0.6 + Math.sin(t * 1.3) * 0.25;
  hero.rotation.z = Math.sin(t * 0.9) * 0.04;
  hero.position.x = 1 + (b >= 4 ? Math.sin(t * 0.4) * 1.6 : 0);
  hero.userData.olas.forEach((o, i) => { o.position.y = 0.1 + Math.sin(t * 1.6 + i * 1.3) * 0.16; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
