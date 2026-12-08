// ================= VOLCANES EN 60 · TAMBORA, EL VOLCÁN QUE DEJÓ UN AÑO SIN VERANO =================
// El volcán Tambora hero suelta una nube de ceniza enorme que oscurece el cielo; luego, un campo con nieve en verano. Tono serio pero cartoon amable.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xb8b0a2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf0ead8, 0x5a5044, 1.2); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe8c8, 1.25); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5a6a7a', medio: '#a8b0b2', abajo: '#e8ddc8', nubes: 10, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x6a5a52, ancho: 360, alto: 54, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x8a7a5f, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 83 });
  const p1 = FND.prop('cartel', { texto: 'TAMBORA', semilla: 12 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('tronco', {}); p2.position.set(14, 0, -16); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.1, semilla: 6 }); p3.position.set(17, 0, -9); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.7, semilla: 19 }); p4.position.set(-16, 0, -11); entorno.add(p4);
  const p5 = FND.prop('cerca', {}); p5.position.set(-19, 0, -25); entorno.add(p5);
  const p6 = FND.prop('planta', {}); p6.position.set(10, 0, -8); entorno.add(p6);
  const p7 = FND.prop('arbol', {}); p7.position.set(-20, 0, -28); entorno.add(p7);
  FND.particulas(scene, { n: 55, color: 0x9a958c, size: 0.5, centro: [0, 9, -16], dims: [44, 16, 26], vel: 0.55, opacidad: 0.55, semilla: 84 });
  // REWORK: el cono tapaba los beats 1, 4 y 5 y el suelo verde era liso
  // (uni_suelo 0.80-0.88). Sol pálido + nubes 3D, pasto, flores, ceniza y rocas.
  const solV = new THREE.Group(); solV.position.set(24, 28, -90); scene.add(solV);
  const discoV = new THREE.Mesh(new THREE.CircleGeometry(5, 26), new THREE.MeshBasicMaterial({ color: 0xf7d98a, fog: false })); solV.add(discoV);
  const haloV = new THREE.Mesh(new THREE.CircleGeometry(8.5, 26), new THREE.MeshBasicMaterial({ color: 0xffe9a0, transparent: true, opacity: 0.35, fog: false })); haloV.position.z = -1; solV.add(haloV);
  for (const [nx, ny, nz, nt] of [[-28, 21, -70, 4.5], [0, 24, -85, 5.5], [26, 20, -60, 4]]) {
    const nb = FND.prop('nube', { t: nt, x: nx }); nb.position.set(nx, ny, nz); nb.scale.setScalar(1.6); entorno.add(nb);
  }
  FND.pasto(scene, { n: 150, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 1.5, z: -19, r: 9 }, semilla: 91, colores: [0x5da244, 0x77b255, 0x4e8f3a, 0x8a9a4a] });
  FND.floresCampo(scene, { n: 36, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 1.5, z: -19, r: 8 }, semilla: 92 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#4a6a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
  // manchas de ceniza y de hierba en el suelo
  for (const [lx, lz, lr, lc] of [[-16, -6, 3.4, 0x6e6a64], [16, -14, 3.0, 0x8a857c], [-14, -22, 3.8, 0x6e6a64], [4, -30, 3.6, 0x8a857c], [-2, -6, 2.8, 0x57b84a], [20, -28, 3.2, 0x6e6a64]]) {
    cil(entorno, lr, lr, 0.12, lc, lx, 0.06, lz, 18);
  }
  for (const [px, pz, pr, ps] of [[-20, -6, 1.0, 71], [20, -12, 0.8, 72], [-22, -24, 1.2, 73], [16, -30, 0.9, 74]]) {
    const rk = FND.prop('roca', { r: pr, semilla: ps }); rk.position.set(px, 0, pz); entorno.add(rk);
  }
}
// ---------- hero: el volcán Tambora ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.35 });
cil(hero, 1.5, 6.8, 7.2, 0x7a5a48, 0, 3.6, 0, 18);
cil(hero, 2.1, 1.5, 0.9, 0x5a4234, 0, 7.4, 0, 18);
bola(hero, 0.85, 0xf2762e, 0, 7.7, 0);
bola(hero, 0.55, 0xf2c53d, 0.5, 7.85, 0.3);
cil(hero, 0.35, 0.7, 3.4, 0xf2762e, 1.8, 4.6, 1.2, 8);
cil(hero, 0.25, 0.5, 2.4, 0xd2483d, -2.2, 5.2, -0.8, 8);
// REWORK: el cono era un triángulo marrón liso — más ríos de lava, rocas
// en la ladera y anillo de ceniza en la base.
cil(hero, 0.3, 0.6, 2.8, 0xf2762e, -3.2, 4.2, 1.8, 8);
cil(hero, 0.28, 0.55, 2.2, 0xd2483d, 2.8, 4.0, -1.6, 8);
cil(hero, 0.22, 0.45, 2.0, 0xf2c53d, 0.5, 5.4, -2.8, 8);
bola(hero, 0.7, 0x5a4234, 3.2, 3.2, 2.8).scale.y = 0.6;
bola(hero, 0.6, 0x5a4234, -3.8, 2.6, 1.5).scale.y = 0.6;
bola(hero, 0.55, 0x6e6a64, 1.5, 4.0, -4.0).scale.y = 0.6;
bola(hero, 0.5, 0x5a4234, -1.8, 2.2, -4.2).scale.y = 0.6;
cil(hero, 7.4, 8.0, 0.3, 0x6e6a64, 0, 0.15, 0, 20);
const nubeCeniza = new THREE.Group(); nubeCeniza.position.set(0, 9.2, 0); hero.add(nubeCeniza);
[[0, 0, 0, 2.2], [2.2, 0.6, 0.5, 1.7], [-2.1, 0.5, -0.4, 1.8], [0.8, 1.4, -0.8, 1.5], [-0.9, 1.5, 0.7, 1.4], [3.4, 1.2, -0.6, 1.2], [-3.3, 1.1, 0.4, 1.25]].forEach(p => {
  const s = bola(nubeCeniza, p[3], 0x6e6a64, p[0], p[1], p[2]); s.scale.y = 0.75;
});
cil(nubeCeniza, 0.8, 1.5, 2.6, 0x7d7871, 0, -1.8, 0, 12);
hero.userData.nube = nubeCeniza;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: el volcán despierta
  const g = grupoBeat(-11, -23);
  cil(g, 0.5, 2.0, 2.6, 0x7a5a48, 0, 1.3, 0, 14);
  bola(g, 0.5, 0xf2762e, 0, 2.9, 0);
  bola(g, 0.8, 0x6e6a64, 0, 3.7, 0);
}
{ // 2: la isla de Indonesia entre el mar — REWORK: delante del volcán
  // (antes en z=-24, tapada por el cono), más grande: mar, dos islas y palmera
  const g = grupoBeat(10, -10);
  cil(g, 3.9, 3.9, 0.1, 0xf7f1de, 0, 0.08, 0, 18).scale.z = 0.75;
  const mar = cil(g, 3.6, 3.6, 0.3, 0x3d7bd9, 0, 0.15, 0, 18); mar.scale.z = 0.75;
  cil(g, 0.5, 1.8, 2.6, 0x57b84a, 0, 1.45, 0, 12);
  bola(g, 0.45, 0xf2762e, 0, 2.9, 0);
  bola(g, 0.35, 0xf2c53d, 0.4, 3.0, 0.2);
  cil(g, 0.3, 0.9, 1.2, 0x3f9e4d, 2.6, 0.75, 1.2, 10);
  cil(g, 0.18, 0.24, 1.6, 0x7a5230, -2.4, 1.0, 0.6, 8);
  bola(g, 0.7, 0x3f9e4d, -2.4, 2.0, 0.6); bola(g, 0.55, 0x57b84a, -1.8, 2.3, 0.6); bola(g, 0.55, 0x3f9e4d, -3.0, 2.2, 0.6);
  bola(g, 0.3, 0xffffff, 1.8, 0.35, 1.8).scale.y = 0.4; bola(g, 0.25, 0xffffff, -1.6, 0.35, 2.0).scale.y = 0.4;
}
{ // 3: la columna de ceniza sube al cielo
  const g = grupoBeat(-13, -13);
  cil(g, 0.7, 1.1, 4.4, 0x7d7871, 0, 2.2, 0, 12);
  bola(g, 1.3, 0x6e6a64, 0, 4.8, 0); bola(g, 1.0, 0x8a857c, 1.1, 5.4, 0); bola(g, 0.9, 0x8a857c, -1.1, 5.3, 0);
}
{ // 4: el velo gris tapa el sol
  const g = grupoBeat(13, -14);
  bola(g, 1.15, 0xf2c53d, 0, 3.4, 0);
  const v = bola(g, 1.5, 0x8a857c, 0.4, 3.4, 0.5); v.scale.set(1.25, 0.8, 0.5);
}
{ // 5: nieve en pleno verano — REWORK: delante del volcán (antes z=-27,
  // tapada por el cono y con el campo blanco liso llenando el plano):
  // campo grande, muñeco de nieve, pino nevado y huellas
  const g = grupoBeat(-9, -10);
  caja(g, 6.0, 0.4, 4.0, 0xf7f7f2, 0, 0.2, 0);
  cil(g, 0.9, 0.9, 0.06, 0xbfe0f2, 0.5, 0.42, 0.3, 14);
  bola(g, 0.7, 0xffffff, 0.5, 1.05, 0.3);
  bola(g, 0.55, 0xffffff, 0.5, 2.1, 0.3);
  bola(g, 0.4, 0xffffff, 0.5, 2.95, 0.3);
  const nariz = cil(g, 0.08, 0.25, 0.7, 0xf2762e, 0.5, 2.95, 1.0, 8); nariz.rotation.x = Math.PI / 2;
  bola(g, 0.08, 0x2e2a26, 0.35, 3.05, 0.68); bola(g, 0.08, 0x2e2a26, 0.65, 3.05, 0.68);
  caja(g, 0.9, 0.25, 0.45, 0xd2483d, 0.5, 2.5, 0.3);
  cil(g, 0.05, 0.05, 1.2, 0x7a5230, -0.3, 1.9, 0.3, 6).rotation.z = 1.1;
  cil(g, 0.05, 0.05, 1.2, 0x7a5230, 1.3, 1.9, 0.3, 6).rotation.z = -1.1;
  cil(g, 0.18, 0.24, 1.2, 0x7a5230, -2.4, 0.6, -0.8, 8);
  cil(g, 0.3, 1.0, 1.6, 0x3f9e4d, -2.4, 1.9, -0.8, 10);
  bola(g, 0.5, 0xffffff, -2.4, 2.9, -0.8);
  for (let i = 0; i < 5; i++) { const h = bola(g, 0.22, 0xffffff, -1.6 + i * 0.7, 0.45, 1.4 - (i % 2) * 0.5); h.scale.y = 0.35; }
  bola(g, 0.3, 0xffffff, -1.2, 3.4, 0); bola(g, 0.24, 0xffffff, 0.6, 3.9, 0.4); bola(g, 0.28, 0xffffff, 2.2, 3.2, -0.3);
  const t = FND.prop('planta', {}); t.position.set(2.4, 0.4, -0.6); g.add(t);
}
{ // 6: cosechas perdidas y días oscuros — REWORK: delante del volcán
  // (antes z=-27, tapada por el cono): campo grande, trigo, calabazas y espantapájaros
  const g = grupoBeat(8, -11);
  caja(g, 5.0, 0.3, 3.4, 0x6a5a44, 0, 0.15, 0);
  for (let i = 0; i < 3; i++) caja(g, 4.6, 0.08, 0.3, 0x4a3826, 0, 0.32, -1.0 + i * 1.0);
  for (let i = 0; i < 5; i++) {
    cil(g, 0.05, 0.05, 1.8, 0xf2c53d, -2.0 + i * 1.0, 1.2, -1.2, 6);
    bola(g, 0.22, 0xf2a03d, -2.0 + i * 1.0, 2.2, -1.2);
  }
  bola(g, 0.6, 0xf2762e, 1.6, 0.9, 0.9); bola(g, 0.5, 0xf2762e, 2.4, 0.8, 0.4); bola(g, 0.45, 0xf2a03d, 0.8, 0.75, 1.2);
  cil(g, 0.08, 0.08, 0.4, 0x3f9e4d, 1.6, 1.5, 0.9, 6); cil(g, 0.08, 0.08, 0.4, 0x3f9e4d, 2.4, 1.3, 0.4, 6);
  cil(g, 0.09, 0.09, 2.6, 0x7a5230, -2.4, 1.3, 0.8, 8);
  caja(g, 1.6, 0.14, 0.14, 0x7a5230, -2.4, 2.1, 0.8);
  bola(g, 0.42, 0xf0c8a0, -2.4, 2.5, 0.8);
  cil(g, 0.42, 0.55, 0.3, 0xf2c53d, -2.4, 2.95, 0.8, 12);
  const p = FND.prop('planta', {}); p.position.set(-1, 0.3, 0.6); p.rotation.z = 0.9; g.add(p);
  const c = FND.prop('caja', {}); c.position.set(1.4, 0.3, -0.6); g.add(c);
}
{ // 7: la escritora inventa a Fránkenstein
  const g = grupoBeat(-14, -19);
  const l = FND.prop('libros', {}); l.position.set(0, 0, 0); g.add(l);
  caja(g, 0.35, 1.1, 0.35, 0xf2c53d, 1.5, 0.55, 0);
  bola(g, 0.3, 0xffe9a0, 1.5, 1.35, 0);
}
{ // 8: el sol pálido tras la ceniza
  const g = grupoBeat(14, -20);
  bola(g, 1.3, 0xf7d98a, 0, 3.6, 0);
  bola(g, 1.0, 0x9a958c, -0.9, 3.0, 0.4); bola(g, 0.85, 0x9a958c, 1.0, 4.2, 0.3);
}
// personaje chibi cabeza grande: la vulcanóloga exploradora (sombrero ancho
// caqui, ropa de campo oliva y lupa de geóloga para examinar las rocas)
const CFG_P = { piel: '#e8a878', iris: '#3a4a5a', pelo: '#6e4525', estiloPelo: 'sombreroAncho', sombrero: '#b5854d', ropa: '#6a7a4a', vestido: false, acento: '#d96f2e', camisa: '#f7f1de', prop: 'lupa', brazos: 'lupa' };
const CARAS_P = ['sorpresa', 'preocupada', 'sorpresa', 'preocupada', 'cansado', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -10);
FND.sombra(scene, { x: -5.6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [13, 7, 7], p1: [11, 6, 3], l0: [8, 2.5, -10], l1: [8, 2.5, -10] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [3, 6, -25], l1: [3, 6, -25] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 5, -15], l1: [0, 5, -15] },
  { p0: [-4, 6.5, 7], p1: [-6, 5.5, 3], l0: [-8, 2, -10], l1: [-8, 2, -10] },
  { p0: [12, 7, 6], p1: [10, 6, 2], l0: [6, 2.5, -11], l1: [6, 2.5, -11] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 7, -17], l1: [0, 7, -17] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },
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
  const pulso = 1 + Math.sin(t * 1.6) * 0.06 + (b === 1 ? kBeat * 0.25 : 0);
  hero.userData.nube.scale.setScalar(pulso);
  hero.userData.nube.position.y = 9.2 + Math.sin(t * 0.9) * 0.3 + (b === 2 ? kBeat * 1.2 : 0);
  hero.rotation.y = Math.sin(t * 0.4) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
