// ================= PLANETA EXTREMO · EL VALLE DE LA MUERTE =================
// Desierto extremo al mediodía: suelo agrietado gigante con un termómetro enorme marcando el récord, y un explorador con gorra y termo observando.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf7e3bc, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fa8dd', medio: '#bfe3f2', abajo: '#ffe6b0', nubes: 3, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xc98a5a, ancho: 360, alto: 62, y: 16, z: -100, semilla: 62 });
  FND.suelo(scene, { color: 0xd9a860, manchas: ['#a8763e', '#8a5f30', '#c98a5a'], radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 63 });
  const p1 = FND.prop('cartel', { texto: 'VALLE DE LA MUERTE', semilla: 7 }); p1.position.set(-14, 0, -21); p1.rotation.y = -0.25; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.2, semilla: 4 }); p2.position.set(15, 0, -19); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 0.7, semilla: 11 }); p3.position.set(-18, 0, -12); entorno.add(p3);
  const p4 = FND.prop('tronco', {}); p4.position.set(18, 0, -11); entorno.add(p4);
  const p5 = FND.prop('cubo', { color: 0xd2483d }); p5.position.set(-11, 0, -10); entorno.add(p5);
  const p6 = FND.prop('cerca', {}); p6.position.set(20, 0, -24); entorno.add(p6);
  // relleno del desierto: rocas, troncos secos y arbustos secos repartidos (anti-vacío QA)
  const q1 = FND.prop('roca', { r: 0.8, semilla: 21 }); q1.position.set(10, 0, -14); entorno.add(q1);
  const q2 = FND.prop('roca', { r: 1.0, semilla: 25 }); q2.position.set(-20, 0, -20); entorno.add(q2);
  const q3 = FND.prop('roca', { r: 1.4, semilla: 27 }); q3.position.set(6, 0, -28); entorno.add(q3);
  const q4 = FND.prop('roca', { r: 0.6, semilla: 31 }); q4.position.set(-8, 0, -27); entorno.add(q4);
  const q5 = FND.prop('tronco', {}); q5.position.set(-16, 0, -24); entorno.add(q5);
  const q6 = FND.prop('tronco', {}); q6.position.set(22, 0, -16); entorno.add(q6);
  const q7 = FND.prop('arbusto', { r: 1.2, hojas: ['#b5854d', '#c9a86a'] }); q7.position.set(13, 0, -26); entorno.add(q7);
  const q8 = FND.prop('arbusto', { r: 1.0, hojas: ['#c9a86a', '#a8763e'] }); q8.position.set(-22, 0, -9); entorno.add(q8);
  const q9 = FND.prop('arbusto', { r: 1.4, hojas: ['#b5854d', '#8a5f30'] }); q9.position.set(3, 0, -8); entorno.add(q9);
  FND.particulas(scene, { n: 70, color: 0xffe9a0, size: 0.45, centro: [0, 5, -14], dims: [40, 9, 24], vel: 0.6, opacidad: 0.45, semilla: 64 });
}
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.32 });
const disco = cil(hero, 7.4, 7.8, 0.55, 0xb5854d, 0, 0.28, 0, 24);
const grietas = [];
const rngG = rngSemilla(65);
for (let i = 0; i < 16; i++) {
  const a = rngG() * Math.PI * 2, rr = 1.2 + rngG() * 5.2;
  const gr = caja(hero, 0.34 + rngG() * 0.22, 0.14, 1.8 + rngG() * 2.2, 0x4a2c14, Math.cos(a) * rr, 0.6, Math.sin(a) * rr, a);
  grietas.push(gr);
}
const lagoSal = cil(hero, 3.4, 3.4, 0.18, 0xf7f3e8, -4.6, 0.62, 3, 20);
const termo = new THREE.Group(); termo.position.set(6.2, 0, -1); termo.rotation.y = -0.4; termo.scale.setScalar(1.25); hero.add(termo);
caja(termo, 1.7, 6.4, 0.5, 0xf7f1de, 0, 3.2, 0);
cil(termo, 0.3, 0.3, 4.6, 0xd8e4ee, 0, 3.6, 0.32, 10);
const mercurio = cil(termo, 0.17, 0.17, 1, 0xd2483d, 0, 1.6, 0.34, 8);
bola(termo, 0.52, 0xd2483d, 0, 0.95, 0.34);
for (let i = 0; i < 5; i++) caja(termo, 0.55, 0.09, 0.06, 0x37424e, 0.45, 1.8 + i * 0.95, 0.3);
bola(hero, 1.5, 0xffd23f, -6.5, 8.6, -3);
hero.userData.mercurio = mercurio; hero.userData.grietas = grietas;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [10.8, -23], [15.1, -26]];
  const builders = [
    (g) => {
      bola(g, 1.25, 0xffd23f, 0, 2.7, 0);
      caja(g, 0.35, 1.5, 0.35, 0xf2a03d, 0, 1.6, 0).rotation.z = 0.6;
      caja(g, 1.6, 0.8, 0.8, 0x9aa0a6, 0, 0.4, 0).rotation.y = 0.5;
    },
    (g) => {
      caja(g, 0.9, 3.0, 0.3, 0xf7f1de, 0, 1.9, 0);
      cil(g, 0.14, 0.14, 2.0, 0xd2483d, 0, 1.7, 0.2, 8);
      bola(g, 0.34, 0xd2483d, 0, 0.55, 0.2);
      cil(g, 0.12, 0.16, 0.8, 0x7a5230, 0, 0.4, -0.3, 8);
    },
    (g) => {
      caja(g, 3.0, 0.3, 2.4, 0xb5854d, 0, 0.15, 0);
      caja(g, 0.16, 0.36, 1.8, 0x5a3a1e, -0.7, 0.2, 0).rotation.y = 0.4;
      caja(g, 0.16, 0.36, 1.5, 0x5a3a1e, 0.6, 0.2, 0.3).rotation.y = -0.7;
      caja(g, 0.14, 0.36, 1.2, 0x5a3a1e, 0, 0.2, -0.6).rotation.y = 1.1;
    },
    (g) => {
      const sal = cil(g, 2.3, 2.3, 0.2, 0xf7f3e8, 0, 0.3, 0, 20);
      bola(g, 0.4, 0xffffff, -1.1, 0.5, 0.5);
      bola(g, 0.3, 0xffffff, 1.0, 0.45, -0.6);
      caja(g, 2.8, 0.5, 1.8, 0xd9a860, 0, 0.15, 1.6);
    },
    (g) => {
      const cart = FND.prop('cartel', { texto: 'BADWATER', semilla: 16 }); cart.scale.setScalar(0.85); g.add(cart);
      caja(g, 3.0, 0.22, 0.5, 0x7ec3ee, 0, 0.12, 1.2);
    },
    (g) => {
      const nube = FND.prop('nube', {}); nube.position.set(0.6, 3.1, 0); nube.scale.setScalar(0.9); g.add(nube);
      caja(g, 2.6, 1.5, 1.2, 0xc98a5a, -0.8, 0.75, -0.4).rotation.z = 0.12;
      caja(g, 0.18, 1.1, 0.18, 0x9fd4e8, 1.3, 1.6, 0).rotation.z = 0.9;
    },
    (g) => {
      bola(g, 0.85, 0xd9a860, 0, 0.85, 0).scale.set(1.25, 0.8, 0.8);
      bola(g, 0.5, 0xe8bc7f, 1.05, 1.05, 0);
      cil(g, 0.09, 0.05, 0.55, 0xe8bc7f, 1.2, 1.55, 0.18, 6);
      cil(g, 0.09, 0.05, 0.55, 0xe8bc7f, 1.2, 1.55, -0.18, 6);
      cil(g, 0.07, 0.1, 1.3, 0xc98a5a, -1.15, 0.6, 0, 6).rotation.z = -0.7;
      const fl = FND.prop('flor', { color: 0xe88bb0 }); fl.position.set(1.6, 0, 0.8); g.add(fl);
    },
    (g) => {
      bola(g, 1.2, 0xffd23f, 0, 2.9, 0);
      const conoA = cil(g, 0.12, 0.85, 1.0, 0xf2c53d, 0, 1.55, 0, 12);
      const conoB = cil(g, 0.85, 0.12, 1.0, 0xf2c53d, 0, 0.55, 0, 12);
      cil(g, 0.14, 0.18, 0.5, 0x7a5230, 0, 2.3, 0, 8);
    },
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(POSB[i][0], 0, POSB[i][1]); scene.add(g);
    builders[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#5a3a1a', estiloPelo: 'gorra', ropa: '#c9a86a', vestido: '#8a6a44', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['normal', 'sorpresa', 'cansado', 'normal', 'preocupada', 'cansado', 'feliz', 'preocupada'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.2, 0, -9.5);
FND.sombra(scene, { x: -6.2, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [14, 10.5, 13], p1: [11.5, 9, 9], l0: [0, 4, -17], l1: [0, 4, -17] },
  { p0: [10, 6, 4], p1: [8.5, 5, 1], l0: [4.5, 3.5, -18], l1: [4.5, 3.5, -18] },
  { p0: [8, 6, 4], p1: [6.5, 5, 1], l0: [0, 1.5, -17], l1: [0, 1.5, -17] },
  { p0: [9, 7, 5], p1: [7.5, 6, 2], l0: [-3, 2, -16], l1: [-3, 2, -16] },
  { p0: [6, 5, 2], p1: [4.5, 4.4, -1], l0: [0, 4, -17], l1: [0, 4, -17] },
  { p0: [7, 5.5, 2], p1: [5.5, 4.8, -1], l0: [0, 4, -17], l1: [0, 4, -17] },
  { p0: [12, 9, 9], p1: [10, 7.5, 5], l0: [-4, 3, -13], l1: [-4, 3, -13] },
  { p0: [11.5, 9, 9], p1: [14, 10.5, 13], l0: [0, 4, -17], l1: [0, 4, -17] },
];;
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
  const nivel = clamp01(t / DUR * 1.15);
  hero.userData.mercurio.scale.y = 0.4 + nivel * 3.4;
  hero.userData.mercurio.position.y = 1.35 + nivel * 1.7;
  hero.userData.grietas.forEach((gr, i) => { gr.scale.y = 1 + Math.sin(t * 2.2 + i * 1.3) * 0.15; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
