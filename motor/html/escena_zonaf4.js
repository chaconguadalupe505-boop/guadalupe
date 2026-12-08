// ================= ZONA FUTURA · LOS TAXIS VOLADORES YA ESTÁN DESPEGANDO =================
// Ciudad futurista al amanecer: un taxi volador eléctrico despega de una azotea-helipuerto mientras un niño con gorra mira hacia arriba.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddba, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5f8fd0', medio: '#f7c98b', abajo: '#ffe9c4', nubes: 8, semilla: 41 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x8fa8c8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0x9aa4ae, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 43 });
  const p1 = FND.prop('cartel', { texto: 'VERTIPUERTO', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.6 }); p2.position.set(14, 0, -20); entorno.add(p2);
  const p3 = FND.prop('caja', {}); p3.position.set(-17, 0, -12); entorno.add(p3);
  const p4 = FND.prop('caja', {}); p4.position.set(-16, 0, -14.5); p4.rotation.y = 0.4; entorno.add(p4);
  const p5 = FND.prop('banderines', {}); p5.position.set(10, 0, -24); entorno.add(p5);
  const p6 = FND.prop('cerca', {}); p6.position.set(-21, 0, -25); entorno.add(p6);
  const p7 = FND.prop('ventana', {}); p7.position.set(19, 0, -26); p7.rotation.y = -0.5; entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.5, centro: [0, 8, -14], dims: [40, 14, 24], vel: 0.4, opacidad: 0.5, semilla: 44 });
}
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(1.5, 1.2, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.3 });
cil(hero, 7.6, 7.6, 0.35, 0x3d7bd9, 0, -1.05, 0, 28);
cil(hero, 6.9, 6.9, 0.4, 0xf2c53d, 0, -0.85, 0, 28);
caja(hero, 6.4, 1.9, 3.6, 0xf2f4f6, 0, 0.95, 0);
const cabina = bola(hero, 1.85, 0x9fd4e8, 0.4, 2.15, 0); cabina.scale.set(1.35, 0.78, 0.95);
caja(hero, 6.8, 0.5, 3.9, 0xe2574c, 0, 0.12, 0);
const rotores = [];
for (const [rx, rz] of [[-3.6, -2.2], [3.6, -2.2], [-3.6, 2.2], [3.6, 2.2]]) {
  cil(hero, 0.14, 0.14, 1.1, 0x37424e, rx, 1.7, rz, 8);
  const rot = new THREE.Group(); rot.position.set(rx, 2.3, rz); hero.add(rot);
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 8, 22), TOON(0x37424e));
  anillo.rotation.x = Math.PI / 2; rot.add(anillo);
  caja(rot, 1.9, 0.07, 0.22, 0x8a939c, 0, 0, 0);
  caja(rot, 0.22, 0.07, 1.9, 0x8a939c, 0, 0, 0);
  rotores.push(rot);
}
caja(hero, 0.28, 0.9, 0.28, 0x37424e, -2.2, -0.5, 1.2);
caja(hero, 0.28, 0.9, 0.28, 0x37424e, 2.2, -0.5, 1.2);
caja(hero, 5.2, 0.24, 0.3, 0x37424e, 0, -0.95, 1.2);
caja(hero, 0.28, 0.9, 0.28, 0x37424e, -2.2, -0.5, -1.2);
caja(hero, 0.28, 0.9, 0.28, 0x37424e, 2.2, -0.5, -1.2);
caja(hero, 5.2, 0.24, 0.3, 0x37424e, 0, -0.95, -1.2);
hero.userData.rotores = rotores;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [10.8, -23], [15.1, -26]];
  const builders = [
    (g) => {
      const disco = cil(g, 2.4, 2.4, 0.22, 0x3d7bd9, 0, 0.11, 0, 24);
      caja(g, 0.5, 0.1, 1.6, 0xffffff, 0, 0.26, 0);
      caja(g, 0.5, 0.1, 1.6, 0xffffff, -0.55, 0.26, 0);
      caja(g, 1.6, 0.1, 0.45, 0xffffff, -0.27, 0.26, 0);
    },
    (g) => {
      caja(g, 2.2, 1.5, 1.2, 0x37424e, 0, 0.75, 0);
      cil(g, 0.32, 0.32, 1.7, 0xf2c53d, -0.6, 0.85, 0.2, 10);
      cil(g, 0.32, 0.32, 1.7, 0x57b84a, 0.55, 0.85, -0.2, 10);
      bola(g, 0.3, 0xfff2b0, 0, 2.2, 0);
    },
    (g) => {
      caja(g, 1.1, 3.4, 1.1, 0x9fb4c8, -1.2, 1.7, 0);
      caja(g, 1.3, 4.6, 1.3, 0x7f96b3, 0.2, 2.3, -0.3);
      caja(g, 1.0, 2.4, 1.0, 0xb9c9d9, 1.5, 1.2, 0.2);
      caja(g, 0.5, 0.5, 0.1, 0xffe9a0, 0.2, 3.4, 0.4);
    },
    (g) => {
      const domo = bola(g, 1.1, 0x9fd4e8, 0, 1.4, 0); domo.scale.y = 0.75;
      cil(g, 0.06, 0.06, 1.6, 0x37424e, 0, 2.6, 0, 6);
      bola(g, 0.2, 0xe2574c, 0, 3.45, 0);
      caja(g, 2.4, 0.5, 2.4, 0x8a939c, 0, 0.25, 0);
    },
    (g) => {
      const reloj = cil(g, 1.5, 1.5, 0.3, 0xf7f1de, 0, 2.4, 0, 22); reloj.rotation.x = Math.PI / 2;
      cil(g, 0.14, 0.2, 2.4, 0x7a5230, 0, 1.2, -0.4, 8);
      caja(g, 0.14, 1.1, 0.08, 0x37424e, 0.25, 2.75, 0.2);
      caja(g, 0.8, 0.14, 0.08, 0x37424e, 0.35, 2.4, 0.2);
    },
    (g) => {
      caja(g, 1.6, 2.2, 0.8, 0x3d7bd9, 0, 1.1, 0);
      bola(g, 0.42, 0xf2c53d, 0, 2.7, 0);
      cil(g, 0.09, 0.09, 1.4, 0x37424e, 0.9, 1.9, 0, 6).rotation.z = 0.7;
      caja(g, 0.7, 0.9, 0.5, 0xe2574c, 1.35, 0.45, 0);
    },
    (g) => {
      const cartel = FND.prop('cartel', { texto: 'PRONTO', semilla: 12 }); cartel.scale.setScalar(0.8); g.add(cartel);
      bola(g, 0.55, 0xf2c53d, 1.6, 1.1, 0.6);
    },
    (g) => {
      bola(g, 1.0, 0xe2574c, 0, 2.5, 0);
      bola(g, 0.45, 0xe2574c, 0.35, 1.15, 0);
      cil(g, 0.16, 0.22, 1.4, 0x8a6a44, 0, 0.7, 0, 8);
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
const CFG_P = { piel: '#f0b98a', iris: '#3a2a1a', pelo: '#4a2c14', estiloPelo: 'gorra', ropa: '#e2574c', vestido: '#ffd23f', acento: '#2e6fb0', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'preocupada', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.5, 0, -9);
FND.sombra(scene, { x: -5.5, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 14, 19], p1: [15, 12, 13], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [6, 6, 2], p1: [4.5, 5, -1], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [12, 10, 7], p1: [10, 9, 3], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [7, 8, 4], p1: [5.5, 7, 0], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [4, 5, -1], p1: [3, 4.4, -3], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [9, 7, 3], p1: [7, 6.2, 0], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [16, 12, 13], p1: [13, 10.5, 8], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [15, 12, 13], p1: [19, 14, 19], l0: [0, 6, -17], l1: [0, 6, -17] },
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
  hero.position.y = 1.2 + Math.sin(t * 0.9) * 0.45 + (b >= 1 ? 0.9 * kBeat + (b > 1 ? 0.9 : 0) : 0);
  hero.rotation.y = Math.sin(t * 0.4) * 0.08;
  hero.userData.rotores.forEach((r, i) => { r.rotation.y = t * 22 + i * 1.7; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
