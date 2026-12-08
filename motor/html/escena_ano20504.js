// ================= AÑO 2050 · CARNE SIN ANIMALES =================
// Un laboratorio futurista luminoso: un tanque de cristal donde una hamburguesa crece burbuja a burbuja, vigilada por una científica chibi con bata.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdceef8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2faff, 0x44586a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffffff, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6ab8e8', medio: '#cfeaf8', abajo: '#fff3d0', nubes: 7, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x9fc4de, ancho: 360, alto: 56, y: 15, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xc4d4de, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const p1 = FND.prop('cartel', { texto: 'LAB 2050', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('mesa', { }); p2.position.set(12, 0, -13); entorno.add(p2);
  const p3 = FND.prop('libros', { }); p3.position.set(12, 1.05, -13); entorno.add(p3);
  const p4 = FND.prop('ventana', { }); p4.position.set(-11, 2.8, -26); entorno.add(p4);
  const p5 = FND.prop('banderines', { }); p5.position.set(0, 6.5, -24); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.6 }); p6.position.set(16, 0, -19); entorno.add(p6);
  const p7 = FND.prop('planta', { semilla: 4 }); p7.position.set(-16, 0, -10); entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xbfe8ff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.55, semilla: 84 });
}
// ---------- prop del tema: el tanque de cultivo con la hamburguesa ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
caja(hero, 7.5, 0.6, 5.5, 0x5a7a8e, 0, 0.3, 0);
caja(hero, 7.5, 0.5, 5.5, 0x7a9ab0, 0, 7.6, 0);
cil(hero, 0.28, 0.28, 7.0, 0x8aa8bc, -3.3, 3.9, -2.2, 10); cil(hero, 0.28, 0.28, 7.0, 0x8aa8bc, 3.3, 3.9, -2.2, 10);
cil(hero, 0.28, 0.28, 7.0, 0x8aa8bc, -3.3, 3.9, 2.2, 10); cil(hero, 0.28, 0.28, 7.0, 0x8aa8bc, 3.3, 3.9, 2.2, 10);
const liquido = cil(hero, 2.5, 2.5, 5.6, 0x9fe8c8, 0, 3.7, 0, 24);
const cristal = new THREE.Mesh(new THREE.CylinderGeometry(2.7, 2.7, 6.2, 24, 1, true), TOON(0xbfe4f7, { transparent: true, opacity: 0.3, side: THREE.DoubleSide }));
cristal.position.set(0, 3.9, 0); hero.add(cristal);
const burger = new THREE.Group(); burger.position.set(0, 3.4, 0); hero.add(burger);
const panAbajo = bola(burger, 1.35, 0xf2c078, 0, -0.75, 0); panAbajo.scale.y = 0.5;
cil(burger, 1.3, 1.3, 0.22, 0x57b84a, 0, -0.25, 0, 18);
const carne = cil(burger, 1.38, 1.38, 0.55, 0xa04a30, 0, 0.15, 0, 18);
cil(burger, 1.32, 1.32, 0.14, 0xf2c53d, 0, 0.5, 0, 18);
const panArriba = bola(burger, 1.35, 0xf2a84e, 0, 0.85, 0); panArriba.scale.y = 0.55;
bola(burger, 0.09, 0xfff3d0, -0.5, 1.35, 0.6); bola(burger, 0.09, 0xfff3d0, 0.4, 1.42, 0.5); bola(burger, 0.09, 0xfff3d0, 0, 1.3, -0.7);
const burbujas = [];
for (let i = 0; i < 7; i++) { const b = bola(hero, 0.14 + (i % 3) * 0.07, 0xeafff4, -1.8 + (i * 0.6) % 3.4, 1.2 + i * 0.7, 1.4 - (i % 2) * 2.6); burbujas.push(b); }
const tubo1 = cil(hero, 0.3, 0.3, 3.4, 0x3fb6b2, -4.6, 2.2, 0, 10);
const frasco1 = cil(hero, 0.85, 0.95, 1.8, 0xf2a03d, -4.6, 0.9, 0, 14);
const tubo2 = cil(hero, 0.3, 0.3, 3.4, 0x3fb6b2, 4.6, 2.2, 0, 10);
const frasco2 = cil(hero, 0.85, 0.95, 1.8, 0x7a4fd0, 4.6, 0.9, 0, 14);
caja(hero, 2.2, 1.1, 0.4, 0x2e3a44, 0, 8.35, 2.2);
bola(hero, 0.16, 0x57b84a, -0.7, 8.35, 2.45); bola(hero, 0.16, 0xf2c53d, 0, 8.35, 2.45); bola(hero, 0.16, 0xd2483d, 0.7, 8.35, 2.45);
hero.userData.burger = burger; hero.userData.burbujas = burbujas; hero.userData.liquido = liquido;

