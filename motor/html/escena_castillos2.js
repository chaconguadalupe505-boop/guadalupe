// ================= CASTILLOS EN 60 · EL CASTILLO DE DRÁCULA =================
// El castillo de Bran hero sobre una roca entre pinos y niebla suave, con luna llena amable; un caballero niño lo explora con linterna. Tono de cuento.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbccbe0, 60, 240);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xdceaff, 0x3a4a3a, 1.2); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe9c4, 1.3); luz.position.set(-10, 28, 12); scene.add(luz);
FND.cielo(scene, { arriba: '#5a7fb8', medio: '#a8c4e0', abajo: '#f2d8b8', nubes: 7, semilla: 61 });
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
  m.position.set(x, y + PIE * s, z); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'bosque', color: 0x2e5a34, ancho: 360, alto: 58, y: 15, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0x3f6a38, manchas: ['#35592f', '#4a7a41', '#2e5229'], radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 63 });
  const lunaP = FND.prop('luna', { }); lunaP.position.set(20, 26, -95); scene.add(lunaP);
  const p1 = FND.prop('arbol', { h: 7.4, semilla: 21 }); p1.position.set(-19, 0, -24); entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 6.2, semilla: 33 }); p2.position.set(19, 0, -27); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 5.4, semilla: 44 }); p3.position.set(-15, 0, -12); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 1.3, semilla: 6 }); p4.position.set(14, 0, -9); entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.4 }); p5.position.set(-11, 0, -8); entorno.add(p5);
  const p6 = FND.prop('cartel', { texto: 'CASTILLO DE BRAN', semilla: 7 }); p6.position.set(12, 0, -19); p6.rotation.y = -0.3; entorno.add(p6);
  const p7 = FND.prop('cerca', { }); p7.position.set(-20, 0, -20); entorno.add(p7);
  FND.particulas(scene, { n: 46, color: 0xe8f0fa, size: 0.55, centro: [0, 7, -16], dims: [40, 13, 26], vel: 0.22, opacidad: 0.4, semilla: 64 });
}
// ---------- hero: el castillo de Bran sobre su roca ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9.5, op: 0.4 });
{
  const roca = cil(hero, 5.5, 9.0, 4.6, 0x7a756c, 0, 2.0, 0, 9); roca.scale.z = 0.85;
  bola(hero, 3.2, 0x8a8478, -4.5, 1.2, 2.5).scale.y = 0.6;
  bola(hero, 2.6, 0x8a8478, 5.0, 1.0, 2.0).scale.y = 0.6;
}
const ventanasHero = [];
{
  caja(hero, 8.6, 5.6, 5.6, 0xd8cfc0, 0, 7.0, 0);
  caja(hero, 9.4, 0.7, 6.4, 0x8a4a3a, 0, 10.1, 0);
  const t1 = cil(hero, 1.35, 1.6, 8.6, 0xcabfa8, -4.6, 8.2, 0, 14);
  const cono1 = cil(hero, 0.05, 1.95, 2.8, 0x5a3a5e, -4.6, 13.9, 0, 14);
  const t2 = cil(hero, 1.15, 1.4, 7.0, 0xcabfa8, 4.6, 7.4, 0, 14);
  const cono2 = cil(hero, 0.05, 1.7, 2.4, 0x5a3a5e, 4.6, 12.1, 0, 14);
  const t3 = cil(hero, 0.95, 1.15, 5.6, 0xd8cfc0, 0, 6.6, -3.4, 12);
  const cono3 = cil(hero, 0.05, 1.45, 2.0, 0x5a3a5e, 0, 10.4, -3.4, 12);
  caja(hero, 1.7, 2.8, 0.3, 0x4a3220, 0, 5.6, 2.85);
  for (let i = 0; i < 5; i++) {
    const vx = -3.2 + (i % 3) * 3.2, vy = 6.4 + Math.floor(i / 3) * 2.2;
    ventanasHero.push(caja(hero, 0.75, 1.05, 0.12, 0xffd76a, vx, vy, 2.85));
  }
  ventanasHero.push(caja(hero, 0.6, 0.9, 0.12, 0xffd76a, -4.6, 8.6, 1.55));
  ventanasHero.push(caja(hero, 0.6, 0.9, 0.12, 0xffd76a, 4.6, 7.8, 1.35));
}
const banderaHero = caja(hero, 1.6, 0.9, 0.06, 0xd2483d, 0.8, 15.6, 0);
cil(hero, 0.06, 0.06, 2.4, 0x6a4a2a, 0, 15.2, 0, 8);
// pinos cercanos que enmarcan la roca
for (let i = 0; i < 4; i++) {
  const pino = FND.prop('arbol', { h: 5.5 + (i % 2), semilla: 70 + i });
  pino.position.set(-11 + i * 7.5, 0, -11 - (i % 2) * 3); scene.add(pino);
}
// sendero de piedras y flores silvestres frente al castillo (detalle del suelo)
for (let i = 0; i < 6; i++) {
  const s = caja(scene, 1.7, 0.16, 1.15, i % 2 ? 0xb8b0a0 : 0xa89e8c, 1.6 - i * 0.55, 0.08, -6.5 - i * 1.35);
  s.rotation.y = (i % 3 - 1) * 0.25;
}
const COLF = [0xd2483d, 0xf2c53d, 0xb45ae0, 0xf7f1de, 0xf28ab2];
for (let i = 0; i < 7; i++) {
  const fx = -3.5 + (i % 4) * 1.9, fz = -7.5 - Math.floor(i / 4) * 3.2;
  cil(scene, 0.05, 0.05, 0.55, 0x3f6a38, fx, 0.28, fz, 6);
  bola(scene, 0.2, COLF[i % COLF.length], fx, 0.62, fz);
}
for (const [mx, mz] of [[4.5, -8.5], [-4.2, -11.5]]) {
  cil(scene, 0.16, 0.22, 0.5, 0xf7f1de, mx, 0.25, mz, 8);
  const cap = bola(scene, 0.42, 0xd2483d, mx, 0.55, mz); cap.scale.y = 0.6;
}
const arb = FND.prop('arbusto', { r: 1.3, color: 0x4a7a41, semilla: 91 }); arb.position.set(5.5, 0, -9.5); scene.add(arb);
// elementos por beat: uno distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.7, op: 0.35 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-7, -9); cil(g, 0.8, 1.0, 3.4, 0xcabfa8, 0, 1.7, 0, 12); cil(g, 0.05, 1.2, 1.6, 0x5a3a5e, 0, 4.2, 0, 12); caja(g, 1.1, 0.65, 0.06, 0xd2483d, 0.55, 4.6, 0); }
{ const g = beatBase(8, -10); for (let i = 0; i < 4; i++) { const s = caja(g, 1.5, 0.28, 1.1, 0x9a8a76, Math.sin(i * 1.5) * 0.9, 0.4 + i * 0.75, Math.cos(i * 1.5) * 0.9); s.rotation.y = i * 1.5; } }
{ const g = beatBase(-12, -16); const l = FND.prop('libros', { n: 3 }); l.position.y = 0.2; g.add(l); caja(g, 2.2, 0.18, 1.6, 0x5a3a5e, 0, 2.0, 0); }
{ const g = beatBase(12, -15); const cor = cil(g, 0.95, 0.95, 0.7, 0xf2c53d, 0, 1.8, 0, 14); for (let i = 0; i < 5; i++) { const a = (i / 5) * Math.PI * 2; caja(g, 0.28, 0.6, 0.28, 0xf2c53d, Math.cos(a) * 0.85, 2.4, Math.sin(a) * 0.85); } cil(g, 0.12, 0.16, 1.6, 0x8a6a44, 0, 0.8, 0, 8); }
{ const g = beatBase(-5, -25); const v = FND.prop('ventana', { ancho: 2.8, alto: 3.4, luz: 0xbfa8d8 }); g.add(v); }
{ const g = beatBase(6, -24); caja(g, 1.7, 1.1, 0.7, 0x2e2a26, 0, 1.5, 0); const lente = cil(g, 0.38, 0.42, 0.6, 0x4a4a55, 0, 1.5, 0.6, 12); lente.rotation.x = Math.PI / 2; bola(g, 0.16, 0x9ec9e8, 0, 1.5, 0.95); cil(g, 0.09, 0.09, 1.1, 0x8a6a44, -0.5, 0.55, 0, 8); cil(g, 0.09, 0.09, 1.1, 0x8a6a44, 0.5, 0.55, 0, 8); }
{ const g = beatBase(-14, -22); const l = FND.prop('luna', { }); g.add(l); }
{ const g = beatBase(13, -21); const p = FND.prop('puerta', { ancho: 2.4, alto: 4.2 }); g.add(p); }
// personaje chibi cabeza grande: el caballero niño con linterna
const CFG_P = { piel: '#e8b088', iris: '#3a5a8a', pelo: '#2e2018', estiloPelo: 'corto', ropa: '#7a8a9a', chaleco: '#5a6a7a', camisa: '#f7f1de', acento: '#d2483d', vestido: false };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'preocupada', 'feliz', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -8);
FND.sombra(scene, { x: -5.4, z: -8, r: 1.9, op: 0.4 });
const linterna = new THREE.Group(); linterna.position.set(-3.9, 1.5, -7.6); scene.add(linterna);
{
  const cuerpo = cil(linterna, 0.16, 0.2, 0.7, 0xf2c53d, 0, 0, 0, 10); cuerpo.rotation.z = 1.2;
  bola(linterna, 0.17, 0xfff2b0, 0.38, 0.12, 0);
}
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [15, 12, 13], p1: [11, 10, 7], l0: [0, 8, -19], l1: [0, 8, -19] },
  { p0: [6, 6, 1], p1: [4.5, 5, -2], l0: [-1, 5, -14], l1: [-1, 5, -14] },
  { p0: [10, 9, 5], p1: [8, 7.5, 1], l0: [2, 7, -22], l1: [2, 7, -22] },
  { p0: [7, 7, 2], p1: [5.5, 6, -1], l0: [0, 5, -15], l1: [0, 5, -15] },
  { p0: [9, 7, 4], p1: [7, 6, 1], l0: [-1, 5, -16], l1: [-1, 5, -16] },
  { p0: [8, 6, 2], p1: [6, 5, -1], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [13, 10, 10], p1: [10, 8.5, 5], l0: [0, 9, -19], l1: [0, 9, -19] },
  { p0: [11, 10, 7], p1: [15, 12, 13], l0: [0, 8, -19], l1: [0, 8, -19] },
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
  linterna.visible = pers.visible;
  linterna.position.y = 1.5 + Math.sin(t * 1.5) * 0.05;
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.07; }
  });
  banderaHero.rotation.y = Math.sin(t * 2.0) * 0.3;
  ventanasHero.forEach((v, i) => { v.material.color.setHex(Math.sin(t * 0.7 + i * 1.7) > -0.4 ? 0xffd76a : 0x8a744a); });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
