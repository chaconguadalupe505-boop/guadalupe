// ================= EL DATO PROHIBIDO · NADIE DOBLA UN PAPEL MÁS DE SIETE VECES =================
// Un taller luminoso con una mesa grande: una hoja de papel hero se dobla y engrosa capa a capa mientras una pila de papel crece hasta el cielo; una niña con coleta lo intenta con todas sus fuerzas.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2e8d8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e8, 0x6a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8fc3e8', medio: '#d8f0f8', abajo: '#ffedb8', nubes: 20, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xa8c890, ancho: 360, alto: 48, y: 13, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0xb08954, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 53 });
  const p1 = FND.prop('cartel', { texto: 'PAPEL', semilla: 3 }); p1.position.set(-13, 0, -22); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('ventana', {}); p2.position.set(13, 0, -24); entorno.add(p2);
  const p3 = FND.prop('libros', {}); p3.position.set(-16, 0, -12); entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(15, 0, -13); p4.rotation.y = -0.5; entorno.add(p4);
  const p5 = FND.prop('planta', {}); p5.position.set(-18, 0, -6); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(18, 0, -7); entorno.add(p6);
  const p7 = FND.prop('banderines', {}); p7.position.set(0, 0, -28); entorno.add(p7);
  // capa media poblada: árboles, más muebles del taller y nubes 3D
  const t1 = FND.prop('arbol', { h: 11, semilla: 61 }); t1.position.set(-25, 0, -21); entorno.add(t1);
  const t2 = FND.prop('arbol', { h: 12, semilla: 62 }); t2.position.set(25, 0, -27); entorno.add(t2);
  const t3 = FND.prop('arbol', { h: 10, semilla: 63 }); t3.position.set(-30, 0, -8); entorno.add(t3);
  const t4 = FND.prop('arbol', { h: 10, semilla: 64 }); t4.position.set(31, 0, -10); entorno.add(t4);
  const lb1 = FND.prop('libros', {}); lb1.position.set(8, 0, -8); entorno.add(lb1);
  const lb2 = FND.prop('libros', {}); lb2.position.set(-8, 0, -21); entorno.add(lb2);
  const lb3 = FND.prop('libros', {}); lb3.position.set(19, 0, -19); entorno.add(lb3);
  const s2 = FND.prop('silla', {}); s2.position.set(-6, 0, -12); s2.rotation.y = 0.6; entorno.add(s2);
  const v2 = FND.prop('ventana', {}); v2.position.set(-22, 0, -25); entorno.add(v2);
  const ab = FND.prop('arbusto', { semilla: 65, flores: 0xf2c53d }); ab.position.set(21, 0, -16); entorno.add(ab);
  const nc1 = FND.prop('nube', { semilla: 66 }); nc1.position.set(-16, 16, -44); nc1.scale.setScalar(1.6); entorno.add(nc1);
  const nc2 = FND.prop('nube', { semilla: 67 }); nc2.position.set(17, 18, -52); nc2.scale.setScalar(1.9); entorno.add(nc2);
  const nc3 = FND.prop('nube', { semilla: 68 }); nc3.position.set(2, 14, -36); nc3.scale.setScalar(1.2); entorno.add(nc3);
  // avioncitos de papel volando: el tema del video surcando el cielo
  const avionPapel = (x, y, z, ry, rz) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(0, ry, rz); entorno.add(g);
    caja(g, 0.16, 0.05, 1.6, 0xffffff, 0, 0, 0);
    const w1 = caja(g, 1.15, 0.04, 0.95, 0xf2ead8, -0.52, 0.09, -0.2); w1.rotation.z = 0.5;
    const w2 = caja(g, 1.15, 0.04, 0.95, 0xffffff, 0.52, 0.09, -0.2); w2.rotation.z = -0.5;
  };
  avionPapel(-8, 11, -26, 0.5, 0.1); avionPapel(9, 12.5, -30, -0.4, -0.08); avionPapel(0, 10, -20, 0.2, 0.15); avionPapel(-14, 9, -18, 0.8, 0); avionPapel(15, 10.5, -22, -0.7, 0.1);
  // alfombra de rayas bajo la mesa de trabajo: textura real en el suelo
  const texAlf = (() => { const c = lienzo(256, 256), x = c.getContext('2d'); const cols = ['#7a9cc6', '#f2ead8', '#c9452f', '#f2ead8']; for (let i = 0; i < 8; i++) { x.fillStyle = cols[i % 4]; x.fillRect(0, i * 32, 256, 32); } x.strokeStyle = 'rgba(60,40,20,0.35)'; x.lineWidth = 3; for (let i = 0; i <= 8; i++) { x.beginPath(); x.moveTo(0, i * 32); x.lineTo(256, i * 32); x.stroke(); } const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; })();
  const alf = new THREE.Mesh(new THREE.BoxGeometry(19, 0.09, 13), new THREE.MeshToonMaterial({ map: texAlf, gradientMap: gradMap }));
  alf.position.set(1, 0.045, -16); entorno.add(alf);
  // el suelo del taller lleno de vida: hojas sueltas, bolas de papel, lápices y pilas
  for (let i = 0; i < 20; i++) {
    const px = -24 + (i * 41 % 48), pz = -3 - (i * 17 % 27);
    caja(entorno, 1.25, 0.05, 1.65, i % 3 ? 0xffffff : 0xf2ead8, px, 0.06, pz, (i * 0.7) % 3);
  }
  for (let i = 0; i < 13; i++) {
    const bx = -20 + (i * 31 % 42), bz = -5 - (i * 19 % 24);
    const b = bola(entorno, 0.32 + (i % 3) * 0.09, i % 2 ? 0xffffff : 0xe8e2d2, bx, 0.3, bz); b.scale.y = 0.85;
  }
  for (let i = 0; i < 8; i++) {
    const px = -16 + (i * 23 % 34), pz = -6 - (i * 11 % 20);
    const lp = cil(entorno, 0.09, 0.09, 1.9, [0xf2a03d, 0xd2483d, 0x3d7bd9, 0x3f9e4d][i % 4], px, 0.12, pz, 8);
    lp.rotation.z = Math.PI / 2; lp.rotation.y = i * 0.8;
  }
  for (let i = 0; i < 6; i++) {
    const px = -18 + (i * 29 % 38), pz = -8 - (i * 13 % 18);
    for (let j = 0; j < 3; j++) caja(entorno, 2.6, 0.16, 1.9, j % 2 ? 0xffffff : 0xf2ead8, px, 0.12 + j * 0.17, pz, (i % 3) * 0.15);
  }
  FND.pasto(scene, { n: 150, cx: 0, cz: -16, rx: 33, rz: 17, evitar: { x: 1, z: -16, r: 10 }, semilla: 69 });
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 54 });
}
// ---------- prop del tema: mesa con la hoja hero que se dobla ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.35 });
// mesa grande de madera
caja(hero, 11, 0.5, 6.5, 0x9a6a3d, 0, 2.6, 0);
[[-5, -2.8], [5, -2.8], [-5, 2.8], [5, 2.8]].forEach(p => caja(hero, 0.5, 2.6, 0.5, 0x7a5230, p[0], 1.3, p[1]));
// capas de la hoja: cada beat suma capas y la hoja se achica y engrosa
const capasHoja = [];
for (let i = 0; i < 8; i++) capasHoja.push(caja(hero, 6.4, 0.16, 4.6, i % 2 ? 0xffffff : 0xf2ead8, 0, 3.0 + i * 0.17, 0));
// lápiz y regla junto a la hoja
const lapiz = cil(hero, 0.09, 0.09, 2.4, 0xf2a03d, -4.4, 3.0, 1.8, 8); lapiz.rotation.z = Math.PI / 2; lapiz.rotation.y = 0.4;
caja(hero, 2.6, 0.08, 0.5, 0x3d7bd9, 4.3, 2.9, 1.9, 0.3);
hero.userData.capas = capasHoja;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: hoja plana gigante lista para el reto
{ const g = grupoBeat(-12, -13);
  caja(g, 7.4, 0.16, 5.2, 0xffffff, 0, 2.1, 0, 0.2);
  caja(g, 6.2, 0.6, 4.2, 0xc9a06a, 0, 0.9, 0);
  caja(g, 0.5, 1.6, 0.5, 0x9a6a3d, -2.6, 0.8, -1.6); caja(g, 0.5, 1.6, 0.5, 0x9a6a3d, 2.6, 0.8, -1.6);
  bola(g, 0.5, 0xd2483d, -3, 2.8, 1.9);
  // pila de hojas vírgenes y un lápiz gigante junto a la hoja hero
  for (let j = 0; j < 4; j++) caja(g, 2.8, 0.15, 2, j % 2 ? 0xffffff : 0xf2ead8, 3.6, 0.35 + j * 0.16, 1.4, 0.25);
  const lp = cil(g, 0.14, 0.14, 3.4, 0xf2a03d, -3.4, 0.5, 1.6, 8); lp.rotation.z = Math.PI / 2; lp.rotation.y = 0.4;
  cil(g, 0.1, 0.1, 2.2, 0x3d7bd9, 0, 3.6, -2.2, 8).rotation.x = 0.3;
  bola(g, 0.42, 0xffffff, 2.9, 0.4, -1.8); }
