// ================= TESOROS PERDIDOS EN 60 · EL TESORO DE FORREST FENN =================
// Montaña rocosa con pinos: un cofre dorado brilla entre las rocas mientras un buscador con mochila sigue el poema de pistas.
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
FND.cielo(scene, { arriba: '#6fa8cf', medio: '#cfe4ef', abajo: '#ffedbe', nubes: 14, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x8fa8bf, ancho: 360, alto: 62, y: 16, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x8f9a72, radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 73, manchas: ['#7a8a5e', '#a8b078', '#6a7a52', '#9aa078', '#8a9a6a'] });
  const p1 = FND.prop('cartel', { texto: 'EL POEMA', semilla: 6 }); p1.position.set(-11, 0, -20); p1.rotation.y = 0.35; entorno.add(p1);
  const p2 = FND.prop('arbol', { semilla: 3 }); p2.position.set(13, 0, -21); entorno.add(p2);
  const p3 = FND.prop('arbol', { semilla: 8 }); p3.position.set(-16, 0, -14); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 1.2, semilla: 4 }); p4.position.set(16, 0, -9); entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.7, semilla: 9 }); p5.position.set(-8, 0, -7); entorno.add(p5);
  const p6 = FND.prop('tronco', {}); p6.position.set(9, 0, -6); p6.rotation.y = 0.7; entorno.add(p6);
  const p7 = FND.prop('arbusto', { semilla: 5 }); p7.position.set(-14, 0, -24); entorno.add(p7);
  const p8 = FND.prop('hongo', { semilla: 2 }); p8.position.set(6, 0, -11); entorno.add(p8);
  FND.particulas(scene, { n: 42, color: 0xffe9a0, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.55, semilla: 74 });
}
// ---------- detalle de suelo (rework QA: el suelo liso vaciaba los planos 2-6) ----------
// matas de montaña, flores silvestres y guijarros en todo el terreno visible,
// con un parche denso en primer plano para los planos cercanos.
{
  FND.pasto(scene, { n: 320, cx: 0, cz: -13, rx: 33, rz: 18, colores: [0x5d7a44, 0x77a05a, 0x4e6f3a, 0x8a9a5e], evitar: { x: 1.5, z: -17, r: 7 }, semilla: 201 });
  FND.pasto(scene, { n: 150, cx: 0, cz: -6, rx: 14, rz: 7, colores: [0x5d7a44, 0x77a05a, 0x4e6f3a], semilla: 202 });
  FND.floresCampo(scene, { n: 60, cx: 0, cz: -13, rx: 32, rz: 18, colores: [0xe77fb1, 0xffffff, 0xf2c53d, 0xd2483d], evitar: { x: 1.5, z: -17, r: 7 }, semilla: 203 });
  const rng = rngSemilla(77);
  const tonos = [0x8d9299, 0x7c8288, 0x9aa0a6, 0xb59a6e, 0x6a7076, 0xa8b078];
  for (let i = 0; i < 46; i++) {
    const px = -20 + rng() * 40, pz = -30 + rng() * 28;
    if (Math.hypot(px - 1.5, pz + 17) < 6.5) continue; // no tapar el cofre
    const r = 0.18 + rng() * 0.5;
    const p = bola(entorno, r, tonos[Math.floor(rng() * tonos.length)], px, r * 0.35, pz);
    p.scale.y = 0.45; p.rotation.y = rng() * 3;
  }
  // manchas de tierra y hojas caídas: parches planos de color variado
  const parches = [0x7a6a44, 0x8a7a52, 0x6a7a52, 0xa88a5e, 0x5d6a44];
  for (let i = 0; i < 22; i++) {
    const px = -19 + rng() * 38, pz = -29 + rng() * 26;
    if (Math.hypot(px - 1.5, pz + 17) < 6.5) continue;
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.7 + rng() * 1.3, 14),
      new THREE.MeshBasicMaterial({ color: parches[Math.floor(rng() * parches.length)], transparent: true, opacity: 0.5 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = rng() * 3; m.position.set(px, 0.03, pz); entorno.add(m);
  }
}
// ---------- prop del tema: el cofre del tesoro ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
bola(hero, 1.6, 0x8d9299, -3.4, 0.7, 1.2).scale.set(1.3, 0.75, 1);
bola(hero, 1.1, 0x7c8288, 3.6, 0.5, 0.8).scale.set(1.2, 0.7, 1);
bola(hero, 0.8, 0x9aa0a6, 2.9, 0.35, 2.2);
caja(hero, 5.2, 2.4, 3.4, 0x7a4a26, 0, 1.2, 0);
caja(hero, 5.35, 0.5, 3.55, 0xf2c53d, 0, 2.15, 0);
caja(hero, 0.55, 2.4, 3.55, 0xf2c53d, -1.7, 1.2, 0);
caja(hero, 0.55, 2.4, 3.55, 0xf2c53d, 1.7, 1.2, 0);
const tapa = new THREE.Group(); tapa.position.set(0, 2.4, -1.7); hero.add(tapa);
const tapaM = cil(tapa, 1.7, 1.7, 5.2, 0x8a552c, 0, 0, 1.7, 14); tapaM.rotation.z = Math.PI / 2; tapaM.rotation.y = Math.PI / 2; tapaM.scale.set(1, 1, 0.55);
caja(tapa, 5.35, 0.4, 0.5, 0xf2c53d, 0, 0.15, 1.7);
const monedas = [];
for (let i = 0; i < 7; i++) {
  const m = cil(hero, 0.42, 0.42, 0.12, 0xf7d154, -1.8 + i * 0.6, 2.55, 0.4 - (i % 3) * 0.5, 10);
  m.rotation.x = 0.4; monedas.push(m);
}
bola(hero, 0.5, 0xd2483d, -0.9, 2.7, -0.3);
bola(hero, 0.45, 0x3d9bd9, 0.8, 2.65, 0.2);
bola(hero, 0.4, 0x57b84a, 0.1, 2.75, -0.7);
const brillo = bola(hero, 0.9, 0xfff2b0, 0, 3.6, 0); brillo.material = new THREE.MeshBasicMaterial({ color: 0xfff2b0, transparent: true, opacity: 0.55 });
hero.userData.tapa = tapa; hero.userData.monedas = monedas; hero.userData.brillo = brillo;
// elementos distintos por beat: poema, mochila, mapa, río, brújula, pala, cofre abierto, bandera
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 0 · el poema en un cartel grande
  const g = beatBase(-13, -22);
  const c = FND.prop('cartel', { texto: 'NUEVE PISTAS', semilla: 11 }); c.scale.setScalar(1.5); g.add(c);
}
{ // 1 · la mochila del buscador
  const g = beatBase(-8.7, -25);
  caja(g, 1.6, 2.1, 0.9, 0x57b84a, 0, 1.05, 0);
  caja(g, 1.1, 0.9, 0.3, 0x3f8f36, 0, 0.8, 0.55);
  caja(g, 1.7, 0.4, 1.0, 0xf2a03d, 0, 2.25, 0);
  const r = cil(g, 0.22, 0.22, 1.5, 0xf7f1de, 0.95, 2.0, 0, 8); r.rotation.z = 0.5;
}
{ // 2 · el mapa enrollado y abierto
  const g = beatBase(-4.4, -22);
  const p = caja(g, 2.6, 0.12, 1.9, 0xf7f1de, 0, 1.0, 0); p.rotation.y = 0.4;
  caja(g, 0.5, 0.16, 0.5, 0xd2483d, 0.5, 1.05, 0.2);
  cil(g, 0.14, 0.14, 2.4, 0x8a6a44, -1.6, 1.0, 0, 8).rotation.z = Math.PI / 2;
  cil(g, 0.5, 0.5, 0.25, 0x3d7bd9, 1.7, 0.6, 0.8, 10);
}
{ // 3 · el río helado entre rocas
  const g = beatBase(-0.1, -25);
  const a = caja(g, 3.4, 0.35, 1.6, 0x6fc3e8, 0, 0.5, 0); a.rotation.y = -0.25;
  bola(g, 0.55, 0x8d9299, -1.8, 0.4, 0.9);
  bola(g, 0.45, 0x9aa0a6, 1.9, 0.35, -0.7);
  bola(g, 0.3, 0xffffff, 0.6, 0.85, 0.3);
}
{ // 4 · la brújula gigante
  const g = beatBase(4.2, -22);
  const b = cil(g, 1.05, 1.05, 0.3, 0xf2c53d, 0, 1.1, 0, 18); b.rotation.x = 0.5;
  const ag = caja(g, 0.18, 1.5, 0.1, 0xd2483d, 0, 1.35, 0.35); ag.rotation.x = 0.5; ag.rotation.z = 0.6;
  cil(g, 0.16, 0.22, 0.8, 0x8a6a44, 0, 0.4, 0, 8);
}
{ // 5 · la pala clavada en la tierra
  const g = beatBase(8.5, -25);
  const p = FND.prop('pala', {}); p.position.set(0.4, 0, 0); p.rotation.z = 0.3; g.add(p);
  bola(g, 1.0, 0x8a6a44, -0.6, 0.3, 0.4).scale.y = 0.5;
  bola(g, 0.35, 0xf7d154, 0.9, 0.5, -0.5);
}
{ // 6 · el cofre abierto con el tesoro
  const g = beatBase(12.8, -22);
  caja(g, 1.9, 1.0, 1.3, 0x7a4a26, 0, 0.5, 0);
  const t = caja(g, 1.9, 0.35, 1.3, 0x8a552c, 0, 1.35, -0.5); t.rotation.x = -0.7;
  for (let i = 0; i < 4; i++) cil(g, 0.2, 0.2, 0.08, 0xf7d154, -0.6 + i * 0.4, 1.05, 0.2, 8);
  bola(g, 0.28, 0xd2483d, 0.3, 1.15, -0.2);
}
{ // 7 · la bandera en la cima
  const g = beatBase(17.1, -25);
  cil(g, 0.09, 0.13, 3.0, 0x8a6a44, 0, 1.5, 0, 8);
  const f = caja(g, 1.5, 0.9, 0.08, 0xf2a03d, 0.8, 2.6, 0);
  bola(g, 0.7, 0x8d9299, 0, 0.25, 0.6).scale.y = 0.55;
}
// personaje chibi cabeza grande: el cazatesoros con fedora, barba, chaleco y lupa
const CFG_P = { piel: '#f0b98a', iris: '#3a2a1a', pelo: '#5a3a22', estiloPelo: 'fedora', sombrero: '#6a4a2a', barba: '#5a3a22', ropa: '#3f8f36', vestido: false, chaleco: '#8a6a44', acento: '#f2a03d', camisa: '#f7f1de', brazos: 'lupa', prop: 'lupa' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'normal', 'cansado', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -9);
FND.sombra(scene, { x: -5.2, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 17], p1: [13, 10, 11], l0: [0, 4, -18], l1: [0, 4, -18] },
  { p0: [5, 5, 2], p1: [3.5, 4.2, -2], l0: [-3, 2.5, -11], l1: [-3, 2.5, -11] },
  { p0: [10, 8, 7], p1: [8, 7, 3], l0: [2, 4, -22], l1: [2, 4, -22] },
  { p0: [6, 6.5, 4], p1: [4.5, 5.5, 0], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [3.5, 4, -1], p1: [2.5, 3.4, -4], l0: [1, 2.5, -14], l1: [1, 2.5, -14] },
  { p0: [8, 6, 3], p1: [6, 5.2, -1], l0: [-1, 3, -13], l1: [-1, 3, -13] },
  { p0: [14, 10, 13], p1: [11, 8.5, 8], l0: [0, 5, -16], l1: [0, 5, -16] },
  { p0: [13, 10, 11], p1: [17, 12, 17], l0: [0, 4, -18], l1: [0, 4, -18] },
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
  hero.userData.tapa.rotation.x = -0.15 - 0.55 * clamp01(t / DUR * 1.15);
  hero.userData.brillo.scale.setScalar(1 + Math.sin(t * 3) * 0.25);
  hero.userData.brillo.material.opacity = 0.4 + 0.25 * Math.sin(t * 3);
  hero.userData.monedas.forEach((m, i) => { m.position.y = 2.55 + Math.abs(Math.sin(t * 2 + i * 0.9)) * 0.18; });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
