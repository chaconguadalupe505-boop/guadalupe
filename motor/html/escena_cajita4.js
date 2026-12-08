// ================= LA CAJITA FELIZ · EL GATO QUE FUE ALCALDE VEINTE AÑOS =================
// Pueblito nevado y acogedor: un gato naranja gigante preside sentado como autoridad en el porche de la tienda, entre banderines y vecinos sonrientes.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe4eef4, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2f9ff, 0x5a6a72, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffeec2, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8fc0e4', medio: '#dceef7', abajo: '#ffefc9', nubes: 9, semilla: 171 });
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
// gato sentado construido con primitivas
function gato(padre, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cuerpo = bola(g, 1.05, 0xf28c3d, 0, 0.95, 0); cuerpo.scale.set(1, 1.1, 0.9);
  bola(g, 0.42, 0xf7f1de, 0, 0.75, 0.72);
  const cabeza = bola(g, 0.88, 0xf28c3d, 0, 2.35, 0.1);
  const orejaL = cil(g, 0.02, 0.3, 0.62, 0xf28c3d, -0.55, 3.15, 0.1, 4); orejaL.rotation.z = 0.25;
  const orejaR = cil(g, 0.02, 0.3, 0.62, 0xf28c3d, 0.55, 3.15, 0.1, 4); orejaR.rotation.z = -0.25;
  bola(g, 0.13, 0x3f7d3a, -0.32, 2.45, 0.88); bola(g, 0.13, 0x3f7d3a, 0.32, 2.45, 0.88);
  bola(g, 0.05, 0x2e2a26, -0.32, 2.45, 0.99); bola(g, 0.05, 0x2e2a26, 0.32, 2.45, 0.99);
  const nariz = bola(g, 0.11, 0xd4697a, 0, 2.22, 0.95); nariz.scale.set(1.2, 0.7, 0.6);
  caja(g, 0.5, 0.16, 0.2, 0xe07f2e, -0.35, 2.9, 0.72);
  caja(g, 0.5, 0.16, 0.2, 0xe07f2e, 0.35, 2.9, 0.72);
  const pataL = bola(g, 0.34, 0xf28c3d, -0.55, 0.25, 0.75); pataL.scale.set(1, 0.6, 1.3);
  const pataR = bola(g, 0.34, 0xf28c3d, 0.55, 0.25, 0.75); pataR.scale.set(1, 0.6, 1.3);
  const cola = new THREE.Group(); cola.position.set(0.95, 0.5, -0.3); g.add(cola);
  const colaM = cil(cola, 0.16, 0.2, 1.7, 0xf28c3d, 0, 0.6, 0, 10); colaM.rotation.z = -0.7;
  caja(cola, 0.34, 0.4, 0.34, 0xe07f2e, 0.55, 1.15, 0);
  g.userData.cola = cola; g.userData.cabeza = cabeza;
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'montanas', color: 0xaec6d8, ancho: 380, alto: 58, y: 16, z: -128, semilla: 172 });
  FND.suelo(scene, { color: 0xeef3f6, radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 173 });
  const p1 = FND.prop('cartel', { texto: 'TIENDA', semilla: 9 }); p1.position.set(-12, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.2 }); p2.position.set(14, 0, -22); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 4.4 }); p3.position.set(-17, 0, -18); entorno.add(p3);
  const p4 = FND.prop('banderines', { }); p4.position.set(0, 7.2, -24); entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.2 }); p5.position.set(11, 0, -12); entorno.add(p5);
  const p6 = FND.prop('tronco', { }); p6.position.set(-15, 0, -11); entorno.add(p6);
  const p7 = FND.prop('cerca', { }); p7.position.set(19, 0, -26); entorno.add(p7);
  FND.particulas(scene, { n: 52, color: 0xffffff, size: 0.42, centro: [0, 8, -16], dims: [40, 15, 26], vel: 0.4, opacidad: 0.7, semilla: 174 });
}
// ---------- hero: el gato alcalde en el porche de la tienda ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.3 });
caja(hero, 11, 5.5, 4, 0xa8703e, -1, 2.75, -2.5);
caja(hero, 12, 0.5, 5, 0x7a4a3a, -1, 5.7, -2.5);
bola(hero, 1.1, 0xf4f8fa, -6.2, 6.1, -2.5); bola(hero, 1.3, 0xf4f8fa, 4.2, 6.15, -2.5);
caja(hero, 2.2, 3.2, 0.25, 0x5a3d26, -3.4, 1.6, -0.4);
caja(hero, 1.7, 1.5, 0.2, 0xbfe0ee, 1.2, 3.4, -0.42);
caja(hero, 11, 0.4, 3.4, 0x8a5a34, 0, 0.2, 0.8);
cil(hero, 0.22, 0.26, 3.4, 0x5a3d26, -5.2, 1.7, 2.2, 10);
cil(hero, 0.22, 0.26, 3.4, 0x5a3d26, 5.2, 1.7, 2.2, 10);
caja(hero, 11.4, 0.35, 1.2, 0x7a4a3a, 0, 3.5, 2.2);
const trono = caja(hero, 2.6, 0.5, 2.2, 0xd2483d, 1.8, 0.65, 0.9);
const gatoHero = gato(hero, 1.8, 0.9, 0.9, 1.25);
const medalla = bola(gatoHero, 0.2, 0xf2c53d, 0, 1.55, 0.85);
hero.userData.gato = gatoHero;
// elementos por beat: un objeto distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-13, -10); const mini = gato(g, 0, 0.1, 0, 0.62); const corona = cil(g, 0.42, 0.5, 0.4, 0xf2c53d, 0, 2.35, 0.05, 8); }
{ const g = beatBase(-9, -23); caja(g, 2.2, 1.5, 1.2, 0xf7f1de, 0, 0.75, 0); caja(g, 1.6, 0.2, 0.9, 0x3d7bd9, 0, 1.6, 0); caja(g, 0.7, 0.5, 0.15, 0xd2483d, 0, 1.15, 0.62); }
{ const g = beatBase(10, -24); caja(g, 2.8, 0.35, 1.6, 0x8a5a34, 0, 1.3, 0); const mini2 = gato(g, 0, 1.45, 0, 0.55); bola(g, 0.4, 0xffe9a8, -1.6, 2.2, 0); }
{ const g = beatBase(15, -11); const cam = caja(g, 1.5, 1.0, 0.7, 0x3a3f4a, 0, 1.2, 0); cil(g, 0.32, 0.38, 0.5, 0x2e2a26, 0, 1.2, 0.55, 14); bola(g, 0.16, 0xd2483d, 0.5, 1.85, 0.2); }
{ const g = beatBase(-16, -19); caja(g, 1.4, 1.1, 0.9, 0xb45fd0, 0, 0.9, 0, 0.2); caja(g, 1.5, 0.25, 1.0, 0x8a4aa0, 0, 1.55, 0, 0.2); bola(g, 0.35, 0xf2c53d, 1.2, 0.6, 0.3); }
{ const g = beatBase(17, -20); const perro = new THREE.Group(); perro.position.set(0, 0, 0); g.add(perro); const cp = bola(perro, 0.62, 0x9a7a54, 0, 0.75, 0); cp.scale.set(1.25, 0.85, 0.8); bola(perro, 0.45, 0x9a7a54, 0.85, 1.0, 0); bola(perro, 0.2, 0x7a5c3e, 1.05, 1.25, 0.25); bola(perro, 0.2, 0x7a5c3e, 1.05, 1.25, -0.25); }
{ const g = beatBase(-11, -25); caja(g, 2.0, 1.4, 0.2, 0xf7f1de, 0, 1.3, 0); const foto = gato(g, 0, 0.85, 0.15, 0.4); caja(g, 2.3, 0.25, 0.3, 0x8a6a44, 0, 2.15, 0); }
{ const g = beatBase(12, -14); const corazon = bola(g, 0.62, 0xd2483d, -0.3, 1.7, 0); const corazon2 = bola(g, 0.62, 0xd2483d, 0.35, 1.7, 0); caja(g, 0.5, 0.7, 0.4, 0xd2483d, 0, 1.15, 0); }
// personaje chibi cabeza grande: vecina con coleta y bufanda, sonriendo
const CFG_P = { piel: '#f0c8a0', iris: '#4a3220', pelo: '#8a4a26', estiloPelo: 'coleta', ropa: '#d2483d', vestido: '#3d7bd9', acento: '#f2c53d', camisa: '#fdf6e3' };
const CARAS_P = ['sorpresa', 'feliz', 'feliz', 'normal', 'feliz', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.8, 0, -10);
FND.sombra(scene, { x: -5.8, z: -10, r: 1.9, op: 0.35 });
const VISIBLES = [0, 1, 3, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 12, 18], p1: [14, 10, 12], l0: [0, 5, -17], l1: [0, 5, -17] },
  { p0: [6, 5, 1], p1: [4.5, 4.4, -2], l0: [0, 3.5, -14], l1: [0, 3.5, -14] },
  { p0: [12, 9, 5], p1: [10, 7.5, 1], l0: [3, 5, -23], l1: [3, 5, -23] },
  { p0: [-8, 6, 2], p1: [-6, 5.2, -2], l0: [3, 3, -16], l1: [3, 3, -16] },
  { p0: [4, 4, -2], p1: [3, 3.6, -4], l0: [1, 3, -14], l1: [1, 3, -14] },
  { p0: [9, 6.5, 2], p1: [7, 5.8, -1], l0: [-1, 3.5, -13], l1: [-1, 3.5, -13] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [14, 10, 12], p1: [18, 12, 18], l0: [0, 5, -17], l1: [0, 5, -17] },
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
  pers.position.y = PIE + Math.sin(t * 1.6) * 0.05;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.05; }
  });
  hero.userData.gato.userData.cola.rotation.y = Math.sin(t * 1.8) * 0.45;
  hero.userData.gato.userData.cabeza.rotation.z = Math.sin(t * 0.7) * 0.06;
  hero.userData.gato.position.y = 0.9 + Math.sin(t * 1.2) * 0.04;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
