// ================= MISTERIOS DEL MAR · EL TRIÁNGULO DE LAS BERMUDAS =================
// Mar abierto al atardecer: un triángulo luminoso flota sobre las olas mientras un barco lo cruza y una brújula gira como loca; un marinero con gorra vigila desde la orilla del encuadre.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e8f0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x2a4a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe2b0, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4a7fb5', medio: '#a8d4e8', abajo: '#ffd9a0', nubes: 22, semilla: 41 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x6fa8cc, ancho: 360, alto: 40, y: 8, z: -125, semilla: 42 });
  FND.suelo(scene, { color: 0x2e6ea8, radio: 85, x: 0, z: -25, y: -0.02, rep: 8, semilla: 43 });
  const p1 = FND.prop('cartel', { texto: 'BERMUDAS', semilla: 7 }); p1.position.set(-14, 0, -22); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 5.2 }); p2.position.set(15, 0, -20); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.1, semilla: 5 }); p3.position.set(-18, 0, -10); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.7, semilla: 9 }); p4.position.set(18, 0, -9); entorno.add(p4);
  const p5 = FND.prop('cubo', {}); p5.position.set(12, 0, -6); entorno.add(p5);
  const p6 = FND.prop('nube', {}); p6.position.set(-10, 16, -40); entorno.add(p6);
  const p7 = FND.prop('nube', {}); p7.position.set(12, 19, -48); entorno.add(p7);
  // más nubes 3D repartidas y un sol brillante que rompe el cielo plano
  const n3 = FND.prop('nube', { semilla: 51 }); n3.position.set(-22, 14, -34); n3.scale.setScalar(1.5); entorno.add(n3);
  const n4 = FND.prop('nube', { semilla: 52 }); n4.position.set(24, 17, -42); n4.scale.setScalar(1.7); entorno.add(n4);
  const n5 = FND.prop('nube', { semilla: 53 }); n5.position.set(2, 20, -62); n5.scale.setScalar(2.1); entorno.add(n5);
  const n6 = FND.prop('nube', { semilla: 54 }); n6.position.set(-30, 18, -52); n6.scale.setScalar(1.4); entorno.add(n6);
  // nubes grandes y cercanas en la línea de vista del plano de la brújula (beat 3)
  const n7 = FND.prop('nube', { semilla: 56 }); n7.position.set(-14, 12.5, -23); n7.scale.setScalar(2.2); entorno.add(n7);
  const n8 = FND.prop('nube', { semilla: 57 }); n8.position.set(-4, 14.5, -27); n8.scale.setScalar(1.9); entorno.add(n8);
  const n9 = FND.prop('nube', { semilla: 58 }); n9.position.set(-19, 11, -18); n9.scale.setScalar(1.5); entorno.add(n9);
  const n10 = FND.prop('nube', { semilla: 59 }); n10.position.set(-10, 12, -14); n10.scale.setScalar(1.7); entorno.add(n10);
  const sol = bola(entorno, 2.6, 0xffe98a, -24, 21, -58); sol.material = new THREE.MeshBasicMaterial({ color: 0xffe98a, fog: false });
  const sol2 = bola(entorno, 3.6, 0xfff3b0, -24, 21, -59); sol2.material = new THREE.MeshBasicMaterial({ color: 0xfff3b0, transparent: true, opacity: 0.35, fog: false });
  // gaviotas cruzando el cielo
  const gaviota = (x, y, z, s) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); entorno.add(g);
    const a = caja(g, 1.4, 0.08, 0.3, 0xf7f7f2, -0.65, 0, 0); a.rotation.z = 0.5;
    const b = caja(g, 1.4, 0.08, 0.3, 0xf7f7f2, 0.65, 0, 0); b.rotation.z = -0.5;
    bola(g, 0.22, 0xf7f7f2, 0, -0.05, 0);
  };
  gaviota(-8, 14, -30, 1); gaviota(-5.5, 15.5, -32, 0.8); gaviota(13, 13, -28, 0.9); gaviota(17, 15, -36, 1.1); gaviota(4, 17, -44, 0.85);
  gaviota(-12, 11.5, -20, 1); gaviota(-9, 13, -23, 0.85); gaviota(-16, 12, -24, 0.9); gaviota(-8, 11, -12, 0.9);
  // campo de olas con espuma por todo el mar visible: rompe el suelo plano
  for (let i = 0; i < 40; i++) {
    const ox = -34 + (i * 53 % 68), oz = -3 - (i * 29 % 44);
    if (Math.abs(ox) < 8 && oz > -26) continue; // deja libre la zona del barco hero
    const o = bola(entorno, 0.85 + (i % 4) * 0.3, i % 3 === 0 ? 0x57a8dd : (i % 3 === 1 ? 0x3d8bc9 : 0x2e6ea8), ox, -0.55, oz);
    o.scale.set(1.5, 0.42, 1);
    if (i % 4 === 0) { const f = bola(entorno, 0.4 + (i % 3) * 0.12, 0xeaf7ff, ox + 0.3, -0.12, oz); f.scale.set(1.4, 0.35, 1); }
  }
  // un velero lejano y rocas con farol al fondo izquierdo
  const vl = new THREE.Group(); vl.position.set(-27, 0, -38); entorno.add(vl);
  caja(vl, 3.4, 0.9, 1.4, 0x6e4525, 0, 0.45, 0);
  cil(vl, 0.09, 0.12, 3.6, 0x44586a, 0, 2.6, 0, 8);
  caja(vl, 0.1, 2.6, 1.9, 0xf7f1de, 0.12, 2.7, 0);
  const rk = FND.prop('roca', { r: 1.6, semilla: 55 }); rk.position.set(26, 0, -30); entorno.add(rk);
  const fr = FND.prop('farol', { h: 6.5 }); fr.position.set(26, 1, -30); entorno.add(fr);
  FND.particulas(scene, { n: 42, color: 0xd8f2ff, size: 0.45, centro: [0, 6, -14], dims: [40, 12, 26], vel: 0.3, opacidad: 0.5, semilla: 44 });
}
// ---------- prop del tema: triángulo luminoso + barco ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 1, r: 8, op: 0.3 });
// marco triangular luminoso flotando sobre el mar
const marcoTri = new THREE.Group(); marcoTri.position.set(0, 7.5, 0); hero.add(marcoTri);
const lado1 = cil(marcoTri, 0.22, 0.22, 11, 0xffd83d, -2.75, 1.6, 0, 8); lado1.rotation.z = 0.5;
const lado2 = cil(marcoTri, 0.22, 0.22, 11, 0xffd83d, 2.75, 1.6, 0, 8); lado2.rotation.z = -0.5;
cil(marcoTri, 0.22, 0.22, 10.6, 0xffd83d, 0, -3.4, 0, 8).rotation.z = Math.PI / 2;
bola(marcoTri, 0.55, 0xffe98a, 0, 6.9, 0);
bola(marcoTri, 0.55, 0xffe98a, -5.3, -3.4, 0);
bola(marcoTri, 0.55, 0xffe98a, 5.3, -3.4, 0);
// barco que cruza bajo el triángulo
const barco = new THREE.Group(); barco.position.set(0, 0.4, 2.5); hero.add(barco);
caja(barco, 6.4, 1.4, 2.2, 0x8a4a3a, 0, 0.7, 0);
caja(barco, 5.2, 0.8, 1.8, 0xd2483d, 0, 1.7, 0);
cil(barco, 0.12, 0.16, 4.6, 0x6e4525, -0.6, 4.2, 0, 8);
const vela = caja(barco, 0.12, 3.4, 2.6, 0xf7f1de, 0.15, 4.3, 0); vela.rotation.y = 0.0;
cil(barco, 0.12, 0.16, 3.4, 0x6e4525, 1.9, 3.6, 0, 8);
caja(barco, 0.12, 2.2, 1.7, 0xf2c53d, 2.55, 3.7, 0);
// olas redondeadas alrededor
for (let i = 0; i < 7; i++) {
  const o = bola(hero, 1.1 + (i % 3) * 0.3, i % 2 ? 0x3d8bc9 : 0x57a8dd, -9 + i * 3, -0.5, 4.5 - (i % 2) * 2.5);
  o.scale.y = 0.45;
}
hero.userData.marco = marcoTri; hero.userData.barco = barco;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: un segundo barco que se desvanece entre niebla baja
{ const g = grupoBeat(-11, -14);
  caja(g, 4.6, 1.1, 1.8, 0x5a7a94, 0, 0.6, 0); cil(g, 0.1, 0.14, 3.4, 0x44586a, -0.4, 2.8, 0, 8);
  caja(g, 0.1, 2.4, 1.9, 0xcfe0ec, 0.2, 2.9, 0);
  const n1 = bola(g, 1.5, 0xe8f2f8, -1.6, 0.5, 0.8); n1.scale.y = 0.5;
  const n2 = bola(g, 1.8, 0xe8f2f8, 1.4, 0.5, -0.6); n2.scale.y = 0.5; }
