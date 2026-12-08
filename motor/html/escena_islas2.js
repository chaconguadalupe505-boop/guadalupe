// ================= ISLAS EN 60 · TRISTÁN DE ACUÑA =================
// Isla volcánica hero verde en medio del océano inmenso: un pueblito de casas bajas al pie del volcán, un barco pequeño que llega y una niña saludando desde el muelle.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe4ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5aa8dd', medio: '#c4e6f2', abajo: '#ffedb8', nubes: 10, semilla: 52 });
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
  m.position.set(x, y + PIE * s, z); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x4a86b8, ancho: 360, alto: 54, y: 13, z: -125, semilla: 53 });
  FND.suelo(scene, { color: 0x5d8a42, manchas: ['#4e7a36', '#6c9a4e', '#87a04e'], radio: 76, x: 0, z: -25, y: -0.02, rep: 6, semilla: 54 });
  const p1 = FND.prop('cartel', { texto: 'TRISTÁN DE ACUÑA', semilla: 5 }); p1.position.set(-14, 0, -20); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.2, semilla: 12 }); p2.position.set(18, 0, -24); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.4, color: 0x5a5a60, semilla: 7 }); p3.position.set(-18, 0, -10); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.9, color: 0x6a6a70, semilla: 8 }); p4.position.set(15, 0, -12); entorno.add(p4);
  const p5 = FND.prop('arbusto', { r: 2.2, semilla: 11 }); p5.position.set(-11, 0, -26); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.2 }); p6.position.set(9, 0, -8); entorno.add(p6);
  const p7 = FND.prop('cerca', { }); p7.position.set(-20, 0, -22); entorno.add(p7);
  FND.pasto(entorno, { n: 150, cx: 0, cz: -18, rx: 30, rz: 15, evitar: { x: 0, z: -18, r: 8 }, semilla: 55 });
  FND.pasto(scene, { n: 160, cx: 0, cz: 1, rx: 24, rz: 8, semilla: 57 });
  FND.floresCampo(scene, { n: 55, cx: 0, cz: -6, rx: 20, rz: 10, semilla: 58 });
  for (const [rx, rz, rr, rc] of [[-12, -8, 1.0, 0x8d9299], [12, -9, 1.2, 0x9aa0a6], [-13, -17, 0.9, 0x8d9299], [13, -18, 1.1, 0x7a7a80], [2, -5.5, 0.8, 0x9aa0a6]]) {
    const ro = FND.prop('roca', { r: rr, color: rc, semilla: 61 }); ro.position.set(rx, 0, rz); entorno.add(ro);
  }
  for (const [bx, bz, bs] of [[-9, -7, 1.4], [-16, -14, 1.6], [15, -14, 1.5]]) {
    const ar = FND.prop('arbusto', { r: bs, flores: 0xe77fb1, semilla: 62 }); ar.position.set(bx, 0, bz); entorno.add(ar);
  }
  FND.particulas(scene, { n: 40, color: 0xffffff, size: 0.5, centro: [0, 9, -16], dims: [38, 15, 24], vel: 0.35, opacidad: 0.45, semilla: 56 });
}
// nubes 3D y pájaros: rompen el cielo degradado sobre el océano
const nubes3d = new THREE.Group(); scene.add(nubes3d);
for (const [nx, ny, nz] of [[-38, 21, -70], [-18, 24, -85], [2, 20, -60], [22, 23, -80], [42, 21, -65], [-55, 24, -55], [55, 25, -75], [-8, 19, -50]]) {
  const nub = new THREE.Group(); nub.position.set(nx, ny, nz);
  bola(nub, 3.2, 0xffffff, 0, 0, 0); bola(nub, 2.4, 0xf2f6f8, -3, -0.5, 0.5); bola(nub, 2.4, 0xf2f6f8, 3, -0.4, -0.5); bola(nub, 2.0, 0xffffff, 0, 1.2, 0);
  nub.scale.set(1.6, 0.8, 1); nubes3d.add(nub);
}
const pajaros = new THREE.Group(); scene.add(pajaros);
for (const [px, py, pz] of [[-14, 22, -45], [6, 25, -55], [18, 21, -48]]) {
  const pa = new THREE.Group(); pa.position.set(px, py, pz);
  const a1 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, -0.5, 0, 0); a1.rotation.z = 0.5;
  const a2 = caja(pa, 1.1, 0.09, 0.3, 0x2e2a26, 0.5, 0, 0); a2.rotation.z = -0.5;
  pajaros.add(pa);
}
// ---------- hero: la isla volcánica con su pueblito ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 10, op: 0.3 });
{
  const base = cil(hero, 11, 13.5, 1.8, 0xd8c48e, 0, 0.5, 0, 24); base.scale.z = 0.8;
  // estratos de arena en la falda de la isla (siguen la conicidad de la base)
  const estr1 = cil(hero, 12.0, 12.15, 0.3, 0xc8b47e, 0, 0.7, 0, 24); estr1.scale.z = 0.8;
  const estr2 = cil(hero, 11.4, 11.55, 0.3, 0xe8d8a8, 0, 1.15, 0, 24); estr2.scale.z = 0.8;
  const cono = cil(hero, 2.4, 9.5, 8.5, 0x4e7a36, 0, 5.4, -1.5, 22); cono.scale.z = 0.8;
  // parches de vegetación en la ladera del volcán (rompen el verde plano)
  const radioCono = y => 9.5 - (y - 1.15) / 8.5 * 7.1;
  for (const [th, py, pc, pr] of [[-55, 3, 0x3d6a2a, 1.6], [30, 3.5, 0x5d8a42, 1.8], [65, 4, 0x3d6a2a, 1.4], [-20, 5.5, 0x6c9a4e, 1.7], [45, 6, 0x3d6a2a, 1.5], [0, 7.5, 0x5d8a42, 1.4], [-45, 6.5, 0x3d6a2a, 1.3]]) {
    const a = th * Math.PI / 180, rr = radioCono(py) * 0.88;
    const p = bola(hero, pr, pc, rr * Math.sin(a), py, -1.5 + rr * Math.cos(a) * 0.8); p.scale.set(1.3, 0.55, 0.7);
  }
  // sendero en zigzag que sube al cráter
  for (let i = 0; i < 8; i++) {
    const th = (-60 + i * 17) * Math.PI / 180, py = 2 + i * 0.8, rr = radioCono(py) * 0.9;
    const s = caja(hero, 0.9, 0.12, 0.55, 0xd8c48e, rr * Math.sin(th), py, -1.5 + rr * Math.cos(th) * 0.8, th);
    s.rotation.z = 0.12;
  }
  cil(hero, 2.5, 2.5, 0.7, 0x6a625a, 0, 9.8, -1.5, 22);
  bola(hero, 1.5, 0x9a938a, -1, 10.6, -1.5).scale.y = 0.6;
}
const CASAS_COL = [0xf7f1de, 0xf2c53d, 0x9ec9e8, 0xf2a0a0, 0xc8e6b0, 0xf7f1de];
for (let i = 0; i < 6; i++) {
  const cx = -7.5 + i * 3.0, cz = 3.6 + (i % 2) * 1.6;
  const casa = new THREE.Group(); casa.position.set(cx, 1.2, cz); casa.rotation.y = (i % 3 - 1) * 0.2; hero.add(casa);
  caja(casa, 2.0, 1.3, 1.7, CASAS_COL[i], 0, 0.65, 0);
  const techo = caja(casa, 2.4, 1.0, 2.0, 0x8a4a3a, 0, 1.7, 0); techo.rotation.z = 0; techo.scale.set(1, 0.7, 1);
  caja(casa, 0.5, 0.8, 0.08, 0x6a4a2a, 0, 0.4, 0.88);
  caja(casa, 0.55, 0.55, 0.08, 0xffe9a0, -0.55, 0.8, 0.88);
}
// barco pequeño que llega a la isla
const barco = new THREE.Group(); barco.position.set(16, 0, -6); scene.add(barco);
{
  const casco = caja(barco, 4.6, 1.1, 1.7, 0x8a4a3a, 0, 0.7, 0); casco.rotation.z = 0.03;
  caja(barco, 1.6, 0.9, 1.3, 0xf7f1de, -0.6, 1.6, 0);
  cil(barco, 0.07, 0.07, 3.6, 0x6a4a2a, 0.9, 2.8, 0, 8);
  const vela = caja(barco, 0.08, 2.4, 1.7, 0xffffff, 1.0, 2.9, 0); barco.userData.vela = vela;
  FND.sombra(barco, { x: 0, z: 0, r: 2.8, op: 0.3 });
}
// muelle de madera donde espera la niña
const muelle = new THREE.Group(); muelle.position.set(7.5, 0, -5); scene.add(muelle);
{
  caja(muelle, 7, 0.3, 2.2, 0x9a7448, 0, 0.75, 0);
  for (let i = 0; i < 6; i++) caja(muelle, 0.09, 0.06, 2.2, 0x6a4a2a, -3 + i * 1.2, 0.92, 0);
  cil(muelle, 0.45, 0.45, 0.9, 0x8a6a44, -2.6, 1.35, 0, 10);
  cil(muelle, 0.45, 0.45, 0.9, 0x6a4e30, 2.6, 1.35, 0, 10);
  for (let i = 0; i < 4; i++) { cil(muelle, 0.14, 0.14, 1.6, 0x6a4a2a, -3 + i * 2, 0, -0.9, 8); cil(muelle, 0.14, 0.14, 1.6, 0x6a4a2a, -3 + i * 2, 0, 0.9, 8); }
}
// elementos por beat: uno distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-7, 0, -26); cil(g, 0.7, 2.2, 3.2, 0x4e7a36, 0, 1.6, 0, 14); bola(g, 0.9, 0xcfd8dc, 0, 3.8, 0).scale.y = 0.55; }
{ const g = beatBase(10, 0, -11); for (let i = 0; i < 3; i++) { caja(g, 1.6, 1.3, 1.4, CASAS_COL[i], -2.1 + i * 2.1, 0.65, 0); caja(g, 1.9, 0.7, 1.7, 0x8a4a3a, -2.1 + i * 2.1, 1.6, 0); caja(g, 0.5, 0.8, 0.08, 0x6a4a2a, -2.1 + i * 2.1, 0.4, 0.72); caja(g, 0.55, 0.55, 0.08, 0xffe9a0, -2.7 + i * 2.1, 0.85, 0.72); } }
{ const g = beatBase(-12, 0, -14); caja(g, 2.6, 0.7, 1.1, 0x8a4a3a, 0, 0.5, 0); cil(g, 0.06, 0.06, 2.2, 0x6a4a2a, 0.3, 1.8, 0, 8); caja(g, 0.06, 1.5, 1.1, 0xffffff, 0.4, 1.8, 0); }
{ const g = beatBase(11, 0, -10); const c = FND.prop('cartel', { texto: '¡LLEGÓ EL BARCO!', semilla: 9 }); g.add(c); }
{ const g = beatBase(-4, 0, -28); const c = FND.prop('cartel', { texto: 'SIN AEROPUERTO', semilla: 4 }); g.add(c); }
{ const g = beatBase(5, 0, -13); const v = FND.prop('ventana', { ancho: 2.6, alto: 3.0, luz: 0xffe9a0 }); g.add(v); }
{ const g = beatBase(-13, 0, -22); const reloj = cil(g, 1.1, 1.1, 0.25, 0xf7f1de, 0, 2.4, 0, 20); reloj.rotation.x = Math.PI / 2; caja(g, 0.14, 0.85, 0.1, 0x2e2a26, 0, 2.7, 0.18); const ag = caja(g, 0.14, 0.7, 0.1, 0x2e2a26, 0.3, 2.3, 0.18); ag.rotation.z = -0.8; cil(g, 0.12, 0.16, 2.0, 0x8a6a44, 0, 1.0, 0, 8); }
{ const g = beatBase(14, 0, -16); const f = FND.prop('farol', { h: 3.6 }); g.add(f); }
// personaje chibi cabeza grande: la niña del muelle
const CFG_P = { piel: '#8a5a34', iris: '#2e1c10', pelo: '#2e1c10', estiloPelo: 'coleta', ropa: '#f2a03d', vestido: '#e77fb1', acento: '#3d7bd9', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'normal', 'feliz', 'cansado', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 7.5, 0.9, -5);
FND.sombra(scene, { x: 7.5, z: -5, r: 1.7, op: 0.35 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 14], p1: [12, 9, 8], l0: [0, 5, -19], l1: [0, 5, -19] },
  { p0: [16, 8, 6], p1: [14, 7, 2], l0: [8, 2.5, -13], l1: [8, 2.5, -13] },
  { p0: [11, 7, 6], p1: [9, 6, 2], l0: [8, 2, -8], l1: [8, 2, -8] },
  { p0: [6, 6, 8], p1: [4, 5, 4], l0: [11, 2.5, -8], l1: [11, 2.5, -8] },
  { p0: [13, 9, 9], p1: [10, 7.5, 5], l0: [-3, 4, -22], l1: [-3, 4, -22] },
  { p0: [5, 4.5, -1], p1: [3.5, 3.8, -4], l0: [-1, 2.5, -15], l1: [-1, 2.5, -15] },
  { p0: [9, 6.5, 3], p1: [7, 5.5, 0], l0: [7, 3, -6], l1: [7, 3, -6] },
  { p0: [12, 9, 8], p1: [16, 11, 14], l0: [0, 5, -19], l1: [0, 5, -19] },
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
  animarChar(pers, TEX_P, t, b, 0.9 + PIE);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = (i === 2 ? 0 : Math.sin(t * 2 + i) * 0.06); }
  });
  barco.position.x = 16 - 5.5 * clamp01(t / DUR) + Math.sin(t * 0.8) * 0.3;
  barco.position.y = Math.sin(t * 1.5) * 0.18;
  barco.rotation.z = Math.sin(t * 1.2) * 0.05;
  barco.userData.vela.rotation.y = Math.sin(t * 1.8) * 0.12;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