// 1: la hoja doblada a la mitad, dos capas visibles
{ const g = grupoBeat(12, -14);
  caja(g, 2.8, 0.16, 3.8, 0xffffff, -1.4, 1.7, 0);
  const d = caja(g, 2.8, 0.16, 3.8, 0xf2ead8, -1.35, 1.95, 0); d.rotation.z = 0.35;
  caja(g, 5.8, 0.4, 4.4, 0x9a6a3d, 0, 0.9, 0); }
// 2: torres de bolas que cuentan dos, cuatro, ocho capas
{ const g = grupoBeat(-13, -24);
  // pizarra de fondo y torres de bolas más grandes que cuentan 2, 4 y 8 capas
  caja(g, 10.5, 5.6, 0.3, 0x9a6a3d, 0, 2.9, -2.1);
  caja(g, 11.1, 0.35, 0.4, 0x7a5230, 0, 5.85, -2.1);
  caja(g, 10.5, 4.9, 0.12, 0x3a5a4a, 0, 2.9, -1.92);
  [[-3.4, 2], [0, 4], [3.4, 8]].forEach(t => {
    for (let i = 0; i < t[1]; i++) bola(g, 0.58, i % 2 ? 0xffffff : 0xf2c53d, t[0], 0.6 + i * 1.05, 0);
    caja(g, 1.8, 0.3, 1.8, 0x8a6a44, t[0], 0.15, 0); }); }