// elementos distintos por beat: cada escena ilustra su frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: la hamburguesa terminada, sin tanque: pura tentación
  const g = beatBase(-8, -12);
  const pan = bola(g, 1.2, 0xf2a84e, 0, 2.5, 0); pan.scale.y = 0.55;
  cil(g, 1.25, 1.25, 0.5, 0xa04a30, 0, 1.9, 0, 16);
  const pan2 = bola(g, 1.2, 0xf2c078, 0, 1.45, 0); pan2.scale.y = 0.5;
  cil(g, 0.16, 0.22, 1.1, 0x8a6a44, 0, 0.55, 0, 8);
}
{ // 2: la célula inicial en su placa
  const g = beatBase(9, -22);
  cil(g, 1.5, 1.5, 0.3, 0xdff2ee, 0, 1.6, 0, 20);
  bola(g, 0.65, 0xf2a0b5, 0, 1.95, 0);
  bola(g, 0.3, 0xd2483d, 0.1, 2.0, 0.3);
}
{ // 3: los nutrientes: frascos de colores al tanque
  const g = beatBase(-11, -20);
  cil(g, 0.6, 0.7, 1.7, 0xf2a03d, -1.3, 1.5, 0, 12);
  cil(g, 0.6, 0.7, 1.7, 0x3fb6b2, 0, 1.5, 0.4, 12);
  cil(g, 0.6, 0.7, 1.7, 0x7a4fd0, 1.3, 1.5, 0, 12);
}
{ // 4: la sartén: se cocina igual que siempre
  const g = beatBase(11, -14);
  cil(g, 1.6, 1.3, 0.35, 0x2e3a44, 0, 1.6, 0, 18);
  caja(g, 1.8, 0.22, 0.4, 0x2e3a44, 2.2, 1.6, 0);
  cil(g, 1.15, 1.15, 0.45, 0xa04a30, 0, 1.95, 0, 16);
  bola(g, 0.26, 0xf7f1de, -0.5, 2.7, 0.2); bola(g, 0.2, 0xf7f1de, 0.4, 3.1, 0.1);
}
{ // 5: la gota de agua ahorrada y la hoja verde
  const g = beatBase(-6, -24);
  const gota = bola(g, 0.95, 0x4db2e8, 0, 2.9, 0); gota.scale.y = 1.25;
  bola(g, 0.3, 0xbfe8ff, -0.3, 3.3, 0.6);
  const hoja = bola(g, 0.8, 0x57b84a, 1.5, 1.3, 0.3); hoja.scale.set(1.2, 0.4, 0.7);
  cil(g, 0.16, 0.22, 1.2, 0x8a6a44, 0, 0.6, 0, 8);
}
{ // 6: el corazón tranquilo: ningún animal sufre
  const g = beatBase(13, -24);
  bola(g, 0.85, 0xd2483d, -0.45, 2.9, 0); bola(g, 0.85, 0xd2483d, 0.45, 2.9, 0);
  const punta = caja(g, 1.15, 1.15, 0.9, 0xd2483d, 0, 2.15, 0); punta.rotation.z = Math.PI / 4;
  bola(g, 0.5, 0xf7b8c8, -1.7, 3.6, 0.2); bola(g, 0.5, 0xf7b8c8, 1.7, 3.6, 0.2);
}
{ // 7: la etiqueta del precio que baja
  const g = beatBase(-13, -14);
  const c = FND.prop('cartel', { texto: 'OFERTA', semilla: 9 }); g.add(c);
  bola(g, 0.45, 0xf2c53d, 1.8, 3.4, 0.3);
}
{ // 8: el carrito del súper del futuro
  const g = beatBase(6, -10);
  caja(g, 2.4, 1.4, 1.5, 0x9fc4de, 0, 1.7, 0, 0.2);
  caja(g, 1.2, 0.3, 0.5, 0x5a7a8e, 1.7, 2.4, 0, 0.2);
  bola(g, 0.32, 0x2e3a44, -0.8, 0.35, 0.7); bola(g, 0.32, 0x2e3a44, 0.8, 0.35, 0.7);
  bola(g, 0.32, 0x2e3a44, -0.8, 0.35, -0.7); bola(g, 0.32, 0x2e3a44, 0.8, 0.35, -0.7);
  cil(g, 0.55, 0.55, 0.4, 0xa04a30, -0.4, 2.6, 0, 12);
}
// personaje chibi cabeza grande: la científica
const CFG_P = { piel: '#f0c8a0', iris: '#3a2a1a', pelo: '#8a2e2e', estiloPelo: 'mono', ropa: '#eef4f6', vestido: '#3d7bd9', acento: '#3fb6b2', camisa: '#dff2ee' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.8, 0, -9);
FND.sombra(scene, { x: -5.8, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 19], p1: [13, 10, 13], l0: [0, 6, -18], l1: [0, 6, -18] },
  { p0: [6, 5, 1], p1: [4, 4.4, -2], l0: [-2, 3, -12], l1: [-2, 3, -12] },
  { p0: [10, 8, 7], p1: [8, 7, 3], l0: [3, 5, -24], l1: [3, 5, -24] },
  { p0: [6, 7, 2], p1: [4.5, 6, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4.5, -2], p1: [2.5, 4, -4], l0: [1, 3.5, -13], l1: [1, 3.5, -13] },
  { p0: [8, 6, 2], p1: [6, 5.2, -1], l0: [-1, 3, -12], l1: [-1, 3, -12] },
  { p0: [15, 11, 12], p1: [12, 9, 7], l0: [0, 6, -15], l1: [0, 6, -15] },
  { p0: [13, 10, 13], p1: [17, 12, 19], l0: [0, 6, -18], l1: [0, 6, -18] },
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
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  const crec = 0.55 + 0.45 * clamp01(t / DUR * 1.15);
  hero.userData.burger.scale.setScalar(crec);
  hero.userData.burger.position.y = 3.4 + Math.sin(t * 1.3) * 0.15;
  hero.userData.burger.rotation.y = t * 0.25;
  hero.userData.burbujas.forEach((bb, i) => { bb.position.y = 1.1 + ((t * 0.55 + i * 0.83) % 4.6); });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
