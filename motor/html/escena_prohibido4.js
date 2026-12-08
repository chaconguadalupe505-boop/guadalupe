// ================= MUNDO PROHIBIDO · POVEGLIA, LA ISLA PROHIBIDA DE VENECIA =================
// Una góndola se acerca sin poder detenerse a una isla neblinosa con campanario, edificios cerrados y un letrero de prohibido en el muelle.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfd8d4, 55, 220);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xe8f0ee, 0x44544e, 1.2); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xf2ecd8, 1.25); luz.position.set(10, 28, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#6f8a9e', medio: '#b3c4c8', abajo: '#ddd6bd', nubes: 20, semilla: 151 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x8aa5ad, ancho: 380, alto: 48, y: 13, z: -130, semilla: 152 });
  FND.suelo(scene, { color: 0x5f8a94, manchas: ['#3d6876', '#7fb0b8', '#2e5a66', '#8fc0c8'], radio: 78, x: 0, z: -25, y: -0.02, rep: 18, semilla: 153 });
  const p1 = FND.prop('cartel', { texto: 'PROHIBIDO', semilla: 5 }); p1.position.set(6, 0.4, -30); p1.rotation.y = 0.2; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.5 }); p2.position.set(-14, 0.3, -34); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 4.6 }); p3.position.set(15, 0.3, -36); entorno.add(p3);
  const p4 = FND.prop('arbusto', { }); p4.position.set(-9, 0.3, -31); entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.9, semilla: 7 }); p5.position.set(19, 0, -14); entorno.add(p5);
  const p6 = FND.prop('nube', { }); p6.position.set(-16, 9, -40); entorno.add(p6);
  const p7 = FND.prop('luna', { }); p7.position.set(20, 13, -55); entorno.add(p7);
  // nubes extra en el cielo izquierdo (encuadre del plano 5) + orilla densa junto al letrero
  const p8 = FND.prop('nube', { t: 4.6, semilla: 21 }); p8.position.set(-14, 11, -48); entorno.add(p8);
  const p9 = FND.prop('nube', { t: 3.8, semilla: 22 }); p9.position.set(-3, 13, -55); entorno.add(p9);
  const p10 = FND.prop('nube', { t: 3.2, semilla: 23 }); p10.position.set(-24, 12, -52); entorno.add(p10);
  const p11 = FND.prop('roca', { r: 1.1, semilla: 31 }); p11.position.set(-10.5, 0, -20.5); entorno.add(p11);
  const p12 = FND.prop('roca', { r: 0.8, semilla: 32 }); p12.position.set(-3.8, 0, -21); entorno.add(p12);
  const p13 = FND.prop('arbusto', { semilla: 33 }); p13.position.set(-11.5, 0.3, -15.5); entorno.add(p13);
  const p14 = FND.prop('arbusto', { semilla: 34 }); p14.position.set(-3.2, 0.3, -15); entorno.add(p14);
  const p15 = FND.prop('roca', { r: 0.6, semilla: 35 }); p15.position.set(-8.5, 0, -14.5); entorno.add(p15);
  // luna con halo en el cielo izquierdo (encuadre del plano 5) + rocas y tronco flotante en el agua
  const p16 = FND.prop('luna', { r: 2.4, semilla: 36 }); p16.position.set(-19, 12.5, -52); entorno.add(p16);
  const p17 = FND.prop('nube', { t: 5.2, semilla: 37 }); p17.position.set(-22, 13, -50); entorno.add(p17);
  const p18 = FND.prop('roca', { r: 0.7, semilla: 38 }); p18.position.set(-6, 0, -12); entorno.add(p18);
  const p19 = FND.prop('roca', { r: 0.8, semilla: 39 }); p19.position.set(-1, 0, -14); entorno.add(p19);
  const p20 = FND.prop('roca', { r: 0.6, semilla: 40 }); p20.position.set(-8.5, 0, -12.5); entorno.add(p20);
  const p21 = FND.prop('tronco', { largo: 3.0, semilla: 41 }); p21.position.set(-5, 0.25, -13.5); p21.rotation.y = 0.7; entorno.add(p21);
  FND.particulas(scene, { n: 46, color: 0xeef4f2, size: 0.55, centro: [0, 5, -22], dims: [44, 10, 30], vel: 0.22, opacidad: 0.4, semilla: 154 });
}
// ---------- hero: la isla con su campanario ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -34); scene.add(hero);
FND.sombra(hero, { x: 0, z: 2, r: 13, op: 0.3 });
cil(hero, 13, 15, 1.6, 0x7d9a6a, 0, 0.8, 0, 24);
caja(hero, 9, 4.5, 5, 0xb8a888, -3.5, 3.8, -1);
caja(hero, 9.6, 0.5, 5.6, 0x7a4a3a, -3.5, 6.3, -1);
caja(hero, 6, 3.4, 4.4, 0xa89a80, 4.5, 3.3, 0.5);
caja(hero, 6.6, 0.45, 5, 0x6a4234, 4.5, 5.2, 0.5);
caja(hero, 1.1, 1.6, 0.2, 0x3a3f4a, -5.5, 4.4, 1.6);
caja(hero, 1.1, 1.6, 0.2, 0x3a3f4a, -1.8, 4.4, 1.6);
const campanario = new THREE.Group(); campanario.position.set(0.5, 1.6, -3); hero.add(campanario);
caja(campanario, 2.2, 9, 2.2, 0xc0b098, 0, 4.5, 0);
caja(campanario, 1.2, 1.8, 0.2, 0x2e3438, 0, 7.6, 1.05);
cil(campanario, 0.1, 1.9, 2.4, 0x7a4a3a, 0, 10.2, 0, 4);
const campana = bola(campanario, 0.55, 0xd9b45b, 0, 7.4, 0.9); campana.scale.y = 1.15;
hero.userData.campana = campana;
// la góndola que no puede acercarse (delante, sobre el agua)
const gondola = new THREE.Group(); gondola.position.set(-3, 0.2, -8); scene.add(gondola);
FND.sombra(gondola, { x: 0, z: 0, r: 4.5, op: 0.3 });
const casco = caja(gondola, 7.5, 0.7, 1.5, 0x2e2a30, 0, 0.5, 0); casco.rotation.z = 0.0;
caja(gondola, 1.6, 0.5, 1.2, 0x7a2e35, 0, 0.95, 0);
const proa = caja(gondola, 0.25, 1.3, 0.3, 0xc8ccd4, 3.8, 1.1, 0); proa.rotation.z = -0.4;
const remo = cil(gondola, 0.07, 0.07, 4.6, 0x8a6a44, -3.4, 1.8, 0.4, 8); remo.rotation.z = 0.9;
hero.userData.gondola = gondola;
// elementos por beat: un objeto distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, y, z) { const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g); beatGrupos.push(g); return g; }
{ const g = beatBase(-11, 0.2, -14); caja(g, 3.4, 0.5, 1.1, 0x3d6a9e, 0, 0.4, 0); cil(g, 0.06, 0.06, 2.6, 0x8a6a44, 1.2, 1.4, 0, 8); caja(g, 1.0, 0.9, 0.08, 0xf7f1de, 1.2, 2.4, 0); const senal = cil(g, 0.55, 0.55, 0.14, 0xd2483d, -1.2, 1.8, 0, 18); senal.rotation.x = Math.PI / 2; cil(g, 0.09, 0.12, 1.8, 0x5a4632, -1.2, 0.9, 0, 8); }
{ const g = beatBase(11, 0, -26); const f1 = FND.prop('farol', { h: 3.6 }); g.add(f1); bola(g, 0.5, 0xffe9a8, 2.2, 1.2, 0); }
{ const g = beatBase(-14, 0.3, -30); caja(g, 2.4, 1.8, 0.3, 0xe8dcc0, 0, 1.2, 0); caja(g, 2.7, 0.3, 0.4, 0x7a4a3a, 0, 2.3, 0); cil(g, 0.5, 0.5, 0.16, 0xd2483d, 0, 1.2, 0.2, 16); caja(g, 0.7, 0.12, 0.12, 0xf7f1de, 0, 1.2, 0.3); }
{ const g = beatBase(14, 0.3, -33); caja(g, 3.2, 2.6, 2.2, 0xa89a80, 0, 1.3, 0); caja(g, 3.5, 0.35, 2.5, 0x6a4234, 0, 2.8, 0); caja(g, 0.9, 1.3, 0.15, 0x2e3438, -0.7, 1.4, 1.15); caja(g, 0.9, 1.3, 0.15, 0x2e3438, 0.8, 1.4, 1.15); }
{ const g = beatBase(-7, 0.2, -18); cil(g, 0.1, 0.13, 2.6, 0x5a4632, -0.9, 1.3, 0, 8); cil(g, 0.1, 0.13, 2.6, 0x5a4632, 0.9, 1.3, 0, 8); caja(g, 3.0, 0.5, 0.15, 0xf7f1de, 0, 2.4, 0); caja(g, 3.0, 0.35, 0.15, 0xd2483d, 0, 1.95, 0);
  // base del letrero: rocas y arbusto en la orilla
  const rb1 = FND.prop('roca', { r: 0.7, semilla: 41 }); rb1.position.set(1.7, 0, 0.7); g.add(rb1);
  const rb2 = FND.prop('roca', { r: 0.55, semilla: 42 }); rb2.position.set(-1.9, 0, 0.5); g.add(rb2);
  const ab1 = FND.prop('arbusto', { semilla: 43 }); ab1.position.set(2.4, 0.2, -0.9); g.add(ab1);
  // primer plano en el agua: bricole veneciana (postes de amarre), boyas y roca cerca de cámara
  const b1 = cil(g, 0.09, 0.12, 2.8, 0x5a4632, 2.5, 1.2, 6, 8); b1.rotation.z = 0.12;
  const b2 = cil(g, 0.09, 0.12, 2.6, 0x6a5232, 2.9, 1.1, 6.4, 8); b2.rotation.z = -0.14;
  const b3 = cil(g, 0.09, 0.12, 2.9, 0x4a3826, 2.7, 1.25, 5.6, 8); b3.rotation.x = 0.1;
  caja(g, 0.9, 0.14, 0.14, 0x8a6a44, 2.7, 2.1, 6);
  bola(g, 0.32, 0xf2a03d, 1.5, 0.1, 9); bola(g, 0.28, 0xd2483d, 8.5, 0.1, 5.5);
  const rf = FND.prop('roca', { r: 0.9, semilla: 44 }); rf.position.set(5, -0.2, 9.5); g.add(rf);
  // farol de canal a la izquierda del letrero + segunda bricole a la derecha
  const fc = FND.prop('farol', { h: 3.0, semilla: 45 }); fc.position.set(-2.5, -0.2, 5); g.add(fc);
  const c1 = cil(g, 0.08, 0.11, 2.4, 0x5a4632, 9, 1.0, 4, 8); c1.rotation.z = 0.1;
  const c2 = cil(g, 0.08, 0.11, 2.2, 0x6a5232, 9.4, 0.9, 4.4, 8); c2.rotation.z = -0.12;
  caja(g, 0.8, 0.12, 0.12, 0x8a6a44, 9.2, 1.8, 4.2);
  bola(g, 0.26, 0xf2c53d, 5.5, 0.1, 7.5); }
{ const g = beatBase(13, 0.1, -12); const red = cil(g, 1.1, 1.1, 0.3, 0xc8b088, 0, 0.5, 0, 14); red.rotation.x = 0.4; cil(g, 0.07, 0.07, 2.4, 0x8a6a44, -1.3, 1.2, 0, 8); bola(g, 0.35, 0xf2a03d, 0.9, 0.4, 0.4); }
{ const g = beatBase(-16, 0.3, -24); const lib = FND.prop('libros', { }); lib.position.set(0, 0, 0); g.add(lib); caja(g, 1.6, 2.0, 0.25, 0xb8a888, 1.8, 1.0, -0.5); }
{ const g = beatBase(8, 0.4, -30); const ancla = cil(g, 0.12, 0.12, 2.0, 0x6a7078, 0, 1.0, 0, 8); caja(g, 1.4, 0.18, 0.18, 0x6a7078, 0, 1.8, 0); bola(g, 0.45, 0xffe9a8, 0, 2.6, 0); }
// personaje chibi cabeza grande: gondolero curioso con sombrero de paja
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#4a3220', estiloPelo: 'corto', ropa: '#2e4a6a', vestido: '#e8dcc0', acento: '#d2483d', camisa: '#f2ead8' };
const CARAS_P = ['preocupada', 'normal', 'preocupada', 'cansado', 'normal', 'preocupada', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -3, 0.6, -7.6, 0.92);
FND.sombra(scene, { x: -3, z: -7.6, r: 1.7, op: 0.35 });
const VISIBLES = [0, 1, 2, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [19, 13, 20], p1: [15, 11, 14], l0: [0, 6, -30], l1: [0, 6, -30] },
  { p0: [7, 5, 2], p1: [5, 4.2, -2], l0: [-2, 3, -14], l1: [-2, 3, -14] },
  { p0: [13, 9, 4], p1: [11, 8, 0], l0: [2, 6, -32], l1: [2, 6, -32] },
  { p0: [-9, 7, 1], p1: [-7, 6, -3], l0: [4, 4, -26], l1: [4, 4, -26] },
  { p0: [2.5, 3.0, -3], p1: [0.5, 2.5, -6.5], l0: [-7, 1.5, -18], l1: [-7, 1.5, -18] },
  { p0: [10, 6, 3], p1: [8, 5.2, -1], l0: [-3, 3, -16], l1: [-3, 3, -16] },
  { p0: [16, 11, 13], p1: [13, 9.5, 8], l0: [0, 7, -28], l1: [0, 7, -28] },
  { p0: [15, 11, 14], p1: [19, 13, 20], l0: [0, 6, -30], l1: [0, 6, -30] },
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
  pers.position.y = 0.6 + PIE * 0.92 + Math.sin(t * 1.8) * 0.06;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); }
  });
  hero.userData.gondola.position.y = 0.2 + Math.sin(t * 1.4) * 0.18;
  hero.userData.gondola.rotation.z = Math.sin(t * 1.1) * 0.03;
  hero.userData.gondola.position.x = -3 + Math.sin(t * 0.25) * 1.2;
  hero.userData.campana.rotation.z = Math.sin(t * 0.8) * 0.18;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
