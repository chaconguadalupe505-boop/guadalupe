// ================= BATALLAS EN 60 · LA GUERRA SIN UN SOLO DISPARO =================
// Puerto tranquilo con barcos antiguos: sobre dos mesas espera un papel de paz gigante y una pluma, entre banderines y flores.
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
FND.cielo(scene, { arriba: '#6fb2e0', medio: '#cfeaf5', abajo: '#fff3cf', nubes: 14, semilla: 91 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x7ab5d9, ancho: 360, alto: 40, y: 10, z: -125, semilla: 92 });
  FND.suelo(scene, { color: 0xd8c090, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 93, manchas: ['#c9a86a', '#e8d0a0', '#b59a6e', '#d8c090', '#c2a878'] });
  const p1 = FND.prop('banderines', {}); p1.position.set(-9, 0, -24); entorno.add(p1);
  const p2 = FND.prop('banderines', {}); p2.position.set(9, 0, -24); entorno.add(p2);
  const p3 = FND.prop('farol', { h: 4.8 }); p3.position.set(-14, 0, -16); entorno.add(p3);
  const p4 = FND.prop('caja', {}); p4.position.set(15, 0, -12); entorno.add(p4);
  const p5 = FND.prop('caja', {}); p5.position.set(15.5, 0, -14.5); p5.rotation.y = 0.5; entorno.add(p5);
  const p6 = FND.prop('cartel', { texto: 'LA PAZ', semilla: 5 }); p6.position.set(-16, 0, -21); p6.rotation.y = 0.4; entorno.add(p6);
  const p7 = FND.prop('mesa', {}); p7.position.set(13, 0, -19); entorno.add(p7);
  FND.particulas(scene, { n: 38, color: 0xffffff, size: 0.45, centro: [0, 8, -14], dims: [38, 14, 24], vel: 0.4, opacidad: 0.5, semilla: 94 });
}
// ---------- detalle de suelo (rework QA: el plano 5 salía vacío, cielo 0.97) ----------
// hierba seca del muelle, conchas, guijarros y tablones en todo el terreno
// visible, con un parche denso en primer plano para los planos cercanos.
{
  FND.pasto(scene, { n: 300, cx: 0, cz: -13, rx: 33, rz: 18, colores: [0xc2a878, 0xb59a6e, 0x9a8a5a, 0xd8c090], evitar: { x: 0, z: -18, r: 8 }, semilla: 221 });
  FND.pasto(scene, { n: 140, cx: 0, cz: -6, rx: 14, rz: 7, colores: [0xc2a878, 0xb59a6e, 0x9a8a5a], semilla: 222 });
  const rng = rngSemilla(97);
  const tonos = [0xf7f1de, 0xe8b8a0, 0x8d9299, 0xc9a86a, 0xffffff, 0xb59a6e];
  for (let i = 0; i < 52; i++) {
    const px = -20 + rng() * 40, pz = -30 + rng() * 28;
    if (Math.hypot(px, pz + 18) < 8) continue; // no tapar las mesas de la paz
    const r = 0.16 + rng() * 0.42;
    const p = bola(entorno, r, tonos[Math.floor(rng() * tonos.length)], px, r * 0.35, pz);
    p.scale.y = 0.45; p.rotation.y = rng() * 3;
  }
  // tablones sueltos del muelle y parches de arena
  const maderas = [0x8a6a44, 0x7a5a38, 0x9a7a52];
  for (let i = 0; i < 16; i++) {
    const px = -19 + rng() * 38, pz = -29 + rng() * 26;
    if (Math.hypot(px, pz + 18) < 8) continue;
    const t = caja(entorno, 1.6 + rng() * 1.2, 0.09, 0.55, maderas[Math.floor(rng() * maderas.length)], px, 0.06, pz);
    t.rotation.y = rng() * 3;
  }
  const parches = [0xc9a86a, 0xe8d0a0, 0xb59a6e, 0xd8c090, 0xa88a5e];
  for (let i = 0; i < 20; i++) {
    const px = -19 + rng() * 38, pz = -29 + rng() * 26;
    if (Math.hypot(px, pz + 18) < 8) continue;
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.7 + rng() * 1.3, 14),
      new THREE.MeshBasicMaterial({ color: parches[Math.floor(rng() * parches.length)], transparent: true, opacity: 0.5 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = rng() * 3; m.position.set(px, 0.03, pz); entorno.add(m);
  }
}
// ---------- prop del tema: el papel de paz gigante y los barcos ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.32 });
caja(hero, 3.4, 1.5, 2.2, 0x8a6a44, -2.2, 0.75, 0);
caja(hero, 3.4, 1.5, 2.2, 0x8a6a44, 2.2, 0.75, 0);
const papel = new THREE.Group(); papel.position.set(0, 1.65, 0); papel.rotation.x = -0.18; hero.add(papel);
caja(papel, 6.4, 0.14, 4.4, 0xf7f1de, 0, 0, 0);
caja(papel, 5.2, 0.05, 0.35, 0xb03a5a, 0, 0.11, -1.5);
caja(papel, 5.2, 0.05, 0.22, 0x8a9299, 0, 0.11, -0.8);
caja(papel, 5.2, 0.05, 0.22, 0x8a9299, 0, 0.11, -0.2);
caja(papel, 3.4, 0.05, 0.22, 0x8a9299, -0.8, 0.11, 0.45);
bola(papel, 0.42, 0xd2483d, 2.2, 0.15, 1.4).scale.y = 0.5;
const pluma = new THREE.Group(); pluma.position.set(1.2, 0.6, 0.6); papel.add(pluma);
cil(pluma, 0.05, 0.09, 1.5, 0x3d7bd9, 0, 0, 0, 8).rotation.z = 0.5;
bola(pluma, 0.5, 0xf7f1de, 0.55, 0.55, 0).scale.set(0.5, 1.1, 0.25);
function barco(padre, x, z, ry, velaColor) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; padre.add(g);
  const casco = caja(g, 4.6, 1.4, 1.8, 0x7a4a26, 0, 0.9, 0); casco.rotation.z = 0;
  caja(g, 4.9, 0.35, 2.0, 0x8a552c, 0, 1.65, 0);
  cil(g, 0.09, 0.13, 4.6, 0x8a6a44, 0, 3.6, 0, 8);
  const v = caja(g, 2.4, 2.9, 0.12, velaColor, 0.15, 3.9, 0); v.rotation.z = 0.06;
  caja(g, 1.1, 0.7, 0.08, 0xd2483d, 0, 6.1, 0);
  FND.sombra(g, { x: 0, z: 0, r: 2.8, op: 0.3 });
  return g;
}
const barco1 = barco(hero, -8.5, -2.5, 0.35, 0xf7f1de);
const barco2 = barco(hero, 8.5, -2.5, -0.35, 0xffe9a0);
hero.userData.pluma = pluma; hero.userData.barco1 = barco1; hero.userData.barco2 = barco2;
// elementos distintos por beat: banderas, cañón con flores, cajón, pesca, carta, firma, flores, campana
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
function bandera(g, color, cruz) {
  cil(g, 0.09, 0.13, 3.1, 0x8a6a44, 0, 1.55, 0, 8);
  caja(g, 1.7, 1.05, 0.08, color, 0.9, 2.55, 0);
  if (cruz) { caja(g, 1.7, 0.3, 0.09, 0xf7f1de, 0.9, 2.55, 0.01); caja(g, 0.3, 1.05, 0.09, 0xf7f1de, 0.9, 2.55, 0.01); }
}
{ const g = beatBase(-13, -22); bandera(g, 0xf27a2e, false); caja(g, 1.7, 0.35, 0.09, 0x3d7bd9, 0.9, 2.2, 0); caja(g, 1.7, 0.35, 0.09, 0xf7f1de, 0.9, 2.9, 0); }
{ const g = beatBase(-8.7, -25); bandera(g, 0xd2483d, true); }
{ // 2 · un cañón viejo cubierto de flores, ya inútil y alegre
  const g = beatBase(-4.4, -22);
  const c = cil(g, 0.32, 0.42, 2.4, 0x6a7076, 0, 1.1, 0, 12); c.rotation.z = 1.15;
  bola(g, 0.55, 0x4a4e54, -1.1, 0.55, 0.6); bola(g, 0.55, 0x4a4e54, -1.1, 0.55, -0.6);
  for (let i = 0; i < 4; i++) { const f = FND.prop('flor', { semilla: i + 2 }); f.position.set(-0.5 + i * 0.5, 0.6, 0.5); g.add(f); }
}
{ // 3 · el cajón donde se olvidó la guerra
  const g = beatBase(-0.1, -25);
  caja(g, 2.3, 1.5, 1.6, 0x8a6a44, 0, 0.75, 0);
  const t = caja(g, 2.3, 0.3, 1.6, 0x7a5a38, 0, 1.75, -0.4); t.rotation.x = -0.5;
  caja(g, 1.6, 0.1, 1.1, 0xf7f1de, 0, 1.6, 0.2);
  caja(g, 1.2, 0.1, 0.9, 0xefe6d4, 0.3, 1.72, 0.1);
}
{ // 4 · la pesca tranquila de los isleños
  const g = beatBase(4.2, -22);
  // muellecito de tablones bajo los pescadores
  for (let i = 0; i < 4; i++) { const t = caja(g, 3.2, 0.1, 0.6, i % 2 ? 0x8a6a44 : 0x7a5a38, 0, 0.08, -1.0 + i * 0.65); t.rotation.y = 0.06; }
  const cuerda = cil(g, 0.42, 0.42, 0.16, 0xc9a86a, -1.5, 0.14, -0.6, 12);
  cil(g, 0.05, 0.05, 2.6, 0x8a6a44, -0.9, 1.4, 0, 8).rotation.z = 0.45;
  bola(g, 0.42, 0xf2a03d, 0.6, 0.7, 0.3).scale.set(1.3, 0.7, 0.6);
  bola(g, 0.35, 0xc0c6cc, 1.1, 0.5, -0.4).scale.set(1.3, 0.7, 0.6);
  bola(g, 0.3, 0x3d7bd9, -0.2, 0.5, 0.9).scale.set(1.3, 0.7, 0.6);
  const cub = FND.prop('cubo', {}); cub.position.set(-1.2, 0, 0.7); g.add(cub);
  const alga = caja(g, 0.12, 1.1, 0.12, 0x4e8f3a, 1.5, 0.55, 0.9); alga.rotation.z = 0.25;
  const alga2 = caja(g, 0.12, 0.9, 0.12, 0x5da244, 1.7, 0.45, 0.6); alga2.rotation.z = -0.2;
  bola(g, 0.22, 0xf7f1de, 0.2, 0.35, 1.1).scale.y = 0.5;
}
{ // 5 · la carta del historiador con su sello
  const g = beatBase(8.5, -25);
  const s = caja(g, 2.2, 1.5, 0.12, 0xf7f1de, 0, 1.5, 0); s.rotation.z = -0.08;
  bola(g, 0.32, 0xd2483d, 0.6, 1.15, 0.12).scale.y = 0.45;
  cil(g, 0.14, 0.2, 1.4, 0x8a6a44, -0.8, 0.7, -0.3, 8);
}
{ // 6 · el ramo de flores de la firma
  const g = beatBase(12.8, -22);
  cil(g, 0.28, 0.42, 1.1, 0x3d7bd9, 0, 0.55, 0, 10);
  for (let i = 0; i < 5; i++) { const f = FND.prop('flor', { semilla: i + 5 }); f.position.set(-0.5 + (i % 3) * 0.5, 1.0, -0.2 + Math.floor(i / 3) * 0.4); f.scale.setScalar(1.3); g.add(f); }
}
{ // 7 · la campana que anuncia la paz
  const g = beatBase(17.1, -25);
  cil(g, 0.14, 0.18, 2.6, 0x8a6a44, -1.0, 1.3, 0, 8);
  cil(g, 0.14, 0.18, 2.6, 0x8a6a44, 1.0, 1.3, 0, 8);
  caja(g, 2.4, 0.3, 0.4, 0x8a6a44, 0, 2.65, 0);
  const camp = cil(g, 0.35, 0.75, 1.1, 0xf2c53d, 0, 1.9, 0, 14);
  bola(g, 0.18, 0xd8a92e, 0, 1.25, 0);
}
// personajes chibi cabeza grande: un marinero con el papel de la paz y un oficial naval del otro bando
const CFG_P = { piel: '#f0c098', iris: '#2e2a26', pelo: '#2e2a26', estiloPelo: 'marinero', ropa: '#3d7bd9', vestido: false, corbata: '#d2483d', acento: '#f7f1de', camisa: '#f7f1de', brazos: 'papel', prop: 'papel' };
const CARAS_P = ['normal', 'feliz', 'normal', 'feliz', 'feliz', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -10);
FND.sombra(scene, { x: -5.6, z: -10, r: 1.9, op: 0.4 });
const CFG_P2 = { piel: '#c98a5e', iris: '#26221e', pelo: '#17130f', estiloPelo: 'oficial', sombrero: '#33465e', ropa: '#8a2432', vestido: false, corbata: '#f2c53d', acento: '#f2c53d', camisa: '#efe6d4' };
const CARAS_P2 = ['feliz', 'feliz', 'normal', 'feliz', 'normal', 'feliz', 'feliz', 'feliz'];
const TEX_P2 = CARAS_P2.map(c => texAnim({ ...CFG_P2, cara: c }));
const pers2 = persona(scene, TEX_P2[0], 5.6, 0, -10);
FND.sombra(scene, { x: 5.6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 11], l0: [0, 4, -18], l1: [0, 4, -18] },
  { p0: [5, 5, 2], p1: [3.5, 4.2, -2], l0: [-3, 2.5, -11], l1: [-3, 2.5, -11] },
  { p0: [10, 8, 6], p1: [8, 7, 2], l0: [2, 4, -21], l1: [2, 4, -21] },
  { p0: [6, 6.5, 4], p1: [4.5, 5.5, 0], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [3.5, 4, 0], p1: [2.5, 3.4, -3], l0: [0, 2.5, -14], l1: [0, 2.5, -14] },
  { p0: [8, 6, 3], p1: [6, 5.2, -1], l0: [1, 3, -13], l1: [1, 3, -13] },
  { p0: [14, 10, 12], p1: [11, 8.5, 7], l0: [0, 4.5, -16], l1: [0, 4.5, -16] },
  { p0: [13, 10, 11], p1: [17, 12, 16], l0: [0, 4, -18], l1: [0, 4, -18] },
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
  animarChar(pers2, TEX_P2, t, b, PIE);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.barco1.position.y = Math.sin(t * 0.9) * 0.18;
  hero.userData.barco1.rotation.z = Math.sin(t * 0.7) * 0.03;
  hero.userData.barco2.position.y = Math.sin(t * 0.9 + 2) * 0.18;
  hero.userData.barco2.rotation.z = Math.sin(t * 0.7 + 1) * 0.03;
  hero.userData.pluma.position.x = 0.4 + 1.6 * (0.5 + 0.5 * Math.sin(t * 1.3));
  hero.userData.pluma.rotation.z = Math.sin(t * 2.4) * 0.12;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
