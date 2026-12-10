
// ================= Ciento veintisiete horas atrapado en un cañón (ESCENARIO SixEqualsThree) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2ddba, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#3a7ab8', medio: '#a8d4ee', abajo: '#ffe3ae', nubes: 14, semilla: 181 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xb87a52, ancho: 360, alto: 64, y: 18, z: -95, semilla: 182 });
  FND.suelo(scene, { color: 0xc98a5a, manchas: ['#b87a4e', '#dda06e', '#a86a42'], radio: 85, x: 0, z: -25, y: -0.02, rep: 12, semilla: 183 });
  bola(entorno, 3.6, 0xffd23f, 24, 22, -58); const haloV = bola(entorno, 5.8, 0xffe98a, 24, 22, -59); haloV.material.transparent = true; haloV.material.opacity = 0.4;
  const rngN = rngSemilla(181 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['roca',{r:1.3,color:0xb87a52}],['arbusto',{r:1.2}],['tronco',{}],['cartel',{texto:'UTAH'}],['caja',{}],['flor',{color:0xe88bb0}],['roca',{r:0.9,color:0xc98a5a}],['planta',{}]];
  const rngS = rngSemilla(181 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 181 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xf2c894, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 181 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#7a4a2e', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 18 });
  
  // paredes del cañón en capas de arenisca (izquierda y derecha, encuadran)
  const estratos = [0xb87a52, 0xc98a5a, 0xa86a42, 0xdda06e, 0xb87a52, 0xc4824e];
  for (const lado of [-1, 1]) {
    estratos.forEach((col, i) => {
      const pared = caja(entorno, 13 - i * 0.7, 2.6, 42, col, lado * (15.5 + i * 0.55), 1.3 + i * 2.45, -24);
      pared.rotation.y = lado * 0.1;
    });
    for (let i = 0; i < 7; i++) {
      const saliente = new THREE.Mesh(new THREE.DodecahedronGeometry(1.1 + (i % 3) * 0.5, 0), TOON(estratos[i % 6]));
      saliente.position.set(lado * (10.6 + (i % 2) * 1.6), 1.2 + i * 1.9, -34 + i * 4.6);
      saliente.rotation.set(i, i * 2.1, 0); entorno.add(saliente);
    }
  }
  // fondo del cañón con franja de luz
  estratos.forEach((col, i) => caja(entorno, 30, 2.8, 3, col, 0, 1.4 + i * 2.6, -46));
  // cactus y arbustos del desierto
  for (const [cx, cz] of [[-9.5, -11], [9.8, -13], [-11, -26], [11.5, -30]]) {
    cil(entorno, 0.42, 0.52, 3.4, 0x3f8f4d, cx, 1.7, cz, 12);
    const brazoC = cil(entorno, 0.3, 0.3, 1.7, 0x3f8f4d, cx + 0.95, 2.5, cz, 10);
    const brazoC2 = cil(entorno, 0.28, 0.28, 1.3, 0x357a42, cx - 0.85, 2.15, cz, 10);
    bola(entorno, 0.3, 0xe88bb0, cx, 3.55, cz);
  }

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -18.5);
  // LA ROCA que atrapa (junto al protagonista, sin gore: solo el peso)
  const rocaG = new THREE.Group(); rocaG.position.set(2.35, 0, 3.4); hero.add(rocaG);
  const roca1 = new THREE.Mesh(new THREE.DodecahedronGeometry(2.05, 0), TOON(0xb87a52));
  roca1.position.y = 1.75; roca1.rotation.set(0.4, 0.8, 0.2); roca1.scale.set(1.15, 0.95, 1); rocaG.add(roca1);
  const roca2 = new THREE.Mesh(new THREE.DodecahedronGeometry(1.25, 0), TOON(0xc98a5a));
  roca2.position.set(1.35, 0.95, 0.7); roca2.rotation.set(1.1, 0.3, 0.6); rocaG.add(roca2);
  const roca3 = new THREE.Mesh(new THREE.DodecahedronGeometry(0.85, 0), TOON(0xa86a42));
  roca3.position.set(-1.25, 0.62, 1.15); roca3.rotation.set(0.2, 1.4, 0.9); rocaG.add(roca3);
  for (let i = 0; i < 6; i++) bola(rocaG, 0.34, 0xdda06e, Math.cos(i * 2.3) * 1.9, 0.28, Math.sin(i * 2.3) * 1.6).scale.y = 0.55;
  MOV.push((t, b, k) => {
    // la roca solo se mueve al liberarse (beat 6 en adelante rueda a un lado)
    const libre = b >= 5 ? Math.min(1, (b - 5) + k) : 0;
    rocaG.position.x = 2.35 + libre * 2.6;
    rocaG.rotation.z = -libre * 0.55;
    rocaG.position.y = Math.sin(Math.min(1, libre) * Math.PI) * 0.35;
  });
  // pared estrecha tras él + grieta
  estratosHero();
  function estratosHero() {
    const cols = [0xc98a5a, 0xb87a52, 0xdda06e, 0xa86a42, 0xc4824e];
    cols.forEach((col, i) => {
      const p = caja(hero, 17 - i * 0.9, 2.3, 3.2, col, -0.5 + i * 0.3, 1.15 + i * 2.15, -3.4 - i * 0.35);
      p.rotation.y = 0.03 * (i % 2 ? 1 : -1);
    });
    const grieta = caja(hero, 0.5, 9.5, 0.4, 0x6a4028, 3.9, 4.6, -1.85); grieta.rotation.z = 0.09;
  }
  // mochila, cuerda enrollada y botella (su equipo)
  const mochila = new THREE.Group(); mochila.position.set(-3.6, 0, 3.9); mochila.rotation.y = 0.5; hero.add(mochila);
  const cuerpoM = bola(mochila, 1, 0x3f7a3a, 0, 1.05, 0); cuerpoM.scale.set(1.05, 1.25, 0.8);
  caja(mochila, 1.5, 0.85, 0.5, 0x2e5a2c, 0, 0.85, 0.72);
  caja(mochila, 1.7, 0.4, 1.1, 0xf2a03d, 0, 2.15, 0);
  const cuerda = anillo(mochila, 0.72, 0.2, 0xd2483d, 1.35, 0.75, 0.4); cuerda.rotation.x = 0.4;
  const cuerda2 = anillo(mochila, 0.55, 0.17, 0xb03024, 1.35, 0.75, 0.55); cuerda2.rotation.x = 0.4;
  // botella de agua: el nivel baja beat a beat
  const botella = new THREE.Group(); botella.position.set(-1.9, 0, 4.6); hero.add(botella);
  const cristalB = cil(botella, 0.42, 0.46, 1.7, 0xbfe3f2, 0, 0.85, 0, 14);
  cristalB.material = BASICO(0xbfe3f2, { transparent: true, opacity: 0.45, fog: false });
  const aguaB = cil(botella, 0.38, 0.42, 1, 0x3d8bd9, 0, 0.5, 0, 14);
  cil(botella, 0.2, 0.3, 0.5, 0xbfe3f2, 0, 1.92, 0, 12);
  cil(botella, 0.22, 0.22, 0.28, 0xd2483d, 0, 2.28, 0, 12);
  MOV.push((t, b, k) => {
    const nivelAgua = Math.max(0.08, 0.85 - b * 0.13 - k * 0.05);
    aguaB.scale.y = nivelAgua * 1.55;
    aguaB.position.y = nivelAgua * 0.78;
    botella.rotation.z = Math.sin(t * 1.6) * 0.03;
  });
  // piedras del suelo y charco seco
  const rngP = rngSemilla(191);
  for (let i = 0; i < 18; i++) {
    const p = new THREE.Mesh(new THREE.DodecahedronGeometry(0.28 + rngP() * 0.55, 0),
      TOON([0xb87a52, 0xc98a5a, 0xa86a42][i % 3]));
    p.position.set(entre(rngP, -9, 9), 0.25, entre(rngP, -1, 6.5));
    p.rotation.set(rngP() * 3, rngP() * 3, 0); hero.add(p);
  }
  const charco = cil(hero, 1.7, 1.7, 0.09, 0x8a5a38, -5.6, 0.06, 5.2, 20); charco.scale.z = 0.7;
  // sol que cruza el cielo y luna (día/noche del beat 5)
  const solMov = bolaB(hero, 1.5, 0xffd23f, -8, 12.5, -6);
  const lunaMov = bolaB(hero, 1.05, 0xf2ecd8, 8.5, 12.8, -6);
  MOV.push((t, b, k) => {
    const ciclo = b === 4 ? k : (b > 4 ? 1 : 0);
    solMov.position.set(-8 + ciclo * 15, 12.5 - Math.sin(ciclo * Math.PI) * -1.6 - ciclo * 3.4, -6);
    lunaMov.position.set(8.5 - ciclo * 6, 8.6 + ciclo * 4.2, -6);
    lunaMov.material.opacity = 1;
  });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#e8a878', iris: '#2e5a8a', pelo: '#6e4525', estiloPelo: 'gorra', gorra: '#d2483d', ropa: '#3d7bd9', acento: '#f2a03d', camisa: '#f7f1de', brazos: 'gesto' };
