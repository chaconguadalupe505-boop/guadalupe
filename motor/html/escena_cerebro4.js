// ================= CEREBRO CURIOSO0 · EL DÉJÀ VU =================
// Una habitación acogedora que se duplica como un eco visual: dos relojes, dos puertas, todo repetido, mientras un niño reconoce el lugar con cara de sorpresa.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8ddf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2eaff, 0x4a4460, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe8c0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8a7fd0', medio: '#cfc4ee', abajo: '#ffe9c4', nubes: 24, noche: true, semilla: 41 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xa79bd8, ancho: 360, alto: 50, y: 13, z: -125, semilla: 42 });
  FND.capaLejana(scene, { tema: 'bosque', color: 0x8a7cc0, ancho: 320, alto: 44, y: 16, z: -85, semilla: 45 });
  FND.suelo(scene, { color: 0xb08a5e, manchas: ['#7a5230', '#c9a06a', '#5d4028', '#d9b98a'], radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 43 });
  const p1 = FND.prop('cartel', { texto: 'OTRA VEZ', semilla: 8 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('mesa', { }); p2.position.set(12, 0, -13); entorno.add(p2);
  const p3 = FND.prop('silla', { }); p3.position.set(10.4, 0, -11.4); p3.rotation.y = 0.7; entorno.add(p3);
  const p4 = FND.prop('libros', { }); p4.position.set(12, 1.05, -13); entorno.add(p4);
  const p5 = FND.prop('ventana', { }); p5.position.set(-11, 2.6, -26); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(16, 0, -20); entorno.add(p6);
  const p7 = FND.prop('planta', { semilla: 5 }); p7.position.set(-16, 0, -10); entorno.add(p7);
  const p8 = FND.prop('flor', { semilla: 9 }); p8.position.set(17, 0, -6); entorno.add(p8);
  const p9 = FND.prop('arbol', { h: 9, semilla: 12 }); p9.position.set(-25, 0, -33); entorno.add(p9);
  const p10 = FND.prop('arbol', { h: 8, semilla: 13 }); p10.position.set(27, 0, -35); entorno.add(p10);
  const p11 = FND.prop('arbol', { h: 7, semilla: 14 }); p11.position.set(-32, 0, -18); entorno.add(p11);
  const p12 = FND.prop('arbusto', { r: 1.8, flores: 0xe77fb1, semilla: 15 }); p12.position.set(-20, 0, -6); entorno.add(p12);
  const p13 = FND.prop('arbusto', { r: 1.6, semilla: 16 }); p13.position.set(21, 0, -5); entorno.add(p13);
  const p14 = FND.prop('arbusto', { r: 1.4, semilla: 17 }); p14.position.set(-4, 0, -38); entorno.add(p14);
  const p15 = FND.prop('roca', { r: 1.5, semilla: 18 }); p15.position.set(-9, 0, -5); entorno.add(p15);
  const p16 = FND.prop('roca', { r: 1.1, semilla: 19 }); p16.position.set(10, 0, -4); entorno.add(p16);
  const p17 = FND.prop('roca', { r: 1.3, semilla: 20 }); p17.position.set(-24, 0, -26); entorno.add(p17);
  const p18 = FND.prop('hongo', { r: 0.9, semilla: 21 }); p18.position.set(-19, 0, -15); entorno.add(p18);
  const p19 = FND.prop('hongo', { r: 0.8, semilla: 22 }); p19.position.set(19, 0, -27); entorno.add(p19);
  const p20 = FND.prop('tronco', { largo: 3.4, semilla: 23 }); p20.position.set(-5, 0, -31); p20.rotation.y = 0.5; entorno.add(p20);
  const p21 = FND.prop('cerca', { n: 6, semilla: 24 }); p21.position.set(0, 0, -37); p21.rotation.y = 0.15; entorno.add(p21);
  const p22 = FND.prop('banderines', { }); p22.position.set(0, 6.5, -27); entorno.add(p22);
  const p23 = FND.prop('farol', { h: 5, semilla: 25 }); p23.position.set(-19, 0, -25); entorno.add(p23);
  const p24 = FND.prop('ventana', { semilla: 26 }); p24.position.set(19, 0, -29); p24.rotation.y = -0.4; entorno.add(p24);
  const p25 = FND.prop('planta', { semilla: 27 }); p25.position.set(-21, 0, -12); entorno.add(p25);
  const p26 = FND.prop('caja', { t: 1.4, semilla: 28 }); p26.position.set(-13, 0, -8); p26.rotation.y = 0.4; entorno.add(p26);
  const p27 = FND.prop('caja', { t: 1.2, semilla: 29 }); p27.position.set(15, 0, -8); p27.rotation.y = -0.3; entorno.add(p27);
  const p28 = FND.prop('libros', { n: 4, semilla: 6 }); p28.position.set(-9, 0, -28); entorno.add(p28);
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
  FND.pasto(scene, { n: 170, cx: 0, cz: -16, rx: 34, rz: 20, colores: [0x6a8a3a, 0x8a9a4a, 0x5d9a41, 0xa88a4a], evitar: { x: 1.5, z: -17, r: 9 }, semilla: 51 });
  FND.floresCampo(scene, { n: 48, cx: 0, cz: -16, rx: 30, rz: 18, evitar: { x: 1.5, z: -17, r: 9 }, semilla: 53 });
  FND.particulas(scene, { n: 60, color: 0xd9ccff, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.6, semilla: 44 });
}
// ---------- cielo 3D: nubes grandes a varias alturas, luna con halo, pájaros ----------
// (el degradado del cielo salía liso: estas piezas ponen contenido en el tercio superior de cada plano)
const cielo3d = new THREE.Group(); scene.add(cielo3d);
for (const [nx, ny, nz, nt] of [
  [-55, 42, -130, 9], [-30, 30, -90, 7], [-8, 38, -120, 10], [15, 28, -80, 6],
  [38, 40, -125, 9], [60, 30, -95, 7], [-70, 26, -75, 6], [70, 44, -140, 11],
  [-45, 20, -55, 5], [25, 18, -50, 5], [0, 48, -150, 11], [-18, 22, -65, 6],
  [48, 22, -60, 5], [-35, 50, -145, 8],
]) {
  const n = FND.prop('nube', { t: nt, x: nx, semilla: 60 + Math.abs(nx) });
  n.position.set(nx, ny, nz); cielo3d.add(n);
}
const lunaCielo = FND.prop('luna', { r: 5 }); lunaCielo.position.set(-28, 50, -145); cielo3d.add(lunaCielo);
function pajaro(px, py, pz, ry = 0, s = 1) {
  const g = new THREE.Group(); g.position.set(px, py, pz); g.rotation.y = ry; g.scale.setScalar(s);
  const a1 = caja(g, 0.95, 0.12, 0.12, 0x3a3348, -0.42, 0, 0); a1.rotation.z = 0.55;
  const a2 = caja(g, 0.95, 0.12, 0.12, 0x3a3348, 0.42, 0, 0); a2.rotation.z = -0.55;
  cielo3d.add(g); return g;
}
pajaro(-18, 34, -85, 0.4, 1.2); pajaro(-14, 36, -88, 0.4, 1.1); pajaro(-22, 32, -82, 0.4, 1.0); pajaro(-10, 33, -90, 0.4, 1.15);
pajaro(28, 30, -70, -0.5, 1.1); pajaro(8, 42, -115, 0.2, 1.3); pajaro(-48, 28, -60, 0.6, 1.0); pajaro(45, 38, -100, -0.4, 1.2);
// ---------- prop del tema: la habitación que se duplica ----------
function reloj(padre, x, colorMarco) {
  const g = new THREE.Group(); g.position.set(x, 0, 0); padre.add(g);
  cil(g, 0.18, 0.24, 3.4, 0x6b4a2e, 0, 1.7, 0, 8);
  const cara = cil(g, 1.05, 1.05, 0.35, colorMarco, 0, 4.1, 0, 20); cara.rotation.x = Math.PI / 2;
  const fondo = cil(g, 0.88, 0.88, 0.4, 0xf7f1de, 0, 4.1, 0.02, 20); fondo.rotation.x = Math.PI / 2;
  const manecilla = caja(g, 0.12, 0.72, 0.06, 0x2e2a26, 0, 4.35, 0.28);
  manecilla.geometry.translate(0, 0.3, 0);
  caja(g, 0.6, 0.11, 0.06, 0x2e2a26, 0.2, 4.1, 0.28);
  FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
  return manecilla;
}
function puerta(padre, x, color) {
  const g = new THREE.Group(); g.position.set(x, 0, 0); padre.add(g);
  caja(g, 2.5, 4.6, 0.3, 0x8a6a44, 0, 2.3, -0.2);
  caja(g, 2.0, 4.1, 0.22, color, 0, 2.05, 0);
  bola(g, 0.14, 0xf2c53d, 0.75, 2.0, 0.2);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  return g;
}
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.35 });
caja(hero, 15, 0.5, 7, 0x9a7ab8, 0, 0.25, 0);
const manecillaA = reloj(hero, -3.6, 0x7a4fd0); manecillaA.position.z = 0.28;
puerta(hero, 3.4, 0x5a8a6a);
const eco = new THREE.Group(); eco.position.set(6.8, 0, -3.5); hero.add(eco);
const manecillaB = reloj(eco, 0, 0xb9a8e8);
puerta(eco, 3.2, 0xa8c8b0);
hero.userData.manecillaA = manecillaA; hero.userData.manecillaB = manecillaB; hero.userData.eco = eco;

