// ================= VIDEOJUEGOS EN 60 · TETRIS =================
// Ciudad al atardecer violeta: una torre hero de bloques de colores cae y encaja sobre
// una pantalla retro gigante, mientras un niño con gorra juega sin parpadear.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x4a3a6e, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xd8d0ff, 0x3a2a55, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffc8e8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#3a2a6e', medio: '#7a4a9e', abajo: '#f28ab2', nubes: 6, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x5a4a8a, ancho: 360, alto: 58, y: 15, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0x3e3460, radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 63 });
  const cartel1 = FND.prop('cartel', { texto: 'TETRIS', semilla: 6 }); cartel1.position.set(-14, 0, -20); cartel1.rotation.y = 0.3; entorno.add(cartel1);
  const farol1 = FND.prop('farol', { h: 4.8 }); farol1.position.set(14, 0, -18); entorno.add(farol1);
  const farol2 = FND.prop('farol', { h: 4.8 }); farol2.position.set(-18, 0, -10); entorno.add(farol2);
  for (const [bx, bz, bc] of [[18, -12, 0x3d7bd9], [20, -13, 0xf2c53d], [-21, -18, 0xd2483d], [16, -26, 0x57b84a]]) { const cj = caja(entorno, 1.6, 1.6, 1.6, bc, bx, 0.8, bz); cj.rotation.y = bx * 0.1; }
  const roca1 = FND.prop('roca', { r: 0.8, semilla: 4 }); roca1.position.set(22, 0, -6); entorno.add(roca1);
  const band = FND.prop('banderines', {}); band.position.set(10, 10, -14); entorno.add(band);
  const planta1 = FND.prop('planta', {}); planta1.position.set(-12, 0, -6); entorno.add(planta1);
  FND.particulas(scene, { n: 48, color: 0xaef2ff, size: 0.5, centro: [0, 8, -16], dims: [40, 15, 24], vel: 0.4, opacidad: 0.55, semilla: 64 });
}
// ---------- hero: pantalla retro gigante y torre de bloques que encajan ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
const filasTorre = [];
let piezaCae;
{
  // pantalla retro gigante detrás de la torre
  caja(hero, 15, 17, 1.0, 0x2c2c38, 0, 8.5, -3.2);
  caja(hero, 13, 15, 0.4, 0x1d2b26, 0, 8.5, -2.6);
  caja(hero, 3.2, 0.8, 0.8, 0xf2c53d, -4.5, 1.1, -2.5);
  caja(hero, 3.2, 0.8, 0.8, 0xd2483d, 4.5, 1.1, -2.5);
  // pozo de juego en la pantalla: bloques de colores ya encajados
  const COLP = [0x3d7bd9, 0xf2a03d, 0x57b84a, 0xd2483d, 0xb45ae0, 0xf2c53d, 0x3ec6c6];
  const POZO = [
    'XXXX.XXXX',
    '.XXX.XX.X',
    'XXXXXXXXX',
    'XX.XXXXXX',
    'XXXXXXXX.',
    'XXXXXXXXX',
    'XXXXXXXXX',
  ];
  for (let r = 0; r < POZO.length; r++) {
    for (let c = 0; c < 9; c++) {
      if (POZO[r][c] !== 'X') continue;
      caja(hero, 1.12, 1.12, 0.5, COLP[(r + c) % COLP.length], -5 + c * 1.25, 2.4 + r * 1.25, -2.05);
    }
  }
  // marcador: barras de puntos y pieza siguiente en lo alto de la pantalla
  caja(hero, 4.6, 0.7, 0.4, 0xf2c53d, -2.6, 12.6, -2.1);
  caja(hero, 3.4, 0.7, 0.4, 0x3ec6c6, -3.2, 11.5, -2.1);
  caja(hero, 2.2, 0.7, 0.4, 0xf28ab2, -3.8, 10.4, -2.1);
  caja(hero, 1.15, 1.15, 0.5, 0x3d7bd9, 3.4, 12.4, -2.05);
  caja(hero, 1.15, 1.15, 0.5, 0x3d7bd9, 4.55, 12.4, -2.05);
  caja(hero, 1.15, 1.15, 0.5, 0x3d7bd9, 3.4, 13.55, -2.05);
  caja(hero, 1.15, 1.15, 0.5, 0x3d7bd9, 4.55, 13.55, -2.05);
  // torre de bloques: filas de piezas de cuatro que ya encajaron
  const COLS = [0x3d7bd9, 0xf2a03d, 0x57b84a, 0xd2483d, 0xb45ae0, 0xf2c53d, 0x3ec6c6];
  for (let f = 0; f < 5; f++) {
    const fila = new THREE.Group(); hero.add(fila);
    const n = 5 - (f % 2);
    for (let i = 0; i < n; i++) {
      const bq = caja(fila, 1.9, 1.9, 1.9, COLS[(f * 3 + i) % COLS.length], -4 + i * 2.0 + (f % 2) * 0.5, 0.95 + f * 1.95, 0);
      bq.rotation.y = (f + i) * 0.03;
    }
    filasTorre.push(fila);
  }
  // la pieza que cae: una ele de cuatro bloques naranjas
  piezaCae = new THREE.Group(); hero.add(piezaCae);
  caja(piezaCae, 1.9, 1.9, 1.9, 0xf27a1d, 0, 0, 0);
  caja(piezaCae, 1.9, 1.9, 1.9, 0xf27a1d, 0, 1.95, 0);
  caja(piezaCae, 1.9, 1.9, 1.9, 0xf27a1d, 0, 3.9, 0);
  caja(piezaCae, 1.9, 1.9, 1.9, 0xf27a1d, 1.95, 0, 0);
  hero.userData.cols = COLS;
}
// ---------- elementos por beat: una pieza distinta de cuatro bloques por frase ----------
const beatGrupos = [];
{
  const FORMAS = [
    [[0, 0], [1, 0], [2, 0], [3, 0]],            // la recta
    [[0, 0], [1, 0], [0, 1], [1, 1]],            // el cuadrado
    [[0, 0], [1, 0], [2, 0], [1, 1]],            // la te
    [[0, 0], [0, 1], [0, 2], [1, 0]],            // la ele
    [[0, 0], [1, 0], [1, 1], [2, 1]],            // la ese
    [[1, 0], [2, 0], [0, 1], [1, 1]],            // la zeta
    [[0, 0], [1, 0], [2, 0], [2, 1]],            // la ele invertida
    [[0, 0], [1, 0], [2, 0], [3, 0]]             // la recta otra vez (bucle)
  ];
  const COLB = [0x3ec6c6, 0xf2c53d, 0xb45ae0, 0xf27a1d, 0x57b84a, 0xd2483d, 0x3d7bd9, 0x3ec6c6];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-15 + i * 4.3, 0, -26 - (i % 2) * 3); scene.add(g);
    for (const [cx, cy] of FORMAS[i]) caja(g, 1.05, 1.05, 1.05, COLB[i], cx * 1.1 - 1.1, 0.55 + cy * 1.1, 0);
    FND.sombra(g, { x: 0.4, z: 0, r: 1.6, op: 0.3 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande: niño con gorra y mando
const CFG_P = { piel: '#c98a5a', iris: '#241a12', pelo: '#1d1d22', estiloPelo: 'gorra', gorra: '#d2483d', ropa: '#3d7bd9', acento: '#f2c53d', camisa: '#2c2c38' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'sorpresa', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9);
FND.sombra(scene, { x: -5.6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 14, 16], p1: [14, 12, 10], l0: [1, 7, -19], l1: [1, 7, -19] },
  { p0: [7, 5.5, 1], p1: [5.5, 4.8, -2], l0: [-5.6, 2.6, -9], l1: [-5.6, 2.6, -9] },
  { p0: [10, 9, -4], p1: [8, 8, -7], l0: [-1, 4, -19], l1: [-1, 4, -19] },
  { p0: [-9, 8, -2], p1: [-7, 7, -5], l0: [1, 8, -19], l1: [1, 8, -19] },
  { p0: [5, 4.5, -3], p1: [4, 4, -5], l0: [-5.6, 2.4, -9], l1: [-5.6, 2.4, -9] },
  { p0: [-12, 7, 2], p1: [-10, 6.2, -1], l0: [1, 5, -19], l1: [1, 5, -19] },
  { p0: [16, 13, 12], p1: [13, 11, 7], l0: [1, 7, -18], l1: [1, 7, -18] },
  { p0: [14, 12, 10], p1: [18, 14, 16], l0: [1, 7, -19], l1: [1, 7, -19] },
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
  animarChar(pers, TEX_P, t, b, PIE);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la torre crece fila a fila con el avance del video
  filasTorre.forEach((f, i) => { const p = clamp01(t / DUR * 1.7 - i * 0.12); f.visible = p > 0.03; const s = Math.max(0.05, p); f.scale.set(1, s, 1); });
  // la pieza cae desde lo alto de la pantalla y encaja, en bucle por beat
  const ciclo = ((t - STARTS[b]) % 2.4) / 2.4;
  piezaCae.position.set(-1 + Math.sin(t * 1.3) * 0.8, 15.5 - suave(clamp01(ciclo)) * 5.6, 0);
  piezaCae.rotation.y = Math.sin(t * 2) * 0.08;
  hero.position.y = Math.sin(t * 1.1) * 0.04;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
