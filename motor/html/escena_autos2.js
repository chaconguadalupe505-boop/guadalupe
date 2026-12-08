// ================= AUTOS EN 60 · EL VIAJE DE BERTA BENS =================
// Camino rural de mil ochocientos ochenta y ocho al amanecer: Berta conduce el coche
// de tres ruedas con toldo de su esposo, compra combustible en la farmacia y llega lejos.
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
const hemi = new THREE.HemisphereLight(0xfff2d8, 0x6a7a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fa8cf', medio: '#f2d9a8', abajo: '#ffedc8', nubes: 16, semilla: 41 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x8fae6a, ancho: 360, alto: 54, y: 15, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0xa8905e, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 43 });
  // la farmacia del pueblo, a un lado del camino
  caja(entorno, 11, 7.5, 7, 0xf2e6cc, 17, 3.75, -30);
  caja(entorno, 12, 1.1, 8, 0x9a4a34, 17, 8.05, -30);
  const vent = FND.prop('ventana', {}); vent.position.set(14, 4.4, -26.4); entorno.add(vent);
  const puer = FND.prop('puerta', {}); puer.position.set(19.5, 0, -26.4); entorno.add(puer);
  caja(entorno, 0.9, 2.6, 0.18, 0xd2483d, 17, 5.6, -26.3);
  caja(entorno, 2.6, 0.9, 0.18, 0xd2483d, 17, 5.6, -26.3);
  const cartelF = FND.prop('cartel', { texto: 'FARMACIA', semilla: 7 }); cartelF.position.set(10.5, 0, -25); cartelF.rotation.y = 0.35; entorno.add(cartelF);
  const arb1 = FND.prop('arbol', { h: 6.5, semilla: 3 }); arb1.position.set(-19, 0, -28); entorno.add(arb1);
  const arb2 = FND.prop('arbol', { h: 5.2, semilla: 8 }); arb2.position.set(-27, 0, -18); entorno.add(arb2);
  const arb3 = FND.prop('arbol', { h: 7.2, semilla: 5 }); arb3.position.set(28, 0, -14); entorno.add(arb3);
  const cerca1 = FND.prop('cerca', {}); cerca1.position.set(-14, 0, -22); entorno.add(cerca1);
  const cerca2 = FND.prop('cerca', {}); cerca2.position.set(13, 0, -10); cerca2.rotation.y = 0.5; entorno.add(cerca2);
  const farol1 = FND.prop('farol', { h: 4.4 }); farol1.position.set(-9, 0, -19); entorno.add(farol1);
  const roca1 = FND.prop('roca', { r: 0.9, semilla: 4 }); roca1.position.set(-16, 0, -7); entorno.add(roca1);
  const roca2 = FND.prop('roca', { r: 0.6, semilla: 9 }); roca2.position.set(21, 0, -6); entorno.add(roca2);
  for (const [fx, fz] of [[-7, -12], [8, -20], [-22, -10], [24, -20], [4, -6]]) { const fl = FND.prop('flor', { semilla: 6 }); fl.position.set(fx, 0, fz); entorno.add(fl); }
  const bus1 = FND.prop('arbusto', { semilla: 2 }); bus1.position.set(-11, 0, -27); entorno.add(bus1);
  const bus2 = FND.prop('arbusto', { semilla: 11 }); bus2.position.set(23, 0, -24); entorno.add(bus2);
  // ---- cielo poblado: sol naciente, nubes grandes y golondrinas ----
  const sol = FND.prop('luna', { r: 7 }); sol.position.set(-52, 33, -118); entorno.add(sol);
  for (const [nx, ny, nz, nt] of [[-30, 34, -95, 5.2], [10, 40, -110, 6.4], [-60, 29, -85, 4.4], [-14, 45, -122, 5.6], [32, 31, -92, 4.6], [-46, 41, -104, 5.0], [58, 37, -108, 5.4]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) + 3 }); nb.position.set(nx, ny, nz); entorno.add(nb);
  }
  const golondrinas = [];
  for (const [bx, by, bz] of [[-16, 26, -58], [-24, 29, -66], [-33, 25, -60], [-42, 28, -74], [-20, 31, -80]]) {
    const gd = new THREE.Group(); gd.position.set(bx, by, bz); entorno.add(gd);
    const aI = caja(gd, 1.15, 0.07, 0.3, 0x3a3a44, -0.55, 0.15, 0); aI.rotation.z = 0.55;
    const aD = caja(gd, 1.15, 0.07, 0.3, 0x3a3a44, 0.55, 0.15, 0); aD.rotation.z = -0.55;
    bola(gd, 0.16, 0x3a3a44, 0, 0, 0);
    gd.userData.fase = bx * 0.41; golondrinas.push(gd);
  }
  FND.registrar(t => { for (const gd of golondrinas) { gd.position.y += Math.sin(t * 2.2 + gd.userData.fase) * 0.008; gd.rotation.z = Math.sin(t * 1.4 + gd.userData.fase) * 0.12; } });
  // ---- molino de viento al fondo: rompe la línea del horizonte ----
  const molino = new THREE.Group(); molino.position.set(-36, 0, -50); entorno.add(molino);
  cil(molino, 1.0, 1.8, 11, 0x9a7a56, 0, 5.5, 0, 10);
  caja(molino, 2.6, 1.8, 2.4, 0x8a5a2a, 0, 11.6, 0);
  const aspas = new THREE.Group(); aspas.position.set(0, 11.8, 1.6); molino.add(aspas);
  bola(aspas, 0.42, 0x6e4525, 0, 0, 0);
  for (let i = 0; i < 4; i++) {
    const pala = caja(aspas, 0.85, 5.4, 0.08, 0xf2e6cc, 0, 2.9, 0);
    const marco = new THREE.Group(); marco.rotation.z = i * Math.PI / 2; marco.add(pala); aspas.add(marco);
    pala.position.set(0.35, 2.9, 0);
  }
  FND.registrar(t => { aspas.rotation.z = t * 0.45; });
  FND.sombra(molino, { x: 0, z: 0, r: 3, op: 0.3 });
  // ---- más árboles y arbustos en el sector que miran las cámaras ----
  const arb4 = FND.prop('arbol', { h: 8.6, semilla: 14 }); arb4.position.set(-28, 0, -33); entorno.add(arb4);
  const arb5 = FND.prop('arbol', { h: 7.4, semilla: 19 }); arb5.position.set(-41, 0, -13); entorno.add(arb5);
  const arb6 = FND.prop('arbol', { h: 6.4, semilla: 23, frutos: 0xd2483d }); arb6.position.set(26, 0, -36); entorno.add(arb6);
  const bus3 = FND.prop('arbusto', { semilla: 27, flores: 0xe77fb1 }); bus3.position.set(-6, 0, -30); entorno.add(bus3);
  const bus4 = FND.prop('arbusto', { semilla: 31 }); bus4.position.set(6, 0, -8); entorno.add(bus4);
  // ---- el camino de tierra con sus dos rodadas, por donde pasa el coche ----
  for (let rx = -36; rx <= 36; rx += 6) caja(entorno, 6.4, 0.07, 4.8, (rx / 6) % 2 ? 0x9a7a4e : 0x93744a, rx, 0.035, -15.5);
  caja(entorno, 74, 0.09, 0.42, 0x6e5232, 0, 0.05, -14.2);
  caja(entorno, 74, 0.09, 0.42, 0x6e5232, 0, 0.05, -16.8);
  for (const [px, pz, pr] of [[-24, -12.6, 0.4], [14, -18.6, 0.5], [28, -12.8, 0.35], [-8, -18.8, 0.45]]) {
    const pd = FND.prop('roca', { r: pr, color: 0x9a8a72, semilla: Math.abs(px) }); pd.position.set(px, 0, pz); entorno.add(pd);
  }
  // ---- pacas de paja en el prado ----
  for (const [hx, hz] of [[-21, -21], [19, -33], [-9, -31]]) {
    const paja = cil(entorno, 1.0, 1.0, 1.5, 0xd9b96a, hx, 1.0, hz, 14); paja.rotation.z = Math.PI / 2;
    cil(entorno, 0.99, 0.99, 0.1, 0xbfa050, hx - 0.72, 1.0, hz, 14).rotation.z = Math.PI / 2;
    FND.sombra(entorno, { x: hx, z: hz, r: 1.5, op: 0.28 });
  }
  // ---- la farmacia vestida: barriles, cajas y flores en la ventana ----
  cil(entorno, 0.55, 0.62, 1.3, 0x8a5a2a, 13.2, 0.65, -25.3, 12);
  cil(entorno, 0.45, 0.5, 1.05, 0x7a4a26, 14.3, 0.53, -25.0, 12);
  const caj1 = FND.prop('caja', { t: 1.1 }); caj1.position.set(21.6, 0, -25.6); entorno.add(caj1);
  const caj2 = FND.prop('caja', { t: 0.85 }); caj2.position.set(22.6, 0, -25.2); caj2.rotation.y = 0.4; entorno.add(caj2);
  caja(entorno, 3.4, 0.45, 0.55, 0x7a4a2a, 14, 2.15, -26.15);
  for (const [fx, fc] of [[12.8, 0xd2483d], [13.5, 0xf2c53d], [14.2, 0xe77fb1], [14.9, 0xd2483d], [15.5, 0xffffff]]) bola(entorno, 0.21, fc, fx, 2.5, -26.15);
  // ---- hierba y flores de campo por todo el prado (textura del suelo) ----
  FND.pasto(scene, { n: 240, cx: 0, cz: -17, rx: 36, rz: 19, evitar: { x: 0, z: -15.5, r: 5 }, semilla: 45 });
  FND.floresCampo(scene, { n: 70, cx: 0, cz: -17, rx: 34, rz: 18, semilla: 46 });
  FND.particulas(scene, { n: 36, color: 0xfff0b8, size: 0.45, centro: [0, 6, -14], dims: [40, 12, 24], vel: 0.3, opacidad: 0.45, semilla: 44 });
}
// ---------- hero: el coche primitivo de tres ruedas con toldo ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 5.2, op: 0.38 });
const ruedas = [];
{
  caja(hero, 5.8, 0.5, 2.7, 0x6a4226, 0, 1.45, 0);                       // chasis de madera
  caja(hero, 2.7, 1.1, 2.3, 0x7a2e3e, -0.7, 2.25, 0);                    // asiento burdeos
  caja(hero, 2.7, 1.7, 0.35, 0x7a2e3e, -2.1, 2.95, 0);                    // respaldo
  cil(hero, 0.55, 0.55, 1.7, 0x3a3f46, 2.15, 1.55, 0, 14);               // motor
  bola(hero, 0.48, 0xc9a227, 2.15, 2.55, 0);                             // depósito dorado
  const mkRueda = (x, z, r) => {
    const g = new THREE.Group(); g.position.set(x, r, z); hero.add(g);
    const ll = cil(g, r, r, 0.22, 0x2a2a2e, 0, 0, 0, 18); ll.rotation.x = Math.PI / 2;
    for (let i = 0; i < 6; i++) { const rayo = caja(g, 0.12, r * 1.8, 0.1, 0xd9c184, 0, 0, 0.02); rayo.rotation.z = i * Math.PI / 6; }
    ruedas.push(g); return g;
  };
  mkRueda(1.9, 1.5, 1.1); mkRueda(1.9, -1.5, 1.1); mkRueda(-2.3, 0, 0.82);
  // toldo de tela con cuatro postes
  const toldo = new THREE.Group(); hero.add(toldo);
  for (const [px, pz] of [[-2.2, 1.15], [-2.2, -1.15], [1.1, 1.15], [1.1, -1.15]]) cil(toldo, 0.07, 0.07, 2.6, 0x4a3220, px, 3.6, pz, 8);
  const tela = caja(toldo, 4.4, 0.22, 3.1, 0xf2e3c2, -0.55, 4.95, 0); tela.rotation.z = 0.03;
  hero.userData.toldo = toldo;
  const palanca = caja(hero, 0.14, 1.8, 0.14, 0x8a5a2a, -0.1, 2.7, 0.95); palanca.rotation.z = 0.35; // timón
  caja(hero, 1.1, 0.8, 1.4, 0x8a6a44, 2.0, 2.2, -0.9);                   // maleta trasera
}
const humo = [];
for (let i = 0; i < 5; i++) { const h = bola(scene, 0.5, 0xd9d4c8, 4, 3, -15); h.material = new THREE.MeshBasicMaterial({ color: 0xe8e2d4, transparent: true, opacity: 0 }); h.userData.i = i; humo.push(h); }
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
{
  const defs = [
    g => { const c = FND.prop('cartel', { texto: 'SALIDA', semilla: 3 }); c.position.set(0, 0, 0); g.add(c); },
    g => { const l = FND.prop('libros', {}); l.position.set(0, 0.4, 0); g.add(l); caja(g, 1.8, 0.08, 1.3, 0xf7f1de, 0, 0.25, 0); },
    g => { const c = FND.prop('cerca', {}); g.add(c); const r = FND.prop('roca', { r: 0.55, semilla: 6 }); r.position.set(2.4, 0, 0.4); g.add(r); },
    g => { const ru = cil(g, 1.0, 1.0, 0.25, 0x2a2a2e, 0, 1.0, 0, 18); ru.rotation.x = Math.PI / 2; cil(g, 0.2, 0.2, 0.35, 0xc9a227, 0, 1.0, 0, 10).rotation.x = Math.PI / 2; },
    g => { caja(g, 2.2, 2.6, 1.6, 0xf2e6cc, 0, 1.3, 0); caja(g, 0.5, 1.5, 0.15, 0xd2483d, 0, 1.5, 0.85); caja(g, 1.5, 0.5, 0.15, 0xd2483d, 0, 1.5, 0.85); },
    g => { caja(g, 1.7, 0.9, 0.9, 0x5a5f66, 0, 0.7, 0); caja(g, 0.5, 0.5, 1.5, 0x8a8f96, 0, 1.35, 0); },
    g => { cil(g, 0.14, 0.2, 3.0, 0x8a6a44, 0, 1.5, 0, 8); caja(g, 1.5, 1.0, 0.1, 0xf7f1de, 0.5, 2.4, 0); },
    g => { const b = FND.prop('banderines', {}); g.add(b); }
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 0, -24 - (i % 2) * 3); scene.add(g);
    defs[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande: Berta Benz en 1888 — sombrero ancho de época,
// vestido largo burdeos de viaje y su maleta en la mano
const CFG_P = { piel: '#f0c09a', iris: '#3a2a1a', pelo: '#4a2c1a', estiloPelo: 'sombreroAncho', sombrero: '#4a2f3a', ropa: '#7a2e3e', vestido: '#8a3a52', acento: '#e8c87a', camisa: '#f7ecd8', prop: 'maleta', brazos: 'maleta' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'preocupada', 'normal', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0][0], -5.4, 0, -9.5);
FND.sombra(scene, { x: -5.4, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 13, 17], p1: [15, 11, 11], l0: [0, 5, -16], l1: [0, 5, -16] },
  { p0: [7, 5.5, 0], p1: [5.5, 4.8, -3], l0: [-5.4, 2.6, -9.5], l1: [-5.4, 2.6, -9.5] },
  { p0: [-13, 8, 3], p1: [-10, 7, -1], l0: [0, 2.5, -15], l1: [0, 2.5, -15] },
  { p0: [10, 7, 2], p1: [8, 6.2, -2], l0: [1, 2, -15], l1: [1, 2, -15] },
  { p0: [16, 6, -6], p1: [13, 5.2, -9], l0: [12, 3.5, -24], l1: [12, 3.5, -24] },
  { p0: [-9, 6.5, 1], p1: [-7.5, 5.8, -2], l0: [0, 2.5, -15], l1: [0, 2.5, -15] },
  { p0: [16, 12, 13], p1: [13, 10, 8], l0: [0, 5, -17], l1: [0, 5, -17] },
  { p0: [15, 11, 11], p1: [19, 13, 17], l0: [0, 5, -16], l1: [0, 5, -16] },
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
  // el coche: entra en el gancho, rueda en el viaje (beat 5) y regresa para el bucle
  const rodando = (b === 0 || b === 2 || b === 5 || b === 7);
  ruedas.forEach(r => { if (rodando) r.rotation.z = -t * 2.2; });
  if (b === 0) hero.position.x = -13 + kBeat * 13;
  if (b >= 1 && b <= 4) hero.position.x = 0;
  if (b === 5) { hero.position.x = kBeat * 6; hero.position.z = -15 - kBeat * 2; }
  if (b === 6) { hero.position.x = 6; hero.position.z = -17; }
  if (b === 7) { hero.position.x = 6 - kBeat * 6; hero.position.z = -17 + kBeat * 2; }
  hero.position.y = rodando ? Math.abs(Math.sin(t * 7)) * 0.07 : 0;
  hero.userData.toldo.rotation.z = Math.sin(t * 1.8) * 0.02;
  for (const h of humo) {
    const k = ((t * 0.4 + h.userData.i * 0.2) % 1);
    h.position.set(2.3 + hero.position.x + k * 2.2, 3.1 + k * 3.2, hero.position.z + 0.3);
    h.scale.setScalar(0.5 + k * 1.4);
    h.material.opacity = (b >= 1 ? 0.35 : 0.1) * (1 - k);
  }
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
