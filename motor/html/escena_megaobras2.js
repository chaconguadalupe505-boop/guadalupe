// ================= MEGAOBRAS EN 60 · EL CANAL DE PANAMÁ, DOS OCÉANOS UNIDOS A PULSO =================
// Una esclusa gigante con compuertas de acero: el barco sube por la escalera de agua entre muros de concreto, con la selva a los lados y una ingeniera chibi con casco.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd6ecd8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x3a5a44, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fa8d9', medio: '#c8ecf2', abajo: '#ffefc4', nubes: 8, semilla: 91 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x5f9e52, ancho: 360, alto: 60, y: 17, z: -125, semilla: 92 });
  FND.suelo(scene, { color: 0x74ac58, radio: 76, x: 0, z: -25, y: -0.02, rep: 9, semilla: 93 });
  const p1 = FND.prop('cartel', { texto: 'CANAL DE PANAMÁ', semilla: 17 }); p1.position.set(-14, 0, -22); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 6.8, semilla: 11 }); p2.position.set(15, 0, -23); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 5.4, semilla: 13 }); p3.position.set(-18, 0, -15); entorno.add(p3);
  const p4 = FND.prop('arbusto', { semilla: 6 }); p4.position.set(12, 0, -8); entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.8 }); p5.position.set(-11, 0, -9); entorno.add(p5);
  const p6 = FND.prop('cerca', {}); p6.position.set(19, 0, -20); entorno.add(p6);
  const p7 = FND.prop('roca', { r: 0.9, semilla: 8 }); p7.position.set(-16, 0, -26); entorno.add(p7);
  const p8 = FND.prop('planta', { semilla: 4 }); p8.position.set(9, 0, -6); entorno.add(p8);
  FND.particulas(scene, { n: 38, color: 0xeaffd8, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 94 });
}
// ---------- prop del tema: la esclusa con su barco ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9.5, op: 0.32 });
// muros de la cámara de la esclusa
caja(hero, 1.8, 5.2, 15, 0xb8b0a0, -4.6, 2.6, 0);
caja(hero, 1.8, 5.2, 15, 0xb8b0a0, 4.6, 2.6, 0);
caja(hero, 11, 0.7, 15.5, 0x9a9284, 0, 0.35, 0);
// agua de la cámara (sube y baja en posar)
const aguaCamara = caja(hero, 7.4, 1.2, 14.4, 0x3d9bd9, 0, 1.2, 0);
aguaCamara.material = TOON(0x3d9bd9, { transparent: true, opacity: 0.85 });
// compuertas de acero en el extremo cercano
const compuertaL = caja(hero, 3.9, 4.6, 0.5, 0x707880, -1.95, 2.9, 7.6);
const compuertaR = caja(hero, 3.9, 4.6, 0.5, 0x707880, 1.95, 2.9, 7.6);
caja(hero, 0.5, 5.4, 0.5, 0x50565c, -3.9, 3.2, 7.6);
caja(hero, 0.5, 5.4, 0.5, 0x50565c, 3.9, 3.2, 7.6);
// caseta de control y faros de señal
caja(hero, 2.2, 2.0, 2.0, 0xf7f1de, -4.6, 6.2, -4);
caja(hero, 2.5, 0.3, 2.3, 0xd2483d, -4.6, 7.35, -4);
bola(hero, 0.28, 0x57b84a, 4.6, 5.6, 6.8);
bola(hero, 0.28, 0xd2483d, -4.6, 5.6, 6.8);
// el barco que sube la escalera de agua
const barco = new THREE.Group(); barco.position.set(0, 1.9, -1); hero.add(barco);
caja(barco, 4.6, 1.5, 9.5, 0xd2483d, 0, 0.75, 0);
caja(barco, 4.9, 0.4, 9.8, 0x2e2a26, 0, 1.65, 0);
caja(barco, 1.8, 1.7, 2.2, 0xf7f1de, 0, 2.7, -3.2);
const CONTENEDORES = [0x3d7bd9, 0xf2a03d, 0x57b84a, 0xb45fd2, 0xf2c53d, 0xd2483d];
CONTENEDORES.forEach((c, i) => {
  caja(barco, 1.9, 1.1, 2.4, c, (i % 2 ? 1.05 : -1.05), 2.4 + Math.floor(i / 2) * 0.0 + (i > 3 ? 1.15 : 0), 0.6 + (i % 3) * 1.4);
});
cil(barco, 0.16, 0.16, 3.4, 0x8a8a80, 0, 3.4, -4.4, 8);
// lago creado para el canal, detrás de la esclusa
const lago = caja(hero, 26, 0.5, 9, 0x57b8d9, 0, 0.6, -13.5);
lago.material = TOON(0x57b8d9, { transparent: true, opacity: 0.8 });
hero.userData.barco = barco; hero.userData.agua = aguaCamara;
hero.userData.compuertaL = compuertaL; hero.userData.compuertaR = compuertaR;