// elementos distintos por beat: cada escena ilustra su frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: una puerta que se abre a lo desconocido
  const g = beatBase(-8, -12);
  caja(g, 2.2, 4.2, 0.25, 0x7a4fd0, 0, 2.1, 0);
  bola(g, 1.1, 0xffe9a0, 0, 2.2, -0.8);
}
{ // 2: cartel YA VISTO (a (1,-24): detrás del eco en (9,-22) el reloj duplicado lo tapaba)
  const g = beatBase(1, -24);
  const c = FND.prop('cartel', { texto: 'YA VISTO', semilla: 3 }); g.add(c);
}
{ // 3: el cerebro con su cruce de cables
  const g = beatBase(-11, -20);
  const cer = bola(g, 1.5, 0xf2a0b5, 0, 2.6, 0); cer.scale.y = 0.85;
  bola(g, 0.9, 0xf7b8c8, -0.7, 2.9, 0.6); bola(g, 0.9, 0xf7b8c8, 0.7, 2.9, 0.6);
  cil(g, 0.09, 0.09, 2.2, 0xf2c53d, -1.2, 1.2, 0, 6); cil(g, 0.09, 0.09, 2.2, 0x3fb6b2, 1.2, 1.2, 0, 6);
  bola(g, 0.3, 0xfff2b0, 0, 1.9, 0.9);
}
{ // 4: el archivador de recuerdos
  const g = beatBase(11, -14);
  caja(g, 2.6, 3.4, 1.2, 0x8a6a44, 0, 1.7, 0);
  caja(g, 2.2, 0.8, 0.15, 0xd8cfc0, 0, 2.7, 0.65); caja(g, 2.2, 0.8, 0.15, 0xc4b096, 0, 1.8, 0.65); caja(g, 2.2, 0.8, 0.15, 0xd8cfc0, 0, 0.9, 0.65);
  caja(g, 1.8, 0.5, 0.9, 0xf2c53d, 0.4, 3.65, 0.3, 0.3);
}
{ // 5: presente y pasado frente a frente: dos relojes
  const g = beatBase(-6, -24);
  const m1 = reloj(g, -1.6, 0x7a4fd0); const m2 = reloj(g, 1.6, 0xb9a8e8);
  g.userData.m = [m1, m2];
}
{ // 6: cansancio: la luna y una almohada
  const g = beatBase(13, -24);
  const l = FND.prop('luna', { }); l.position.set(0, 4.6, -1); g.add(l);
  caja(g, 2.4, 0.7, 1.4, 0xf7f1de, 0, 0.6, 0, 0.2);
  caja(g, 3.0, 0.5, 1.8, 0x5a6ab8, 0, 0.25, 0);
}
{ // 7: el error se corrige: esfera verde de «todo bien»
  const g = beatBase(-13, -14);
  bola(g, 1.2, 0x57b84a, 0, 2.4, 0);
  bola(g, 0.35, 0xffffff, -0.35, 2.7, 1.0); bola(g, 0.35, 0xffffff, 0.35, 2.7, 1.0);
  cil(g, 0.16, 0.22, 1.6, 0x8a6a44, 0, 0.8, 0, 8);
}
{ // 8: el eco se repite: dos sillas idénticas mirándose
  const g = beatBase(6, -10);
  const s1 = FND.prop('silla', { }); s1.position.set(-1.4, 0, 0); s1.rotation.y = 1.2; g.add(s1);
  const s2 = FND.prop('silla', { }); s2.position.set(1.4, 0, 0); s2.rotation.y = -1.2; g.add(s2);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#f0b98a', iris: '#2e2a26', pelo: '#4a2c14', estiloPelo: 'corto', ropa: '#7a4fd0', vestido: '#ffd23f', acento: '#3fb6b2', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'sorpresa', 'normal', 'sorpresa', 'preocupada', 'cansado', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -4.6, 0, -9);
FND.sombra(scene, { x: -4.6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
const BEAT_ESC = [1.5, 1.6, 1.7, 1.5, 1.6, 1.5, 1.6, 1.5]; // sujetos de beat más grandes y cercanos
// ---- cámara: 8 planos distintos, cada uno apuntando a su sujeto de beat; el 8 es eco amplio del 1
const PLANOS = [
  { p0: [1, 5.5, 3], p1: [-1, 4.5, 0], l0: [-8, 2.8, -12], l1: [-8, 2.8, -12] },
  { p0: [-11, 6, -8], p1: [-9, 5, -11], l0: [1, 2.8, -24], l1: [1, 2.8, -24] },
  { p0: [-1, 6, -6], p1: [-3.5, 5, -9], l0: [-11, 3, -20], l1: [-11, 3, -20] },
  { p0: [1, 5, 1], p1: [3.5, 4.2, -2], l0: [11, 2.4, -14], l1: [11, 2.4, -14] },
  { p0: [4, 6, -10], p1: [2, 5, -13], l0: [-6, 3.2, -24], l1: [-6, 3.2, -24] },
  { p0: [4, 6, -9], p1: [6, 5, -12], l0: [13, 3, -24], l1: [13, 3, -24] },
  { p0: [-3, 6, -1], p1: [-5, 5, -4], l0: [-13, 2.8, -14], l1: [-13, 2.8, -14] },
  { p0: [15, 9, 7], p1: [13, 8, 3], l0: [4, 2.5, -12], l1: [4, 2.5, -12] },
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
    if (g.visible) { g.scale.setScalar(BEAT_ESC[i] * (0.7 + 0.3 * kBeat)); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.manecillaA.rotation.z = -t * 0.9;
  hero.userData.manecillaB.rotation.z = -t * 0.9;
  hero.userData.eco.position.x = 6.8 + Math.sin(t * 1.2) * 0.35;
  hero.userData.eco.scale.setScalar(1 + Math.sin(t * 2.4) * 0.03);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
