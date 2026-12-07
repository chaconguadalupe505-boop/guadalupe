// ================= PRUEBA · LA SEMILLA QUE SE CONVIRTIÓ EN ÁRBOL =================
// Video de validación del paquete GitHub Actions: jardín al amanecer, una niña
// chibi (cabeza grande, core v3) cuida una semilla que pasa por sol, lluvia,
// brote y árbol. 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecc8, 70, 260);
FND.vineta(); // viñeta suave + luz cenital: unifica todos los planos
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
// cielo de la biblioteca: degradado con nubes suaves dibujadas (nada de un
// degradado vacío) — la niebla ya la fijó la escena arriba
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 10, semilla: 11 });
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
// ---------- jardín en 3 capas + ambiente (core_fondo, orden 2026-12-06) ----
const jardin = new THREE.Group(); scene.add(jardin);
{
  // CAPA LEJANA: colinas con arbolitos detrás del cerco + nubes a la deriva
  FND.capaLejana(scene, { tema: 'colinas', color: 0x9cc184, ancho: 360, alto: 56, y: 15, z: -125, semilla: 9 });
  for (const [nx, ny, nz, nt] of [[-52, 40, -130, 4.6], [38, 46, -140, 5.6], [86, 36, -120, 3.6]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); scene.add(nb);
  }
  // CAPA MEDIA: suelo con textura (manchas, motas y briznas) — nunca un plano
  FND.suelo(scene, { color: 0x77b255, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 5 });
  // cerco de madera al fondo y arbustos
  for (let i = 0; i < 9; i++) caja(jardin, 1.1, 4.2, 0.35, 0xb5854d, -24 + i * 6, 1.6, -38);
  caja(jardin, 52, 0.5, 0.3, 0xa06a38, 0, 2.6, -38);
  for (const [bx, bz, br] of [[-16, -20, 3.2], [17, -22, 3.8], [-22, -8, 2.6], [23, -6, 2.8]]) bola(jardin, br, 0x4e8f3a, bx, br * 0.7, bz);
  for (const [fx, fz, fc] of [[-10, -6, 0xd2483d], [12, -4, 0xf2c53d], [-5, -13, 0xe77fb1], [8, -14, 0xd2483d], [19, -13, 0xf2c53d]])
    bola(jardin, 0.55, fc, fx, 0.5, fz);
  // props del tema repartidos por el jardín (biblioteca FND)
  const arbolL = FND.prop('arbol', { h: 6.4, semilla: 14 }); arbolL.position.set(-21, 0, -27); jardin.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 5.4, semilla: 27, frutos: 0xf2a03d }); arbolR.position.set(22.5, 0, -29); jardin.add(arbolR);
  const roca1 = FND.prop('roca', { r: 1.15, semilla: 3 }); roca1.position.set(-13.5, 0, -4); jardin.add(roca1);
  const roca2 = FND.prop('roca', { r: 0.7, semilla: 8 }); roca2.position.set(15.5, 0, -16); jardin.add(roca2);
  const cartel = FND.prop('cartel', { texto: 'HUERTO', semilla: 6 }); cartel.position.set(11, 0, -21); cartel.rotation.y = -0.35; jardin.add(cartel);
  const farol = FND.prop('farol', { h: 4.4 }); farol.position.set(-9.5, 0, -18); jardin.add(farol);
  const planta1 = FND.prop('planta', { semilla: 12 }); planta1.position.set(3.4, 0, -8.2); jardin.add(planta1);
  const planta2 = FND.prop('planta', { semilla: 19, maceta: 0x3d7bd9 }); planta2.position.set(-6.8, 0, -13); jardin.add(planta2);
  const cubo = FND.prop('cubo', {}); cubo.position.set(4.6, 0, -7.4); jardin.add(cubo);
  const pala = FND.prop('pala', {}); pala.position.set(-2.8, 0, -6.4); pala.rotation.y = 0.7; jardin.add(pala);
  // textura viva sobre el suelo: pasto y flores salpicadas
  FND.pasto(jardin, { n: 170, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 21 });
  FND.floresCampo(jardin, { n: 40, cx: 0, cz: -16, rx: 27, rz: 13, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 33 });
  // AMBIENTE: polen dorado a la deriva en todos los planos
  FND.particulas(scene, { n: 46, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 17 });
}
// sol con halo (brilla más en el beat del sol)
const sol = new THREE.Group(); sol.position.set(24, 30, -90); scene.add(sol);
{
  const disco = new THREE.Mesh(new THREE.CircleGeometry(6.5, 26), new THREE.MeshBasicMaterial({ color: 0xffd83d, fog: false }));
  sol.add(disco);
  const halo = new THREE.Mesh(new THREE.CircleGeometry(10.5, 26), new THREE.MeshBasicMaterial({ color: 0xffe98a, transparent: true, opacity: 0.35, fog: false }));
  halo.position.z = -1; sol.add(halo); sol.userData.halo = halo;
  sol.userData.disco = disco;
}
// montículo de tierra + semilla
const monticulo = bola(jardin, 2.2, 0x7a5230, 0, -0.9, -12); monticulo.scale.y = 0.45;
FND.sombra(jardin, { x: 0, z: -12, r: 3.2, op: 0.45 });
const semilla = bola(jardin, 0.42, 0x8a5a2a, 0, 1.05, -12);
// brote (tallo + dos hojas): escala según el beat
const brote = new THREE.Group(); brote.position.set(0, 0.4, -12); scene.add(brote);
{
  cil(brote, 0.14, 0.2, 2.6, 0x3f9e4d, 0, 1.3, 0, 8);
  const h1 = bola(brote, 0.85, 0x57b84a, -0.8, 2.5, 0); h1.scale.set(1.3, 0.5, 0.6); h1.rotation.z = 0.5;
  const h2 = bola(brote, 0.85, 0x57b84a, 0.8, 2.9, 0); h2.scale.set(1.3, 0.5, 0.6); h2.rotation.z = -0.5;
  const h3 = bola(brote, 0.7, 0x6fce5f, 0, 3.4, 0); h3.scale.set(1.1, 0.5, 0.6);
}
// árbol adulto (visible desde el beat 7): prop de la biblioteca — ramas,
// cinco copas que se mecen con el aire, frutos y sombra suave degradada
const arbol = FND.prop('arbol', { h: 8.6, copa: 4.4, frutos: 0xd2483d, semilla: 3 });
arbol.position.set(0, 0, -13); scene.add(arbol);
// lluvia (gotas que caen en el beat 4)
const lluvia = new THREE.Group(); scene.add(lluvia);
const gotas = [];
for (let i = 0; i < 60; i++) {
  const g = cil(lluvia, 0.05, 0.05, 1.1, 0x7ec3ee, -14 + Math.random() * 28, 6 + Math.random() * 14, -18 + Math.random() * 12, 6);
  g.material = new THREE.MeshBasicMaterial({ color: 0x7ec3ee, transparent: true, opacity: 0.75 });
  g.userData.v = 9 + Math.random() * 6; g.userData.y0 = g.position.y;
  gotas.push(g);
}
// regadera junto a la niña (beat 2)
const regadera = new THREE.Group(); regadera.position.set(-3.4, 0.9, -9); scene.add(regadera);
{
  caja(regadera, 1.8, 1.5, 1.4, 0x3d7bd9, 0, 0, 0);
  const pico = caja(regadera, 1.6, 0.3, 0.3, 0x2e5a8a, 1.4, 0.45, 0); pico.rotation.z = 0.45;
  cil(regadera, 0.16, 0.16, 1.1, 0x2e5a8a, -0.6, 1.1, 0, 8);
}
// personaje: la niña jardinera
const CFG_N = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#8a5a2a', estiloPelo: 'largo', ropa: '#3f9e4d', vestido: '#f2a03d', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_N = ['sorpresa', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz', 'feliz'];
const TEX_N = CARAS_N.map(c => texCfg({ ...CFG_N, cara: c }));
const nina = persona(scene, TEX_N[0], -4.6, 0, -9);
FND.sombra(scene, { x: -4.6, z: -9, r: 1.9, op: 0.4 }); // la niña apoya en el suelo
// ---- cámara
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },       // 1 gancho: el jardín y la semilla que cae
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] }, // 2 la niña cubre la semilla
  { p0: [13, 9, 6], p1: [11, 8, 2], l0: [4, 6, -30], l1: [4, 6, -30] },            // 3 el sol calienta la tierra
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 4, -13], l1: [0, 4, -13] },         // 4 la lluvia despierta la semilla
  { p0: [6, 4.2, -2], p1: [5, 3.8, -4], l0: [0, 2.2, -12], l1: [0, 2.2, -12] },     // 5 el brote rompe la tierra
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-1, 3.4, -11], l1: [-1, 3.4, -11] },// 6 el brote crece hacia el sol
  { p0: [17, 11, 12], p1: [14, 9.5, 7], l0: [0, 7, -14], l1: [0, 7, -14] },        // 7 el árbol adulto con su sombra
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },        // 8 bucle: eco del 1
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
  FND.tick(t); // ambiente vivo: partículas, copas que se mecen, farol, nubes
  const b = BEAT(t);
  nina.material.map = TEX_N[b];
  nina.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  nina.visible = (b === 0 || b === 1 || b === 4 || b === 5 || b === 7);
  regadera.visible = (b === 1);
  // la semilla cae en el 1 y se cubre en el 2
  semilla.visible = (b <= 1);
  if (b === 0) semilla.position.y = 3.4 - suave(clamp01((t - STARTS[0]) / 2.2)) * 2.35;
  if (b === 1) semilla.position.y = 1.05;
  monticulo.scale.y = b === 0 ? 0.3 : 0.45;
  // el sol brilla con fuerza en su beat
  const solFuerte = (b === 2);
  sol.userData.disco.scale.setScalar(solFuerte ? 1.15 + Math.sin(t * 3) * 0.05 : 1);
  sol.userData.halo.material.opacity = solFuerte ? 0.55 : 0.35;
  // lluvia solo en el beat 4 (índice 3)
  lluvia.visible = (b === 3);
  if (lluvia.visible) for (const g of gotas) {
    g.position.y = g.userData.y0 - ((t * g.userData.v) % 16);
    if (g.position.y < 0.4) g.position.y += 16;
  }
  // brote: nace en el 5, crece en el 6
  brote.visible = (b === 4 || b === 5);
  if (b === 4) brote.scale.setScalar(0.45 + suave(clamp01((t - STARTS[4]) / 3)) * 0.25);
  if (b === 5) brote.scale.setScalar(0.7 + suave(clamp01((t - STARTS[5]) / Math.max(0.001, STARTS[6] - STARTS[5]))) * 0.8);
  // árbol adulto en el 7 y en el bucle
  arbol.visible = (b >= 6);
  if (b === 6) arbol.scale.setScalar(0.6 + suave(clamp01((t - STARTS[6]) / 3.5)) * 0.4);
  if (b === 7) arbol.scale.setScalar(1);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
