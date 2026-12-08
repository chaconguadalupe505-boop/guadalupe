// ================= DINOSAURIOS EN 60 · EL PATAGOTITÁN GIGANTE =================
// Llanura patagónica seca: un saurópodo enorme come hojas de un árbol alto mientras una paleontóloga diminuta, junto a su pata, compara tamaños.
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
FND.cielo(scene, { arriba: '#5fa8dd', medio: '#c8e8f2', abajo: '#ffeec2', nubes: 12, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xc2a878, ancho: 360, alto: 46, y: 12, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xc9b183, radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 103, manchas: ['#b59a6e', '#d8c090', '#a88a5e', '#c2a878', '#9a8a5e'] });
  const p1 = FND.prop('arbol', { semilla: 4 }); p1.position.set(11, 0, -22); p1.scale.setScalar(1.5); entorno.add(p1);
  const p2 = FND.prop('arbol', { semilla: 9 }); p2.position.set(-17, 0, -18); entorno.add(p2);
  const p3 = FND.prop('arbusto', { semilla: 6 }); p3.position.set(-12, 0, -8); entorno.add(p3);
  const p4 = FND.prop('arbusto', { semilla: 2 }); p4.position.set(15, 0, -9); entorno.add(p4);
  const p5 = FND.prop('roca', { r: 1.0, semilla: 7 }); p5.position.set(17, 0, -20); entorno.add(p5);
  const p6 = FND.prop('tronco', {}); p6.position.set(-8, 0, -25); p6.rotation.y = 1.1; entorno.add(p6);
  const p7 = FND.prop('planta', {}); p7.position.set(6, 0, -7); entorno.add(p7);
  FND.particulas(scene, { n: 34, color: 0xffe9a0, size: 0.45, centro: [0, 8, -14], dims: [38, 15, 24], vel: 0.5, opacidad: 0.45, semilla: 104 });
}
// ---------- detalle de suelo (rework QA: el suelo liso vaciaba los planos 2, 5 y 6) ----------
// hierba seca patagónica, florecillas, rocas y fragmentos de hueso en todo el
// terreno visible, con un parche denso en primer plano para los planos cercanos.
{
  FND.pasto(scene, { n: 320, cx: 0, cz: -13, rx: 33, rz: 18, colores: [0xb59a5a, 0x8a7a45, 0xc9a86a, 0x9a8a55], evitar: { x: 0.5, z: -19, r: 9 }, semilla: 211 });
  FND.pasto(scene, { n: 150, cx: 0, cz: -6, rx: 14, rz: 7, colores: [0xb59a5a, 0x8a7a45, 0xc9a86a], semilla: 212 });
  FND.floresCampo(scene, { n: 48, cx: 0, cz: -13, rx: 32, rz: 18, colores: [0xd2483d, 0xf2c53d, 0xffffff, 0xe77fb1], evitar: { x: 0.5, z: -19, r: 9 }, semilla: 213 });
  const rng = rngSemilla(87);
  const tonos = [0x8d9299, 0x7c8288, 0xb59a6e, 0x9a8a6a, 0x6a7076, 0xc2a878];
  for (let i = 0; i < 46; i++) {
    const px = -20 + rng() * 40, pz = -30 + rng() * 28;
    if (Math.hypot(px - 0.5, pz + 19) < 9) continue; // no tapar al Patagotitán
    const r = 0.18 + rng() * 0.5;
    const p = bola(entorno, r, tonos[Math.floor(rng() * tonos.length)], px, r * 0.35, pz);
    p.scale.y = 0.45; p.rotation.y = rng() * 3;
  }
  // fragmentos de hueso fósil y parches de tierra seca
  for (let i = 0; i < 10; i++) {
    const px = -18 + rng() * 36, pz = -28 + rng() * 24;
    if (Math.hypot(px - 0.5, pz + 19) < 9) continue;
    const h = cil(entorno, 0.09, 0.09, 0.9 + rng() * 0.7, 0xf7f1de, px, 0.12, pz, 8);
    h.rotation.z = Math.PI / 2; h.rotation.y = rng() * 3;
  }
  const parches = [0xa88a5e, 0x8a7a52, 0xd8c090, 0x9a7a4e, 0xb59a6e];
  for (let i = 0; i < 22; i++) {
    const px = -19 + rng() * 38, pz = -29 + rng() * 26;
    if (Math.hypot(px - 0.5, pz + 19) < 9) continue;
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.7 + rng() * 1.3, 14),
      new THREE.MeshBasicMaterial({ color: parches[Math.floor(rng() * parches.length)], transparent: true, opacity: 0.5 }));
    m.rotation.x = -Math.PI / 2; m.rotation.z = rng() * 3; m.position.set(px, 0.03, pz); entorno.add(m);
  }
}
// ---------- prop del tema: el Patagotitán gigante ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9.5, op: 0.35 });
const CUERPO = 0x8fae6a, CUERPO2 = 0x7d9c5c;
const cuerpoDino = bola(hero, 3.1, CUERPO, 0, 4.6, 0); cuerpoDino.scale.set(1.45, 1, 0.95);
bola(hero, 2.2, CUERPO2, -3.4, 4.9, 0).scale.set(1.1, 0.95, 0.9);
[[-2.6, 1.1], [2.6, 1.1], [-2.6, -1.1], [2.6, -1.1]].forEach(p => {
  cil(hero, 0.62, 0.78, 3.4, CUERPO2, p[0], 1.7, p[1], 12);
  cil(hero, 0.85, 0.95, 0.5, 0x6d8a52, p[0], 0.25, p[1], 12);
});
const cola = new THREE.Group(); cola.position.set(-4.6, 5.2, 0); hero.add(cola);
const colaM = cil(cola, 0.28, 1.05, 6.4, CUERPO, -3.0, -0.7, 0, 12); colaM.rotation.z = 1.95;
const cuello = new THREE.Group(); cuello.position.set(4.1, 6.0, 0); hero.add(cuello);
const cuelloM = cil(cuello, 0.62, 1.05, 7.6, CUERPO, 1.6, 3.0, 0, 12); cuelloM.rotation.z = -0.5;
const cabeza = new THREE.Group(); cabeza.position.set(3.6, 6.6, 0); cuello.add(cabeza);
bola(cabeza, 0.85, CUERPO2, 0, 0, 0).scale.set(1.35, 0.85, 0.8);
bola(cabeza, 0.16, 0x26221e, 0.55, 0.25, 0.55);
bola(cabeza, 0.16, 0x26221e, 0.55, 0.25, -0.55);
bola(hero, 0.7, CUERPO2, -1.2, 6.6, 1.4).scale.set(1.2, 0.6, 1);
bola(hero, 0.6, CUERPO2, 1.6, 6.9, -1.3).scale.set(1.2, 0.55, 1);
hero.userData.cuello = cuello; hero.userData.cola = cola; hero.userData.cuerpo = cuerpoDino;
// elementos distintos por beat: árbol alto, elefante, corazón, hojas, fémur, excavación, museo, huevo
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 0 · el árbol alto del que come
  const g = beatBase(-13, -22);
  const a = FND.prop('arbol', { semilla: 12 }); a.scale.setScalar(1.7); g.add(a);
}
{ // 1 · un elefante para comparar el peso
  const g = beatBase(-8.7, -25);
  bola(g, 1.05, 0x9aa0a6, 0, 1.25, 0).scale.set(1.25, 1, 0.9);
  bola(g, 0.62, 0x8d9299, 1.15, 1.45, 0);
  const tr = cil(g, 0.14, 0.2, 1.1, 0x8d9299, 1.6, 0.9, 0, 8); tr.rotation.z = 0.25;
  [[-0.6, 0.4], [0.6, 0.4], [-0.6, -0.4], [0.6, -0.4]].forEach(p => cil(g, 0.2, 0.24, 0.8, 0x8d9299, p[0], 0.4, p[1], 8));
  bola(g, 0.4, 0x9aa0a6, 0.7, 1.7, 0.75).scale.set(0.3, 1, 1);
}
{ // 2 · el corazón gigante que late
  const g = beatBase(-4.4, -22);
  const c1 = bola(g, 0.62, 0xd2483d, -0.3, 1.9, 0); const c2 = bola(g, 0.62, 0xd2483d, 0.3, 1.9, 0);
  const c3 = bola(g, 0.72, 0xc23a30, 0, 1.25, 0); c3.scale.set(1, 1.2, 0.9); c3.rotation.z = 0.78;
  cil(g, 0.16, 0.2, 0.9, 0x8a6a44, 0, 0.45, 0, 8);
  g.userData.corazon = [c1, c2, c3];
}
{ // 3 · el racimo de hojas de su comida
  const g = beatBase(-0.1, -25);
  cil(g, 0.09, 0.13, 2.2, 0x8a6a44, 0, 1.1, 0, 8).rotation.z = 0.3;
  for (let i = 0; i < 6; i++) { const h = bola(g, 0.5, i % 2 ? 0x57b84a : 0x6cc45e, -0.6 + (i % 3) * 0.6, 2.2 + Math.floor(i / 3) * 0.4, (i % 2) * 0.4 - 0.2); h.scale.set(1, 0.55, 1); }
}
{ // 4 · el fémur gigante encontrado
  const g = beatBase(4.2, -22);
  const f = cil(g, 0.3, 0.3, 2.6, 0xf7f1de, 0, 1.1, 0, 10); f.rotation.z = 0.5;
  bola(g, 0.52, 0xefe6d4, -0.65, 2.25, 0); bola(g, 0.52, 0xefe6d4, 0.65, 0.05, 0);
  bola(g, 0.9, 0xb59a6e, 0.4, 0.25, 0.6).scale.y = 0.45;
}
{ // 5 · la excavación con pala y cepillos
  const g = beatBase(8.5, -25);
  const p = FND.prop('pala', {}); p.rotation.z = 0.35; g.add(p);
  caja(g, 1.9, 0.35, 1.4, 0xb59a6e, 0.6, 0.2, 0.5);
  bola(g, 0.4, 0xf7f1de, 0.5, 0.55, 0.4);
  cil(g, 0.07, 0.07, 0.8, 0xd2483d, 1.3, 0.6, -0.4, 8).rotation.z = 0.8;
}
{ // 6 · la puerta del museo que casi no le cabe
  const g = beatBase(12.8, -22);
  caja(g, 3.2, 3.6, 0.4, 0xd8cfc0, 0, 1.8, 0);
  caja(g, 2.0, 2.8, 0.5, 0x4a4038, 0, 1.4, 0);
  caja(g, 3.6, 0.5, 0.6, 0xc9a86a, 0, 3.85, 0);
  const ct = FND.prop('cartel', { texto: 'MUSEO', semilla: 8 }); ct.position.set(0, 0, 0.9); ct.scale.setScalar(0.7); g.add(ct);
}
{ // 7 · el huevo enorme del nido
  const g = beatBase(17.1, -25);
  bola(g, 1.0, 0xd8b183, 0, 0.35, 0).scale.y = 0.4;
  const h = bola(g, 0.85, 0xf7f1de, 0, 1.0, 0); h.scale.set(0.85, 1.1, 0.85);
  bola(g, 0.3, 0xe8dcc4, -0.9, 0.6, 0.5).scale.set(0.85, 1.1, 0.85);
}
// personaje chibi cabeza grande: la paleontóloga de campo, con gafas, chaleco caqui y libreta de notas
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#7a3a22', estiloPelo: 'coleta', gafas: true, ropa: '#c9a86a', vestido: false, chaleco: '#8a6a44', acento: '#d2483d', camisa: '#f7f1de', brazos: 'papel', prop: 'papel' };
const CARAS_P = ['sorpresa', 'feliz', 'sorpresa', 'normal', 'sorpresa', 'normal', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.8, 0, -13.5, 0.55);
FND.sombra(scene, { x: 6.8, z: -13.5, r: 1.1, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 14, 19], p1: [15, 12, 13], l0: [0, 6, -19], l1: [0, 6, -19] },
  { p0: [7, 6, 3], p1: [5, 5, -1], l0: [2, 5, -14], l1: [2, 5, -14] },
  { p0: [12, 10, 8], p1: [9, 8.5, 3], l0: [3, 6, -22], l1: [3, 6, -22] },
  { p0: [8, 9, 5], p1: [6, 7.5, 0], l0: [3, 7, -18], l1: [3, 7, -18] },
  { p0: [5, 4.5, 0], p1: [3.5, 3.8, -3], l0: [2, 3, -14], l1: [2, 3, -14] },
  { p0: [9, 6.5, 3], p1: [7, 5.5, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [16, 12, 14], p1: [12, 10, 8], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [15, 12, 13], p1: [19, 14, 19], l0: [0, 6, -19], l1: [0, 6, -19] },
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
  animarChar(pers, TEX_P, t, b, PIE * 0.55);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.cuello.rotation.z = Math.sin(t * 0.6) * 0.13 - 0.05;
  hero.userData.cola.rotation.y = Math.sin(t * 0.8) * 0.16;
  hero.userData.cuerpo.scale.y = 1 + Math.sin(t * 1.1) * 0.02;
  const cor = beatGrupos[2].userData.corazon;
  if (cor) cor.forEach(c => c.scale.x = c.scale.z = 1 + Math.max(0, Math.sin(t * 4)) * 0.08);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