// 3: un mazo de cartas entero, grueso como la hoja al séptimo doblez
{ const g = grupoBeat(13, -25);
  for (let i = 0; i < 7; i++) caja(g, 3.4, 0.32, 4.6, i % 2 ? 0xffffff : 0xdfe8f2, 0, 0.4 + i * 0.34, 0, (i % 2) * 0.06);
  caja(g, 3.6, 0.3, 4.8, 0xd2483d, 0, 2.9, 0); }
// 4: bloque pequeño y durísimo que ya no se puede curvar
{ const g = grupoBeat(-11, -7);
  caja(g, 2, 1.7, 2.8, 0xf2ead8, 0, 1.2, 0, 0.15);
  const signo = caja(g, 0.35, 1.5, 0.1, 0xd2483d, 0, 3, 1.2); signo.rotation.z = 0.6;
  const signo2 = caja(g, 0.35, 1.5, 0.1, 0xd2483d, 0, 3, 1.2); signo2.rotation.z = -0.6; }
// 5: la fórmula de la estudiante en un cartel con libros
{ const g = grupoBeat(11, -6);
  const c = FND.prop('cartel', { texto: 'FÓRMULA', semilla: 8 }); c.position.set(0, 0, 0); g.add(c);
  const l = FND.prop('libros', {}); l.position.set(-2.6, 0, 1); g.add(l);
  bola(g, 0.5, 0x3d7bd9, 2.6, 0.5, 1); }
