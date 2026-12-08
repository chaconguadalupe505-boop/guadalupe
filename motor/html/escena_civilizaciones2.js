// ================= CIVILIZACIONES EN 60 · EL CONCRETO ROMANO QUE SE REPARA SOLO =================
// El Panteón de Roma con su cúpula y su óculo luminoso; junto a él, una piedra agrietada se sella sola y un constructor romano vigila la obra.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfe8ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#74aed8', medio: '#d2ecf2', abajo: '#ffefc4', nubes: 8, semilla: 111 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xc2a878, ancho: 360, alto: 48, y: 13, z: -125, semilla: 112 });
  FND.suelo(scene, { color: 0xbfb49a, radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 113 });
  const p1 = FND.prop('cartel', { texto: 'PANTEÓN', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = 0.35; entorno.add(p1);
  const p2 = FND.prop('ventana', {}); p2.position.set(14, 0, -23); entorno.add(p2);
  const p3 = FND.prop('puerta', {}); p3.position.set(-16, 0, -15); entorno.add(p3);
  const p4 = FND.prop('mesa', {}); p4.position.set(13, 0, -11); entorno.add(p4);
  const p5 = FND.prop('libros', {}); p5.position.set(13, 0, -11); entorno.add(p5);
  const p6 = FND.prop('caja', {}); p6.position.set(-11, 0, -9); entorno.add(p6);
  const p7 = FND.prop('farol', { h: 4.6 }); p7.position.set(16, 0, -17); entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.45, centro: [0, 8, -14], dims: [38, 15, 24], vel: 0.3, opacidad: 0.5, semilla: 114 });
  // REWORK: cielo roto (sol + nubes 3D con fog:false) y suelo roto (pasto, flores,
  // losas de color y props repartidos): antes el muro beige del Panteón y el
  // suelo liso llenaban los planos 4-6.
  const solC = new THREE.Group(); solC.position.set(26, 30, -90); scene.add(solC);
  const discoS = new THREE.Mesh(new THREE.CircleGeometry(5, 26), new THREE.MeshBasicMaterial({ color: 0xffd83d, fog: false })); solC.add(discoS);
  const haloS = new THREE.Mesh(new THREE.CircleGeometry(8.5, 26), new THREE.MeshBasicMaterial({ color: 0xffe98a, transparent: true, opacity: 0.35, fog: false })); haloS.position.z = -1; solC.add(haloS);
  for (const [nx, ny, nz, nt] of [[-28, 22, -70, 4.5], [2, 25, -85, 5.5], [26, 21, -60, 4]]) {
    const nb = FND.prop('nube', { t: nt, x: nx }); nb.position.set(nx, ny, nz); nb.scale.setScalar(1.6); entorno.add(nb);
  }
  FND.pasto(scene, { n: 150, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 0, z: -20, r: 9 }, semilla: 121, colores: [0x5da244, 0x77b255, 0x4e8f3a, 0xa88a4a] });
  FND.floresCampo(scene, { n: 36, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 0, z: -20, r: 8 }, semilla: 122 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
  // losas de color en el suelo (rompen la uniformidad del tercio inferior)
  for (const [lx, lz, lr, lc] of [[-14, -8, 3.4, 0xa04a30], [12, -6, 3.0, 0x8a7a5c], [-18, -18, 3.8, 0x6a7a3a], [16, -22, 3.2, 0xc96f4a], [-4, -30, 3.6, 0x7a6a52], [6, -32, 2.8, 0x9a8a6a]]) {
    cil(entorno, lr, lr, 0.12, lc, lx, 0.06, lz, 18);
  }
  // props repartidos por el medio plano
  for (const [px, pz, pr, ps] of [[-20, -8, 1.0, 31], [20, -6, 0.8, 32], [-22, -26, 1.2, 33], [21, -28, 0.9, 34]]) {
    const rk = FND.prop('roca', { r: pr, semilla: ps }); rk.position.set(px, 0, pz); entorno.add(rk);
  }
  const pl1 = FND.prop('planta', { semilla: 41 }); pl1.position.set(-19, 0, -14); pl1.scale.setScalar(1.8); entorno.add(pl1);
  const pl2 = FND.prop('planta', { semilla: 42 }); pl2.position.set(19, 0, -12); pl2.scale.setScalar(1.6); entorno.add(pl2);
  const band = FND.prop('banderines', { semilla: 8 }); band.position.set(-12, 0, -19); band.scale.setScalar(1.6); entorno.add(band);
}
// ---------- prop del tema: el Panteón y la grieta que se sella ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -20); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 9, op: 0.32 });
cil(hero, 6.4, 6.8, 4.6, 0xd8c8a8, 0, 2.3, 0, 24);
cil(hero, 6.9, 6.9, 0.6, 0xb09a72, 0, 4.85, 0, 24);
const cupula = bola(hero, 6.3, 0xcbb694, 0, 4.9, 0); cupula.scale.set(1, 0.62, 1);
cil(hero, 1.15, 1.3, 0.55, 0x8a7a5c, 0, 8.85, 0, 16);
const rayo = cil(hero, 0.75, 1.5, 7.5, 0xfff2b0, 0.4, 5.4, 1.2, 12);
rayo.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.3 });
rayo.rotation.z = -0.06; rayo.rotation.x = 0.16;
// pórtico con columnas y frontón
for (let i = 0; i < 4; i++) {
  cil(hero, 0.42, 0.5, 4.4, 0xe8dcc4, -3.3 + i * 2.2, 2.2, 6.4, 12);
  caja(hero, 1.1, 0.35, 1.1, 0xb09a72, -3.3 + i * 2.2, 4.55, 6.4);
  caja(hero, 1.1, 0.35, 1.1, 0xb09a72, -3.3 + i * 2.2, 0.18, 6.4);
}
caja(hero, 9.4, 0.6, 2.4, 0xb09a72, 0, 4.95, 6.4);
const fronton = caja(hero, 6.4, 2.0, 0.5, 0xcbb694, 0, 6.2, 6.4); fronton.rotation.z = 0; fronton.scale.set(1, 1, 1);
const fronton2 = caja(hero, 4.4, 1.4, 0.5, 0xd8c8a8, 0, 7.0, 6.4);
caja(hero, 2.6, 3.6, 0.5, 0x4a4038, 0, 1.8, 5.2);
// REWORK: detalle en el muro beige del Panteón (antes un plano liso enorme):
// estandarte rojo con franja dorada colgando del pórtico y ánforas a los lados.
caja(hero, 6.2, 1.0, 0.14, 0xd2483d, 0, 4.15, 7.0);
caja(hero, 6.2, 0.22, 0.15, 0xf2c53d, 0, 3.7, 7.0);
bola(hero, 0.22, 0xf2c53d, -2.2, 4.15, 7.1); bola(hero, 0.22, 0xf2c53d, 0, 4.15, 7.1); bola(hero, 0.22, 0xf2c53d, 2.2, 4.15, 7.1);
cil(hero, 0.4, 0.55, 1.2, 0xc96f4a, -4.6, 0.6, 7.0, 12); bola(hero, 0.42, 0xc96f4a, -4.6, 1.35, 7.0).scale.y = 0.6;
cil(hero, 0.4, 0.55, 1.2, 0xc96f4a, 4.6, 0.6, 7.0, 12); bola(hero, 0.42, 0xc96f4a, 4.6, 1.35, 7.0).scale.y = 0.6;
// soles dorados sobre el frontón (su cara frontal está en z=6.65)
bola(hero, 0.24, 0xf2c53d, -1.3, 7.0, 6.7); bola(hero, 0.24, 0xf2c53d, 0, 7.0, 6.7); bola(hero, 0.24, 0xf2c53d, 1.3, 7.0, 6.7);
// la piedra con la grieta que se cierra sola (delante, a la derecha)
const grietaG = new THREE.Group(); grietaG.position.set(7.6, 0, 3.5); hero.add(grietaG);
FND.sombra(grietaG, { x: 0, z: 0, r: 2.2, op: 0.35 });
const bloqueIzq = caja(grietaG, 1.7, 2.6, 1.8, 0xbdb098, -0.95, 1.3, 0);
const bloqueDer = caja(grietaG, 1.7, 2.6, 1.8, 0xc6b89e, 0.95, 1.3, 0);
const sello = caja(grietaG, 0.3, 2.5, 1.85, 0xfff2b0, 0, 1.3, 0);
sello.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0 });
hero.userData.rayo = rayo; hero.userData.bloqueIzq = bloqueIzq; hero.userData.bloqueDer = bloqueDer; hero.userData.sello = sello;
// elementos distintos por beat: volcán, cubo de cal, gota, sello, óculo, columna, lupa, casita
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 0 · el volcán de la ceniza
  const g = beatBase(-13, -22);
  const v = cil(g, 0.5, 1.6, 2.4, 0x8a6a52, 0, 1.2, 0, 14);
  bola(g, 0.45, 0xd2703d, 0, 2.55, 0);
  bola(g, 0.55, 0xd8d8d8, 0.4, 3.1, 0).scale.set(1.2, 0.7, 1);
  bola(g, 0.4, 0xc6c6cc, -0.5, 3.4, 0.2);
  bola(g, 0.8, 0x9a8a76, 0, 0.25, 0.8).scale.y = 0.45;
}
{ // 1 · el cubo con cal viva y ceniza
  const g = beatBase(-8.7, -25);
  const c = FND.prop('cubo', {}); c.scale.setScalar(1.4); g.add(c);
  bola(g, 0.7, 0xf7f1de, 0, 1.6, 0).scale.y = 0.6;
  bola(g, 0.45, 0x9a8a76, 1.0, 0.5, 0.6).scale.y = 0.6;
  const p = FND.prop('pala', {}); p.position.set(-1.0, 0, 0.4); p.rotation.z = 0.4; g.add(p);
}
{ // 2 · la gota de agua que despierta la mezcla
  const g = beatBase(-4.4, -22);
  caja(g, 2.0, 1.6, 1.4, 0xbdb098, 0, 0.8, 0);
  caja(g, 0.18, 1.5, 1.45, 0x4a4038, 0, 0.85, 0);
  const gota = bola(g, 0.42, 0x6fc3e8, 0, 2.6, 0); gota.scale.set(0.8, 1.15, 0.8);
  bola(g, 0.3, 0x6fc3e8, -0.7, 2.1, 0.3).scale.set(0.8, 1.15, 0.8);
}
{ // 3 · la grieta sellada con su línea brillante — REWORK: delante del pórtico
  // (antes en z=-25, tapado por el Panteón), más grande y multicolor
  const g = beatBase(-2, -12);
  caja(g, 5.4, 0.35, 3.2, 0xa04a30, 0, 0.18, 0);
  caja(g, 1.9, 3.0, 1.8, 0xbdb098, -1.05, 1.65, 0);
  caja(g, 1.9, 3.0, 1.8, 0xc6b89e, 1.05, 1.65, 0);
  const s = caja(g, 0.32, 2.9, 1.85, 0xfff2b0, 0, 1.65, 0); s.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0 });
  caja(g, 4.6, 0.5, 1.9, 0xb09a72, 0, 3.4, 0);
  bola(g, 0.22, 0xfff2b0, 0.5, 3.9, 0.5);
  bola(g, 0.16, 0xfff2b0, -0.6, 3.7, -0.4);
  cil(g, 0.35, 0.5, 1.1, 0xc96f4a, -3.1, 0.55, 0.8, 12);
  const p = FND.prop('pala', {}); p.position.set(3.0, 0, 0.6); p.rotation.z = 0.4; g.add(p);
}
{ // 4 · el óculo abierto al cielo — REWORK: delante del pórtico, más grande
  const g = beatBase(5, -11);
  cil(g, 2.6, 2.8, 0.35, 0xb09a72, 0, 0.18, 0, 18);
  const aro = cil(g, 1.6, 1.6, 0.4, 0x8a7a5c, 0, 2.6, 0, 20);
  const cieloD = cil(g, 1.35, 1.35, 0.12, 0x6fc3e8, 0, 2.78, 0, 20); cieloD.material = new THREE.MeshBasicMaterial({ color: 0x9fd8f2 });
  const luzG = cil(g, 0.85, 1.5, 2.4, 0xfff2b0, 0, 1.3, 0, 12); luzG.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.35 });
  bola(g, 0.7, 0xf7d154, 0, 3.7, -0.6);
  bola(g, 0.2, 0xfff2b0, 0.9, 3.3, 0.4); bola(g, 0.16, 0xfff2b0, -0.9, 3.1, 0.3);
  cil(g, 0.3, 0.38, 1.3, 0xe8dcc4, -2.2, 0.65, 0.9, 10);
  cil(g, 0.3, 0.38, 1.3, 0xe8dcc4, 2.2, 0.65, 0.9, 10);
  caja(g, 0.9, 0.5, 0.9, 0xd2483d, 2.4, 0.25, -0.8);
}
{ // 5 · la columna que sigue en pie — REWORK: delante del pórtico, más grande
  const g = beatBase(10, -12);
  cil(g, 3.0, 3.2, 0.35, 0xa04a30, 0, 0.18, 0, 18);
  cil(g, 0.7, 0.85, 4.2, 0xe8dcc4, 0, 2.45, 0, 14);
  caja(g, 1.9, 0.45, 1.9, 0xb09a72, 0, 4.75, 0);
  caja(g, 1.9, 0.45, 1.9, 0xb09a72, 0, 0.55, 0);
  bola(g, 0.3, 0xf2c53d, 0, 5.3, 0);
  const d1 = cil(g, 0.5, 0.6, 0.9, 0xd8c8a8, -2.4, 0.45, 0.9, 10); d1.rotation.z = 1.35;
  const d2 = cil(g, 0.45, 0.55, 0.8, 0xcbb694, 2.5, 0.4, -0.7, 10); d2.rotation.z = 1.2; d2.rotation.x = 0.3;
  caja(g, 1.3, 0.9, 0.12, 0xd2483d, -2.6, 1.4, 1.4);
  const pl = FND.prop('planta', { semilla: 43 }); pl.position.set(2.6, 0.35, 1.2); g.add(pl);
}
{ // 6 · la lupa del científico moderno
  const g = beatBase(12.8, -22);
  const aro = cil(g, 1.0, 1.0, 0.18, 0x8a9299, 0, 1.9, 0, 20); aro.rotation.x = Math.PI / 2 - 0.4;
  const cr = cil(g, 0.82, 0.82, 0.1, 0xbfe0f2, 0, 1.9, 0, 20); cr.rotation.x = Math.PI / 2 - 0.4; cr.material = new THREE.MeshBasicMaterial({ color: 0xbfe0f2, transparent: true, opacity: 0.45 });
  const mg = cil(g, 0.14, 0.14, 1.3, 0x4a4038, 0.55, 0.85, 0.3, 8); mg.rotation.z = 0.6;
  caja(g, 1.4, 0.5, 1.0, 0xbdb098, -0.8, 0.25, -0.4);
}
{ // 7 · la casita moderna que se repara sola
  const g = beatBase(17.1, -25);
  caja(g, 2.2, 1.6, 1.8, 0xd8cfc0, 0, 0.8, 0);
  const tej = caja(g, 2.6, 0.35, 2.2, 0xb03a5a, 0, 1.85, 0); tej.rotation.z = 0;
  caja(g, 0.7, 1.0, 0.12, 0x8a6a44, 0, 0.5, 0.95);
  caja(g, 0.6, 0.6, 0.12, 0x6fc3e8, -0.6, 1.1, 0.95);
  const s = caja(g, 0.16, 1.4, 0.1, 0xfff2b0, 0.75, 0.85, 0.96); s.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0 });
}
// personaje chibi cabeza grande: el constructor romano con casco (túnica roja,
// faja dorada y casco 3D) — habitante de la civilización que levanta el Panteón
const CFG_P = { piel: '#d89868', iris: '#26221e', pelo: '#3a2415', estiloPelo: 'corto', ropa: '#b03a3a', vestido: '#c9a86a', acento: '#f2c53d', camisa: '#efe0c8' };
const CARAS_P = ['normal', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.4, 0, -11);
FND.sombra(scene, { x: -6.4, z: -11, r: 1.9, op: 0.4 });
// casco romano que sigue la cabeza del personaje
const casco = new THREE.Group(); casco.position.set(-6.4, 4.35, -11); scene.add(casco);
bola(casco, 0.78, 0xc9a86a, 0, 0, 0).scale.set(1.05, 0.72, 1.05);
caja(casco, 1.7, 0.16, 1.2, 0xb09a72, 0, -0.25, 0.25);
const cresta = caja(casco, 0.18, 0.55, 1.1, 0xd2483d, 0, 0.55, 0);
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 17], p1: [14, 11, 12], l0: [0, 6, -20], l1: [0, 6, -20] },
  { p0: [6, 5.5, 2], p1: [4, 4.6, -2], l0: [-3, 3, -12], l1: [-3, 3, -12] },
  { p0: [11, 9, 7], p1: [8, 7.5, 2], l0: [2, 5, -22], l1: [2, 5, -22] },
  { p0: [5, 6.5, 7], p1: [3.5, 5.5, 3], l0: [-2, 2.5, -12], l1: [-2, 2.5, -12] },
  { p0: [10, 6.5, 6], p1: [8, 5.5, 2], l0: [4, 3, -11], l1: [4, 3, -11] },
  { p0: [14, 7, 6], p1: [12, 6, 2], l0: [9, 3, -12], l1: [9, 3, -12] },
  { p0: [15, 11, 13], p1: [12, 9.5, 8], l0: [0, 6, -18], l1: [0, 6, -18] },
  { p0: [14, 11, 12], p1: [18, 13, 17], l0: [0, 6, -20], l1: [0, 6, -20] },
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
  casco.visible = pers.visible;
  casco.position.y = 4.35 + Math.sin(t * 2.4) * 0.05;
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la grieta se abre y se sella sola en ciclo lento
  const ciclo = 0.5 + 0.5 * Math.sin(t * 0.45);
  hero.userData.bloqueIzq.position.x = -0.95 - ciclo * 0.22;
  hero.userData.bloqueDer.position.x = 0.95 + ciclo * 0.22;
  hero.userData.sello.material.opacity = (1 - ciclo) * 0.85;
  hero.userData.rayo.material.opacity = 0.22 + 0.12 * Math.sin(t * 1.4);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
