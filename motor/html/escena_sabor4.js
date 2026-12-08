// ================= SABOR IMPOSIBLE · EL CAFÉ MÁS CARO DEL MUNDO =================
// Una plantación tropical: una civeta simpática entre cafetos de cerezas rojas, granos que se lavan y tuestan, y una tacita humeante al final.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8f0d0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf4ffe8, 0x3a5a34, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.5); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6ab8d8', medio: '#c8eed8', abajo: '#fff0c0', nubes: 9, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x6aa862, ancho: 360, alto: 54, y: 14, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x77b25e, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 73 });
  const p1 = FND.prop('cartel', { texto: 'CAFÉ', semilla: 6 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { semilla: 4 }); p2.position.set(14, 0, -22); entorno.add(p2);
  const p3 = FND.prop('arbol', { semilla: 8 }); p3.position.set(-17, 0, -16); entorno.add(p3);
  const p4 = FND.prop('cerca', { }); p4.position.set(-19, 0, -25); entorno.add(p4);
  const p5 = FND.prop('hongo', { semilla: 3 }); p5.position.set(16, 0, -8); entorno.add(p5);
  const p6 = FND.prop('flor', { semilla: 5 }); p6.position.set(-15, 0, -7); entorno.add(p6);
  const p7 = FND.prop('arbusto', { semilla: 9 }); p7.position.set(18, 0, -13); entorno.add(p7);
  FND.particulas(scene, { n: 38, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 74 });
}
// ---------- prop del tema: la civeta entre cafetos ----------
function cafeto(padre, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  cil(g, 0.14, 0.2, 1.6, 0x6b4a2e, 0, 0.8, 0, 8);
  bola(g, 1.15, 0x3e7d32, 0, 2.1, 0); bola(g, 0.85, 0x4c9440, -0.8, 1.7, 0.3); bola(g, 0.85, 0x4c9440, 0.8, 1.8, -0.2);
  bola(g, 0.17, 0xd8322a, -0.6, 2.3, 0.8); bola(g, 0.17, 0xd8322a, 0.5, 2.5, 0.7); bola(g, 0.17, 0xd8322a, 0.1, 1.8, 1.0);
  bola(g, 0.17, 0xd8322a, -0.3, 2.7, 0.5); bola(g, 0.17, 0xe86a2a, 0.8, 2.2, 0.6);
  FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
  return g;
}
const hero = new THREE.Group(); hero.position.set(1, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
cafeto(hero, -6.5, -2, 1.25); cafeto(hero, 6.8, -2.5, 1.1); cafeto(hero, -5.2, 2.5, 0.9); cafeto(hero, 5.6, 2.8, 0.85);
const civeta = new THREE.Group(); civeta.position.set(0, 0, 0); hero.add(civeta);
const cuerpo = bola(civeta, 1.5, 0x9a7a56, 0, 1.6, 0); cuerpo.scale.set(1.35, 0.95, 0.95);
bola(civeta, 0.28, 0x6b4a2e, -0.9, 2.0, 0.9); bola(civeta, 0.28, 0x6b4a2e, 0.7, 2.1, -0.8); bola(civeta, 0.24, 0x6b4a2e, 0.2, 1.7, 1.0);
const cabezaCiv = new THREE.Group(); cabezaCiv.position.set(2.0, 2.2, 0); civeta.add(cabezaCiv);
bola(cabezaCiv, 0.95, 0xa8885f, 0, 0, 0);
const hocico = bola(cabezaCiv, 0.5, 0xd8c4a0, 0.75, -0.25, 0); hocico.scale.set(1.2, 0.75, 0.8);
bola(cabezaCiv, 0.16, 0x2e2a26, 1.15, -0.15, 0);
bola(cabezaCiv, 0.2, 0x2e2a26, 0.35, 0.3, 0.72); bola(cabezaCiv, 0.2, 0x2e2a26, 0.35, 0.3, -0.72);
bola(cabezaCiv, 0.07, 0xffffff, 0.42, 0.38, 0.78); bola(cabezaCiv, 0.07, 0xffffff, 0.42, 0.38, -0.66);
const oreja1 = bola(cabezaCiv, 0.3, 0x8a6a44, -0.3, 0.85, 0.5); oreja1.scale.y = 0.7;
const oreja2 = bola(cabezaCiv, 0.3, 0x8a6a44, -0.3, 0.85, -0.5); oreja2.scale.y = 0.7;
bola(cabezaCiv, 0.3, 0xd8322a, 0.9, 0.35, 0.35);
cil(civeta, 0.16, 0.2, 0.9, 0x6b4a2e, -1.2, 0.45, 0.8, 8); cil(civeta, 0.16, 0.2, 0.9, 0x6b4a2e, -1.2, 0.45, -0.8, 8);
cil(civeta, 0.16, 0.2, 0.9, 0x6b4a2e, 1.2, 0.45, 0.8, 8); cil(civeta, 0.16, 0.2, 0.9, 0x6b4a2e, 1.2, 0.45, -0.8, 8);
const cola = new THREE.Group(); cola.position.set(-2.0, 1.9, 0); civeta.add(cola);
const seg1 = cil(cola, 0.2, 0.24, 1.6, 0x8a6a44, -0.7, 0.3, 0, 8); seg1.rotation.z = 1.1;
const seg2 = cil(cola, 0.14, 0.2, 1.4, 0x6b4a2e, -1.7, 1.0, 0, 8); seg2.rotation.z = 0.5;
hero.userData.civeta = civeta; hero.userData.cabeza = cabezaCiv; hero.userData.cola = cola;

// elementos distintos por beat: cada escena ilustra su frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: la tacita más cara del mundo, humeante
  const g = beatBase(-8, -12);
  cil(g, 1.0, 0.75, 0.9, 0xffffff, 0, 1.5, 0, 16);
  cil(g, 1.02, 1.02, 0.18, 0x6b3a1e, 0, 1.9, 0, 16);
  bola(g, 0.3, 0xf7f1de, -0.5, 2.6, 0.3); bola(g, 0.24, 0xf7f1de, 0.3, 3.1, 0.2);
  caja(g, 2.6, 0.25, 2.6, 0xf2c53d, 0, 0.95, 0);
}
{ // 2: un cafeto cargado de cerezas rojas
  const g = beatBase(9, -22);
  cafeto(g, 0, 0, 1.3);
}
{ // 3: los granos que salen enteros
  const g = beatBase(-11, -20);
  bola(g, 0.45, 0x6b3a1e, -0.8, 1.4, 0); bola(g, 0.45, 0x7a4a26, 0, 1.3, 0.5); bola(g, 0.45, 0x6b3a1e, 0.8, 1.4, -0.2);
  bola(g, 0.45, 0x7a4a26, -0.4, 2.1, 0.3); bola(g, 0.45, 0x6b3a1e, 0.5, 2.0, 0.1);
  caja(g, 3.0, 0.3, 2.2, 0xd8cfc0, 0, 0.75, 0);
}
{ // 4: el lavado: un cubo con agua y granos
  const g = beatBase(11, -14);
  const cubo = FND.prop('cubo', { }); cubo.position.set(0, 0, 0); g.add(cubo);
  bola(g, 0.35, 0x6b3a1e, -1.2, 1.2, 0.6); bola(g, 0.35, 0x7a4a26, 1.2, 1.1, 0.4);
  bola(g, 0.28, 0xbfe8ff, 0.8, 3.0, 0.2); bola(g, 0.22, 0xbfe8ff, -0.7, 3.4, 0.1);
}
{ // 5: la taza servida: suave y con chocolate
  const g = beatBase(-6, -24);
  cil(g, 1.1, 0.8, 1.0, 0xd2483d, 0, 1.6, 0, 16);
  cil(g, 1.12, 1.12, 0.2, 0x6b3a1e, 0, 2.05, 0, 16);
  caja(g, 0.8, 0.8, 0.25, 0x8a4a26, 1.9, 1.3, 0, 0.3);
  bola(g, 0.28, 0xf7f1de, -0.4, 2.8, 0.2); bola(g, 0.22, 0xf7f1de, 0.4, 3.3, 0.1);
}
{ // 6: el saco escaso y valioso
  const g = beatBase(13, -24);
  const saco = caja(g, 1.9, 2.2, 1.3, 0xc4a068, 0, 1.4, 0); saco.rotation.z = 0.05;
  caja(g, 1.2, 0.4, 0.9, 0xa8824e, 0, 2.6, 0);
  bola(g, 0.5, 0xf2c53d, 1.5, 3.2, 0.3);
}
{ // 7: la cena elegante que cuesta lo mismo que la taza
  const g = beatBase(-13, -14);
  const mesa = FND.prop('mesa', { }); g.add(mesa);
  cil(g, 0.7, 0.7, 0.15, 0xffffff, -0.8, 1.15, 0, 14); cil(g, 0.7, 0.7, 0.15, 0xffffff, 0.9, 1.15, 0.3, 14);
  bola(g, 0.3, 0xd8322a, -0.8, 1.35, 0); bola(g, 0.3, 0x57b84a, 0.9, 1.35, 0.3);
}
{ // 8: la civeta y la taza, juntas al final
  const g = beatBase(6, -10);
  bola(g, 1.0, 0x9a7a56, -1.0, 1.3, 0);
  bola(g, 0.6, 0xa8885f, -0.1, 1.9, 0);
  cil(g, 0.8, 0.6, 0.75, 0xffffff, 1.7, 1.2, 0.4, 14);
  bola(g, 0.24, 0xf7f1de, 1.5, 2.2, 0.5);
}
// personaje chibi cabeza grande: el granjero
const CFG_P = { piel: '#a06a38', iris: '#2e2a26', pelo: '#241a10', estiloPelo: 'gorra', ropa: '#57b84a', vestido: '#f2a03d', acento: '#d8322a', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9);
FND.sombra(scene, { x: -5.6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 6, -18], l1: [0, 6, -18] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [3, 5, -24], l1: [3, 5, -24] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 3.5, -14], l1: [0, 3.5, -14] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 3, -12], l1: [-1, 3, -12] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 6, -15], l1: [0, 6, -15] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 6, -18], l1: [0, 6, -18] },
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
  hero.userData.civeta.position.y = Math.abs(Math.sin(t * 2.0)) * 0.18;
  hero.userData.civeta.rotation.y = Math.sin(t * 0.6) * 0.15;
  hero.userData.cabeza.rotation.z = Math.sin(t * 1.7) * 0.12;
  hero.userData.cola.rotation.y = Math.sin(t * 2.6) * 0.3;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
