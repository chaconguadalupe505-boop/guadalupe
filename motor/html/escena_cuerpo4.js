// ================= TU CUERPO EN 60 · LA PIEL DE GALLINA =================
// Un brazo gigante en primer plano: los pelos se levantan con el frío y con la música, mientras una niña tirita y luego escucha su canción favorita.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8eef2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#a8c8e8', medio: '#e8f2f8', abajo: '#ffe9d9', nubes: 5, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xa8c69a, ancho: 360, alto: 48, y: 14, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0xe8d8c8, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 73 });
  const p1 = FND.prop('mesa', {}); p1.position.set(-13, 0, -20); entorno.add(p1);
  const p2 = FND.prop('silla', {}); p2.position.set(-10.5, 0, -19); p2.rotation.y = 0.6; entorno.add(p2);
  const p3 = FND.prop('libros', { n: 4 }); p3.position.set(-13, 1.65, -20); entorno.add(p3);
  const p4 = FND.prop('planta', { h: 1.6 }); p4.position.set(14, 0, -19); entorno.add(p4);
  const p5 = FND.prop('flor', { color: 0xe88bb0 }); p5.position.set(11, 0, -12); entorno.add(p5);
  const p6 = FND.prop('ventana', {}); p6.position.set(18, 0, -24); p6.rotation.y = -0.4; entorno.add(p6);
  const p7 = FND.prop('farol', { h: 4.2 }); p7.position.set(-17, 0, -14); entorno.add(p7);
  FND.particulas(scene, { n: 30, color: 0xfff6dd, size: 0.45, centro: [0, 6, -14], dims: [36, 11, 22], vel: 0.3, opacidad: 0.5, semilla: 74 });
}
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(-1.5, 0.5, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1, r: 7.5, op: 0.3 });
const brazo = new THREE.Group(); brazo.rotation.z = -0.42; brazo.position.set(-3.4, 1.2, 0); hero.add(brazo);
const ante = cil(brazo, 1.55, 1.85, 8.6, 0xf0b98a, 0, 4.3, 0, 16);
const mano = bola(brazo, 1.7, 0xf0b98a, 0, 9.3, 0); mano.scale.set(0.95, 1.15, 0.6);
for (let f = 0; f < 4; f++) {
  const dedo = cil(brazo, 0.3, 0.36, 1.9 + (f === 1 ? 0.5 : 0), 0xf0b98a, -1.05 + f * 0.7, 10.9, 0, 8);
  dedo.rotation.z = (f - 1.5) * 0.13;
}
const pulgar = cil(brazo, 0.32, 0.38, 1.6, 0xf0b98a, 1.85, 8.6, 0.2, 8); pulgar.rotation.z = -0.7;
const pelos = [], bultos = [];
const rngP = rngSemilla(75);
for (let i = 0; i < 16; i++) {
  const a = rngP() * Math.PI * 2, yy = 1.6 + rngP() * 5.4, rr = 1.62 - (yy - 1.6) * 0.035;
  const px = Math.cos(a) * rr, pz = Math.sin(a) * rr * 0.9 + 0.4;
  const pelo = cil(brazo, 0.035, 0.05, 0.95, 0x5a3a1e, px, yy, pz, 5);
  pelo.geometry.translate(0, 0.45, 0);
  pelo.position.set(px, yy, pz);
  pelos.push({ m: pelo, a });
  const bulto = bola(brazo, 0.3, 0xe8a878, px * 0.97, yy - 0.12, pz * 0.97);
  bulto.scale.set(1, 0.45, 1);
  bultos.push(bulto);
}
hero.userData.pelos = pelos; hero.userData.bultos = bultos; hero.userData.brazo = brazo;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [10.8, -23], [15.1, -26]];
  const builders = [
    (g) => {
      bola(g, 0.8, 0xffffff, 0, 2.2, 0);
      bola(g, 0.35, 0xd8e4ee, -0.8, 1.5, 0.3);
      bola(g, 0.3, 0xd8e4ee, 0.7, 1.6, -0.3);
      bola(g, 0.28, 0xffffff, 0.2, 0.9, 0.5);
      cil(g, 0.12, 0.16, 1.1, 0x7a5230, 0, 0.55, 0, 8);
    },
    (g) => {
      caja(g, 1.1, 0.7, 0.7, 0xd2483d, 0, 1.0, 0).rotation.z = 0.3;
      cil(g, 0.05, 0.07, 1.7, 0x5a3a1e, 0.3, 2.1, 0, 5).rotation.z = -0.25;
      bola(g, 0.3, 0xf0b98a, -0.4, 0.45, 0);
    },
    (g) => {
      bola(g, 1.0, 0x9fd4e8, 0, 1.9, 0).scale.set(1.25, 0.8, 1);
      bola(g, 0.7, 0xbfe3f2, -0.9, 1.4, 0.3);
      bola(g, 0.6, 0xbfe3f2, 0.9, 1.45, -0.2);
      caja(g, 2.2, 0.4, 1.2, 0xf0b98a, 0, 0.35, 0);
    },
    (g) => {
      const tr = FND.prop('tronco', {}); tr.position.set(-0.9, 0, 0); g.add(tr);
      bola(g, 1.0, 0x8a6a44, 0.7, 1.1, 0).scale.set(1.1, 0.95, 0.9);
      bola(g, 0.45, 0x6a4a2f, 1.45, 1.5, 0.3);
      cil(g, 0.08, 0.05, 0.5, 0x6a4a2f, 0.5, 2.15, 0.2, 6);
      cil(g, 0.08, 0.05, 0.5, 0x6a4a2f, 1.0, 2.2, -0.2, 6);
    },
    (g) => {
      bola(g, 0.95, 0xf2f4f6, 0, 0.95, 0).scale.set(1.2, 0.85, 0.85);
      bola(g, 0.55, 0xf2f4f6, 1.15, 1.3, 0);
      cil(g, 0.09, 0.05, 0.5, 0xe8a0b8, 1.0, 1.95, 0.2, 6);
      cil(g, 0.09, 0.05, 0.5, 0xe8a0b8, 1.3, 1.95, -0.2, 6);
      bola(g, 0.16, 0x37424e, 1.3, 1.35, 0.42);
      cil(g, 0.06, 0.09, 1.2, 0xd9c98a, -1.2, 0.55, 0, 6).rotation.z = -0.8;
    },
    (g) => {
      bola(g, 0.5, 0x7a4fb0, -0.5, 0.9, 0);
      cil(g, 0.09, 0.09, 1.9, 0x7a4fb0, -0.05, 1.8, 0, 6);
      caja(g, 0.75, 0.35, 0.08, 0x7a4fb0, 0.3, 2.7, 0);
      bola(g, 0.38, 0xe88bb0, 1.1, 0.75, 0.2);
      cil(g, 0.07, 0.07, 1.4, 0xe88bb0, 1.42, 1.4, 0.2, 6);
    },
    (g) => {
      const aur = new THREE.Mesh(new THREE.TorusGeometry(1.0, 0.16, 8, 20, Math.PI), TOON(0x37424e)); aur.position.set(0, 1.7, 0); g.add(aur);
      caja(g, 0.55, 0.95, 0.4, 0x37424e, -1.0, 1.35, 0);
      caja(g, 0.55, 0.95, 0.4, 0xe2574c, 1.0, 1.35, 0);
      bola(g, 0.4, 0xf0b98a, 0, 1.55, 0);
    },
    (g) => {
      bola(g, 0.62, 0xe2574c, -0.4, 1.7, 0);
      bola(g, 0.62, 0xe2574c, 0.4, 1.7, 0);
      const pico = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.1, 10), TOON(0xe2574c)); pico.position.set(0, 0.95, 0); pico.rotation.x = Math.PI; g.add(pico);
      cil(g, 0.05, 0.07, 1.3, 0x5a3a1e, 1.2, 1.6, 0, 5).rotation.z = -0.3;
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
const CFG_P = { piel: '#f5c99a', iris: '#4a2c14', pelo: '#8a4a1f', estiloPelo: 'largo', ropa: '#e88bb0', vestido: '#7fb2d9', acento: '#ffd23f', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'normal', 'cansado', 'sorpresa', 'feliz', 'feliz', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 5.4, 0, -9);
FND.sombra(scene, { x: 5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 17], p1: [13, 10, 11], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [5, 5, 1], p1: [3.5, 4.4, -2], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [10, 8, 5], p1: [8, 7, 2], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -1], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [3.5, 3.6, -2], p1: [2.5, 3.2, -4], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [7.5, 6, 1], p1: [6, 5.2, -2], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [14, 10.5, 11], p1: [11, 9, 6], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [13, 10, 11], p1: [17, 12, 17], l0: [-1, 5, -16], l1: [-1, 5, -16] },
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
  const erizar = (b === 0 ? 0.25 : (b <= 3 ? 1 : (b === 4 ? 0.75 : 1)));
  hero.userData.pelos.forEach((p, i) => {
    const inclin = lerp(1.25, 0.12, erizar * (0.75 + 0.25 * Math.sin(t * 3 + i)));
    p.m.rotation.set(Math.sin(p.a) * inclin, 0, -Math.cos(p.a) * inclin);
  });
  hero.userData.bultos.forEach((bl, i) => { const s = 0.5 + erizar * 0.7; bl.scale.set(s + 0.35, 0.45 * s + 0.2, s + 0.35); });
  hero.userData.brazo.rotation.z = -0.42 + Math.sin(t * 0.8) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