const CARAS_P = ["sorpresa", "preocupada", "preocupada", "cansado", "mareado", "preocupada", "normal", "feliz"];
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
  barraMedidor = caja(medidor, 0.8, 1, 0.3, 0xf2762e, 0, 0.5, 0);
  const cab = FND.prop('cartel', { texto: 'HORAS', semilla: 33, ancho: 3.6, alto: 1.1, h: 0.9 });
  cab.scale.setScalar(0.62); cab.position.set(0, 5.7, 0); medidor.add(cab);
  const etiquetas = [
    ['24 H', 0.55],
    ['48 H', 1.85],
    ['72 H', 3.15],
    ['127 H', 4.45]
  ];
  etiquetas.forEach(([txt, hy], i) => {
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.4, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.4); c.position.set(1.8, hy - 0.55, 0); medidor.add(c);
    caja(medidor, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
}
const NIVELES_MED = [0.04, 0.18, 0.36, 0.55, 0.75, 0.92, 0.97, 1.0];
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
etiqueta(g, '¡ATRAPADO!', -3.8, 9.8, -16.5, 6.5); guia(g, -3.8, 9.4, -16.5, 2.0, 3.4, -14.9);
   anilloPulso(g, 2.5, 0xd2483d, 2.35, 0.5, -15.1);
   for (let i = 0; i < 6; i++) bolaB(g, 0.16, 0xf2c894, 0.6 + Math.cos(i * 2.4) * 1.5, 1.1 + Math.sin(i * 2.4) * 0.8, -14.3);
    },
    (g) => {
etiqueta(g, 'NADIE LO SABE', -3.6, 9.8, -16.5, 7.5); guia(g, -3.6, 9.4, -16.5, 0, 4.9, -14.5);
   const globo = bola(g, 1.15, 0xffffff, -3.4, 6.6, -15.2); globo.scale.set(1.35, 0.95, 0.7);
   bola(g, 0.42, 0xffffff, -2.5, 5.85, -15.2);
   const q = FND.prop('cartel', { texto: '?', semilla: 95, ancho: 1.5, alto: 1.5, h: 0.7 });
   q.position.set(-3.4, 6.15, -14.75); g.add(q);
   MOV.push(t => { globo.position.y = 6.6 + Math.sin(t * 1.8) * 0.14; q.position.y = 6.15 + Math.sin(t * 1.8) * 0.14; });
   const relojV = cil(g, 1.15, 1.15, 0.32, 0xf7f1de, 4.3, 6.9, -15.4, 22); relojV.rotation.x = Math.PI / 2;
   anillo(g, 1.2, 0.15, 0xf2762e, 4.3, 6.9, -15.35).rotation.x = 0;
   const agujaV = caja(g, 0.12, 1.05, 0.1, 0xd2483d, 4.3, 7.2, -15.15); agujaV.geometry.translate(0, 0.36, 0);
   MOV.push(t => { agujaV.rotation.z = -t * 1.4; });
    },
    (g) => {
etiqueta(g, 'MEDIO LITRO', -4.0, 9.8, -16.5, 6.5); guia(g, -4.0, 9.4, -16.5, -1.9, 2.4, -13.9);
   anilloPulso(g, 0.95, 0x3d8bd9, -1.9, 0.35, -13.9);
   for (let i = 0; i < 5; i++) {
     const gotaV = bolaB(g, 0.17, 0x7ec3ee, -1.9, 3.4, -13.9);
     gotaV.scale.y = 1.5; gotaV.userData.i = i;
     MOV.push(t => { gotaV.position.y = 3.6 - ((t * 0.55 + gotaV.userData.i / 5) % 1) * 1.5; });
   }
   const megafono = cono(g, 0.85, 1.7, 0xd2483d, 3.6, 5.2, -14.6); megafono.rotation.z = 1.25;
   for (let i = 0; i < 3; i++) {
     const ondaV = anillo(g, 0.55 + i * 0.42, 0.07, 0xf2762e, 4.7 + i * 0.35, 5.5 + i * 0.22, -14.6);
     ondaV.rotation.x = 0; ondaV.rotation.y = 0.5;
     MOV.push(t => { const s = 1 + Math.sin(t * 3 - i * 0.9) * 0.16; ondaV.scale.set(s, s, 1); });
   }
    },
    (g) => {
etiqueta(g, 'MENSAJE A CASA', -3.4, 9.8, -16.5, 8); guia(g, -3.4, 9.4, -16.5, 0, 4.9, -14.5);
   const camaraV = new THREE.Group(); camaraV.position.set(2.9, 4.5, -14.3); camaraV.rotation.y = -0.4; g.add(camaraV);
   caja(camaraV, 1.7, 1.15, 0.75, 0x37424e, 0, 0, 0);
   const lente = cil(camaraV, 0.42, 0.5, 0.55, 0x22303e, -0.25, 0, 0.6, 16); lente.rotation.x = Math.PI / 2;
   bolaB(camaraV, 0.3, 0x7ec3ee, -0.25, 0, 0.9);
   const rec = bolaB(camaraV, 0.15, 0xff5a4d, 0.58, 0.38, 0.42);
   MOV.push(t => { rec.scale.setScalar(Math.sin(t * 4.5) > 0 ? 1.25 : 0.6); camaraV.position.y = 4.5 + Math.sin(t * 1.7) * 0.1; });
   const corazon = bolaB(g, 0.62, 0xe2483d, -3.2, 6.3, -15.0); corazon.scale.set(1.15, 1, 0.65);
   const corazon2 = bolaB(g, 0.42, 0xe2483d, -3.55, 6.62, -15.0);
   const corazon3 = bolaB(g, 0.42, 0xe2483d, -2.85, 6.62, -15.0);
   MOV.push(t => { const s = 1 + Math.sin(t * 3.6) * 0.12; corazon.scale.set(1.15 * s, s, 0.65); });
    },
    (g) => {
etiqueta(g, 'DÍA Y NOCHE', -3.8, 10.6, -16.5, 7); guia(g, -3.8, 10.2, -16.5, 0, 5.0, -14.5);
   for (let i = 0; i < 7; i++) {
     const estrella = bolaB(g, 0.16, 0xffffff, 3.4 + (i % 4) * 1.5, 8.6 + Math.floor(i / 4) * 1.6, -16.8);
     MOV.push(t => { estrella.scale.setScalar(1 + Math.sin(t * 3.4 + i * 1.7) * 0.55); });
   }
   const termometro = cil(g, 0.3, 0.3, 3.4, 0xf7f1de, -4.5, 4.6, -14.8, 12);
   const mercurio = cil(g, 0.17, 0.17, 1, 0xd2483d, -4.5, 3.6, -14.65, 10);
   bolaB(g, 0.48, 0xd2483d, -4.5, 2.75, -14.7);
   MOV.push((t, b, k) => { const alto = 0.6 + Math.sin(k * Math.PI * 2) * 0.9 + 0.9; mercurio.scale.y = alto; mercurio.position.y = 3.05 + alto / 2; });
    },
    (g) => {
etiqueta(g, 'LA DECISIÓN MÁS DURA', -2.2, 9.8, -16.5, 10); guia(g, -2.2, 9.4, -16.5, 1.4, 3.8, -14.8);
   anilloPulso(g, 2.7, 0xf2c53d, 2.9, 0.5, -15.0);
   const amanecer = bolaB(g, 1.7, 0xffb340, -6.4, 8.2, -17.5);
   const haloA = bolaB(g, 2.6, 0xffe98a, -6.4, 8.2, -17.7, 0.4);
   MOV.push(t => { amanecer.position.y = 8.2 + Math.sin(t * 0.9) * 0.22; haloA.position.y = amanecer.position.y; });
    },
    (g) => {
etiqueta(g, 'BAJA LA PARED', -3.6, 9.8, -16.5, 7.5); guia(g, -3.6, 9.4, -16.5, 2.6, 4.6, -14);
   const paredB = caja(g, 4.6, 7.6, 1.6, 0xb87a52, 5.6, 3.4, -16.2); paredB.rotation.z = 0.06;
   caja(g, 4.8, 1.1, 1.8, 0xc98a5a, 5.6, 6.4, -16.2);
   caja(g, 4.8, 1.1, 1.8, 0xa86a42, 5.6, 3.9, -16.2);
   const cuerdaB = cil(g, 0.07, 0.07, 7.4, 0xd2483d, 3.55, 4.1, -15.2, 8);
   cuerdaB.rotation.z = 0.1;
   MOV.push(t => { cuerdaB.rotation.z = 0.1 + Math.sin(t * 1.8) * 0.045; });
   flecha(g, 3.9, 6.9, 3.3, 3.4, -15.0, 0xf2762e);
    },
    (g) => {
etiqueta(g, '¡RESCATADO!', -3.8, 9.8, -16.5, 6.5); guia(g, -3.8, 9.4, -16.5, 4.6, 5.0, -13.5);
   const heli = new THREE.Group(); heli.position.set(-2.6, 8.6, -16.8); g.add(heli);
   const cuerpoH = bola(heli, 1, 0xe2483d, 0, 0, 0); cuerpoH.scale.set(1.9, 1.05, 1.05);
   bola(heli, 0.72, 0xbfe3f2, 1.15, 0.18, 0).scale.set(1, 0.85, 0.95);
   const colaH = caja(heli, 3.4, 0.42, 0.42, 0xb03024, -3.1, 0.35, 0); colaH.rotation.z = 0.1;
   caja(heli, 0.35, 1.5, 0.2, 0xe2483d, -4.75, 0.75, 0);
   const rotor = caja(heli, 7.6, 0.12, 0.55, 0x37424e, 0, 1.35, 0);
   const rotor2 = caja(heli, 0.55, 0.12, 7.6, 0x46586a, 0, 1.42, 0);
   cil(heli, 0.16, 0.16, 0.7, 0x37424e, 0, 1.05, 0, 8);
   for (const sx of [-0.9, 0.9]) caja(heli, 2.6, 0.16, 0.16, 0x37424e, 0.2, -1.35, sx);
   MOV.push(t => {
     rotor.rotation.y = t * 14; rotor2.rotation.y = t * 14;
     heli.position.y = 8.6 + Math.sin(t * 1.5) * 0.28;
     heli.position.x = -2.6 + Math.sin(t * 0.55) * 0.9;
     heli.rotation.z = Math.sin(t * 1.1) * 0.05;
   });
   flecha(g, 6.4, 2.8, 8.8, 2.8, -13.8, 0x57b84a);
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
  
  const CHARPOS = [[0, -14.5], [0, -14.5], [-0.4, -14.5], [0, -14.5], [0, -14.5], [0.8, -14.2], [2.6, -14], [4.6, -13.5]];
  persGrupo.position.set(CHARPOS[b][0] + Math.sin(t * 1.1) * 0.14, 0 + Math.abs(Math.sin(t * 2.2)) * 0.06, CHARPOS[b][1]);
  persGrupo.rotation.z = Math.sin(t * 1.4) * 0.03;
  persGrupo.rotation.y = Math.sin(t * 0.7) * 0.12;
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
