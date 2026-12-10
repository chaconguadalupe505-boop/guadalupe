// ================= LAZY MOTION · EL ESTANQUE QUE SE ALIMENTA SOLO =================
// Sistema vivo en corte: granja y moreras en el dique (atrás), cuerpo de agua semitransparente
// delante para VER a los peces. Flechas naranjas que aparecen eslabón a eslabón y se quedan;
// el beat 8 cierra el ciclo con el plano más abierto. Nada se detiene nunca.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e4ee, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#2f5d8a', medio: '#7fb2d9', abajo: '#ffe3ae', nubes: 22, semilla: 71 });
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
function cono(padre, r, h, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
function apar(b, idx, k) { return b > idx ? 1 : (b === idx ? k : 0); }
// pez cartoon: cuerpo ovalado + cola cónica + ojo; mira hacia +x
function pez(color, s = 1, franja = 0x5a6a72) {
  const g = new THREE.Group();
  const cuerpo = bola(g, 1, color, 0, 0, 0); cuerpo.scale.set(1.25, 0.62, 0.42);
  const cola = cono(g, 0.52, 0.95, color, -1.5, 0, 0); cola.rotation.z = Math.PI / 2;
  const aleta = caja(g, 0.5, 0.42, 0.08, color, -0.1, 0.62, 0); aleta.rotation.z = -0.4;
  const dorso = caja(g, 1.5, 0.16, 0.3, franja, -0.1, 0.5, 0); dorso.rotation.z = 0.05;
  bola(g, 0.12, 0x14181c, 0.92, 0.2, 0.4);
  bola(g, 0.12, 0x14181c, 0.92, 0.2, -0.4);
  g.scale.setScalar(s);
  return g;
}
function nadar(p, prm, t) {
  const a = t * prm.vel + prm.fase;
  const x = prm.cx + Math.cos(a) * prm.rx, z = prm.cz + Math.sin(a) * prm.rz;
  const dx = -Math.sin(a) * prm.rx * Math.sign(prm.vel), dz = Math.cos(a) * prm.rz * Math.sign(prm.vel);
  p.position.set(x, prm.cy + Math.sin(t * 1.7 + prm.fase * 2) * 0.12, z);
  p.rotation.y = Math.atan2(-dz, dx);
  p.rotation.z = Math.sin(t * 3 + prm.fase) * 0.06;
}
// flecha de flujo: arco + punta + esfera que la recorre sin parar
const flechas = [];
function flechaArco(x, y, z, R, a0, a1, idx, off) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.15, 8, 30, Math.abs(a1 - a0)), TOON(0xf2762e));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.42, 1.05, 0xf2762e, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 + (a1 < a0 ? Math.PI : 0);
  const esfera = bola(g, 0.3, 0xffd23f, 0, 0, 0.15);
  g.userData = { esfera, R, a0, a1, idx, off };
  flechas.push(g);
  return g;
}
// ---------- entorno base ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'colinas', color: 0x7ba05a, ancho: 360, alto: 64, y: 17, z: -95, semilla: 72 });
  FND.suelo(scene, { color: 0x77a653, manchas: ['#5d9a41', '#8fbf62', '#4e8a38'], radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 73 });
  const solG = bola(entorno, 3.2, 0xffd23f, -24, 19, -52);
  const haloG = bola(entorno, 5.0, 0xffe98a, -24, 19, -53); haloG.material.transparent = true; haloG.material.opacity = 0.35;
  const nubeX = FND.prop('nube', {}); nubeX.position.set(22, 17, -50); nubeX.scale.setScalar(1.8); entorno.add(nubeX);
  // franja de tierra en primer plano (bajo el agua, frente de cámara)
  caja(entorno, 44, 0.3, 9, 0x8a9a52, 0, -0.12, 5.5);
  FND.particulas(scene, { n: 60, color: 0xfff2b0, size: 0.4, centro: [0, 6, -10], dims: [38, 9, 22], vel: 0.22, opacidad: 0.6, semilla: 74 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 9, z: 3, ancho: 38, alto: 32, semilla: 6 });
}
// ---------- el dique (banda trasera elevada, top y=2.8) ----------
const dique = new THREE.Group(); scene.add(dique);
caja(dique, 40, 2.8, 9.5, 0x69a84f, 0, 1.4, -18.7);
caja(dique, 40, 0.5, 2.2, 0x8a6a44, 0, 0.25, -13.6); // borde de tierra junto al agua
FND.pasto(scene, { n: 170, cx: 0, cz: -18.5, rx: 18, rz: 4.2, semilla: 81 });
FND.floresCampo(scene, { n: 42, cx: 2, cz: -18, rx: 17, rz: 4, semilla: 82 });
FND.pasto(scene, { n: 110, cx: 0, cz: 5, rx: 19, rz: 3.4, semilla: 83 });
FND.floresCampo(scene, { n: 30, cx: 0, cz: 5, rx: 18, rz: 3, semilla: 84 });
{
  const cer = FND.prop('cerca', {}); cer.position.set(-16, 2.8, -22); cer.rotation.y = 0.15; dique.add(cer);
  const cer2 = FND.prop('cerca', {}); cer2.position.set(17, 2.8, -22.5); cer2.rotation.y = -0.2; dique.add(cer2);
  const far = FND.prop('farol', { h: 4.4, semilla: 85 }); far.position.set(16.5, 2.8, -15.5); dique.add(far);
  const cub = FND.prop('cubo', {}); cub.position.set(-6.5, 2.8, -15.8); dique.add(cub);
  const caj = FND.prop('caja', {}); caj.position.set(-14.5, 2.8, -21); dique.add(caj);
  const arb = FND.prop('arbusto', { r: 1.4 }); arb.position.set(-3.5, 2.8, -21.5); dique.add(arb);
  const arb2 = FND.prop('arbusto', { r: 1.1 }); arb2.position.set(19, 2.8, -19); dique.add(arb2);
  const roc = FND.prop('roca', { r: 0.9, semilla: 86 }); roc.position.set(-18, 2.8, -16); dique.add(roc);
}
// ---------- granja del borde (izquierda, sobre el dique) ----------
const granja = new THREE.Group(); granja.position.set(-11.5, 2.8, -19.5); scene.add(granja);
{
  caja(granja, 4.2, 2.6, 3.2, 0xb5503c, 0, 1.3, 0);
  const techo = caja(granja, 5.0, 0.5, 4.0, 0x7a3b2e, 0, 2.85, 0); techo.rotation.z = 0.0;
  caja(granja, 1.2, 1.7, 0.15, 0x5d4028, 0.6, 0.85, 1.65);
  caja(granja, 1.0, 0.9, 0.15, 0xffe9a8, -1.2, 1.7, 1.65);
  FND.sombra(granja, { x: 0, z: 1, r: 3.2, op: 0.3 });
}
// cerdo: bola rosa + hocico caja + orejas cono
const cerdo = new THREE.Group(); cerdo.position.set(-8.2, 3.35, -16.2); scene.add(cerdo);
{
  const cuerpo = bola(cerdo, 0.85, 0xf2a7bb, 0, 0, 0); cuerpo.scale.set(1.25, 0.85, 0.85);
  bola(cerdo, 0.52, 0xf2a7bb, 1.05, 0.12, 0);
  caja(cerdo, 0.4, 0.3, 0.5, 0xe87f9d, 1.5, 0.05, 0);
  const o1 = cono(cerdo, 0.16, 0.4, 0xe87f9d, 0.85, 0.62, 0.28);
  const o2 = cono(cerdo, 0.16, 0.4, 0xe87f9d, 0.85, 0.62, -0.28);
  bola(cerdo, 0.09, 0x14181c, 1.32, 0.3, 0.3);
  bola(cerdo, 0.09, 0x14181c, 1.32, 0.3, -0.3);
  cil(cerdo, 0.09, 0.09, 0.55, 0xe87f9d, -0.6, -0.85, 0.3);
  cil(cerdo, 0.09, 0.09, 0.55, 0xe87f9d, 0.5, -0.85, -0.3);
  FND.sombra(scene, { x: -8.2, z: -16.2, r: 1.5, op: 0.35 });
}
// gallinas: bola blanca + pico cono + cresta
function gallina(x, z, s, fase) {
  const g = new THREE.Group(); g.position.set(x, 3.25, z); g.scale.setScalar(s); scene.add(g);
  const cuerpo = bola(g, 0.55, 0xffffff, 0, 0, 0); cuerpo.scale.set(1.1, 0.9, 0.85);
  bola(g, 0.3, 0xffffff, 0.5, 0.35, 0);
  const pico = cono(g, 0.13, 0.4, 0xf2a03d, 0.82, 0.32, 0); pico.rotation.z = -Math.PI / 2;
  bola(g, 0.13, 0xd2483d, 0.48, 0.68, 0);
  const colaG = cono(g, 0.28, 0.6, 0xe8e2d4, -0.55, 0.3, 0); colaG.rotation.z = 0.7;
  bola(g, 0.07, 0x14181c, 0.62, 0.45, 0.22);
  g.userData.fase = fase;
  FND.sombra(scene, { x, z, r: 0.8, op: 0.3 });
  return g;
}
const gallinas = [gallina(-13.2, -15.8, 1, 0), gallina(-10.2, -15.2, 0.85, 2.2)];
// ---------- moreras del dique (derecha) + hojas que crecen en b7 ----------
const hojasMorera = [];
{
  const posArb = [[7, -20], [11.5, -21], [15, -19]];
  posArb.forEach(([ax, az], i) => {
    const arb = FND.prop('arbol', { h: 5.6, semilla: 31 + i * 7 }); arb.position.set(ax, 2.8, az); scene.add(arb);
    const rngH = rngSemilla(200 + i);
    for (let j = 0; j < 5; j++) {
      const hx = ax + entre(rngH, -1.5, 1.5), hy = 7.6 + entre(rngH, -0.5, 1.1), hz = az + entre(rngH, -0.8, 0.8);
      const hoja = bola(scene, 0.55, elegir(rngH, [0x3f9e4d, 0x57b84a, 0x2e8b3a]), hx, hy, hz);
      hoja.userData.base = entre(rngH, 0.75, 1.1);
      hojasMorera.push(hoja);
    }
  });
}
// rama con gusanos de seda (aparece en b7)
const gusanosG = new THREE.Group(); scene.add(gusanosG);
const gusanos = [];
{
  const rama = caja(gusanosG, 4.6, 0.28, 0.28, 0x8a6a44, 9.6, 5.9, -17.6); rama.rotation.z = 0.12;
  bola(gusanosG, 0.7, 0x57b84a, 7.8, 6.3, -17.6).scale.y = 0.7;
  bola(gusanosG, 0.8, 0x3f9e4d, 10.6, 6.5, -17.4).scale.y = 0.7;
  bola(gusanosG, 0.6, 0x57b84a, 9.4, 6.6, -17.9).scale.y = 0.7;
  const rngG = rngSemilla(300);
  for (let i = 0; i < 10; i++) {
    const w = cil(gusanosG, 0.1, 0.1, 0.75, 0xf7f3e6, 7.6 + i * 0.42, 6.15 + entre(rngG, 0, 0.25), -17.6 + entre(rngG, -0.15, 0.15), 8);
    w.rotation.z = Math.PI / 2;
    gusanos.push(w);
  }
}
// montón de lodo junto a las moreras (b7)
const montonLodo = new THREE.Group(); montonLodo.position.set(5.2, 2.8, -15.6); scene.add(montonLodo);
{
  bola(montonLodo, 0.9, 0x2a1d12, 0, 0.25, 0).scale.y = 0.55;
  bola(montonLodo, 0.65, 0x3a281a, 0.8, 0.18, 0.3).scale.y = 0.55;
  bola(montonLodo, 0.55, 0x241a10, -0.7, 0.15, -0.2).scale.y = 0.55;
  FND.sombra(montonLodo, { x: 0, z: 0, r: 1.5, op: 0.35 });
}
// ---------- el agua: cuerpo semitransparente + superficie texturizada + lodo ----------
const agua = new THREE.Group(); scene.add(agua);
const cuerpoAgua = caja(agua, 37, 2.7, 15, 0x2e7fc2, 0, 1.4, -6.5);
cuerpoAgua.material = TOON(0x2e7fc2, { transparent: true, opacity: 0.25, depthWrite: false });
const supAgua = caja(agua, 37, 0.14, 15, 0x7fd4e8, 0, 2.78, -6.5);
supAgua.material = TOON(0x7fd4e8, { transparent: true, opacity: 0.6 });
const lodo = caja(agua, 36.5, 1, 14.6, 0x5a4230, 0, 0.3, -6.5);
// motas claras sobre el lodo (fondo arenoso legible: los peces se recortan contra él)
const motasFondo = [];
{
  const rngM = rngSemilla(470);
  const colsM = [0xd9c98a, 0xb8a06a, 0xcbb27e, 0x8a6a44];
  for (let i = 0; i < 20; i++) {
    const md = cil(agua, entre(rngM, 0.5, 1.2), entre(rngM, 0.5, 1.2), 0.06, elegir(rngM, colsM), entre(rngM, -16.5, 16.5), 0.4, entre(rngM, -13, 0), 12);
    md.scale.z = entre(rngM, 0.45, 0.75);
    motasFondo.push(md);
  }
}
{
  // manchas y reflejos sobre la superficie (rompen la uniformidad del agua)
  const rngS = rngSemilla(400);
  const colsS = [0x9fd4e8, 0x57b8e8, 0xbfe3f2, 0x8fd0a8, 0x6fc3df];
  for (let i = 0; i < 30; i++) {
    const d = cil(agua, entre(rngS, 0.5, 1.3), entre(rngS, 0.5, 1.3), 0.06, elegir(rngS, colsS), entre(rngS, -17, 17), 2.87, entre(rngS, -13.2, 0.2), 14);
    d.scale.z = entre(rngS, 0.4, 0.7);
  }
  // nenúfares con flor
  for (const [lx, lz] of [[-13, -4], [-6, -10.5], [4, -3], [12, -9], [15.5, -4.5], [-15.5, -9.5]]) {
    const pad = bola(agua, 0.62, 0x2e8b3a, lx, 2.86, lz); pad.scale.y = 0.16;
    if (Math.abs(lx) % 2 < 1) { const fl = FND.prop('flor', { color: 0xe88bb0 }); fl.position.set(lx + 0.3, 2.85, lz); fl.scale.setScalar(0.8); agua.add(fl); }
  }
  // plantas acuáticas de la orilla trasera (tallos que salen del agua)
  const rngP = rngSemilla(410);
  for (let i = 0; i < 10; i++) {
    const px = -16 + i * 3.4 + entre(rngP, -0.7, 0.7), pz = -12.8 + entre(rngP, -0.4, 0.4);
    cil(agua, 0.07, 0.1, 1.5, 0x2e8b3a, px, 3.1, pz, 6);
    bola(agua, 0.3, 0x57b84a, px + 0.2, 3.9, pz).scale.y = 0.6;
    bola(agua, 0.24, 0x3f9e4d, px - 0.22, 3.7, pz).scale.y = 0.6;
  }
  // rocas dentro del agua (textura en el fondo)
  for (const [rx2, rz2, rr] of [[-11, -3, 0.8], [8, -11, 1.0], [14, -5, 0.7], [-4, -12, 0.9], [3, -2.5, 0.6]]) {
    const rk = FND.prop('roca', { r: rr, semilla: 420 + rx2 }); rk.position.set(rx2, 0.4, rz2); agua.add(rk);
  }
}
// anillos de onda perpetuos en la superficie
const anillos = [];
{
  const rngA = rngSemilla(430);
  for (let i = 0; i < 5; i++) {
    const mat = TOON(0xffffff, { transparent: true, opacity: 0.6 });
    const an = new THREE.Mesh(new THREE.TorusGeometry(1, 0.055, 6, 26), mat);
    an.rotation.x = Math.PI / 2;
    an.position.set(entre(rngA, -14, 14), 2.88, entre(rngA, -12, -1));
    an.userData.off = i * 0.23;
    scene.add(an); anillos.push(an);
  }
}
// burbujas que suben sin parar
const burbujas = [];
{
  const rngB = rngSemilla(440);
  for (let i = 0; i < 14; i++) {
    const bb = bola(scene, entre(rngB, 0.08, 0.17), 0xeaf6ff, entre(rngB, -15, 15), 0.5, entre(rngB, -12, -2));
    bb.material = TOON(0xeaf6ff, { transparent: true, opacity: 0.65 });
    bb.userData.off = entre(rngB, 0, 1);
    bb.userData.bx = bb.position.x;
    burbujas.push(bb);
  }
}
// desechos que caen de la granja al agua (desde b2)
const desechos = [];
{
  const rngD = rngSemilla(450);
  for (let i = 0; i < 10; i++) {
    const dd = bola(scene, entre(rngD, 0.13, 0.22), 0x6b4a2a, -8.4 + entre(rngD, -0.8, 0.8), 5, -13.6 + entre(rngD, -0.3, 0.3));
    dd.userData.off = entre(rngD, 0, 1);
    desechos.push(dd);
  }
}
// ---------- algas (aparecen y crecen en b3, pulsan; la plateada se las come) ----------
const algas = [];
{
  const rngAl = rngSemilla(460);
  const colsAl = [0x3f9e4d, 0x57b84a, 0x2e8b3a, 0x6fce62];
  for (let i = 0; i < 34; i++) {
    const al = bola(scene, entre(rngAl, 0.2, 0.38), elegir(rngAl, colsAl), entre(rngAl, -15.5, 15.5), entre(rngAl, 0.9, 2.35), entre(rngAl, -12.5, -1.5));
    al.scale.y = 0.55;
    al.userData = { bx: al.position.x, by: al.position.y, bz: al.position.z, base: entre(rngAl, 0.7, 1.25), fase: entre(rngAl, 0, 6.28) };
    algas.push(al);
  }
}
// ---------- peces ----------
const pecesBase = [
  { p: pez(0xe8a13a, 0.72, 0xa86a1d), prm: { cx: -4, cy: 2.0, cz: -7, rx: 8, rz: 3.2, vel: 0.4, fase: 0.5 } },
  { p: pez(0x9fb6c0, 0.65, 0x5f7a86), prm: { cx: 3, cy: 1.5, cz: -5.5, rx: 9, rz: 3.8, vel: -0.33, fase: 2.6 } },
  { p: pez(0xd97b4f, 0.6, 0x9a4a24), prm: { cx: 0, cy: 2.25, cz: -9, rx: 6.5, rz: 2.4, vel: 0.5, fase: 4.4 } },
];
pecesBase.forEach(o => scene.add(o.p));
const carpaPlateada = pez(0xcfd6da, 1.25, 0x71808a); scene.add(carpaPlateada);
const prmPlateada = { cx: 2, cy: 1.95, cz: -6.5, rx: 7.5, rz: 3.2, vel: 0.48, fase: 1.2 };
const carpaHierba = pez(0x57b84a, 1.1, 0x2e7a26); scene.add(carpaHierba);
const prmHierba = { cx: -5, cy: 1.45, cz: -9.5, rx: 6, rz: 2.2, vel: -0.38, fase: 3.1 };
const carpaLodo = pez(0x8a6a44, 1.05, 0x54380f); scene.add(carpaLodo);
const prmLodo = { cx: 2.5, cy: 1.05, cz: -6, rx: 8, rz: 3.4, vel: 0.3, fase: 5.2 };
// ---------- flechas del ciclo (aparecen en su beat y se quedan) ----------
flechaArco(-8.2, 4.7, -12.3, 2.3, 2.9, 0.4, 1, 0.0);   // granja → agua (b2)
flechaArco(-4.5, 1.75, -4.6, 1.7, 2.7, 0.5, 2, 0.3);   // desecho → algas (b3)
flechaArco(3.5, 1.95, -5.2, 1.5, 3.1, 0.9, 3, 0.55);   // algas → carpa plateada (b4)
flechaArco(-6.8, 1.7, -7.5, 1.5, 2.4, 0.2, 4, 0.15);   // plantas → carpa herbívora (b5)
flechaArco(5.8, 1.35, -4.2, 1.3, 1.6, -0.9, 4, 0.65);  // restos → fondo (b5)
flechaArco(0.5, 1.15, -6.2, 1.2, 1.7, -1.1, 5, 0.4);   // peces → lodo (b6)
flechaArco(7.5, 3.4, -13, 3.2, 3.5, 1.1, 6, 0.2);      // lodo → moreras (b7)
flechaArco(3, 3.6, -10.5, 4.6, 0.7, 3.4, 7, 0.5);      // gusanos → peces: cierra el ciclo (b8)
// ---------- granjero (siempre visible, en el dique) ----------
const CFG = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'sombreroAncho', sombrero: '#b5854d', ropa: '#7a9a4d', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS = ['normal', 'normal', 'sorpresa', 'normal', 'normal', 'preocupada', 'feliz', 'feliz'];
const TEX_G = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const pers = persona(scene, TEX_G[0], 3.2, 2.8, -16.2, 0.95);
FND.sombra(scene, { x: 3.2, z: -16.2, r: 1.8, op: 0.4 });
{
  const pala = FND.prop('pala', {}); pala.position.set(4.5, 2.8, -15.9); pala.rotation.z = 0.35; scene.add(pala);
}
// ---------- elementos por beat (solo visible el del beat actual) ----------
const beatGrupos = [];
{
  const builders = [
    (g) => { // b1: cartel ¿CÓMO? + pez saltando fuera del agua
      const cart = FND.prop('cartel', { texto: '¿CÓMO?', semilla: 8 }); cart.position.set(-3.5, 0, -1); g.add(cart);
      const salt = pez(0xe8a13a, 0.8); salt.position.set(2.5, 1.6, 2.5); salt.rotation.z = 0.6; g.add(salt);
      bola(g, 0.3, 0xbfe3f2, 2.2, 0.4, 2.5);
      bola(g, 0.22, 0xbfe3f2, 3.0, 0.2, 2.8);
    },
    (g) => { // b2: sacos y montón de desecho junto a la granja
      caja(g, 1.1, 1.3, 0.8, 0xb5854d, -1, 0.65, 0);
      caja(g, 1.0, 1.1, 0.75, 0x9a7440, 0.2, 0.55, 0.4);
      bola(g, 0.7, 0x6b4a2a, 1.4, 0.3, -0.3).scale.y = 0.6;
      bola(g, 0.5, 0x59402a, 1.9, 0.2, 0.3).scale.y = 0.6;
      const cub2 = FND.prop('cubo', {}); cub2.position.set(-2, 0, 0.5); g.add(cub2);
    },
    (g) => { // b3: el desecho es ORO: destellos dorados sobre el agua
      const cart = FND.prop('cartel', { texto: '¡ES ORO!', semilla: 12 }); cart.scale.setScalar(0.85); cart.position.set(3.8, 0, 1.5); g.add(cart);
      for (const [sx, sy, sz] of [[-1.5, 2.2, 0], [0, 2.9, 0.6], [1.6, 2.3, -0.4], [0.6, 1.6, 0.9], [-0.8, 1.4, -0.8]]) {
        bola(g, 0.26, 0xffd23f, sx, sy, sz);
        caja(g, 0.7, 0.1, 0.1, 0xf2c53d, sx, sy, sz);
        caja(g, 0.1, 0.7, 0.1, 0xf2c53d, sx, sy, sz);
      }
    },
    (g) => { // b4: red de filtrado + remolino de algas hacia la carpa
      caja(g, 2.4, 1.6, 0.12, 0x9fd4e8, 0, 1, 0).rotation.y = 0.4;
      bola(g, 0.3, 0x57b84a, -1.6, 1.4, 0.5);
      bola(g, 0.26, 0x3f9e4d, -1.1, 0.8, -0.4);
      bola(g, 0.22, 0x6fce62, -0.5, 1.7, 0.3);
      bola(g, 0.34, 0xcfd6da, 1.8, 1.1, 0).scale.set(1.3, 0.65, 0.45);
    },
    (g) => { // b5: plantas de orilla mordidas + remolinos en el fondo
      for (const [px, pz] of [[-1.5, 0], [0, 0.6], [1.5, -0.3]]) {
        cil(g, 0.07, 0.1, 1.6, 0x2e8b3a, px, 0.8, pz, 6);
        bola(g, 0.34, 0x57b84a, px + 0.2, 1.7, pz).scale.y = 0.6;
      }
      const rem = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.12, 6, 20), TOON(0x8a6a44));
      rem.rotation.x = Math.PI / 2; rem.position.set(3.2, 0.35, 0.5); g.add(rem);
      bola(g, 0.4, 0x6b4a2a, 3.4, 0.2, -0.8).scale.y = 0.5;
    },
    (g) => { // b6: el tesoro enterrado: cofre oscuro con oro bajo el agua
      caja(g, 2.0, 1.1, 1.2, 0x4a3421, 0, 0.55, 0);
      caja(g, 2.1, 0.35, 1.3, 0x2a1d12, 0, 1.25, 0);
      bola(g, 0.3, 0xffd23f, -0.6, 1.35, 0.3);
      bola(g, 0.26, 0xf2c53d, 0.2, 1.4, -0.2);
      bola(g, 0.3, 0xffd23f, 0.8, 1.32, 0.35);
    },
    (g) => { // b7: cubo de lodo y pala trabajando junto a las moreras
      const cub3 = FND.prop('cubo', {}); cub3.position.set(-1.2, 0, 0.3); g.add(cub3);
      bola(g, 0.55, 0x2a1d12, -1.2, 0.75, 0.3).scale.y = 0.6;
      const pal2 = FND.prop('pala', {}); pal2.position.set(0.8, 0, -0.2); pal2.rotation.z = -0.4; g.add(pal2);
      bola(g, 0.5, 0x57b84a, 2.2, 1.2, 0).scale.y = 0.7;
      bola(g, 0.42, 0x3f9e4d, 2.9, 0.9, 0.4).scale.y = 0.7;
    },
    (g) => { // b8: cartel del milenio + banderines de fiesta del ciclo
      const cart = FND.prop('cartel', { texto: '¡MÁS DE 1000 AÑOS!', semilla: 14 }); cart.position.set(-4.5, 0, -1); g.add(cart);
      const band = FND.prop('banderines', {}); band.position.set(2.5, 2.6, 0); band.scale.setScalar(1.4); g.add(band);
      bola(g, 0.35, 0xffd23f, 5.5, 2.2, 0.5);
      bola(g, 0.28, 0xf2c53d, 6.2, 1.5, -0.3);
    },
  ];
  const POSB = [[-1, 2.8, -13.2], [-7.2, 2.8, -14.8], [-3, 0.6, -5.5], [0.5, 0.7, -4.2], [-6, 0.5, -11.5], [1.5, 0.15, -6], [6.2, 2.8, -14.6], [0, 2.8, -14.2]];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(POSB[i][0], POSB[i][1], POSB[i][2]); scene.add(g);
    builders[i](g);
    beatGrupos.push(g);
  }
}
// ---- cámara: encuadre base del sistema, derivas suaves; b8 el más abierto
const PLANOS = [
  { p0: [1.5, 7, 15], p1: [-1, 6.5, 14], l0: [0, 3.2, -13], l1: [0, 3.2, -13] },
  { p0: [-2, 6, 12], p1: [-3, 5.6, 11], l0: [-6, 3.5, -14], l1: [-6, 3.5, -14] },
  { p0: [2, 5, 11], p1: [1, 4.6, 10], l0: [0, 2, -8], l1: [0, 2, -8] },
  { p0: [3, 4.6, 10], p1: [4, 4.3, 9], l0: [2, 2, -7], l1: [2, 2, -7] },
  { p0: [-3, 5, 12], p1: [-2, 4.6, 11], l0: [0, 1.8, -8], l1: [0, 1.8, -8] },
  { p0: [0, 4.2, 11], p1: [1, 3.8, 10], l0: [0, 1.2, -7], l1: [0, 1.2, -7] },
  { p0: [2, 6, 11], p1: [3, 5.6, 10], l0: [7, 4, -15], l1: [7, 4, -15] },
  { p0: [0, 9.5, 23], p1: [0, 9, 22], l0: [0, 3.5, -13], l1: [0, 3.5, -13] },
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
  // granjero siempre, moviéndose
  animarChar(pers, TEX_G, t, b, PIE);
  // animales de la granja: balanceo y picoteo perpetuos
  cerdo.position.y = 3.35 + Math.sin(t * 1.8) * 0.05;
  cerdo.rotation.y = Math.sin(t * 0.6) * 0.25;
  gallinas.forEach((g, i) => {
    g.position.y = 3.25 + Math.abs(Math.sin(t * 2.4 + g.userData.fase)) * 0.07;
    g.rotation.y = Math.sin(t * 0.8 + g.userData.fase * 2) * 0.5;
    g.rotation.x = Math.max(0, Math.sin(t * 1.3 + g.userData.fase)) * 0.18;
  });
  // peces base siempre; carpas entran en su beat y se quedan
  pecesBase.forEach(o => nadar(o.p, o.prm, t));
  carpaPlateada.visible = b >= 3;
  if (carpaPlateada.visible) nadar(carpaPlateada, prmPlateada, t);
  carpaHierba.visible = b >= 4;
  if (carpaHierba.visible) nadar(carpaHierba, prmHierba, t);
  carpaLodo.visible = b >= 4;
  if (carpaLodo.visible) nadar(carpaLodo, prmLodo, t);
  // algas: crecen en b3, pulsan; las cercanas a la plateada se encogen (se las come)
  const kAlgas = apar(b, 2, kBeat);
  algas.forEach(al => {
    let s = al.userData.base * kAlgas * (1 + Math.sin(t * 1.6 + al.userData.fase) * 0.15);
    if (b >= 3 && carpaPlateada.visible) {
      const dx = al.userData.bx - carpaPlateada.position.x, dz = al.userData.bz - carpaPlateada.position.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < 4.5) s *= 0.35 + 0.65 * (d2 / 4.5);
    }
    al.visible = kAlgas > 0.02;
    al.scale.set(s, s * 0.55, s);
    al.position.y = al.userData.by + Math.sin(t * 1.2 + al.userData.fase) * 0.07;
  });
  // lodo del fondo: crece en b6
  const kLodo = 0.35 + 0.55 * apar(b, 5, kBeat);
  lodo.scale.y = kLodo;
  lodo.position.y = kLodo * 0.5;
  motasFondo.forEach(md => { md.position.y = kLodo + 0.04; });
  // flechas acumulativas con esfera viajera
  flechas.forEach(g => {
    const u = g.userData;
    g.visible = b >= u.idx;
    if (g.visible) {
      const fr = (t * 0.45 + u.off) % 1;
      const th = u.a0 + fr * (u.a1 - u.a0);
      u.esfera.position.set(u.R * Math.cos(th), u.R * Math.sin(th), 0.15);
      const sc = apar(b, u.idx, kBeat);
      g.scale.setScalar(0.6 + 0.4 * sc);
    }
  });
  // desechos cayendo desde b2
  desechos.forEach(dd => {
    dd.visible = b >= 1;
    if (dd.visible) {
      const fr = (t * 0.4 + dd.userData.off) % 1;
      dd.position.y = 5.4 - fr * 2.7;
      dd.position.x += 0; // posición fija en x/z: solo cae
    }
  });
  // burbujas y anillos perpetuos
  burbujas.forEach(bb => {
    const fr = (t * 0.3 + bb.userData.off) % 1;
    bb.position.y = 0.35 + fr * 2.1;
    bb.position.x = bb.userData.bx + Math.sin(t * 2 + bb.userData.off * 9) * 0.15;
  });
  anillos.forEach(an => {
    const fr = (t * 0.35 + an.userData.off) % 1;
    const s = 0.5 + fr * 1.9;
    an.scale.set(s, s, s);
    an.material.opacity = 0.65 * (1 - fr);
  });
  // gusanos y lodo de las moreras (b7 en adelante)
  const kGus = apar(b, 6, kBeat);
  gusanosG.visible = kGus > 0.02;
  gusanosG.scale.setScalar(0.5 + 0.5 * kGus);
  gusanos.forEach((w, i) => { w.rotation.x = Math.sin(t * 3 + i * 1.3) * 0.25; });
  montonLodo.visible = kGus > 0.02;
  montonLodo.scale.setScalar(0.5 + 0.5 * kGus);
  hojasMorera.forEach((h, i) => {
    const s = h.userData.base * (0.8 + 0.55 * kGus) * (1 + Math.sin(t * 1.4 + i * 1.7) * 0.05);
    h.scale.setScalar(s);
  });
  // grupo del beat actual
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.75 + 0.25 * kBeat); g.position.y = [2.8, 2.8, 0.6, 0.7, 0.5, 0.15, 2.8, 2.8][i] + Math.sin(t * 2 + i) * 0.05; }
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
