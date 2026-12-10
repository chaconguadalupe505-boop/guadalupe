// ================= MUESTRA AF1 · ¿POR QUÉ EL AIR FORCE ONE CASI NUNCA ATERRIZA? =================
// Explicador técnico tipo OddFrame en 2D: el 747 entero -> se abre el morro ->
// UNA pieza protagonista con etiqueta y línea guía -> mecanismo en movimiento ->
// entero otra vez. Cielo de altura sobre un mar de nubes; presentador piloto
// chibi en plataforma flotante en primer plano (abajo a la izquierda) SIEMPRE
// visible: su grupo se recoloca cada fotograma respecto a la cámara.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfe0f4, 85, 320);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.5); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#17457e', medio: '#3f8ad9', abajo: '#bfe0f4', nubes: 26, semilla: 71 });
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
function bolaBasica(padre, r, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 10),
    new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, fog: false }));
  m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// etiqueta con cartel FND + línea guía fina hasta la pieza protagonista
function etiqueta(padre, texto, x, y, z, ancho = 6.5, alto = 1.5) {
  const c = FND.prop('cartel', { texto, ancho, alto, h: 0.7, semilla: 40 + texto.length * 3 });
  c.position.set(x, y, z); padre.add(c); return c;
}
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const L = Math.hypot(dx, dy, dz) || 0.001;
  const m = cil(padre, 0.05, 0.05, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L));
  return m;
}
const wrapX = (x, r) => ((x + r) % (2 * r) + 2 * r) % (2 * r) - r;
// ---------- entorno: cielo de altura + MAR de nubes + sol + aire ----------
const entorno = new THREE.Group(); scene.add(entorno);
const nubesMov = []; // grupos de nubes que derivan en x y se reciclan (vuelo)
function racimoNube(padre, x, y, z, s, vel, gris = false) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s);
  const c1 = gris ? 0xdfe9f2 : 0xffffff, c2 = gris ? 0xcfdce8 : 0xf2f7fb;
  bola(g, 1.6, c1, 0, 0, 0).scale.y = 0.55;
  bola(g, 1.15, c2, -1.5, -0.15, 0.2).scale.y = 0.55;
  bola(g, 1.25, c1, 1.55, -0.1, -0.2).scale.y = 0.55;
  bola(g, 0.95, c2, 0.4, 0.45, 0.3).scale.y = 0.6;
  g.userData.bx = x; g.userData.vel = vel;
  padre.add(g); nubesMov.push(g); return g;
}
{
  // mar de nubes: suelo blanco texturizado muy por debajo del avión
  FND.suelo(scene, { color: 0xf4f7fa, manchas: ['#d7e2ec', '#e8eef4', '#c9d6e2'], radio: 110, x: 0, z: -25, y: -6, rep: 12, semilla: 71 });
  // sol con halo (arriba a la derecha)
  bola(entorno, 3.6, 0xffd23f, 27, 23, -58);
  const halo = bola(entorno, 5.8, 0xffe98a, 27, 23, -59); halo.material.transparent = true; halo.material.opacity = 0.35;
  // decenas de nubes a varias profundidades: mar (abajo), medias y altas
  const rngN = rngSemilla(77);
  for (let i = 0; i < 22; i++) // mar de nubes: racimos sobre el suelo
    racimoNube(entorno, entre(rngN, -52, 52), entre(rngN, -5.4, -3.2), entre(rngN, -58, -4), entre(rngN, 1.5, 3.4), entre(rngN, 1.6, 3.2), i % 3 === 0);
  for (let i = 0; i < 12; i++) // nubes medias a la altura del avión (lejos: no tapan las viñetas)
    racimoNube(entorno, entre(rngN, -50, 50), entre(rngN, 2, 15), entre(rngN, -66, -44), entre(rngN, 0.9, 1.9), entre(rngN, 2.2, 3.8));
  for (let i = 0; i < 10; i++) // nubes altas
    racimoNube(entorno, entre(rngN, -50, 50), entre(rngN, 17, 27), entre(rngN, -70, -40), entre(rngN, 1.1, 2.4), entre(rngN, 1.8, 3.0));
  for (let i = 0; i < 6; i++) // nubes cercanas en los bordes altos (enmarcan sin tapar el centro)
    racimoNube(entorno, (i % 2 ? 1 : -1) * entre(rngN, 17, 24), entre(rngN, 12, 20), entre(rngN, -12, -4), entre(rngN, 0.8, 1.4), entre(rngN, 2.6, 4.2));
  // avioncito lejano de escolta (silueta simple que cruza despacio)
  const lejos = new THREE.Group(); lejos.position.set(-34, 21, -72); lejos.scale.setScalar(0.5); entorno.add(lejos);
  const fusL = cil(lejos, 1.1, 1.4, 10, 0x5a87b8, 0, 0, 0, 10); fusL.rotation.z = Math.PI / 2;
  caja(lejos, 2.4, 0.2, 9, 0x5a87b8, -0.5, -0.4, 0);
  caja(lejos, 1.8, 2.4, 0.2, 0x3d6a9e, -4.8, 1.4, 0);
  entorno.userData.lejos = lejos;
  // pájaros lejanos (siluetas en V)
  entorno.userData.pajaros = [];
  for (const [bx, by, bz, s] of [[-18, 19, -46, 1.3], [14, 24, -52, 1.1], [-6, 26, -58, 1.5], [22, 15, -44, 1.0]]) {
    const p = new THREE.Group(); p.position.set(bx, by, bz); p.scale.setScalar(s);
    const a1 = caja(p, 1.3, 0.08, 0.3, 0x2e3d4d, -0.55, 0, 0); a1.rotation.z = 0.5;
    const a2 = caja(p, 1.3, 0.08, 0.3, 0x2e3d4d, 0.55, 0, 0); a2.rotation.z = -0.5;
    bola(p, 0.16, 0x2e3d4d, 0, 0, 0);
    entorno.add(p); entorno.userData.pajaros.push(p);
  }
  FND.particulas(scene, { n: 85, color: 0xffffff, size: 0.42, centro: [0, 10, -20], dims: [52, 24, 38], vel: 0.5, opacidad: 0.5, semilla: 73 });
  FND.particulas(scene, { n: 40, color: 0xbfe0f4, size: 0.7, centro: [0, 6, -12], dims: [44, 16, 20], vel: 0.8, opacidad: 0.35, semilla: 74 });
}
// ---------- el 747 (grupo hero) ----------
const hero = new THREE.Group(); hero.position.set(0, 10, -24); hero.scale.setScalar(1.15); scene.add(hero);
const estelas = [];
{
  const fus = cil(hero, 1.25, 1.58, 13, 0xf4f7fa, 0, 0, 0, 20); fus.rotation.z = Math.PI / 2;
  const morro = bola(hero, 1.58, 0xf4f7fa, 6.4, 0.05, 0); morro.scale.set(1.35, 1, 1);
  const joroba = bola(hero, 1.25, 0xf4f7fa, 4.6, 1.05, 0); joroba.scale.set(1.7, 0.75, 0.95);
  const colaCono = cil(hero, 0.55, 1.3, 3.2, 0xe8eef4, -7.6, 0.35, 0, 14); colaCono.rotation.z = Math.PI / 2 - 0.18;
  for (const s of [1, -1]) { // franja azul + ventanillas en AMBOS lados
    caja(hero, 10.6, 0.52, 0.1, 0x2c4a73, 0.2, -0.28, s * 1.56);
    caja(hero, 9.2, 0.4, 0.1, 0x22303e, 0.7, 0.42, s * 1.57);
    caja(hero, 3.4, 0.34, 0.1, 0x7ec3ee, 4.6, 0.95, s * 1.18); // cristal de cabina (en la joroba)
  }
  caja(hero, 11.6, 0.16, 2.6, 0x2c4a73, 0, -1.28, 0); // panza azul
  for (const s of [1, -1]) { // alas barridas hacia atrás + winglets
    const ala = caja(hero, 3.6, 0.22, 7.6, 0xdfe7ee, -0.6, -0.75, s * 4.6); ala.rotation.y = s * -0.38;
    const tip = caja(hero, 1.1, 0.85, 0.16, 0x2c4a73, -2.6, -0.35, s * 8.15); tip.rotation.y = s * -0.38;
  }
  for (const [ex, ez] of [[1.1, 2.6], [0.2, 5.1], [1.1, -2.6], [0.2, -5.1]]) { // 4 motores
    const mot = cil(hero, 0.58, 0.58, 1.7, 0x9fb2c4, ex, -1.55, ez, 12); mot.rotation.z = Math.PI / 2;
    cil(hero, 0.42, 0.42, 0.15, 0x22303e, ex + 0.88, -1.55, ez, 10).rotation.z = Math.PI / 2;
    const est = caja(hero, 8.5, 0.16, 0.55, 0xffffff, ex - 5.6, -1.45, ez); // estela de vapor
    est.material.transparent = true; est.material.opacity = 0.4; estelas.push(est);
  }
  const fin = caja(hero, 2.4, 3.4, 0.26, 0x2c4a73, -6.4, 2.7, 0); fin.rotation.z = -0.28; // cola vertical
  caja(hero, 1.1, 0.8, 0.3, 0xf4f7fa, -7.15, 4.15, 0).rotation.z = -0.28;
  caja(hero, 1.9, 0.2, 5.6, 0xdfe7ee, -7.3, 0.75, 0); // estabilizador horizontal
  bola(hero, 0.3, 0xd2483d, -8.6, 0.75, 0); // luz de cola
  // --- compuerta de repostaje bajo el morro (la pieza protagonista del beat 2) ---
  const comp = new THREE.Group(); comp.position.set(5.6, -1.5, 0.62); hero.add(comp);
  caja(comp, 2.3, 0.22, 1.7, 0x37424e, 0, 0, 0); // marco oscuro
  const luzComp = caja(comp, 1.7, 0.14, 1.15, 0xffc46b, 0, -0.1, 0); // interior luminoso
  luzComp.material = new THREE.MeshBasicMaterial({ color: 0xffc46b, fog: false });
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(0.85, 0.09, 8, 22), TOON(0xf2c53d));
  anillo.rotation.x = Math.PI / 2; anillo.position.y = -0.12; comp.add(anillo);
  hero.userData.comp = comp; hero.userData.luzComp = luzComp; hero.userData.anillo = anillo;
  // panel del fuselaje que se desliza y se vuelve semitransparente (beat 2)
  const panel = caja(hero, 2.5, 0.14, 1.85, 0xe8eef4, 5.6, -1.62, 0.62);
  panel.material.transparent = true;
  hero.userData.panel = panel;
}
// ---------- presentador piloto (SIEMPRE visible, primer plano abajo-izquierda) ----------
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#2c4a73', ropa: '#2c4a73', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'feliz', 'preocupada', 'normal', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const persGrupo = new THREE.Group(); scene.add(persGrupo);
{
  caja(persGrupo, 3.2, 0.5, 2.4, 0x37424e, 0, -0.28, 0); // plataforma
  caja(persGrupo, 3.2, 0.14, 2.4, 0xf2c53d, 0, 0.02, 0); // borde amarillo
  caja(persGrupo, 0.5, 0.7, 0.5, 0x5a6a7a, -1.05, -0.85, 0.6); // pata / flotador
  caja(persGrupo, 0.5, 0.7, 0.5, 0x5a6a7a, 1.05, -0.85, -0.6);
  bolaBasica(persGrupo, 0.16, 0xff5a4d, -1.55, 0.18, 1.0); // lucecita de la plataforma
}
const pers = persona(persGrupo, TEX_P[0][0], -0.2, 0.05, 0.3, 0.92);
FND.sombra(persGrupo, { x: -0.2, z: 0.3, r: 1.5, op: 0.35, y: 0.06 });
// ---------- grupos por beat: cada uno ilustra SU frase ----------
const beatGrupos = [];
// b1 · avión entero + cartel + flecha circular de "nunca baja" + gota de combustible
{
  const g = new THREE.Group(); scene.add(g);
  etiqueta(g, '¿NUNCA ATERRIZA?', -2, 17.2, -23, 7.5);
  guia(g, -2, 17.0, -23, -0.5, 12.6, -24);
  // arco de guiones naranjas SOBRE el avión: la ruta que nunca baja a tierra
  for (let i = 0; i < 7; i++) {
    const a = Math.PI * (0.15 + i * 0.115);
    bola(g, 0.3, 0xf2a03d, Math.cos(a) * 10.2, 10 + Math.sin(a) * 10.2, -21.5);
  }
  const punta = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.4, 10), TOON(0xf2a03d));
  punta.position.set(10.6, 12.8, -21.5); punta.rotation.z = -2.2; g.add(punta);
  bola(g, 0.75, 0xffb340, 11.5, 15.5, -20); // gota de combustible
  const gotaP = new THREE.Mesh(new THREE.ConeGeometry(0.55, 1.1, 10), TOON(0xffb340));
  gotaP.position.set(11.5, 16.5, -20); g.add(gotaP);
  bola(g, 0.6, 0x7ec3ee, -11.5, 5.5, -19); // gotita de agua/comida a bordo
  bola(g, 1.5, 0xffd23f, -14.5, 19.5, -34); // sol lejano
  beatGrupos.push(g);
}
// b2 · acercamiento al morro: anillo pulsante sobre la compuerta + cartel + flechas
{
  const g = new THREE.Group(); scene.add(g);
  etiqueta(g, 'REPOSTAJE EN VUELO', 5.5, 14.2, -22, 9);
  guia(g, 6.2, 14.0, -22.5, 6.5, 9.2, -23.2);
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(1.7, 0.1, 8, 26), TOON(0xf2c53d));
  anillo.position.set(6.44, 8.28, -23.3); g.add(anillo);
  g.userData.anillo = anillo;
  for (let i = 0; i < 3; i++) { // flechitas que señalan la boca metálica
    const f = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.8, 8), TOON(0xd2483d));
    f.position.set(4.6 + i * 1.8, 10.6, -22.6); f.rotation.x = Math.PI; g.add(f);
  }
  bolaBasica(g, 0.35, 0xffc46b, 6.44, 8.28, -22.6); // brillo de la compuerta abierta
  beatGrupos.push(g);
}
// b3 · cisterna arriba-atrás + pértiga extensible + esferas de combustible
let boom, boomDir, boomOrigen, boomL = 12.4, esferasComb = [], cisterna;
const REC = new THREE.Vector3(6.44, 8.33, -23.31); // compuerta en el mundo
{
  const g = new THREE.Group(); scene.add(g);
  cisterna = new THREE.Group(); cisterna.position.set(-2, 17.2, -29.5); cisterna.scale.setScalar(0.88); g.add(cisterna);
  const fus = cil(cisterna, 1.05, 1.35, 11, 0x9aa7b4, 0, 0, 0, 16); fus.rotation.z = Math.PI / 2;
  const morro = bola(cisterna, 1.35, 0x9aa7b4, 5.4, 0.05, 0); morro.scale.set(1.3, 1, 1);
  caja(cisterna, 8.6, 0.38, 0.09, 0x5a6a7a, 0.5, 0.4, 1.32);
  caja(cisterna, 8.6, 0.38, 0.09, 0x5a6a7a, 0.5, 0.4, -1.32);
  for (const s of [1, -1]) {
    const ala = caja(cisterna, 3.0, 0.2, 6.4, 0x8794a2, -0.4, -0.6, s * 3.9); ala.rotation.y = s * -0.36;
    const mot = cil(cisterna, 0.5, 0.5, 1.5, 0x6b7a89, 0.6, -1.3, s * 2.6, 10); mot.rotation.z = Math.PI / 2;
  }
  const fin = caja(cisterna, 2.0, 2.8, 0.22, 0x5a6a7a, -5.4, 2.2, 0); fin.rotation.z = -0.28;
  caja(cisterna, 1.6, 0.18, 4.6, 0x8794a2, -6.1, 0.6, 0);
  bola(cisterna, 0.55, 0xffb340, 0, -1.5, 0); // panza del depósito
  boomOrigen = new THREE.Vector3(-2, 15.55, -29.5);
  boomDir = REC.clone().sub(boomOrigen); boomL = boomDir.length(); boomDir.normalize();
  boom = cil(g, 0.14, 0.2, 1, 0xf2c53d, 0, -50, 0, 8); // se escala/orienta en posar
  boom.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), boomDir);
  const puntaB = bola(g, 0.34, 0xd2483d, 0, -50, 0); g.userData.puntaB = puntaB;
  for (let i = 0; i < 5; i++) { const e = bolaBasica(g, 0.3, 0xffb340, 0, -50, 0); esferasComb.push(e); }
  etiqueta(g, '900 KM/H', -8.5, 21.5, -31, 5.5);
  guia(g, -8.5, 21.3, -31, -4.5, 18.6, -30);
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.09, 8, 22), TOON(0xf2c53d));
  anillo.position.copy(REC); g.add(anillo); g.userData.anillo = anillo;
  beatGrupos.push(g);
}
// b4 · interior: tanque vertical transparente que se llena + medidor + tuberías
let tanqueComb, aguja, gotasTanque = [];
{
  const g = new THREE.Group(); scene.add(g);
  caja(g, 12, 0.6, 8, 0x5a6a7a, 0, 0.3, -16); // plataforma
  caja(g, 12, 0.25, 8, 0xf2c53d, 0, 0.68, -16);
  caja(g, 12, 6, 0.4, 0x46586a, 0, 3.4, -19.6); // pared trasera (sección del ala)
  for (let i = 0; i < 5; i++) caja(g, 0.35, 5.2, 0.5, 0x5a6a7a, -5 + i * 2.5, 3.2, -19.3); // costillas
  for (let i = 0; i < 6; i++) bola(g, 0.14, 0x9fb2c4, -5 + i * 2.2, 5.9, -19.3); // remaches
  const tanque = cil(g, 2.15, 2.15, 4.8, 0xbfe3f2, -2.4, 3.1, -16, 20);
  tanque.material.transparent = true; tanque.material.opacity = 0.45;
  cil(g, 2.3, 2.3, 0.3, 0x5a6a7a, -2.4, 5.6, -16, 20); // tapa
  cil(g, 2.3, 2.3, 0.3, 0x5a6a7a, -2.4, 0.75, -16, 20); // base
  for (const ry of [1.05, 5.15]) { // aros metálicos del tanque
    const aroT = new THREE.Mesh(new THREE.TorusGeometry(2.18, 0.08, 6, 24), TOON(0x5a6a7a));
    aroT.rotation.x = Math.PI / 2; aroT.position.set(-2.4, ry, -16); g.add(aroT);
  }
  const brilloT = caja(g, 0.45, 4.3, 0.05, 0xffffff, -3.15, 3.1, -13.82); // brillo del cristal
  brilloT.material.transparent = true; brilloT.material.opacity = 0.35;
  tanqueComb = caja(g, 2.6, 1, 2.6, 0xffb340, -2.4, 1.2, -16); // nivel: se escala en posar
  cil(g, 0.22, 0.22, 2.6, 0x9fb2c4, -2.4, 7.2, -16, 10); // tubo de entrada
  const codo = cil(g, 0.22, 0.22, 3.4, 0x9fb2c4, -0.9, 8.4, -16, 10); codo.rotation.z = Math.PI / 2;
  for (let i = 0; i < 3; i++) { const d = bolaBasica(g, 0.26, 0xffb340, -2.4, 8, -16); gotasTanque.push(d); }
  // medidor lateral con marcas y aguja
  caja(g, 1.7, 4.6, 0.35, 0x22303e, 3.4, 3.1, -15.6);
  caja(g, 1.35, 4.25, 0.1, 0xf7f1de, 3.4, 3.1, -15.38);
  for (let i = 0; i < 5; i++) caja(g, 0.55 - (i % 2) * 0.2, 0.09, 0.06, 0x22303e, 3.05, 1.35 + i * 0.9, -15.3);
  bola(g, 0.16, 0xd2483d, 3.4, 3.1, -15.28);
  aguja = caja(g, 0.09, 1.5, 0.06, 0xd2483d, 3.4, 3.1, -15.26); aguja.geometry.translate(0, 0.65, 0);
  const barril = FND.prop('caja', { t: 1.5, semilla: 15 }); barril.position.set(5.6, 0.6, -17.5); g.add(barril);
  const cuboP = FND.prop('cubo', { semilla: 16 }); cuboP.position.set(-5.4, 0.6, -14.6); g.add(cuboP);
  etiqueta(g, 'MILES DE LITROS POR MINUTO', 0.8, 9.6, -17, 11.5, 1.05);
  guia(g, -0.5, 9.4, -17, -2.2, 5.9, -16.2);
  beatGrupos.push(g);
}
// b5 · cúpula EMP transparente + rayos que rebotan + circuitos vivos
let rayosMats = [], puntosCirc = [];
{
  const g = new THREE.Group(); scene.add(g);
  const cupula = bola(g, 10.8, 0x7ec3ee, 0, 10, -24);
  cupula.material.transparent = true; cupula.material.opacity = 0.15; cupula.material.side = THREE.DoubleSide;
  g.userData.cupula = cupula;
  for (const [rr2, rx] of [[11.1, 1.2], [10.9, 0.4]]) {
    const aro = new THREE.Mesh(new THREE.TorusGeometry(rr2, 0.07, 6, 48), new THREE.MeshBasicMaterial({ color: 0x9fd4e8, transparent: true, opacity: 0.5, fog: false }));
    aro.position.set(0, 10, -24); aro.rotation.x = rx; g.add(aro);
  }
  const rayoPos = [[8.5, 16.5, -19], [-9, 15.5, -20], [2, 20.5, -27], [-4, 3.5, -18]];
  rayoPos.forEach(([rx, ry, rz], ri) => {
    const rg = new THREE.Group(); rg.position.set(rx, ry, rz); rg.rotation.z = ri * 0.7; rg.scale.setScalar(1.35); g.add(rg);
    let px = 0, py = 0;
    for (let i = 0; i < 4; i++) {
      const seg = new THREE.Mesh(new THREE.BoxGeometry(0.28, 1.6, 0.28),
        new THREE.MeshBasicMaterial({ color: 0xffe14d, transparent: true, opacity: 0.9, fog: false }));
      seg.position.set(px, py, 0); seg.rotation.z = (i % 2 ? -0.6 : 0.6);
      rg.add(seg); rayosMats.push(seg.material);
      px += (i % 2 ? 0.45 : -0.45); py -= 1.35;
    }
  });
  // panel de circuitos que SIGUEN brillando bajo el avión
  caja(g, 5, 2.8, 0.3, 0x14301c, 2, 4.6, -18.6);
  for (let i = 0; i < 4; i++) caja(g, 4.2, 0.09, 0.06, 0x3fe07a, 2, 3.7 + i * 0.6, -18.4);
  for (let i = 0; i < 3; i++) caja(g, 0.09, 2.2, 0.06, 0x3fe07a, 0.6 + i * 1.4, 4.6, -18.4);
  for (const [dx, dy] of [[0.6, 3.7], [2.0, 4.3], [3.4, 4.9], [4.0, 3.7], [1.3, 5.5]]) {
    const p = bolaBasica(g, 0.17, 0x3fe07a, dx, dy, -18.35); puntosCirc.push(p);
  }
  etiqueta(g, 'BLINDAJE EMP', -5, 17.8, -22, 6.5);
  guia(g, -5, 17.6, -22, -1, 12.5, -23.5);
  beatGrupos.push(g);
}
// b6 · centro de mando: plataforma interior con mesas, teléfonos, radio y satélite
let arcosRadio = [], luzSat;
{
  const g = new THREE.Group(); scene.add(g);
  caja(g, 13, 0.6, 9, 0x4a5a6a, 1, 0.3, -15); // suelo de la sala
  caja(g, 13, 0.22, 9, 0x2c4a73, 1, 0.68, -15);
  caja(g, 13, 7, 0.4, 0x2e3d4d, 1, 3.8, -19.4); // pared
  caja(g, 5.6, 3.2, 0.15, 0x9fd4e8, 0.5, 4.4, -19.15); // pantalla-mapa
  for (const [dx, dy] of [[-1.6, 4.9], [-0.4, 3.9], [1.2, 5.0], [2.2, 4.1], [0.4, 4.5]])
    bolaBasica(g, 0.13, 0xd2483d, dx, dy, -19.05);
  caja(g, 0.4, 7, 9, 0x37424e, -5.6, 3.8, -15); // pared lateral lejana
  const mesa1 = FND.prop('mesa', { semilla: 21 }); mesa1.position.set(-2.2, 0.75, -13.8); g.add(mesa1);
  const mesa2 = FND.prop('mesa', { semilla: 22 }); mesa2.position.set(4.2, 0.75, -14.6); mesa2.rotation.y = 0.4; g.add(mesa2);
  for (const [sx, sz, ry] of [[-3.6, -12.4, 2.6], [-0.8, -12.2, 2.9], [3.2, -13.2, 2.4]]) {
    const s = FND.prop('silla', { semilla: 23 }); s.position.set(sx, 0.75, sz); s.rotation.y = ry; g.add(s);
  }
  for (const [tx, ty, tz] of [[-3.0, 2.35, -13.8], [-1.4, 2.35, -13.6], [4.4, 2.35, -14.6], [5.4, 2.35, -14.2]]) {
    caja(g, 0.55, 0.28, 0.75, 0x22303e, tx, ty, tz); // teléfonos
    cil(g, 0.03, 0.03, 0.85, 0x9fb2c4, tx + 0.2, ty + 0.5, tz, 6);
    bolaBasica(g, 0.07, 0xff5a4d, tx + 0.2, ty + 0.95, tz);
  }
  caja(g, 1.1, 0.75, 0.12, 0x7ec3ee, -2.2, 2.75, -13.4); // monitor
  caja(g, 1.1, 0.75, 0.12, 0x7ec3ee, 4.0, 2.75, -14.3);
  // operador chibi con papel (segundo personaje, solo en este beat)
  const CFG_OP = { piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'corto', ropa: '#37424e', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'papel', prop: 'papel' };
  const TEX_OP = texAnim({ ...CFG_OP, cara: 'normal' });
  const op = persona(g, TEX_OP[0], 1.2, 0.75, -12.6, 0.8);
  g.userData.op = op; g.userData.texOp = TEX_OP;
  // globo terráqueo sobre su pie
  bola(g, 1.05, 0x3d7bd9, -4.6, 2.6, -17.6);
  bola(g, 0.5, 0x57b84a, -4.9, 2.9, -16.75).scale.set(1, 0.8, 0.45);
  bola(g, 0.4, 0x57b84a, -4.2, 2.3, -16.8).scale.set(1, 0.8, 0.45);
  cil(g, 0.09, 0.13, 1.3, 0x37424e, -4.6, 1.15, -17.6, 8);
  // antena + arcos de radio que se expanden en bucle
  cil(g, 0.07, 0.1, 3.2, 0x9fb2c4, 6.2, 8.6, -18.6, 8);
  bolaBasica(g, 0.16, 0xff5a4d, 6.2, 10.3, -18.6);
  for (let i = 0; i < 3; i++) {
    const arco = new THREE.Mesh(new THREE.TorusGeometry(1, 0.06, 6, 26, Math.PI * 0.95),
      new THREE.MeshBasicMaterial({ color: 0x7ec3ee, transparent: true, opacity: 0.7, fog: false, side: THREE.DoubleSide }));
    arco.position.set(6.2, 10.3, -18.6); arco.rotation.z = -0.45; g.add(arco); arcosRadio.push(arco);
  }
  // satélite pequeño arriba
  const sat = new THREE.Group(); sat.position.set(9.5, 14.5, -24); g.add(sat);
  bola(sat, 0.7, 0x9fb2c4, 0, 0, 0);
  caja(sat, 2.6, 1.1, 0.1, 0x2c4a73, -2.1, 0, 0); caja(sat, 2.6, 1.1, 0.1, 0x2c4a73, 2.1, 0, 0);
  luzSat = bolaBasica(sat, 0.18, 0xff5a4d, 0, 0.85, 0);
  g.userData.sat = sat;
  etiqueta(g, 'MANDO GLOBAL', 0.5, 9.8, -16.5, 6.5);
  guia(g, 2.5, 9.6, -17, 5.6, 9.9, -18.4);
  beatGrupos.push(g);
}
// b7 · defensa trasera: abanico de bengalas + misil que se desvía
let bengalas = [], misil, humoMisil = [];
{
  const g = new THREE.Group(); scene.add(g);
  const rngB = rngSemilla(91);
  for (let i = 0; i < 16; i++) {
    const f = bolaBasica(g, 0.3, 0xffa030, -8, 9.5, -24);
    f.userData.vel = new THREE.Vector3(entre(rngB, -1.6, -0.5), entre(rngB, -0.9, 0.5), entre(rngB, -0.8, 0.8));
    f.userData.fase = i * 0.09; bengalas.push(f);
    const f2 = bolaBasica(g, 0.2, 0xffe14d, -8, 9.5, -24);
    f2.userData.vel = f.userData.vel.clone().multiplyScalar(0.8); f2.userData.fase = i * 0.09 + 0.045;
    bengalas.push(f2);
  }
  misil = new THREE.Group(); g.add(misil);
  const cuerpo = cil(misil, 0.32, 0.38, 2.8, 0xb9c2cc, 0, 0, 0, 10); cuerpo.rotation.z = Math.PI / 2;
  const punta = new THREE.Mesh(new THREE.ConeGeometry(0.32, 1.0, 10), TOON(0xd2483d));
  punta.rotation.z = -Math.PI / 2; punta.position.set(1.9, 0, 0); misil.add(punta);
  caja(misil, 0.9, 0.14, 0.9, 0x5a6a7a, -1.5, 0, 0);
  bolaBasica(misil, 0.3, 0xffa030, -1.7, 0, 0);
  for (let i = 0; i < 6; i++) { const h = bolaBasica(g, 0.4, 0xffffff, -30, 4, -30, 0.55); humoMisil.push(h); }
  etiqueta(g, 'CONTRAMEDIDAS', -7, 16.8, -22, 7.5);
  guia(g, -7, 16.6, -22, -8.2, 11.2, -23.6);
  beatGrupos.push(g);
}
// b8 · zoom-out: avión entero + viñetas flotantes quirófano / cocina + cartel final
{
  const g = new THREE.Group(); scene.add(g);
  // viñeta izquierda: quirófano (subgrupo centrado en x=-9.8, coordenadas locales)
  const vinQ = new THREE.Group(); vinQ.position.set(-10.2, 3.2, 4); vinQ.scale.setScalar(1.12); g.add(vinQ);
  caja(vinQ, 6.4, 0.45, 4, 0x5a6a7a, 0, 9.9, -30);
  caja(vinQ, 6.4, 5, 0.3, 0xeef6f8, 0, 12.6, -31.8);
  caja(vinQ, 4.2, 0.5, 1.7, 0xffffff, 0, 11.15, -30); // camilla
  for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) caja(vinQ, 0.14, 0.85, 0.14, 0x9fb2c4, lx * 1.8, 10.5, -30 + lz * 0.6);
  caja(vinQ, 2.2, 0.3, 1.2, 0x9fd4e8, 0, 11.55, -30); // paciente / sábana
  caja(vinQ, 0.45, 1.5, 0.14, 0xd2483d, 0, 14.3, -31.6); // cruz roja
  caja(vinQ, 1.5, 0.45, 0.14, 0xd2483d, 0, 14.3, -31.6);
  bolaBasica(vinQ, 0.5, 0xfff2b0, 0, 15.6, -30.4); // lámpara
  etiqueta(vinQ, 'QUIRÓFANO', 0, 16.6, -30.5, 5.5);
  // viñeta derecha: cocina para 100 (subgrupo centrado en x=+9.8)
  const vinC = new THREE.Group(); vinC.position.set(9.2, 1.6, 4); vinC.scale.setScalar(1.12); g.add(vinC);
  caja(vinC, 6.4, 0.45, 4, 0x5a6a7a, 0, 9.9, -30);
  caja(vinC, 6.4, 5, 0.3, 0xf7e8c8, 0, 12.6, -31.8);
  const mesaC = FND.prop('mesa', { semilla: 31 }); mesaC.position.set(-0.6, 10.1, -29.8); mesaC.scale.setScalar(1.25); vinC.add(mesaC);
  for (let i = 0; i < 3; i++) { const plato = bola(vinC, 0.5, 0xffffff, -1.8 + i * 1.2, 12.15, -29.8); plato.scale.y = 0.3; }
  const tapa1 = bola(vinC, 0.55, 0xb9c2cc, -0.6, 12.3, -29.8); tapa1.scale.y = 0.55; // campana de servir
  const CFG_CH = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorroPanadero', ropa: '#efe9dc', acento: '#b5502f', camisa: '#f7f1de', brazos: 'bandeja', prop: 'bandeja' };
  const TEX_CH = texAnim({ ...CFG_CH, cara: 'feliz' });
  const chef = persona(vinC, TEX_CH[0], 2.2, 10.1, -29.6, 0.72);
  g.userData.chef = chef; g.userData.texCh = TEX_CH;
  etiqueta(vinC, 'COCINA PARA 100', 0, 16.6, -30.5, 6.6, 1.05);
  // cartel final bajo el avión
  etiqueta(g, 'EL LÍMITE: LA TRIPULACIÓN', 0, 1.8, -25, 10.5);
  guia(g, 0, 3.6, -25, 0, 7.6, -24.5);
  bola(g, 1.6, 0xffd23f, 15, 19, -36); // sol de despedida
  beatGrupos.push(g);
}
// ---- cámara: 8 planos, uno por frase ----
const PLANOS = [
  { p0: [16, 13.5, 6], p1: [13.5, 12, 2], l0: [0, 10, -24], l1: [0, 10, -24] },
  { p0: [14.5, 8.5, -5], p1: [12.5, 8.2, -9], l0: [6.5, 8.7, -23.4], l1: [6.5, 8.7, -23.4] },
  { p0: [19, 16, 10], p1: [16.5, 14.5, 6], l0: [1, 12, -27], l1: [1, 12, -27] },
  { p0: [12, 8.5, 9], p1: [10.5, 7.5, 6], l0: [0, 4.2, -16], l1: [0, 4.2, -16] },
  { p0: [-16.5, 13.5, 3], p1: [-14, 12, -1], l0: [0, 10, -24], l1: [0, 10, -24] },
  { p0: [9.5, 6.5, 4.5], p1: [8, 5.5, 1.5], l0: [1, 3.8, -15.5], l1: [1, 3.8, -15.5] },
  { p0: [-19.5, 12.5, 5], p1: [-16.5, 11.5, 1], l0: [-3, 10, -24], l1: [-3, 10, -24] },
  { p0: [24, 17, 14], p1: [21, 15.5, 10], l0: [0, 10.5, -27], l1: [0, 10.5, -27] },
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
const MISIL_A = new THREE.Vector3(-24, 4.5, -31), MISIL_B = new THREE.Vector3(-11.5, 9.8, -25);
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = (i === b); });
  // vuelo: balanceo y cabeceo suaves del 747 + deriva de nubes (recicladas)
  hero.position.y = 10 + Math.sin(t * 0.8) * 0.35;
  hero.rotation.z = Math.sin(t * 0.6) * 0.022;
  hero.rotation.x = Math.sin(t * 0.5 + 1) * 0.015;
  for (const n of nubesMov) n.position.x = wrapX(n.userData.bx + t * n.userData.vel, 58);
  entorno.userData.lejos.position.x = wrapX(-34 + t * 1.1, 60);
  entorno.userData.pajaros.forEach((p, i) => { p.position.y += Math.sin(t * 6 + i * 2) * 0.004; p.rotation.y = Math.sin(t * 0.4 + i) * 0.2; });
  estelas.forEach((e, i) => { e.material.opacity = 0.32 + Math.sin(t * 3 + i * 1.7) * 0.1; });
  // beat 2: el panel del morro se desliza, se vuelve semitransparente y la compuerta pulsa
  const panel = hero.userData.panel, comp = hero.userData.comp;
  if (b === 1) {
    panel.position.y = -1.62 - kBeat * 0.95; panel.position.x = 5.6 - kBeat * 0.5;
    panel.rotation.x = kBeat * 0.65; panel.material.opacity = 1 - kBeat * 0.5;
    comp.visible = true;
  } else {
    panel.position.set(5.6, -1.62, 0.62); panel.rotation.x = 0; panel.material.opacity = 1;
    comp.visible = b >= 1;
  }
  const pulso = (b === 1 || b === 2) ? 1 + Math.sin(t * 6) * 0.06 : 1;
  hero.userData.anillo.scale.setScalar(pulso);
  hero.userData.luzComp.material.color.setHex((b === 1 || b === 2) ? 0xffc46b : 0x8a6a34);
  if (beatGrupos[1].userData.anillo) beatGrupos[1].userData.anillo.scale.setScalar(1 + Math.sin(t * 5) * 0.1);
  // beat 3: la pértiga se extiende hasta la compuerta y el combustible la recorre
  if (b === 2 && boom) {
    cisterna.position.y = 17.2 + Math.sin(t * 0.8 + 1.3) * 0.3;
    cisterna.rotation.z = Math.sin(t * 0.6 + 1.3) * 0.025;
    const L = boomL * Math.max(0.001, kBeat);
    boom.scale.y = L;
    boom.position.copy(boomOrigen).addScaledVector(boomDir, L / 2);
    beatGrupos[2].userData.puntaB.position.copy(boomOrigen).addScaledVector(boomDir, L);
    esferasComb.forEach((e, i) => {
      const f = (t * 0.5 + i * 0.2) % 1;
      e.visible = kBeat > 0.92;
      e.position.copy(boomOrigen).addScaledVector(boomDir, f * boomL);
    });
    beatGrupos[2].userData.anillo.scale.setScalar(1 + Math.sin(t * 6) * 0.08);
  }
  // beat 4: el tanque se llena y la aguja del medidor sube
  if (b === 3 && tanqueComb) {
    const fillH = 0.25 + kBeat * 3.9;
    tanqueComb.scale.y = fillH; tanqueComb.position.y = 0.85 + fillH / 2;
    aguja.rotation.z = 0.95 - kBeat * 1.9;
    gotasTanque.forEach((d, i) => {
      const f = (t * 0.75 + i / 3) % 1;
      d.position.y = 8.3 - f * 2.4; d.material.opacity = 1 - f * 0.4;
    });
  }
  // beat 5: rayos que rebotan en la cúpula y se desvanecen; circuitos vivos
  if (b === 4) {
    rayosMats.forEach((m, i) => { m.opacity = 0.25 + clamp01(Math.sin(t * 3 + i * 1.9)) * 0.7; });
    puntosCirc.forEach((p, i) => { const s = 1 + Math.sin(t * 5 + i * 1.4) * 0.3; p.scale.setScalar(s); });
    beatGrupos[4].userData.cupula.material.opacity = 0.13 + Math.sin(t * 2.2) * 0.03;
  }
  // beat 6: arcos de radio en bucle + satélite que parpadea + operador animado
  if (b === 5) {
    arcosRadio.forEach((a, i) => {
      const f = (t * 0.55 + i / 3) % 1;
      a.scale.setScalar(0.7 + f * 3.2); a.material.opacity = 0.75 * (1 - f);
    });
    luzSat.material.opacity = (Math.sin(t * 4) > 0 ? 1 : 0.25);
    const op = beatGrupos[5].userData.op, texOp = beatGrupos[5].userData.texOp;
    const fases = texOp; const f = Math.floor(t * 2.4) % fases.length;
    if (op.material.map !== fases[f]) op.material.map = fases[f];
    op.position.y = 0.75 + PIE * 0.8 + Math.sin(t * 2.4) * 0.04;
    beatGrupos[5].userData.sat.rotation.y = t * 0.4;
  }
  // beat 7: abanico de bengalas + misil que se acerca y se desvía
  if (b === 6 && misil) {
    bengalas.forEach((f) => {
      const fr = (t * 0.55 + f.userData.fase) % 1;
      f.position.set(-8.4, 9.6, -24).addScaledVector(f.userData.vel, fr * 10);
      f.scale.setScalar(0.4 + (1 - fr) * 0.9); f.material.opacity = 1 - fr * 0.85;
    });
    if (kBeat < 0.45) {
      misil.position.lerpVectors(MISIL_A, MISIL_B, suave(kBeat / 0.45));
      misil.rotation.z = 0.35; misil.rotation.y = -0.25;
    } else {
      const kk = suave((kBeat - 0.45) / 0.55);
      misil.position.set(MISIL_B.x + kk * 6, MISIL_B.y + kk * 13, MISIL_B.z - kk * 5);
      misil.rotation.z = 0.35 + kk * 1.15;
    }
    humoMisil.forEach((h, i) => {
      h.position.copy(misil.position); h.position.x -= 2.2 + i * 1.1; h.position.y -= i * (kBeat < 0.45 ? 0.35 : -1.1);
      h.material.opacity = 0.5 - i * 0.07;
    });
  }
  // beat 8: el chef de la viñeta también se mueve
  if (b === 7) {
    const chef = beatGrupos[7].userData.chef, texCh = beatGrupos[7].userData.texCh;
    const fases = texCh; const f = Math.floor(t * 2.4) % fases.length;
    if (chef.material.map !== fases[f]) chef.material.map = fases[f];
    chef.position.y = 10.1 + PIE * 0.72 + Math.sin(t * 2.4) * 0.04; // local al subgrupo vinC
  }
  // cámara primero; el presentador se ancla a ella (siempre abajo a la izquierda)
  camaraEn(t);
  animarChar(pers, TEX_P, t, b, PIE);
  const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
  const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
  const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
  persGrupo.position.copy(camera.position).addScaledVector(fwd, 12).addScaledVector(right, -1.95).addScaledVector(up2, -3.6);
  persGrupo.rotation.y = Math.atan2(camera.position.x - persGrupo.position.x, camera.position.z - persGrupo.position.z);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
