// ================= CUEVAS EN 60 · NAICA, LA CUEVA DE LOS CRISTALES GIGANTES =================
// Cueva subterránea bajo el desierto: cristales de yeso gigantes translúcidos se cruzan por todas partes mientras un explorador con traje plateado y linterna avanza entre brillos.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2a2438, 60, 240);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xcfd8ff, 0x2a2038, 1.15); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xbfe0ff, 1.3); luz.position.set(10, 30, 12); scene.add(luz);
FND.cielo(scene, { arriba: '#241f3d', medio: '#3a3465', abajo: '#6a5a8a', nubes: 5, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x4a4066, ancho: 360, alto: 60, y: 16, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x5a4a5e, radio: 74, x: 0, z: -25, y: -0.02, rep: 9, semilla: 73 });
  const p1 = FND.prop('cartel', { texto: 'NAICA', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.3, semilla: 4 }); p2.position.set(15, 0, -10); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 0.9, semilla: 8 }); p3.position.set(-17, 0, -13); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 1.7, semilla: 11 }); p4.position.set(19, 0, -22); entorno.add(p4);
  const p5 = FND.prop('pala', {}); p5.position.set(-10, 0, -8); p5.rotation.z = 0.4; entorno.add(p5);
  const p6 = FND.prop('cubo', {}); p6.position.set(-9.2, 0, -7.4); entorno.add(p6);
  const p7 = FND.prop('tronco', { semilla: 3 }); p7.position.set(11, 0, -24); entorno.add(p7);
  FND.particulas(scene, { n: 70, color: 0xbfe8ff, size: 0.45, centro: [0, 7, -15], dims: [40, 14, 26], vel: 0.25, opacidad: 0.75, semilla: 74 });
}
// ---------- hero: cristales gigantes translúcidos cruzados ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.4 });
const cristales = [];
function cristal(padre, h, r, color, x, y, z, rz, rx) {
  const m = cil(padre, r * 0.25, r, h, color, x, y, z, 6);
  m.material = TOON(color, { transparent: true, opacity: 0.72 });
  m.rotation.z = rz; m.rotation.x = rx; padre.add(m); cristales.push(m); return m;
}
cristal(hero, 13, 1.5, 0xbfe8ff, -2.5, 5.5, 0, 0.35, 0.05);
cristal(hero, 15, 1.7, 0xd8f4ff, 1.5, 6.0, -1, -0.28, -0.06);
cristal(hero, 11, 1.3, 0x9fd4f2, 4.5, 4.5, 1, -0.55, 0.12);
cristal(hero, 12, 1.4, 0xe8fbff, -5, 5.0, -1.5, 0.6, -0.1);
cristal(hero, 8, 1.0, 0xbfe8ff, 0.2, 3.4, 2.2, 0.1, 0.5);
cristal(hero, 6, 0.8, 0xd8f4ff, -3.6, 2.4, 2.6, -0.4, 0.3);
cristal(hero, 5, 0.7, 0x9fd4f2, 5.6, 1.9, 2.4, 0.45, 0.25);
const brilloHero = bola(hero, 0.5, 0xfff6c8, 1.5, 11.5, 0.5); brilloHero.material = TOON(0xfff6c8, { emissive: 0xffedb0, emissiveIntensity: 0.9 });
hero.userData.cristales = cristales; hero.userData.brillo = brilloHero;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.35 }); beatGrupos.push(g); return g; }
{ // 1: la cueva escondida bajo el desierto: bloque de roca con la entrada
  const g = grupoBeat(-13, -14);
  caja(g, 4.6, 3.6, 3.4, 0x6a5a72, 0, 1.8, 0);
  caja(g, 1.8, 2.4, 0.4, 0x14101f, 0, 1.2, 1.75);
  const c = cil(g, 0.12, 0.5, 2.6, 0xbfe8ff, 0, 1.3, 2.1, 6); c.material = TOON(0xbfe8ff, { transparent: true, opacity: 0.8 }); c.rotation.z = 0.5;
}
{ // 2: los mineros: casco, pico y lámpara
  const g = grupoBeat(-8.5, -11);
  const p = FND.prop('pala', {}); p.position.set(0.9, 0, 0.4); p.rotation.z = -0.5; g.add(p);
  bola(g, 0.75, 0xf2c53d, -0.6, 1.5, 0); caja(g, 1.7, 0.28, 1.7, 0xf2c53d, -0.6, 1.15, 0);
  bola(g, 0.3, 0xfff6c8, -0.6, 1.5, 0.72);
  const r = FND.prop('roca', { r: 0.8, semilla: 5 }); r.position.set(0.2, 0, -0.9); g.add(r);
}
{ // 3: cristales creciendo en agua caliente: charco azul con vapor
  const g = grupoBeat(-4, -9);
  const agua = cil(g, 2.1, 2.1, 0.3, 0x3d9bd9, 0, 0.15, 0, 20); agua.material = TOON(0x3d9bd9, { transparent: true, opacity: 0.8 });
  const c1 = cil(g, 0.1, 0.45, 2.2, 0xd8f4ff, -0.6, 1.1, 0, 6); c1.material = TOON(0xd8f4ff, { transparent: true, opacity: 0.8 }); c1.rotation.z = 0.3;
  const c2 = cil(g, 0.08, 0.35, 1.6, 0xbfe8ff, 0.7, 0.8, 0.3, 6); c2.material = TOON(0xbfe8ff, { transparent: true, opacity: 0.8 }); c2.rotation.z = -0.35;
  bola(g, 0.35, 0xffffff, -0.4, 2.9, 0); bola(g, 0.28, 0xffffff, 0.5, 3.4, 0.2);
}
{ // 4: crecimiento lento: reloj de arena de cristal
  const g = grupoBeat(6.5, -9);
  const c1 = cil(g, 0.9, 0.15, 1.5, 0xd8f4ff, 0, 2.6, 0, 6); c1.material = TOON(0xd8f4ff, { transparent: true, opacity: 0.75 });
  const c2 = cil(g, 0.15, 0.9, 1.5, 0xbfe8ff, 0, 0.75, 0, 6); c2.material = TOON(0xbfe8ff, { transparent: true, opacity: 0.75 });
  caja(g, 2.2, 0.3, 2.2, 0x8a6a44, 0, 3.5, 0); caja(g, 2.2, 0.3, 2.2, 0x8a6a44, 0, 0.05, 0);
}
{ // 5: el calor peligroso: termómetro gigante rojo
  const g = grupoBeat(10.5, -11);
  cil(g, 0.32, 0.32, 3.4, 0xf2ede2, 0, 2.2, 0, 10);
  cil(g, 0.16, 0.16, 2.8, 0xd2483d, 0, 2.0, 0, 8);
  bola(g, 0.62, 0xd2483d, 0, 0.6, 0);
  bola(g, 0.3, 0xf2a03d, 1.1, 3.6, 0); bola(g, 0.24, 0xf2a03d, -1.1, 4.1, 0);
}
{ // 6: el traje con hielo: mochila con tubos y bloques de hielo
  const g = grupoBeat(13, -15);
  caja(g, 1.5, 2.0, 0.8, 0xc8ccd4, 0, 1.4, 0);
  cil(g, 0.14, 0.14, 1.8, 0x3d9bd9, -0.55, 1.4, 0.5, 8); cil(g, 0.14, 0.14, 1.8, 0x3d9bd9, 0.55, 1.4, 0.5, 8);
  caja(g, 0.9, 0.9, 0.9, 0xd8f4ff, -1.3, 0.45, 0.6); caja(g, 0.7, 0.7, 0.7, 0xbfe8ff, 1.3, 0.35, 0.5);
}
{ // 7: cristales frágiles protegidos con una cerca
  const g = grupoBeat(-11, -18);
  const c = FND.prop('cerca', {}); c.position.set(0, 0, 1.2); g.add(c);
  const cr = cil(g, 0.1, 0.5, 2.8, 0xd8f4ff, 0, 1.4, -0.4, 6); cr.material = TOON(0xd8f4ff, { transparent: true, opacity: 0.8 }); cr.rotation.z = 0.25;
  const p = FND.prop('cartel', { texto: '¡FRÁGIL!', semilla: 2 }); p.position.set(1.8, 0, 0.8); p.scale.setScalar(0.8); g.add(p);
}
{ // 8: el salón completo brillando: arco de cristales
  const g = grupoBeat(8, -20);
  const c1 = cil(g, 0.12, 0.55, 3.6, 0xbfe8ff, -1.4, 1.8, 0, 6); c1.material = TOON(0xbfe8ff, { transparent: true, opacity: 0.8 }); c1.rotation.z = 0.45;
  const c2 = cil(g, 0.12, 0.55, 3.6, 0xd8f4ff, 1.4, 1.8, 0, 6); c2.material = TOON(0xd8f4ff, { transparent: true, opacity: 0.8 }); c2.rotation.z = -0.45;
  bola(g, 0.4, 0xfff6c8, 0, 3.4, 0);
}
// personaje chibi cabeza grande: explorador con traje plateado y linterna
const CFG_P = { piel: '#c98a5a', iris: '#2e2a26', pelo: '#3a2a1c', estiloPelo: 'gorra', ropa: '#c8ccd4', vestido: '#e8ecf2', acento: '#f2a03d', camisa: '#9fb4c8' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'preocupada', 'normal', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -10);
FND.sombra(scene, { x: -5.2, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 10], l0: [1, 6, -18], l1: [1, 6, -18] },
  { p0: [5, 5, 0], p1: [3.5, 4.2, -3], l0: [-3, 2.5, -12], l1: [-3, 2.5, -12] },
  { p0: [10, 8, 5], p1: [8, 7, 1], l0: [2, 5, -22], l1: [2, 5, -22] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -2], l0: [0, 4, -15], l1: [0, 4, -15] },
  { p0: [3.5, 4, -3], p1: [2.5, 3.6, -5], l0: [1, 3, -14], l1: [1, 3, -14] },
  { p0: [8, 6, 1], p1: [6, 5.2, -2], l0: [-1, 3.5, -13], l1: [-1, 3.5, -13] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [13, 10, 10], p1: [17, 12, 16], l0: [1, 6, -18], l1: [1, 6, -18] },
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
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  hero.userData.cristales.forEach((c, i) => { c.rotation.y = Math.sin(t * 0.6 + i * 1.3) * 0.08; const s = 1 + Math.sin(t * 1.4 + i * 2.1) * 0.03; c.scale.set(s, 1, s); });
  hero.userData.brillo.position.y = 11.5 + Math.sin(t * 1.8) * 0.35;
  hero.userData.brillo.scale.setScalar(1 + Math.sin(t * 2.6) * 0.25);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
