// ================= ¿QUÉ PASARÍA SI…? · LA TIERRA GIRA AL REVÉS =================
// Un planeta gigante gira sobre su eje inclinado: la flecha de rotación se invierte, el Sol cambia de lado y el desierto y el verde intercambian lugares.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e4ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#2c3e70', medio: '#7fb2d9', abajo: '#ffd9a0', nubes: 6, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x7ba05a, ancho: 360, alto: 50, y: 14, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0x77a653, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 53 });
  const p1 = FND.prop('arbol', { h: 7, semilla: 5 }); p1.position.set(-14, 0, -20); entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.5, semilla: 9 }); p2.position.set(15, 0, -22); entorno.add(p2);
  const p3 = FND.prop('arbusto', { r: 1.5 }); p3.position.set(-18, 0, -13); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.9, semilla: 4 }); p4.position.set(18, 0, -10); entorno.add(p4);
  const p5 = FND.prop('cartel', { texto: '¿AL REVÉS?', semilla: 8 }); p5.position.set(11, 0, -13); p5.rotation.y = 0.3; entorno.add(p5);
  const p6 = FND.prop('flor', { color: 0xf2a03d }); p6.position.set(-9, 0, -11); entorno.add(p6);
  FND.particulas(scene, { n: 44, color: 0xffffff, size: 0.45, centro: [0, 10, -16], dims: [44, 18, 26], vel: 0.25, opacidad: 0.55, semilla: 54 });
}
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(0, 7.2, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 6.5, op: 0.3 });
const planeta = new THREE.Group(); planeta.rotation.z = 0.28; hero.add(planeta);
bola(planeta, 4.2, 0x3d7bd9, 0, 0, 0);
const cont1 = bola(planeta, 1.7, 0x57b84a, -1.6, 1.6, 3.4); cont1.scale.set(1, 0.8, 0.45);
const cont2 = bola(planeta, 1.4, 0x4da344, 2.2, -1.2, 3.3); cont2.scale.set(1, 0.85, 0.45);
const cont3 = bola(planeta, 1.2, 0xd9c98a, 0.6, -2.8, 2.9); cont3.scale.set(1.1, 0.8, 0.45);
const cont4 = bola(planeta, 1.1, 0x57b84a, -3.4, -1.4, 2.2); cont4.scale.set(0.9, 0.8, 0.5);
bola(planeta, 0.9, 0xffffff, 0.4, 3.9, 1.2).scale.set(1.3, 0.5, 1);
cil(planeta, 0.12, 0.12, 11.5, 0x8a939c, 0, 0, 0, 8);
const flecha = new THREE.Group(); hero.add(flecha);
const arco = new THREE.Mesh(new THREE.TorusGeometry(5.6, 0.2, 8, 26, Math.PI * 1.25), TOON(0xf2a03d));
arco.rotation.x = Math.PI / 2; flecha.add(arco);
const punta = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.3, 10), TOON(0xf2a03d));
punta.position.set(5.6, 0, 0); punta.rotation.z = -Math.PI / 2; flecha.add(punta);
const sol = bola(hero, 1.6, 0xffd23f, 13, 2.5, -2);
bola(hero, 2.3, 0xffe98a, 13, 2.5, -2.4).material.transparent = true;
hero.userData.planeta = planeta; hero.userData.flecha = flecha; hero.userData.sol = sol;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [10.8, -23], [15.1, -26]];
  const builders = [
    (g) => {
      bola(g, 1.2, 0xffd23f, 0, 2.6, 0);
      caja(g, 2.6, 0.35, 0.35, 0xf2a03d, -1.6, 2.6, 0);
      caja(g, 2.2, 0.3, 0.3, 0x8a939c, 1.2, 0.9, 0);
    },
    (g) => {
      caja(g, 3.0, 0.22, 0.5, 0x9fd4e8, -0.4, 2.8, 0).rotation.z = 0.25;
      caja(g, 2.6, 0.2, 0.45, 0x7fb2d9, 0.3, 2.0, 0.3).rotation.z = -0.2;
      caja(g, 2.2, 0.18, 0.4, 0xbfe3f2, -0.2, 1.25, -0.2).rotation.z = 0.3;
      cil(g, 0.14, 0.2, 1.2, 0x8a6a44, -1.6, 0.6, 0, 8);
    },
    (g) => {
      caja(g, 0.7, 0.25, 3.4, 0x3d9bd9, 0, 0.15, 0).rotation.y = 0.4;
      caja(g, 0.6, 0.25, 2.6, 0x3d9bd9, 0.9, 0.15, 0.8).rotation.y = -0.5;
      caja(g, 0.55, 0.25, 2.0, 0x57b8e8, -0.8, 0.15, -0.9).rotation.y = 0.9;
      bola(g, 0.5, 0x9aa0a6, 1.7, 0.3, -1.2);
    },
    (g) => {
      caja(g, 3.2, 0.5, 2.6, 0xd9c98a, 0, 0.25, 0);
      const arb = FND.prop('arbol', { h: 3.4, semilla: 21 }); arb.position.set(-0.8, 0.4, 0); g.add(arb);
      const arb2 = FND.prop('arbusto', { r: 0.9 }); arb2.position.set(1.1, 0.4, 0.5); g.add(arb2);
      bola(g, 0.55, 0x7ec3ee, 1.2, 0.55, -0.7).scale.y = 0.4;
    },
    (g) => {
      caja(g, 3.2, 0.6, 2.6, 0xe0bd7f, 0, 0.3, 0);
      bola(g, 0.8, 0xffffff, -0.9, 0.85, 0.4).scale.y = 0.55;
      bola(g, 0.65, 0xffffff, 0.9, 0.8, -0.4).scale.y = 0.5;
      caja(g, 0.2, 1.6, 0.2, 0x9fd4e8, 0, 1.4, 0).rotation.z = 0.5;
    },
    (g) => {
      const cono = cil(g, 0.3, 1.7, 2.6, 0x7fb2d9, 0, 2.2, 0, 14); cono.rotation.x = Math.PI;
      bola(g, 0.5, 0x5a87b8, 0, 3.8, 0);
      caja(g, 1.8, 0.9, 0.9, 0xb5854d, 0, 0.45, 0).rotation.y = 0.4;
    },
    (g) => {
      bola(g, 0.7, 0xe2574c, -1.3, 1.6, 0);
      bola(g, 0.7, 0x57b84a, 0, 1.6, 0);
      bola(g, 0.7, 0xf2c53d, 1.3, 1.6, 0);
      bola(g, 0.7, 0x9fd4e8, 0, 0.6, 0);
      cil(g, 0.12, 0.16, 1.0, 0x8a6a44, 0, 0.5, 0, 8);
    },
    (g) => {
      bola(g, 1.15, 0xffd23f, 0.6, 2.5, 0);
      caja(g, 2.4, 0.32, 0.32, 0xf2a03d, 1.8, 2.5, 0);
      const cart = FND.prop('cartel', { texto: 'OESTE', semilla: 14 }); cart.scale.setScalar(0.62); cart.position.set(-1.4, 0, 0); g.add(cart);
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
const CFG_P = { piel: '#c98a5a', iris: '#2e2015', pelo: '#1e1a16', estiloPelo: 'coleta', ropa: '#7a4fb0', vestido: '#4fc3c3', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'preocupada', 'normal', 'feliz', 'preocupada', 'sorpresa', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6, 0, -10);
FND.sombra(scene, { x: -6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [20, 15, 20], p1: [16, 12, 14], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [7, 6, 3], p1: [5, 5.2, 0], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [13, 11, 8], p1: [11, 9.5, 4], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [8, 8, 5], p1: [6, 7, 1], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [5, 5, 0], p1: [3.5, 4.4, -2], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [10, 7.5, 4], p1: [8, 6.5, 1], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [17, 13, 14], p1: [14, 11, 9], l0: [0, 7, -19], l1: [0, 7, -19] },
  { p0: [16, 12, 14], p1: [20, 15, 20], l0: [0, 7, -19], l1: [0, 7, -19] },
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
  const dir = b >= 1 ? -1 : 1;
  hero.userData.planeta.rotation.y = t * 0.35 * dir;
  hero.userData.flecha.rotation.y = t * 0.35 * dir;
  hero.userData.flecha.rotation.z = lerp(hero.userData.flecha.rotation.z, dir > 0 ? 0 : Math.PI, 0.08);
  hero.userData.sol.position.x = lerp(hero.userData.sol.position.x, b >= 1 ? -13 : 13, 0.05);
  hero.position.y = 7.2 + Math.sin(t * 0.7) * 0.3;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
