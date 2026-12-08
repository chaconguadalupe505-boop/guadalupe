// ================= MITOS Y LEYENDAS 60 · LOS UNICORNIOS EXISTIERON… Y VIVEN EN EL MAR =================
// Mar ártico con témpanos: un narval tierno con su colmillo en espiral sale entre las olas; al fondo, un castillo en la costa.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe0ea, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a6a8a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5a90c2', medio: '#bfe0ee', abajo: '#eaf6fb', nubes: 16, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x7fb2d9, ancho: 360, alto: 56, y: 15, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0x2e6ea6, manchas: ['#2a6496', '#3a7cb2', '#25608f', '#1d4e79', '#55a0d8'], radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 63 });
  for (const [nx, ny, nz, nt] of [[-46, 42, -120, 4.4], [30, 48, -135, 5.4], [78, 38, -115, 3.4], [-88, 35, -105, 4.8], [4, 35, -98, 4.2], [-12, 52, -140, 6.2], [58, 30, -92, 3.8]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); entorno.add(nb);
  }
  // gaviotas árticas: cuerpo blanco y alas abiertas, planeando sobre el mar
  const gaviotas = [];
  for (const [gx, gy, gz, gs] of [[-20, 24, -55, 1], [9, 27, -70, 1.25], [-38, 21, -42, 0.85], [24, 30, -88, 1.4]]) {
    const gv = new THREE.Group(); gv.position.set(gx, gy, gz); gv.scale.setScalar(gs); entorno.add(gv);
    const cb = bola(gv, 0.32, 0xffffff, 0, 0, 0); cb.scale.set(1.7, 0.75, 0.8);
    bola(gv, 0.2, 0xffffff, 0.55, 0.1, 0);
    bola(gv, 0.07, 0xf2a03d, 0.78, 0.06, 0);
    const aI = caja(gv, 1.7, 0.07, 0.5, 0xf2f6f9, -0.95, 0.28, 0); aI.rotation.z = 0.5;
    const aD = caja(gv, 1.7, 0.07, 0.5, 0xf2f6f9, 0.95, 0.28, 0); aD.rotation.z = -0.5;
    const pta = caja(gv, 0.5, 0.06, 0.4, 0xd8e2ea, -0.75, 0.02, 0); pta.rotation.y = 0.3;
    gv.userData.fase = gx * 0.37; gaviotas.push(gv);
  }
  FND.registrar(t => { for (const gv of gaviotas) { gv.position.y += Math.sin(t * 1.6 + gv.userData.fase) * 0.006; gv.rotation.z = Math.sin(t * 0.9 + gv.userData.fase) * 0.1; } });
  // témpanos de hielo flotando
  const ice1 = FND.prop('roca', { r: 2.2, color: 0xeaf4fa, semilla: 5 }); ice1.position.set(-19, 0, -26); entorno.add(ice1);
  const ice2 = FND.prop('roca', { r: 1.5, color: 0xdceef8, semilla: 9 }); ice2.position.set(20, 0, -24); entorno.add(ice2);
  const ice3 = FND.prop('roca', { r: 1.1, color: 0xeaf4fa, semilla: 13 }); ice3.position.set(14, 0, -6); entorno.add(ice3);
  const ice4 = FND.prop('roca', { r: 0.9, color: 0xdceef8, semilla: 17 }); ice4.position.set(-15, 0, -5); entorno.add(ice4);
  // más témpanos repartidos por el mar (rellenan el plano medio en todos los encuadres)
  for (const [ix, iz, ir, ic] of [[-28, -34, 1.8, 0xeaf4fa], [-6, -30, 1.3, 0xdceef8], [6, -38, 2.0, 0xeaf4fa], [-34, -16, 1.2, 0xdceef8], [26, -34, 1.6, 0xeaf4fa], [-2, -14, 0.9, 0xdceef8], [34, -16, 1.1, 0xeaf4fa], [-40, -28, 1.5, 0xdceef8], [12, -48, 2.3, 0xeaf4fa], [-48, -44, 2.1, 0xdceef8]]) {
    const ic2 = FND.prop('roca', { r: ir, color: ic, semilla: Math.round(Math.abs(ix) + ir * 10) }); ic2.position.set(ix, 0, iz); entorno.add(ic2);
  }
  // espuma y crestas de ola sobre el agua: textura viva en el suelo del encuadre
  for (const [ox, oz, orr, oc] of [[-24, -18, 0.8, 0xeaf6fc], [-10, -22, 0.6, 0xcfe8f6], [-20, -28, 0.7, 0xeaf6fc], [-4, -18, 0.55, 0xeaf6fc], [2, -26, 0.75, 0xcfe8f6], [-30, -24, 0.6, 0xeaf6fc], [-12, -36, 0.85, 0xcfe8f6], [8, -32, 0.6, 0xeaf6fc], [-26, -40, 0.7, 0xcfe8f6], [16, -22, 0.55, 0xeaf6fc], [-38, -34, 0.65, 0xeaf6fc], [22, -42, 0.8, 0xcfe8f6], [-8, -44, 0.6, 0xeaf6fc], [30, -28, 0.6, 0xcfe8f6], [-44, -20, 0.55, 0xeaf6fc], [4, -10, 0.5, 0xcfe8f6], [-18, -10, 0.55, 0xeaf6fc], [18, -12, 0.5, 0xeaf6fc]]) {
    const ol = bola(entorno, orr, oc, ox, 0.1, oz); ol.scale.y = 0.38;
  }
  // banquisa plana donde se para el marinero
  caja(entorno, 7, 0.5, 5.5, 0xeaf4fa, -6.5, 0.25, -8);
  caja(entorno, 5, 0.4, 4, 0xdceef8, 9, 0.2, -10);
  const cartel = FND.prop('cartel', { texto: 'ÁRTICO', semilla: 6 }); cartel.position.set(15, 0, -21); cartel.rotation.y = -0.35; entorno.add(cartel);
  // castillo lejano en la costa
  const castillo = new THREE.Group(); castillo.position.set(-32, 0, -52); entorno.add(castillo);
  caja(castillo, 13, 7, 7, 0x9aa4ae, 0, 3.5, 0);
  cil(castillo, 1.9, 2.2, 10, 0x8b959f, -6.5, 5, 0, 12);
  cil(castillo, 1.9, 2.2, 10, 0x8b959f, 6.5, 5, 0, 12);
  cil(castillo, 0.1, 2.6, 3.4, 0x7a4a3a, -6.5, 11.7, 0, 12);
  cil(castillo, 0.1, 2.6, 3.4, 0x7a4a3a, 6.5, 11.7, 0, 12);
  caja(castillo, 2.2, 3.4, 0.4, 0x5a4632, 0, 1.7, 3.6);
  caja(castillo, 1.4, 1.6, 0.4, 0xffe9a0, -3.4, 4.6, 3.6);
  caja(castillo, 1.4, 1.6, 0.4, 0xffe9a0, 3.4, 4.6, 3.6);
  FND.particulas(scene, { n: 46, color: 0xffffff, size: 0.55, centro: [0, 8, -14], dims: [40, 15, 26], vel: 0.3, opacidad: 0.75, semilla: 64 });
}
// ---------- hero: el narval ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.28 });
const cuerpoN = bola(hero, 2.3, 0x7fa8c9, 0, 1.15, 0); cuerpoN.scale.set(1.5, 0.82, 0.92);
const panzaN = bola(hero, 1.85, 0xdcecf5, 0.4, 0.75, 0); panzaN.scale.set(1.45, 0.68, 0.85);
bola(hero, 1.55, 0x8fb4d4, 3.1, 1.55, 0);
const mancha1 = bola(hero, 0.5, 0xa9c6de, -1.1, 2.55, 0.7); mancha1.scale.set(1.3, 0.5, 1);
const mancha2 = bola(hero, 0.38, 0xa9c6de, -2.1, 2.3, -0.6); mancha2.scale.set(1.2, 0.5, 1);
const aletaN = caja(hero, 1.6, 0.26, 0.95, 0x7498bd, 1.1, 0.5, 1.7); aletaN.rotation.x = 0.5; aletaN.rotation.z = -0.35;
const aletaN2 = caja(hero, 1.6, 0.26, 0.95, 0x7498bd, 1.1, 0.5, -1.7); aletaN2.rotation.x = -0.5; aletaN2.rotation.z = -0.35;
bola(hero, 0.17, 0x1c2733, 4.2, 1.8, 0.92);
bola(hero, 0.17, 0x1c2733, 4.2, 1.8, -0.92);
bola(hero, 0.06, 0xffffff, 4.26, 1.88, 0.98);
bola(hero, 0.06, 0xffffff, 4.26, 1.88, -0.86);
const colaN = new THREE.Group(); colaN.position.set(-3.3, 1.35, 0); hero.add(colaN);
const aletaC1 = caja(colaN, 1.5, 0.24, 1.6, 0x7498bd, -0.8, 0, 0.8); aletaC1.rotation.y = 0.6;
const aletaC2 = caja(colaN, 1.5, 0.24, 1.6, 0x7498bd, -0.8, 0, -0.8); aletaC2.rotation.y = -0.6;
const colmillo = new THREE.Group(); colmillo.position.set(4.35, 1.95, 0); colmillo.rotation.z = -1.12; hero.add(colmillo);
cil(colmillo, 0.09, 0.3, 5.8, 0xf3ead2, 0, 2.9, 0, 10);
for (let i = 0; i < 7; i++) cil(colmillo, 0.315 - i * 0.03, 0.315 - i * 0.03, 0.17, 0xd9c9a3, 0, 0.65 + i * 0.74, 0, 10);
// espuma y olas alrededor
for (const [ox, oz, orr] of [[-3.5, 2.8, 0.7], [2.5, 3.1, 0.55], [4.6, 1.8, 0.45], [-1, -3.2, 0.6], [3.8, -2.6, 0.5]]) {
  const ola = bola(hero, orr, 0xeaf6fc, ox, 0.12, oz); ola.scale.y = 0.45;
}
hero.userData.cola = colaN; hero.userData.colmillo = colmillo;
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); beatGrupos.push(g); return g; }
{ // 1 · un colmillo solitario clavado en un témpano
  const g = grupoBeat(-13, -20);
  const ice = FND.prop('roca', { r: 1.7, color: 0xeaf4fa, semilla: 21 }); g.add(ice);
  const t = cil(g, 0.07, 0.24, 3.6, 0xf3ead2, 0.3, 2.6, 0, 10); t.rotation.z = -0.5;
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.3 });
}
{ // 2 · el barquito de los marineros vendedores
  const g = grupoBeat(13, -19);
  caja(g, 4.6, 1.1, 1.8, 0x8a5a2a, 0, 0.8, 0);
  caja(g, 4.9, 0.35, 2, 0x6e4525, 0, 1.5, 0);
  cil(g, 0.09, 0.12, 4.4, 0x6e4525, 0, 3.4, 0, 8);
  const vela = caja(g, 0.08, 2.8, 2.2, 0xf7f1de, 0.15, 3.6, 0); vela.rotation.y = 0.15;
  caja(g, 0.9, 0.7, 0.9, 0xd9c9a3, -1.2, 1.95, 0);
  FND.sombra(g, { x: 0, z: 0, r: 2.6, op: 0.3 });
}
{ // 3 · la corona y el cofre del rey
  const g = grupoBeat(-14, -13);
  caja(g, 3.2, 1.5, 2, 0x7a4a3a, 0, 0.75, 0);
  caja(g, 3.3, 0.5, 2.1, 0xd8a03c, 0, 1.6, 0);
  const cor = cil(g, 0.85, 0.95, 0.8, 0xf2c53d, 0, 2.3, 0, 14);
  for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; bola(g, 0.16, 0xd2483d, Math.cos(a) * 0.8, 2.95, Math.sin(a) * 0.8); }
  FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.32 });
}
{ // 4 · la copa real del veneno
  const g = grupoBeat(14, -12);
  cil(g, 0.95, 0.4, 1.7, 0xf2c53d, 0, 2.2, 0, 14);
  cil(g, 0.16, 0.16, 0.9, 0xd8a03c, 0, 0.95, 0, 8);
  cil(g, 0.75, 0.85, 0.25, 0xf2c53d, 0, 0.35, 0, 14);
  const asa = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 8, 18), TOON(0xf2c53d)); asa.position.set(1.05, 2.3, 0); g.add(asa);
  bola(g, 0.28, 0x9a4ad0, -0.3, 3.2, 0.2);
  bola(g, 0.2, 0x9a4ad0, 0.35, 3.45, -0.15);
  FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 });
}
{ // 5 · el castillo de la costa, sobre su islote rocoso con espuma y estandarte
  const g = grupoBeat(-15, -24);
  // islote rocoso bajo el castillo (ya no flota sobre el agua plana)
  const rk1 = FND.prop('roca', { r: 2.5, color: 0x5f6d7a, semilla: 31 }); rk1.position.set(-1.5, -0.4, 0.5); g.add(rk1);
  const rk2 = FND.prop('roca', { r: 1.9, color: 0x6d7b88, semilla: 37 }); rk2.position.set(2.6, -0.5, -0.6); g.add(rk2);
  const rk3 = FND.prop('roca', { r: 1.3, color: 0x556270, semilla: 41 }); rk3.position.set(0.4, -0.6, 2.2); g.add(rk3);
  // anillo de espuma donde el islote toca el agua
  for (const [fx, fz, fr] of [[-3.6, 1.6, 0.6], [-1.2, 2.8, 0.5], [1.8, 2.6, 0.55], [4.2, 0.8, 0.5], [-4.2, -0.8, 0.5], [3.8, -1.8, 0.45]]) {
    const es = bola(g, fr, 0xeaf6fc, fx, 0.12, fz); es.scale.y = 0.4;
  }
  caja(g, 5.5, 3.2, 3, 0x9aa4ae, 0, 1.6, 0);
  cil(g, 0.85, 1, 4.6, 0x8b959f, -2.7, 2.3, 0, 10);
  cil(g, 0.85, 1, 4.6, 0x8b959f, 2.7, 2.3, 0, 10);
  cil(g, 0.08, 1.2, 1.6, 0x7a4a3a, -2.7, 5.4, 0, 10);
  cil(g, 0.08, 1.2, 1.6, 0x7a4a3a, 2.7, 5.4, 0, 10);
  caja(g, 1, 1.5, 0.3, 0x5a4632, 0, 0.75, 1.55);
  // ventanas encendidas y estandarte rojo en la torre alta
  caja(g, 0.85, 1.05, 0.3, 0xffe9a0, -1.6, 2.1, 1.55);
  caja(g, 0.85, 1.05, 0.3, 0xffe9a0, 1.6, 2.1, 1.55);
  caja(g, 0.6, 0.85, 0.3, 0xffd76a, -2.7, 3.1, 0.95);
  cil(g, 0.05, 0.05, 1.6, 0x5a4632, 2.7, 6.9, 0, 6);
  const est = caja(g, 1.15, 0.7, 0.06, 0xd2483d, 3.3, 7.3, 0); est.rotation.y = 0.2;
  // una gaviota posada en la roca, mirando al castillo
  const gv = bola(g, 0.22, 0xffffff, -3.4, 1.35, 1.4); gv.scale.set(1.5, 0.8, 0.85);
  bola(g, 0.05, 0xf2a03d, -3.05, 1.42, 1.4);
  FND.sombra(g, { x: 0, z: 0, r: 3.2, op: 0.3 });
}
{ // 6 · el diente en espiral, de cerca
  const g = grupoBeat(15, -23);
  const base = FND.prop('roca', { r: 1.2, color: 0xdceef8, semilla: 23 }); g.add(base);
  const d = cil(g, 0.1, 0.34, 5.2, 0xf3ead2, 0, 3.4, 0, 10); d.rotation.z = 0.18;
  for (let i = 0; i < 6; i++) { const an = cil(g, 0.36 - i * 0.035, 0.36 - i * 0.035, 0.18, 0xd9c9a3, -0.45 + i * 0.15, 1.3 + i * 0.78, 0, 10); an.rotation.z = 0.18; }
  FND.sombra(g, { x: 0, z: 0, r: 1.8, op: 0.3 });
}
{ // 7 · las ondas que siente su antena viviente
  const g = grupoBeat(-12, -25);
  for (let i = 0; i < 3; i++) {
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(0.9 + i * 0.85, 0.09, 8, 26), TOON(0x9fd4ee));
    anillo.position.set(0, 2.6, 0); g.add(anillo);
  }
  bola(g, 0.4, 0x7fa8c9, 0, 2.6, 0);
  FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 });
}
{ // 8 · un narval bebé sale a saludar
  const g = grupoBeat(12, -26);
  const bb = bola(g, 1.05, 0x9dbfdd, 0, 1, 0); bb.scale.set(1.45, 0.85, 0.9);
  bola(g, 0.72, 0xaecfe8, 1.45, 1.3, 0);
  const mini = cil(g, 0.04, 0.13, 2.2, 0xf3ead2, 2.35, 2.3, 0, 8); mini.rotation.z = -1.1;
  bola(g, 0.09, 0x1c2733, 1.95, 1.45, 0.45);
  const ol = bola(g, 0.4, 0xeaf6fc, -1.2, 0.1, 1); ol.scale.y = 0.45;
  FND.sombra(g, { x: 0, z: 0, r: 2, op: 0.28 });
}
// personaje chibi cabeza grande: el viejo lobo de mar que cuenta la leyenda,
// gorra de marinero, barba canosa y su carta de navegación en las manos
const CFG_P = { piel: '#e8a878', iris: '#2e4a5a', pelo: '#b8b4ac', estiloPelo: 'marinero', barba: '#c9c4ba', ropa: '#274b73', acento: '#d2483d', camisa: '#eef3f6', prop: 'papel', brazos: 'papel' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'preocupada', 'sorpresa', 'feliz', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const PERS_Y = PIE + 0.5;
const pers = persona(scene, TEX_P[0][0], -6.5, 0.5, -8);
FND.sombra(scene, { x: -6.5, z: -8, r: 1.9, op: 0.35, y: 0.56 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 10, 14], p1: [12, 8, 8], l0: [0, 3, -16], l1: [0, 3, -16] },
  { p0: [2, 5, 2], p1: [0, 4.4, -1], l0: [-6, 3, -9], l1: [-6, 3, -9] },
  { p0: [10, 8, 4], p1: [8, 6.5, 0], l0: [2, 4, -20], l1: [2, 4, -20] },
  { p0: [6, 6, 0], p1: [4.5, 5, -3], l0: [0, 3, -14], l1: [0, 3, -14] },
  { p0: [-14, 7, 2], p1: [-11, 6, -2], l0: [-16, 4, -30], l1: [-16, 4, -30] },
  { p0: [9, 4.5, -4], p1: [7.5, 4, -6], l0: [4, 2.5, -16], l1: [4, 2.5, -16] },
  { p0: [13, 9, 10], p1: [10, 7.5, 5], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [12, 8, 8], p1: [16, 10, 14], l0: [0, 3, -16], l1: [0, 3, -16] },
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
  animarChar(pers, TEX_P, t, b, PERS_Y);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.position.y = Math.sin(t * 1.2) * 0.28;
  hero.rotation.z = Math.sin(t * 0.9) * 0.045;
  hero.rotation.y = Math.sin(t * 0.5) * 0.08;
  hero.userData.cola.rotation.y = Math.sin(t * 2.2) * 0.35;
  hero.userData.colmillo.rotation.x = Math.sin(t * 1.4) * 0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
