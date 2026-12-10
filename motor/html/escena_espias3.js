
// ================= Virginia Hall, la espía con pata de palo (ESCENARIO SixEqualsThree) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8dde8, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#3a4a6e', medio: '#7a90b8', abajo: '#f2d8ae', nubes: 26, semilla: 161 });
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cajaB(padre, w, h, d, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d),
    BASICO(color, { transparent: op < 1, opacity: op, fog: false }));
  m.position.set(x, y, z); padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bolaB(padre, r, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10),
    BASICO(color, { transparent: op < 1, opacity: op, fog: false }));
  m.position.set(x, y, z); padre.add(m); return m;
}
function cono(padre, r, h, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function anillo(padre, r, tube, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 32), TOON(color));
  m.rotation.x = Math.PI / 2; m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
const MOV = []; // animaciones continuas: fn(t, beat, kBeat)
const CUMULATIVO = false;
let BUILD_IDX = -1;
function etiqueta(padre, texto, x, y, z, ancho = 7) {
  if (y > 9.2) { y = 9.2 + (y - 9.2) * 0.42; z -= 3; } // que no se corte por arriba en planos cerrados
  const limX = Math.max(0, 5.0 - ancho / 2);
  x = Math.max(-limX, Math.min(limX, x));
  const c = FND.prop('cartel', { texto, ancho: ancho, alto: 1.6, h: 0.7, semilla: 40 + texto.length * 3 });
  c.position.set(x, y, z); padre.add(c);
  const miBeat = BUILD_IDX;
  MOV.push((t, b, k) => {
    c.visible = !CUMULATIVO || miBeat < 0 || b === miBeat;
    const pp = suave(clamp01(k / 0.3));
    const pop = (0.45 + 0.55 * pp * (1 + 0.16 * Math.sin(pp * Math.PI))) * (miBeat === 7 ? 1.16 : 1);
    c.scale.setScalar(pop);
    c.position.y = y + Math.sin(t * 1.7 + x) * 0.07; c.rotation.z = Math.sin(t * 1.3 + x * 2) * 0.015;
  });
  return c;
}
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) {
  if (y1 > 9.2) { y1 = 9.2 + (y1 - 9.2) * 0.42; z1 -= 3; }
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const L = Math.hypot(dx, dy, dz) || 0.001;
  const m = cil(padre, 0.05, 0.05, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L));
  const punta = bolaB(padre, 0.17, color, x2, y2, z2);
  const miBeat = BUILD_IDX;
  MOV.push((t, b) => {
    const ver = !CUMULATIVO || miBeat < 0 || b === miBeat;
    m.visible = ver; punta.visible = ver;
    const s = 1 + Math.sin(t * 3.4) * 0.3; punta.scale.setScalar(s);
  });
  return m;
}
// flecha de flujo con esfera que la recorre sin parar (sistema: se queda)
function flecha(padre, x1, y1, x2, y2, z, color = 0xf2762e) {
  const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 0.001;
  const m = cil(padre, 0.13, 0.13, L * 0.86, color, x1 + dx * 0.43, y1 + dy * 0.43, z, 8);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, 0));
  const punta = cono(padre, 0.42, 1.0, color, x1 + dx * 0.95, y1 + dy * 0.95, z);
  punta.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, 0));
  const esfera = bolaB(padre, 0.3, 0xffd23f, x1, y1, z + 0.15);
  const desfase = (x1 * 0.37 + y1 * 0.61) % 1;
  MOV.push(t => {
    const f = ((t * 0.22 + desfase) % 1 + 1) % 1;
    esfera.position.set(x1 + dx * f, y1 + dy * f, z + 0.15);
    esfera.scale.setScalar(0.85 + Math.sin(f * Math.PI) * 0.45);
  });
  return m;
}
function anilloPulso(padre, r, color, x, y, z) {
  const a = anillo(padre, r, 0.09, color, x, y, z);
  MOV.push(t => { const s = 1 + Math.sin(t * 2.6 + x) * 0.12; a.scale.set(s, s, 1); });
  return a;
}
function pantalla(padre, x, y, z, w, h, color, ry = 0) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; padre.add(g);
  caja(g, w + 0.3, h + 0.3, 0.22, 0x22303e, 0, 0, -0.08);
  cajaB(g, w, h, 0.1, color, 0, 0, 0.05);
  return g;
}
function nubeRacimo(padre, x, y, z, s, vel, color = 0xffffff) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  bola(g, 1.6, color, 0, 0, 0).scale.y = 0.55;
  bola(g, 1.15, color, -1.5, -0.15, 0.2).scale.y = 0.55;
  bola(g, 1.25, color, 1.55, -0.1, -0.2).scale.y = 0.55;
  bola(g, 0.95, color, 0.4, 0.45, 0.3).scale.y = 0.6;
  MOV.push(t => {
    g.position.x = ((x + t * vel + 58) % 116 + 116) % 116 - 58;
    g.position.y = y + Math.sin(t * 0.5 + x) * 0.25;
  });
  return g;
}
// ---------- entorno en 3 capas ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x4a5468, ancho: 360, alto: 58, y: 16, z: -95, semilla: 162 });
  FND.suelo(scene, { color: 0x8a8272, manchas: ['#756c5c', '#9c9482', '#655e50'], radio: 85, x: 0, z: -25, y: -0.02, rep: 12, semilla: 163 });
  
  const rngN = rngSemilla(161 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['farol',{}],['caja',{}],['libros',{}],['mesa',{}],['silla',{}],['puerta',{}],['ventana',{}],['cartel',{texto:'FRANCIA'}]];
  const rngS = rngSemilla(161 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 161 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xf2e2b8, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 161 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#2c3444', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 15 });
  
  // calle de pueblo francés: casas con tejados a dos aguas (capa fondo)
  const casas = [[-19, 0xe8d8b8, 0x8a4a3a], [-12.5, 0xf2e2c4, 0x6e4a5a], [-6, 0xdcc8a8, 0x8a4a3a], [6.5, 0xf2e2c4, 0x5a6a7a], [13, 0xe8d8b8, 0x8a4a3a], [19.5, 0xdcc8a8, 0x6e4a5a]];
  for (const [hx, pared, tejado] of casas) {
    caja(entorno, 5.6, 6.4, 4.6, pared, hx, 3.2, -34);
    const techo = cono(entorno, 4.4, 2.8, tejado, hx, 7.8, -34); techo.scale.set(1.05, 1, 0.78); techo.rotation.y = Math.PI / 4;
    caja(entorno, 1.15, 2.3, 0.25, 0x5a3a20, hx - 1.2, 1.15, -31.6);
    for (const [wx, wy] of [[1.3, 4.6], [-1.4, 4.6], [1.3, 2.2]]) {
      cajaB(entorno, 1.05, 1.35, 0.2, 0xffdf9e, hx + wx, wy, -31.65);
      caja(entorno, 1.2, 0.16, 0.26, 0x5a4632, hx + wx, wy + 0.75, -31.6);
    }
    caja(entorno, 0.7, 1.8, 0.7, 0x9a6a5a, hx + 1.8, 8.6, -34.5);
  }
  // adoquines de la calle
  for (let i = 0; i < 10; i++) for (let j = 0; j < 4; j++)
    caja(entorno, 2.1, 0.09, 1.5, (i + j) % 2 ? 0x7a7264 : 0x8f8776, -20 + i * 4.4, 0.05, -24 + j * 4.6);
  // torre de iglesia lejana
  caja(entorno, 4.2, 13, 4.2, 0xcbb894, 0, 6.5, -44);
  cono(entorno, 3.4, 5.5, 0x4a5468, 0, 15.7, -44);
  cajaB(entorno, 1.3, 2.2, 0.25, 0xffdf9e, 0, 10.5, -41.8);
  const relojT = cil(entorno, 1.15, 1.15, 0.25, 0xf7f1de, 0, 7.6, -41.8, 20); relojT.rotation.x = Math.PI / 2;

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -19);
  // mesa de radio clandestina con maleta transmisora (centro del escenario)
  caja(hero, 5.6, 0.4, 2.8, 0x6e4525, 0, 1.85, 1.6);
  for (const [lx, lz] of [[-2.5, 0.5], [2.5, 0.5], [-2.5, 2.7], [2.5, 2.7]])
    caja(hero, 0.34, 1.85, 0.34, 0x5a3a20, lx, 0.92, lz);
  const maleta = new THREE.Group(); maleta.position.set(0.4, 2.05, 1.5); maleta.rotation.y = -0.12; hero.add(maleta);
  caja(maleta, 3.1, 1.15, 2.1, 0x7a4f2a, 0, 0.58, 0);
  caja(maleta, 3.2, 0.28, 2.2, 0x5a3a20, 0, 1.28, 0);
  cajaB(maleta, 2.5, 0.8, 0.16, 0x22303e, 0, 0.62, 1.08);
  for (let i = 0; i < 4; i++) {
    const dial = cil(maleta, 0.24, 0.24, 0.14, 0xf2c53d, -0.9 + i * 0.6, 0.72, 1.18, 14);
    dial.rotation.x = Math.PI / 2;
  }
  const agujaR = cajaB(maleta, 0.08, 0.55, 0.08, 0xff5a4d, 0.75, 0.95, 1.2);
  const tecla = caja(maleta, 0.85, 0.18, 0.5, 0x2e2a26, -1.9, 0.35, 1.15);
  MOV.push(t => {
    agujaR.rotation.z = Math.sin(t * 3.2) * 0.7;
    tecla.position.y = 0.35 + (Math.sin(t * 7) > 0.4 ? 0.09 : 0); // morse
    tecla.rotation.z = Math.sin(t * 7) > 0.4 ? 0.1 : 0;
  });
  // antena larga con ondas de radio que salen sin parar
  const antena = cil(hero, 0.045, 0.07, 7.6, 0x9fb2c4, 2.6, 5.6, 0.6, 6);
  antena.rotation.z = -0.24;
  bolaB(hero, 0.17, 0xff5a4d, 3.5, 9.25, 0.6);
  const ondas = [];
  for (let i = 0; i < 4; i++) {
    const o = anillo(hero, 0.8, 0.07, 0x7ef0d4, 3.5, 9.25, 0.75);
    o.rotation.x = 0; o.material = BASICO(0x7ef0d4, { transparent: true, opacity: 0.8, fog: false });
    o.userData.i = i; ondas.push(o);
  }
  MOV.push(t => ondas.forEach(o => {
    const f = ((t * 0.42 + o.userData.i / 4) % 1);
    const s = 0.5 + f * 3.4; o.scale.set(s, s, 1);
    o.material.opacity = 0.85 * (1 - f);
  }));
  // lámpara de mesa, papeles y taza
  const lampE = FND.prop('farol', { h: 3.2, semilla: 8 }); lampE.position.set(-4.6, 0, 2.4); hero.add(lampE);
  for (let i = 0; i < 4; i++) {
    const papelE = caja(hero, 1.5, 0.06, 2.0, 0xf7f1de, -2.2 + i * 0.35, 2.1 + i * 0.05, 2.3);
    papelE.rotation.y = i * 0.35;
  }
  cil(hero, 0.34, 0.28, 0.55, 0xd2483d, 2.5, 2.32, 2.5, 12);
  const vaporTaza = bola(hero, 0.3, 0xffffff, 2.5, 2.95, 2.5);
  vaporTaza.material.transparent = true; vaporTaza.material.opacity = 0.55;
  MOV.push(t => { vaporTaza.position.y = 2.95 + Math.sin(t * 2.2) * 0.14; vaporTaza.scale.setScalar(1 + Math.sin(t * 1.7) * 0.2); });
  // bicicleta apoyada (su transporte en Francia)
  const bici = new THREE.Group(); bici.position.set(-7.4, 0, 0.6); bici.rotation.y = 0.35; hero.add(bici);
  for (const bx of [-1.55, 1.55]) {
    const rueda = anillo(bici, 1.05, 0.09, 0x2e2a26, bx, 1.05, 0); rueda.rotation.x = 0;
    for (let i = 0; i < 3; i++) { const r = caja(bici, 0.07, 2.0, 0.07, 0x9fb2c4, bx, 1.05, 0); r.rotation.z = i * Math.PI / 3; }
  }
  guia(bici, -1.55, 1.05, 0, 0.1, 2.35, 0, 0xd2483d);
  guia(bici, 1.55, 1.05, 0, 0.1, 2.35, 0, 0xd2483d);
  guia(bici, -0.5, 2.6, 0, 1.35, 2.75, 0, 0xd2483d);
  caja(bici, 0.95, 0.22, 0.55, 0x5a3a20, -0.55, 2.72, 0);
  const manillar = cil(bici, 0.07, 0.07, 1.15, 0x37424e, 1.45, 2.95, 0, 8); manillar.rotation.x = Math.PI / 2;
  caja(bici, 1.15, 0.8, 0.9, 0xc9a86a, 2.05, 2.1, 0); // cesta
  // cajas y barril de la calle
  for (const [cx, cy, cz, s] of [[7.6, 0.85, 1.4, 1.7], [7.5, 2.45, 1.5, 1.45], [9.3, 0.7, 0.4, 1.4]]) {
    const cj = FND.prop('caja', { t: s, semilla: 20 + cx }); cj.position.set(cx, cy - s / 2, cz); hero.add(cj);
  }
  cil(hero, 0.85, 0.95, 2.0, 0x7a6a52, -9.6, 1.0, 2.2, 14);
  anillo(hero, 0.92, 0.08, 0x4a3a28, -9.6, 1.55, 2.2);
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#f6c89f', iris: '#3a2a20', pelo: '#4a2c1a', estiloPelo: 'mono', ropa: '#4a5468', acento: '#d2483d', camisa: '#f7f1de', chaleco: '#2c3444', vestido: true, brazos: 'gesto' };
const CARAS_P = ["preocupada", "normal", "preocupada", "sorpresa", "mareado", "normal", "feliz", "feliz"];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const persGrupo = new THREE.Group(); scene.add(persGrupo);