// elementos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(i, x, z) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.5, op: 0.3 });
  beatGrupos[i] = g; return g;
}
{ // 1 · la montaña partida en dos
  const g = beatBase(0, -14, -24);
  bola(g, 1.3, 0x8a8a80, -1.1, 0.7, 0).scale.y = 0.9;
  bola(g, 1.3, 0x8a8a80, 1.1, 0.7, 0).scale.y = 0.9;
  caja(g, 0.7, 0.5, 1.6, 0x3d9bd9, 0, 0.25, 0);
}
{ // 2 · dos océanos y un barquito
  const g = beatBase(1, -9.5, -26);
  bola(g, 1.0, 0x3d7bd9, -1.2, 0.8, 0).scale.y = 0.7;
  bola(g, 1.0, 0x57b8d9, 1.2, 0.8, 0).scale.y = 0.7;
  caja(g, 1.2, 0.4, 0.6, 0xd2483d, 0, 1.15, 0);
  caja(g, 0.5, 0.5, 0.4, 0xf7f1de, 0, 1.55, 0);
}
{ // 3 · la escalera de agua en tres peldaños
  const g = beatBase(2, -5, -24);
  caja(g, 3.4, 0.5, 1.4, 0x3d9bd9, -0.8, 0.25, 0);
  caja(g, 3.4, 0.5, 1.4, 0x57b8d9, 0, 0.85, 0);
  caja(g, 3.4, 0.5, 1.4, 0x7fd4e8, 0.8, 1.45, 0);
}
{ // 4 · medidor de altura con marca alta
  const g = beatBase(3, -0.5, -26);
  caja(g, 0.5, 3.4, 0.5, 0xf7f1de, 0, 1.7, 0);
  for (let i = 0; i < 4; i++) caja(g, 0.85, 0.14, 0.55, 0x2e2a26, 0, 0.6 + i * 0.75, 0);
  bola(g, 0.4, 0xd2483d, 0, 3.1, 0.45);
}
{ // 5 · el lago artificial entre la selva
  const g = beatBase(4, 4, -24);
  const l = cil(g, 1.7, 1.7, 0.35, 0x3d9bd9, 0, 0.35, 0, 18);
  bola(g, 0.5, 0x57b84a, -1.8, 0.5, 0.6).scale.y = 0.8;
  bola(g, 0.42, 0x57b84a, 1.8, 0.45, -0.5).scale.y = 0.8;
  bola(g, 0.65, 0xf2c53d, 0, 2.4, -0.6);
}
{ // 6 · reloj del cruce de diez horas
  const g = beatBase(5, 8.5, -26);
  const r = cil(g, 1.25, 1.25, 0.3, 0xf7f1de, 0, 1.9, 0, 20); r.rotation.x = Math.PI / 2;
  caja(g, 0.14, 0.85, 0.1, 0x2e2a26, 0, 2.2, 0.2);
  const ag = caja(g, 0.65, 0.14, 0.1, 0xd2483d, 0.25, 1.9, 0.2); ag.rotation.z = -0.7;
  cil(g, 0.16, 0.22, 1.1, 0x8a6a44, 0, 0.55, 0, 8);
}
{ // 7 · tres trabajadores con casco
  const g = beatBase(6, 13, -24);
  [-1.2, 0, 1.2].forEach((px, i) => {
    cil(g, 0.32, 0.38, 1.0, [0xf2a03d, 0x3d7bd9, 0x57b84a][i], px, 0.5, 0, 10);
    bola(g, 0.34, 0xe8a878, px, 1.3, 0);
    bola(g, 0.4, 0xf2c53d, px, 1.5, 0).scale.y = 0.5;
  });
}
{ // 8 · compuertas en miniatura que se abren
  const g = beatBase(7, 15.5, -20);
  const a = caja(g, 1.5, 2.0, 0.25, 0x707880, -0.8, 1.0, 0); a.rotation.y = 0.5;
  const b2 = caja(g, 1.5, 2.0, 0.25, 0x707880, 0.8, 1.0, 0); b2.rotation.y = -0.5;
  caja(g, 0.9, 0.35, 0.5, 0xd2483d, 0, 0.5, 0.9);
}
// personaje chibi cabeza grande: ingeniera con casco (gorra) y chaleco naranja
const CFG_P = { piel: '#a8663c', iris: '#2e1c10', pelo: '#241207', estiloPelo: 'gorra', ropa: '#f2a03d', vestido: '#3d7bd9', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'feliz', 'normal', 'preocupada', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.8, 0, -8.5);
FND.sombra(scene, { x: -6.8, z: -8.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 17], p1: [14, 11, 11], l0: [0, 4, -17], l1: [0, 4, -17] },
  { p0: [6, 5, 1], p1: [4.5, 4.2, -2], l0: [-3, 2.5, -10], l1: [-3, 2.5, -10] },
  { p0: [11, 9, 7], p1: [9, 7.5, 3], l0: [2, 4, -22], l1: [2, 4, -22] },
  { p0: [7, 7, 4], p1: [5.5, 6, 0], l0: [0, 3.5, -15], l1: [0, 3.5, -15] },
  { p0: [4, 4.5, -3], p1: [3, 4, -5], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [8, 6.5, 3], p1: [6.5, 5.6, 0], l0: [-1, 3.5, -13], l1: [-1, 3.5, -13] },
  { p0: [15, 11, 13], p1: [12, 9.5, 8], l0: [0, 4.5, -16], l1: [0, 4.5, -16] },
  { p0: [14, 11, 11], p1: [18, 13, 17], l0: [0, 4, -17], l1: [0, 4, -17] },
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
  // el barco sube la escalera de agua con el nivel de la cámara
  const nivel = 0.5 + 0.5 * Math.sin(t * 0.35);
  hero.userData.barco.position.y = 1.6 + nivel * 1.7;
  hero.userData.barco.position.z = -1 + Math.sin(t * 0.5) * 0.15;
  hero.userData.barco.rotation.z = Math.sin(t * 0.8) * 0.012;
  hero.userData.agua.position.y = 0.9 + nivel * 1.5;
  const abre = clamp01(Math.sin(t * 0.35) * 0.5 + 0.5);
  hero.userData.compuertaL.rotation.y = -abre * 0.55;
  hero.userData.compuertaR.rotation.y = abre * 0.55;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