// 6: la hoja gigante larguísima como un pasillo
{ const g = grupoBeat(0, -27);
  caja(g, 16, 0.14, 3.2, 0xffffff, 0, 0.5, 0);
  caja(g, 3.4, 0.16, 3.2, 0xf2ead8, -6.4, 0.75, 0);
  caja(g, 1.8, 0.16, 3.2, 0xffffff, -8.6, 1, 0);
  cil(g, 0.5, 0.5, 3.2, 0xd2483d, 8.6, 0.6, 0, 12).rotation.x = Math.PI / 2;
  // torres de libros y rollos de papel custodiando el pasillo de papel
  const lb = FND.prop('libros', {}); lb.position.set(-5, 0, 2.6); g.add(lb);
  const lb2 = FND.prop('libros', {}); lb2.position.set(5.5, 0, 2.4); g.add(lb2);
  cil(g, 0.55, 0.55, 3.4, 0xffffff, -8.8, 1.7, 2.2, 14);
  cil(g, 0.45, 0.45, 2.8, 0xf2ead8, 8.9, 1.4, 2, 14);
  bola(g, 0.5, 0xd2483d, 0, 1.3, 2.2); }
// 7: la pila de papel que crece hasta el cielo y la Luna
{ const g = grupoBeat(0, -30);
  for (let i = 0; i < 12; i++) caja(g, 4.4 - i * 0.14, 0.5, 4.4 - i * 0.14, i % 2 ? 0xffffff : 0xf2ead8, 0, 0.3 + i * 0.52, 0, (i % 3) * 0.05);
  const l = FND.prop('luna', {}); l.position.set(6.5, 10.5, 0); g.add(l);
  bola(g, 0.55, 0xffd83d, 0, 7, 0);
  const nc = FND.prop('nube', { semilla: 71 }); nc.position.set(-5.5, 7.5, -1); nc.scale.setScalar(1.1); g.add(nc);
  const nc2 = FND.prop('nube', { semilla: 72 }); nc2.position.set(5, 6, 1); nc2.scale.setScalar(0.9); g.add(nc2);
  for (let j = 0; j < 4; j++) caja(g, 2.6, 0.15, 1.9, j % 2 ? 0xffffff : 0xf2ead8, -4.6, 0.3 + j * 0.16, 2.2, 0.3); }
// personaje chibi cabeza grande: niña CIENTÍFICA con coleta, bata de laboratorio y su hoja de papel en las manos
const CFG_P = { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#6e4525', estiloPelo: 'coleta', ropa: '#3f9e4d', vestido: '#f2c53d', acento: '#e2483d', camisa: '#fff3f8', bata: true, prop: 'papel', brazos: 'papel' };
const CARAS_P = ['feliz', 'normal', 'sorpresa', 'preocupada', 'preocupada', 'feliz', 'sorpresa', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9.5);
FND.sombra(scene, { x: -5.6, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 12, 16], p1: [12, 10, 10], l0: [-6, 3, -15], l1: [-6, 3, -15] },
  { p0: [4, 4.5, 1], p1: [3, 4, -2], l0: [11, 2, -14], l1: [11, 2, -14] },
  { p0: [-8, 4.6, -5], p1: [-6.8, 4.2, -8], l0: [-12, 3, -23], l1: [-12, 3, -23] },
  { p0: [8, 5.2, -3], p1: [6.6, 4.6, -6], l0: [12, 2.5, -24], l1: [12, 2.5, -24] },
  { p0: [-4, 4.5, -1], p1: [-3, 4, -3], l0: [-10, 2, -8], l1: [-10, 2, -8] },
  { p0: [5, 5, 1], p1: [4, 4.4, -2], l0: [10, 2, -7], l1: [10, 2, -7] },
  { p0: [10, 6.5, 2], p1: [8, 5.8, -1], l0: [0, 1.5, -26], l1: [0, 1.5, -26] },
  { p0: [12, 10, 10], p1: [16, 12, 16], l0: [-6, 3, -15], l1: [-6, 3, -15] },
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
  // la hoja hero se dobla con los beats: menos capas al inicio, bloque grueso al final
  hero.userData.capas.forEach((c, i) => {
    const n = 1 + b; // capas visibles según el beat
    c.visible = i < n;
    const f = Math.pow(0.82, b); // la hoja se achica al doblarse
    c.scale.set(f, 1, f);
    c.position.y = 3.0 + i * (0.17 + b * 0.05);
    c.rotation.y = (i % 2) * 0.03 * b;
  });
  hero.rotation.y = Math.sin(t * 0.3) * 0.04;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