const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.3);
pers.userData.baseScale = pers.scale.x;
FND.sombra(persGrupo, { x: 0, z: 0, r: 1.5, op: 0.32, y: 0 + 0.05 });
// ---------- medidor visible (escenario / contador) ----------

const medidor = new THREE.Group(); medidor.position.set(4.4, 0, -15.2); scene.add(medidor);
let barraMedidor;
{
  caja(medidor, 1.5, 5.6, 0.12, 0xf7f1de, 0, 2.8, -0.18);
  caja(medidor, 0.2, 5.8, 0.2, 0x5a4632, -0.85, 2.9, 0);
  caja(medidor, 0.2, 5.8, 0.2, 0x5a4632, 0.85, 2.9, 0);
  barraMedidor = caja(medidor, 0.8, 1, 0.3, 0x8a2432, 0, 0.5, 0);
  const cab = FND.prop('cartel', { texto: 'EL CERCO', semilla: 33, ancho: 3.6, alto: 1.1, h: 0.9 });
  cab.scale.setScalar(0.62); cab.position.set(0, 5.7, 0); medidor.add(cab);
  const etiquetas = [
    ['BUSCADA', 0.55],
    ['CARTELES', 1.85],
    ['CERCA', 3.15],
    ['¡HUYE!', 4.45]
  ];
  etiquetas.forEach(([txt, hy], i) => {
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.4, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.4); c.position.set(1.8, hy - 0.55, 0); medidor.add(c);
    caja(medidor, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
}
const NIVELES_MED = [0.4, 0.3, 0.55, 0.8, 0.95, 0.6, 0.3, 0.15];
MOV.push((t, b, k) => {
  const prev = b > 0 ? NIVELES_MED[b - 1] : NIVELES_MED[0] * 0.4;
  const nivel = 0.3 + (prev + (NIVELES_MED[b] - prev) * k) * 4.9;
  barraMedidor.scale.y = nivel;
  barraMedidor.position.y = 0.25 + nivel / 2;
  medidor.rotation.y = Math.sin(t * 0.6) * 0.05;
});

// ---------- grupos por beat: 8 planos distintos ----------
const beatGrupos = [];
{
  const builders = [
    (g) => {
etiqueta(g, 'RADIO SECRETA', -3.6, 10.6, -16.5, 7.5); guia(g, -2.6, 10.2, -16.5, 3.5, 9.3, -18.4);
   flecha(g, 1.8, 6.4, 5.8, 8.8, -17.6, 0x7ef0d4);
    },
    (g) => {
etiqueta(g, 'CUTHBERT', -4.2, 9.8, -16.5, 6); guia(g, -4.2, 9.4, -16.5, -2.6, 3.4, -14.3);
   const pata = new THREE.Group(); pata.position.set(-3.1, 0, -14.2); pata.rotation.z = 0.14; g.add(pata);
   cil(pata, 0.34, 0.2, 2.9, 0xc9a86a, 0, 1.7, 0, 12);
   caja(pata, 1.05, 0.42, 0.62, 0x5a3a20, 0.22, 0.22, 0);
   caja(pata, 0.85, 0.5, 0.7, 0x8a5a33, 0, 3.3, 0);
   anillo(pata, 0.4, 0.08, 0xd2483d, 0, 2.5, 0);
   MOV.push(t => { pata.rotation.z = 0.14 + Math.sin(t * 2.3) * 0.07; pata.position.y = Math.abs(Math.sin(t * 2.3)) * 0.12; });
   bolaB(g, 0.42, 0xf2a8c0, -3.1, 4.35, -14.1);
    },
    (g) => {
etiqueta(g, 'REDES DE ESPÍAS', -3.2, 9.8, -16.5, 8.5); guia(g, -3.2, 9.4, -16.5, 1.4, 4.8, -14.5);
   const nodos = [[-4.6, 6.8], [-1.8, 7.9], [1.6, 7.2], [4.4, 8.1], [0.2, 5.9]];
   for (const [nx, ny] of nodos) { bolaB(g, 0.42, 0xf2c53d, nx, ny, -15.8); anilloPulso(g, 0.72, 0xf2c53d, nx, ny, -15.75); }
   flecha(g, -4.6, 6.8, -1.8, 7.9, -15.7, 0x7ef0d4);
   flecha(g, -1.8, 7.9, 1.6, 7.2, -15.7, 0x7ef0d4);
   flecha(g, 1.6, 7.2, 4.4, 8.1, -15.7, 0x7ef0d4);
   flecha(g, 0.2, 5.9, 1.4, 4.9, -15.2, 0xf2762e);
    },
    (g) => {
etiqueta(g, '¡SE BUSCA!', -4.0, 9.8, -16.5, 6.5); guia(g, -4.0, 9.4, -16.5, 0, 4.9, -14.5);
   const cartelB = caja(g, 2.7, 3.7, 0.14, 0xf2e2b8, 3.9, 4.9, -15.4); cartelB.rotation.z = 0.06;
   cajaB(g, 2.3, 0.62, 0.08, 0xd2483d, 3.9, 6.35, -15.3);
   bola(g, 0.72, 0xf6c89f, 3.9, 5.25, -15.25);
   const peloB = bola(g, 0.75, 0x4a2c1a, 3.9, 5.62, -15.3); peloB.scale.set(1, 0.62, 0.8);
   for (let i = 0; i < 3; i++) cajaB(g, 1.8, 0.17, 0.06, 0x5a4632, 3.9, 4.15 - i * 0.4, -15.3);
   MOV.push(t => { cartelB.rotation.z = 0.06 + Math.sin(t * 1.9) * 0.035; });
   const lupaE = anillo(g, 1.05, 0.15, 0x37424e, -3.4, 5.6, -14.6); lupaE.rotation.x = 0;
   const mangoE = cil(g, 0.13, 0.16, 1.7, 0x5a3a20, -2.55, 4.35, -14.6, 8); mangoE.rotation.z = 0.7;
   MOV.push(t => { lupaE.position.x = -3.4 + Math.sin(t * 1.4) * 0.55; mangoE.position.x = -2.55 + Math.sin(t * 1.4) * 0.55; });
    },
    (g) => {
etiqueta(g, 'CRUZA LOS PIRINEOS', -2.2, 10.4, -16.5, 9.5); guia(g, -2.2, 10.0, -16.5, -2.2, 5.0, -14.2);
   for (const [mx, mh, mz] of [[-7.5, 7.5, -21], [-3.5, 9.5, -22.5], [1.5, 8.2, -21.5], [6, 10, -23], [10, 7.8, -21]]) {
     const mont = cono(g, mh * 0.62, mh, 0x6a7a94, mx, mh / 2 - 0.4, mz);
     const nieve = cono(g, mh * 0.26, mh * 0.42, 0xffffff, mx, mh - mh * 0.21 - 0.4, mz);
   }
   const copos = [];
   for (let i = 0; i < 26; i++) {
     const c = bolaB(g, 0.14, 0xffffff, -9 + (i * 0.83) % 18, 3 + (i * 1.37) % 7, -14.8 - (i % 3));
     c.userData.i = i; copos.push(c);
   }
   MOV.push(t => copos.forEach(c => {
     c.position.y = 10 - ((t * 0.9 + c.userData.i * 0.77) % 9);
     c.position.x += Math.sin(t * 2 + c.userData.i) * 0.012;
   }));
   flecha(g, -5.6, 2.6, -3.2, 2.6, -13.9, 0x7ec3ee);
    },
    (g) => {
etiqueta(g, 'VUELVE DISFRAZADA', -2.6, 9.8, -16.5, 9); guia(g, -2.6, 9.4, -16.5, 1.8, 5.0, -14.5);
   const chal = bola(g, 1.25, 0x8a6a7a, 1.8, 4.55, -14.45); chal.scale.set(1.15, 0.85, 0.75);
   const baston = cil(g, 0.08, 0.08, 3.4, 0x5a3a20, 3.35, 1.9, -14.2, 8); baston.rotation.z = 0.18;
   const curvaB = anillo(g, 0.42, 0.08, 0x5a3a20, 3.05, 3.65, -14.2); curvaB.rotation.x = 0;
   MOV.push(t => { baston.rotation.z = 0.18 + Math.sin(t * 2.2) * 0.1; chal.position.y = 4.55 + Math.abs(Math.sin(t * 2.2)) * 0.07; });
   const gafas = anillo(g, 0.42, 0.07, 0x2e2a26, 1.35, 4.15, -13.95); gafas.rotation.x = 0;
   const gafas2 = anillo(g, 0.42, 0.07, 0x2e2a26, 2.3, 4.15, -13.95); gafas2.rotation.x = 0;
    },
    (g) => {
etiqueta(g, 'RUMBO A NORMANDÍA', -2.6, 9.8, -16.5, 9.5); guia(g, -2.6, 9.4, -16.5, 0, 5.0, -14.5);
   const mapaN = caja(g, 4.6, 3.1, 0.14, 0xf2e2b8, 4.3, 5.6, -15.6); mapaN.rotation.z = -0.05;
   cajaB(g, 4.6, 1.05, 0.08, 0x7ec3ee, 4.3, 6.62, -15.5);
   for (let i = 0; i < 4; i++) {
     const flechaM = cono(g, 0.34, 1.05, 0xd2483d, 2.9 + i * 0.95, 5.55, -15.45);
     flechaM.rotation.z = Math.PI;
     MOV.push(t => { flechaM.position.y = 5.55 + Math.sin(t * 2.6 + i * 1.4) * 0.16; });
   }
   for (let i = 0; i < 3; i++) bolaB(g, 0.2, 0xf2c53d, 3.1 + i * 1.2, 4.55, -15.45);
    },
    (g) => {
etiqueta(g, '¿Y EL OTRO ESPÍA?', -2.8, 9.8, -16.5, 9); guia(g, -2.8, 9.4, -16.5, 3.2, 5.0, -14);
   const silueta = bola(g, 1.15, 0x2c3444, -4.4, 4.7, -15.2); silueta.scale.set(0.92, 1.15, 0.7);
   caja(g, 2.5, 2.9, 0.9, 0x2c3444, -4.4, 2.1, -15.2);
   const sombreroS = cil(g, 1.55, 1.65, 0.22, 0x1e242e, -4.4, 5.85, -15.2, 18); sombreroS.scale.z = 0.8;
   cil(g, 0.85, 1.0, 0.95, 0x2c3444, -4.4, 6.4, -15.2, 16);
   bolaB(g, 0.3, 0xf2c53d, -4.4, 4.55, -14.55);
   MOV.push(t => { silueta.position.y = 4.7 + Math.sin(t * 1.6) * 0.1; });
   flecha(g, 5.2, 3.0, 8.2, 3.0, -14.2, 0xf2762e);
    }
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); scene.add(g);
    BUILD_IDX = i; builders[i](g); BUILD_IDX = -1;
    beatGrupos.push(g);
  }
}

// medidor de progreso bloque a bloque (listón muestra silencio: contador que avanza de verdad)
const progreso = new THREE.Group(); scene.add(progreso);
const PROG_BLOQUES = [];
{
  caja(progreso, 2.95, 0.62, 0.14, 0x22303e, 0, 0, -0.1);
  for (let i = 0; i < 8; i++) {
    const bl = cajaB(progreso, 0.29, 0.4, 0.16, 0x5a6a7a, -1.24 + i * 0.355, 0, 0.02);
    PROG_BLOQUES.push(bl);
  }
}
const PLANOS = [
  { p0: [0, 6, 4], p1: [0, 5.5, 0.5], l0: [0.4, 3.1, -16], l1: [0.4, 3.1, -16] },
  { p0: [8.5, 3.4, -4], p1: [7.5, 3.1, -6.5], l0: [0, 2.6, -16], l1: [0, 2.6, -16] },
  { p0: [-9.5, 5, -4], p1: [-8.5, 4.6, -7], l0: [-0.5, 3, -16], l1: [-0.5, 3, -16] },
  { p0: [0.5, 6.8, 2], p1: [0.5, 6.2, -1.5], l0: [0.4, 3.2, -16], l1: [0.4, 3.2, -16] },
  { p0: [0, 4.2, -5], p1: [0, 3.9, -7.5], l0: [0, 2.7, -16], l1: [0, 2.7, -16] },
  { p0: [9, 5.5, -2], p1: [8, 5, -5], l0: [-0.8, 3, -16], l1: [-0.8, 3, -16] },
  { p0: [-6, 10, -3], p1: [-5, 9, -6], l0: [0, 2, -16], l1: [0, 2, -16] },
  { p0: [0, 7.5, 7], p1: [0, 7, 3.5], l0: [0.4, 3.4, -17], l1: [0.4, 3.4, -17] },
];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.position.y += Math.sin(t * 0.9) * 0.08; // respiración de cámara, sin tirones
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = CUMULATIVO ? (i <= b) : (i === b); });
  for (const fn of MOV) fn(t, b, kBeat);
  
  camaraEn(t);
  {
    const fwdP = new THREE.Vector3(); camera.getWorldDirection(fwdP);
    const rightP = new THREE.Vector3().crossVectors(fwdP, camera.up).normalize();
    const upP = new THREE.Vector3().crossVectors(rightP, fwdP).normalize();
    progreso.position.copy(camera.position).addScaledVector(fwdP, 12).addScaledVector(rightP, 1.95).addScaledVector(upP, 5.2);
    progreso.rotation.y = Math.atan2(camera.position.x - progreso.position.x, camera.position.z - progreso.position.z);
    PROG_BLOQUES.forEach((bl, i2) => {
      const hecho = i2 < b, actual = i2 === b;
      bl.material.color.set(actual ? 0xffd23f : (hecho ? 0x2ec4b6 : 0x5a6a7a));
      const esc = actual ? 1 + Math.sin(Math.min(1, kBeat * 2.4) * Math.PI) * 0.45 + Math.sin(t * 5) * 0.08 : 1;
      bl.scale.set(esc, esc, 1);
    });
  }
  animarChar(pers, TEX_P, t, b, 0 + PIE * 1.3);
  pers.scale.setScalar(pers.userData.baseScale * (1 + 0.075 * Math.sin(Math.min(1, kBeat * 2.2) * Math.PI) + 0.018 * Math.sin(t * 2.4)));
  
  const CHARPOS = [[0, -14.5], [-1.4, -14.5], [1.4, -14.5], [0, -14.5], [-2.2, -14.2], [1.8, -14.5], [0, -14.5], [3.2, -14]];
  persGrupo.position.set(CHARPOS[b][0] + Math.sin(t * 1.1) * 0.14, 0 + Math.abs(Math.sin(t * 2.2)) * 0.06, CHARPOS[b][1]);
  persGrupo.rotation.z = Math.sin(t * 1.4) * 0.03;
  persGrupo.rotation.y = Math.sin(t * 0.7) * 0.12;
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