// 1: tres boyas que marcan los vértices del triángulo
{ const g = grupoBeat(11, -15);
  [[-3, 0], [3, 0], [0, -3.5]].forEach(p => { cil(g, 0.3, 0.45, 1.4, 0xd2483d, p[0], 0.7, p[1], 10); bola(g, 0.32, 0xffd83d, p[0], 1.7, p[1]); });
  const c1 = cil(g, 0.06, 0.06, 4.4, 0xffe98a, 0, 0.8, -1.2, 6); c1.rotation.z = Math.PI / 2; c1.rotation.y = 0.6; }
// 2: avión militar que sobrevuela
{ const g = grupoBeat(0, -26);
  const fus = cil(g, 0.7, 0.9, 5.5, 0x7a94a8, 0, 7.5, 0, 12); fus.rotation.z = Math.PI / 2;
  caja(g, 7.5, 0.18, 1.6, 0x5a748c, 0, 7.5, 0);
  caja(g, 2.2, 1.1, 0.18, 0x5a748c, -2.9, 8.2, 0);
  bola(g, 0.5, 0xd2483d, 2.9, 7.5, 0); }
// 3: brújula gigante con la aguja loca
let agujaBrujula = null;
{ const g = grupoBeat(-12, -8);
  // brújula ENORME: poste alto, aro dorado, disco grande y aguja loca bien visible
  cil(g, 0.5, 0.65, 4.2, 0x6e4525, 0, 2.1, 0, 12);
  cil(g, 1.1, 1.3, 0.5, 0x8a5a34, 0, 0.25, 0, 12);
  const aro = cil(g, 3.6, 3.6, 0.3, 0xf2c53d, 0, 4.9, -0.35, 28); aro.rotation.x = 0.5;
  const disco = cil(g, 3.3, 3.3, 0.35, 0xf7f1de, 0, 4.9, 0, 28); disco.rotation.x = 0.5;
  [[0, 7.6, 1.35], [0, 2.2, -1.35], [3.1, 4.9, 0.75], [-3.1, 4.9, 0.75]].forEach(p => bola(g, 0.34, 0xd2483d, p[0], p[1], p[2]));
  agujaBrujula = new THREE.Group(); agujaBrujula.position.set(0, 5.2, 0.5); g.add(agujaBrujula);
  const a1 = caja(agujaBrujula, 0.42, 0.1, 2.6, 0xd2483d, 0, 0, -1.25); a1.rotation.x = 0.5;
  const a2 = caja(agujaBrujula, 0.42, 0.1, 2.6, 0x3d7bd9, 0, 0, 1.25); a2.rotation.x = 0.5;
  bola(agujaBrujula, 0.4, 0x2e2a26, 0, 0.06, 0);
  // mástil alto con bandera roja que entra en el tercio superior del plano
  cil(g, 0.14, 0.18, 9.6, 0x44586a, 4.6, 4.8, -1.6, 8);
  const band = caja(g, 2.4, 1.3, 0.1, 0xd2483d, 5.9, 9.1, -1.6); band.rotation.y = 0.2;
  bola(g, 0.3, 0xffd83d, 4.6, 9.8, -1.6);
  // olas grandes rompiendo en la base
  const o1 = bola(g, 1.7, 0x3d8bc9, -2.8, -0.4, 1.6); o1.scale.set(1.4, 0.45, 1);
  const o2 = bola(g, 1.4, 0x57a8dd, 2.6, -0.4, 2); o2.scale.set(1.4, 0.45, 1);
  const o3 = bola(g, 0.7, 0xeaf7ff, -2.4, 0.05, 1.8); o3.scale.set(1.3, 0.4, 1); }
// 4: tormenta repentina con rayos
{ const g = grupoBeat(12, -24);
  const n = FND.prop('nube', { semilla: 12 }); n.position.set(0, 9, 0); n.scale.setScalar(2.2); g.add(n);
  const r1 = caja(g, 0.5, 3.4, 0.2, 0xffd83d, -1.2, 5.6, 0); r1.rotation.z = 0.25;
  const r2 = caja(g, 0.4, 2.6, 0.2, 0xffe98a, 1.4, 6, 0); r2.rotation.z = -0.2;
  const o1 = bola(g, 1.6, 0x2e6ea8, -2, -0.4, 1); o1.scale.y = 0.5;
  const o2 = bola(g, 1.9, 0x3d8bc9, 2, -0.4, -1); o2.scale.y = 0.5; }
// 5: burbujas de gas que suben desde el fondo
{ const g = grupoBeat(10, -7);
  [[-1.5, 0.6, 0.5], [-0.5, 1.6, 0.35], [0.6, 2.6, 0.45], [1.5, 3.6, 0.3], [0, 4.4, 0.55], [-1, 5.2, 0.28]].forEach(b => {
    const s = bola(g, b[2], 0xbfe8ff, b[0], b[1], 0); s.material = TOON(0xbfe8ff, { transparent: true, opacity: 0.75 }); });
  caja(g, 4.2, 0.9, 1.6, 0x8a4a3a, 0, 0.2, 1.8); }
// 6: flota tranquila de barquitos que cruza sin problema
{ const g = grupoBeat(-13, -25);
  [[-3.4, 0, 0xd2483d], [0, -1.5, 0x3d7bd9], [3.4, 0, 0x57b84a]].forEach(b => {
    caja(g, 2.4, 0.7, 1.1, 0x6e4525, b[0], 0.35, b[1]); cil(g, 0.07, 0.09, 1.9, 0x6e4525, b[0] - 0.2, 1.6, b[1], 8);
    caja(g, 0.08, 1.4, 1, b[2], b[0] + 0.1, 1.7, b[1]); }); }
// 7: noche de tormenta con luna: el reto final
{ const g = grupoBeat(0, -30);
  const l = FND.prop('luna', {}); l.position.set(6, 11, 0); g.add(l);
  const n = FND.prop('nube', { semilla: 21 }); n.position.set(-5, 8.5, 0); n.scale.setScalar(1.6); g.add(n);
  const r1 = caja(g, 0.45, 3, 0.2, 0xffd83d, -4.6, 5.2, 0); r1.rotation.z = 0.22; }
// personaje chibi cabeza grande: MARINERO de verdad, gorra marinera blanca y uniforme azul marino
const CFG_P = { piel: '#c97e4e', iris: '#2e2a26', pelo: '#3a2a20', estiloPelo: 'marinero', ropa: '#2c4a73', camisa: '#f7f1de', acento: '#d2483d', vestido: false };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'preocupada', 'normal', 'preocupada', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.4, 0, -9);
FND.sombra(scene, { x: -6.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 17], p1: [13, 10, 11], l0: [0, 6, -18], l1: [0, 6, -18] },
  { p0: [5, 4.5, 2], p1: [3.5, 4, -1], l0: [9, 2, -14], l1: [9, 2, -14] },
  { p0: [12, 8, 4], p1: [10, 7, 0], l0: [0, 7, -25], l1: [0, 7, -25] },
  { p0: [6, 6.8, 4], p1: [4.5, 5.8, 0], l0: [-11, 2.2, -9], l1: [-11, 2.2, -9] },
  { p0: [-4, 4.5, -1], p1: [-3, 4, -3], l0: [11, 6, -23], l1: [11, 6, -23] },
  { p0: [9, 7, 3], p1: [7, 6, -1], l0: [9, 3, -8], l1: [9, 3, -8] },
  { p0: [14, 10, 10], p1: [11, 8.5, 6], l0: [-12, 2, -24], l1: [-12, 2, -24] },
  { p0: [13, 10, 11], p1: [17, 12, 17], l0: [0, 6, -18], l1: [0, 6, -18] },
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
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.marco.rotation.y = Math.sin(t * 0.4) * 0.25;
  hero.userData.marco.position.y = 7.5 + Math.sin(t * 0.9) * 0.35;
  hero.userData.barco.rotation.z = Math.sin(t * 1.3) * 0.05;
  hero.userData.barco.position.y = 0.4 + Math.sin(t * 1.1) * 0.18;
  hero.userData.barco.position.x = -2.5 + 5 * kBeat * (b % 2 ? 1 : 0.4);
  if (agujaBrujula) agujaBrujula.rotation.y = (b === 3) ? t * 9 : t * 0.6;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
