
// ================= La presa Hoover por dentro (TECNICO OddFrame 2D) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8d8b8, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#3568a8', medio: '#9cc8e8', abajo: '#ffe3ae', nubes: 20, semilla: 241 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xb87a52, ancho: 360, alto: 62, y: 18, z: -95, semilla: 242 });
  FND.suelo(scene, { color: 0xc98a5a, manchas: ['#b87a4e', '#dda06e', '#a86a42'], radio: 88, x: 0, z: -25, y: -0.02, rep: 12, semilla: 243 });
  bola(entorno, 3.4, 0xffd23f, -26, 22, -58); const haloH = bola(entorno, 5.4, 0xffe98a, -26, 22, -59); haloH.material.transparent = true; haloH.material.opacity = 0.4;
  const rngN = rngSemilla(241 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['roca',{r:1.2,color:0xb87a52}],['arbusto',{r:1.1}],['cartel',{texto:'COLORADO'}],['caja',{}],['tronco',{}],['roca',{r:0.9,color:0xc98a5a}],['farol',{}],['planta',{}]];
  const rngS = rngSemilla(241 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 241 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xf2d8a8, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 241 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#7a4a2e', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 27 });
  
  // paredes del cañón del Colorado a ambos lados
  const estratosH = [0xb87a52, 0xc98a5a, 0xa86a42, 0xdda06e, 0xb87a52];
  for (const lado of [-1, 1]) {
    estratosH.forEach((col, i) => {
      const paredH = caja(entorno, 15 - i * 0.8, 3.4, 48, col, lado * (19 + i * 0.7), 1.7 + i * 3.2, -28);
      paredH.rotation.y = lado * 0.08;
    });
  }
  // lago Mead detrás (izquierda) y río abajo (derecha, en primer plano)
  caja(entorno, 44, 0.35, 40, 0x2e8fc4, -26, 7.6, -40);
  caja(entorno, 44, 0.4, 5, 0x7ec3ee, -26, 7.75, -27);
  const olasH = [];
  for (let i = 0; i < 8; i++) {
    const o = bola(entorno, 1, 0xbfe3f2, -40 + (i % 4) * 9, 7.95, -48 + Math.floor(i / 4) * 13);
    o.scale.set(2.8, 0.3, 0.9); olasH.push(o);
  }
  MOV.push(t => olasH.forEach((o, i) => { o.position.x += Math.sin(t * 1.2 + i * 1.8) * 0.014; o.scale.y = 0.3 + Math.sin(t * 2.1 + i) * 0.06; }));
  caja(entorno, 30, 0.3, 34, 0x3d9ad9, 24, 0.12, -20);
  caja(entorno, 30, 0.34, 4, 0x9fd4e8, 24, 0.16, -9);

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -23);
  // la presa en arco: segmentos de hormigón curvos contra el cañón
  const segmentos = [];
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * 0.21;
    const seg = caja(hero, 3.1, 13.5, 3.4, i % 2 ? 0xd8d2c4 : 0xcac2b0,
      Math.sin(a) * 13.5, 6.75, -Math.cos(a) * 4.2 + 4.2);
    seg.rotation.y = -a;
    segmentos.push(seg);
    // juntas verticales y franjas horizontales del hormigón
    caja(hero, 0.22, 13.5, 0.3, 0xa89e88, Math.sin(a) * 13.5 + Math.cos(a) * 1.55, 6.75, -Math.cos(a) * 4.2 + 4.2 + Math.sin(a) * 1.55);
  }
  for (let f = 0; f < 5; f++)
    for (let i = 0; i < 9; i++) {
      const a = (i - 4) * 0.21;
      const franja = caja(hero, 3.15, 0.3, 0.24, 0xb8ae98,
        Math.sin(a) * 13.5 - Math.sin(a) * 1.78, 2.2 + f * 2.6, -Math.cos(a) * 4.2 + 4.2 + Math.cos(a) * 1.78);
      franja.rotation.y = -a;
    }
  // coronación con carretera, farolas y coches que cruzan
  for (let i = 0; i < 9; i++) {
    const a = (i - 4) * 0.21;
    const calzada = caja(hero, 3.2, 0.5, 4.6, 0x46586a, Math.sin(a) * 13.5, 13.75, -Math.cos(a) * 4.2 + 4.2);
    calzada.rotation.y = -a;
  }
  const coches = [];
  for (let i = 0; i < 3; i++) {
    const coche = new THREE.Group(); hero.add(coche);
    caja(coche, 1.9, 0.55, 0.95, [0xd2483d, 0x3d7bd9, 0xf2c53d][i], 0, 0.45, 0);
    caja(coche, 1.05, 0.5, 0.85, 0xbfe3f2, -0.1, 0.95, 0);
    for (const [wx, wz] of [[-0.65, 0.5], [0.65, 0.5], [-0.65, -0.5], [0.65, -0.5]])
      bola(coche, 0.26, 0x2e2a26, wx, 0.26, wz);
    coche.userData.i = i; coches.push(coche);
  }
  MOV.push(t => coches.forEach(coche => {
    const f = ((t * 0.055 + coche.userData.i / 3) % 1);
    const a = -0.84 + f * 1.68;
    coche.position.set(Math.sin(a) * 13.5, 14.0, -Math.cos(a) * 4.2 + 4.2 + (coche.userData.i % 2 ? 1.05 : -1.05));
    coche.rotation.y = -a + (coche.userData.i % 2 ? Math.PI : 0);
  }));
  for (let i = 0; i < 5; i++) {
    const a = (i - 2) * 0.42;
    const farolaH = FND.prop('farol', { h: 3.0, semilla: 30 + i });
    farolaH.position.set(Math.sin(a) * 13.5, 14.0, -Math.cos(a) * 4.2 + 6.3);
    hero.add(farolaH);
  }
  // torres de toma de agua (4) con puentes
  const torres = [];
  for (const tx of [-8.6, -5.2, 5.2, 8.6]) {
    const torre = new THREE.Group(); torre.position.set(tx, 0, -3.6); hero.add(torre);
    cil(torre, 1.35, 1.6, 12.6, 0xd8d2c4, 0, 6.3, 0, 18);
    cil(torre, 1.55, 1.55, 0.7, 0xb8ae98, 0, 12.9, 0, 18);
    const cupula = bola(torre, 1.25, 0x8a6a44, 0, 13.5, 0); cupula.scale.y = 0.72;
    for (let v = 0; v < 4; v++) cajaB(torre, 0.62, 1.5, 0.2, 0x22303e, Math.sin(v * 1.57) * 1.42, 11.3, Math.cos(v * 1.57) * 1.42);
    const puente = caja(torre, 1.5, 0.4, 5.6, 0xcac2b0, 0, 13.1, 3.4);
    torres.push(torre);
  }
  // central a pie de presa con turbinas que giran (se ven en el corte)
  const central = new THREE.Group(); central.position.set(0, 0, 5.6); hero.add(central);
  caja(central, 13.5, 3.6, 3.6, 0xe8e2d2, 0, 1.8, 0);
  caja(central, 14.1, 0.55, 4.1, 0x8a6a44, 0, 3.85, 0);
  const turbinas = [];
  for (let i = 0; i < 5; i++) {
    cajaB(central, 1.9, 2.5, 0.25, 0x22303e, -5 + i * 2.5, 1.75, 1.85);
    const turb = new THREE.Group(); turb.position.set(-5 + i * 2.5, 1.75, 2.05); central.add(turb);
    for (let p = 0; p < 3; p++) {
      const pala = caja(turb, 0.42, 1.85, 0.16, 0xf2c53d, 0, 0, 0);
      pala.rotation.z = p * Math.PI / 3;
    }
    bolaB(turb, 0.34, 0xd2483d, 0, 0, 0.12);
    turbinas.push(turb);
  }
  MOV.push(t => turbinas.forEach((turb, i) => { turb.rotation.z = t * (2.6 + i * 0.22); }));
  // chorros de agua y espuma al pie
  const chorros = [];
  for (let i = 0; i < 16; i++) {
    const ch = bolaB(hero, 0.42, i % 2 ? 0xbfe3f2 : 0xffffff, -6 + (i % 8) * 1.7, 0.5, 8.6 + Math.floor(i / 8) * 1.6, 0.85);
    ch.userData.i = i; chorros.push(ch);
  }
  MOV.push(t => chorros.forEach(ch => {
    ch.position.y = 0.5 + Math.abs(Math.sin(t * 3.1 + ch.userData.i * 1.9)) * 0.75;
    ch.scale.set(1.25, 0.75, 1.25);
  }));
  // tuberías de enfriamiento que se iluminan en el beat 7
  const tuberias = [];
  for (let i = 0; i < 6; i++) {
    const tub = cil(hero, 0.3, 0.3, 11.5, 0x7ec3ee, -5.2 + i * 2.08, 6.4, 2.15, 10);
    tub.material = BASICO(0x7ec3ee, { transparent: true, opacity: 0.0, fog: false });
    tuberias.push(tub);
    const codoT = cil(hero, 0.3, 0.3, 2.2, 0x7ec3ee, -5.2 + i * 2.08 + 0.9, 12.1, 2.15, 10);
    codoT.rotation.z = Math.PI / 2;
    codoT.material = tub.material;
  }
  const gotasFrias = [];
  for (let i = 0; i < 12; i++) {
    const gd = bolaB(hero, 0.24, 0xbfe9f7, -5.2 + (i % 6) * 2.08, 11, 2.35, 0);
    gd.userData.i = i; gotasFrias.push(gd);
  }
  MOV.push((t, b, k) => {
    const ver = b < 6 ? 0 : (b === 6 ? k : 1);
    tuberias.forEach(tub => { tub.material.opacity = ver * 0.9; });
    gotasFrias.forEach(gd => {
      gd.material.opacity = ver;
      gd.position.y = 11.6 - ((t * 0.5 + gd.userData.i / 12) % 1) * 10.4;
    });
    hero.rotation.y = Math.sin(t * 0.35) * 0.012;
  });
  // tendido eléctrico que sale de la central
  for (const tx of [11.5, 16.5]) {
    cil(hero, 0.22, 0.3, 8.5, 0x5a4632, tx, 4.25, 6.5, 8);
    caja(hero, 3.4, 0.3, 0.3, 0x5a4632, tx, 8.1, 6.5);
    caja(hero, 2.6, 0.28, 0.28, 0x5a4632, tx, 7.1, 6.5);
  }
  guia(hero, 6.8, 4.4, 7.6, 11.5, 8.1, 6.5, 0x37424e);
  guia(hero, 11.5, 8.1, 6.5, 16.5, 8.1, 6.5, 0x37424e);
  guia(hero, 11.5, 7.1, 6.5, 16.5, 7.1, 6.5, 0x37424e);
  const chispas = [];
  for (let i = 0; i < 5; i++) {
    const ch = bolaB(hero, 0.2, 0xffd23f, 11.5, 8.1, 6.5);
    ch.userData.i = i; chispas.push(ch);
  }
  MOV.push(t => chispas.forEach(ch => {
    const f = ((t * 0.4 + ch.userData.i / 5) % 1);
    ch.position.set(11.5 + f * 5, 8.1 - Math.sin(f * Math.PI) * 0.55, 6.5);
    ch.scale.setScalar(0.8 + Math.sin(f * Math.PI) * 0.7);
  }));
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#f2c53d', ropa: '#e2762e', acento: '#37424e', camisa: '#f7f1de', chaleco: '#8a5a1e', brazos: 'senala' };
const CARAS_P = ["sorpresa", "normal", "normal", "feliz", "feliz", "preocupada", "normal", "feliz"];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const persGrupo = new THREE.Group(); scene.add(persGrupo);

{
  caja(persGrupo, 3.2, 0.5, 2.4, 0x37424e, 0, -0.28, 0);
  caja(persGrupo, 3.2, 0.14, 2.4, 0xf2c53d, 0, 0.02, 0);
  caja(persGrupo, 0.5, 0.7, 0.5, 0x5a6a7a, -1.05, -0.85, 0.6);
  caja(persGrupo, 0.5, 0.7, 0.5, 0x5a6a7a, 1.05, -0.85, -0.6);
  const lucecita = bolaB(persGrupo, 0.16, 0xff5a4d, -1.55, 0.18, 1.0);
  MOV.push(t => { lucecita.scale.setScalar(1 + Math.sin(t * 4) * 0.35); });
}
const pers = persona(persGrupo, TEX_P[0][0], -0.2, 0.05, 0.3, 0.92);
pers.userData.baseScale = pers.scale.x;
FND.sombra(persGrupo, { x: -0.2, z: 0.3, r: 1.5, op: 0.32, y: 0.05 + 0.05 });
// ---------- medidor visible (escenario / contador) ----------
const NIVELES_MED = null;
// ---------- grupos por beat: 8 planos distintos ----------
const beatGrupos = [];
{
  const builders = [
    (g) => {
etiqueta(g, '221 METROS', -3.6, 17.6, -20, 7); guia(g, -3.6, 17.2, -20, -1.5, 13.9, -22.6);
   const regla = caja(g, 0.55, 13.5, 0.3, 0xf2c53d, -8.8, 6.75, -19.8);
   for (let i = 0; i < 7; i++) caja(g, 1.05, 0.18, 0.34, 0x37424e, -8.8, 1.2 + i * 1.95, -19.8);
   MOV.push(t => { regla.position.y = 6.75 + Math.sin(t * 1.3) * 0.12; });
    },
    (g) => {
etiqueta(g, 'MILES DE OBREROS', 0, 17.6, -20, 9.5); guia(g, 0, 17.2, -20, 0, 14.2, -22.8);
   const obreroTex = texAnim({ piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#f2c53d', ropa: '#3d7bd9', acento: '#f7f1de', brazos: 'gesto', cara: 'feliz' });
   const obrero1 = persona(g, obreroTex[0], -4.6, 0, -16.8, 0.95);
   const obrero2 = persona(g, obreroTex[0], 5.2, 0, -16.4, 0.95);
   MOV.push(t => {
     animarChar(obrero1, [obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex], t, 0, PIE * 0.95);
     animarChar(obrero2, [obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex, obreroTex], t + 1.3, 0, PIE * 0.95);
   });
   const grua = new THREE.Group(); grua.position.set(9.8, 0, -18.6); g.add(grua);
   caja(grua, 0.7, 13, 0.7, 0xf2a03d, 0, 6.5, 0);
   const brazoG = caja(grua, 9.5, 0.6, 0.6, 0xf2a03d, -3.4, 13.1, 0);
   const cableG = cil(grua, 0.06, 0.06, 5.2, 0x37424e, -7.2, 10.4, 0, 6);
   const bloqueG = caja(grua, 2.2, 1.6, 1.8, 0xd8d2c4, -7.2, 7.1, 0);
   MOV.push(t => {
     grua.rotation.y = Math.sin(t * 0.5) * 0.22;
     bloqueG.position.y = 7.1 + Math.sin(t * 0.9) * 0.55;
     cableG.scale.y = 1 + Math.sin(t * 0.9) * 0.1;
   });
    },
    (g) => {
etiqueta(g, 'ARCO CONTRA EL CAÑÓN', 0, 17.6, -20, 11); guia(g, 0, 17.2, -20, 0, 10.5, -21.2);
   flecha(g, -8.5, 8.6, -13.2, 8.6, -19.6, 0xd2483d);
   flecha(g, 8.5, 8.6, 13.2, 8.6, -19.6, 0xd2483d);
   flecha(g, -4.5, 11.4, -9.5, 11.4, -20.2, 0xf2762e);
   flecha(g, 4.5, 11.4, 9.5, 11.4, -20.2, 0xf2762e);
    },
    (g) => {
etiqueta(g, 'LAGO MEAD Y TORRES', -2.4, 17.6, -20, 10.5); guia(g, -4.4, 17.2, -20, -8.6, 14.2, -26.6);
   anilloPulso(g, 2.1, 0x3d8bd9, -8.6, 13.6, -26.4);
   anilloPulso(g, 2.1, 0x3d8bd9, 8.6, 13.6, -26.4);
   flecha(g, -8.6, 10.6, -8.6, 5.6, -25.2, 0x3d8bd9);
   flecha(g, 8.6, 10.6, 8.6, 5.6, -25.2, 0x3d8bd9);
    },
    (g) => {
etiqueta(g, 'TURBINAS = LUZ', 3.4, 17.6, -20, 8.5); guia(g, 2.6, 17.2, -20, 0.5, 4.6, -15.4);
   for (let i = 0; i < 4; i++) {
     const bombilla = bolaB(g, 0.52, 0xffd23f, -6.4 + i * 2.2, 7.6 + (i % 2) * 1.1, -16.2);
     const haloB = bolaB(g, 0.95, 0xffe98a, bombilla.position.x, bombilla.position.y, -16.45, 0.4);
     MOV.push(t => {
       const s = 1 + Math.sin(t * 3.2 + i * 1.8) * 0.22;
       bombilla.scale.setScalar(s); haloB.scale.setScalar(s);
       bombilla.position.y = 7.6 + (i % 2) * 1.1 + Math.sin(t * 1.6 + i * 2.2) * 0.18;
       haloB.position.y = bombilla.position.y;
     });
   }
   flecha(g, 7.2, 6.2, 12.6, 8.6, -16.8, 0xffd23f);
    },
    (g) => {
etiqueta(g, 'UN SIGLO EN ENFRIARSE', 0, 17.6, -20, 11.5); guia(g, 0, 17.2, -20, 0, 10.8, -21.2);
   const termH = cil(g, 0.42, 0.42, 5.6, 0xf7f1de, 7.6, 8.6, -19.4, 14);
   const mercH = cil(g, 0.24, 0.24, 1, 0xd2483d, 7.6, 6.6, -19.15, 10);
   bolaB(g, 0.68, 0xd2483d, 7.6, 5.55, -19.3);
   MOV.push(t => { const alto = 3.6 + Math.sin(t * 1.8) * 0.5; mercH.scale.y = alto; mercH.position.y = 5.9 + alto / 2; });
   for (let i = 0; i < 6; i++) {
     const vaporH = bola(g, 0.75, 0xffffff, -4.5 + i * 1.8, 12.6, -20.6);
     vaporH.material.transparent = true; vaporH.userData.i = i;
     MOV.push(t => {
       const f = ((t * 0.32 + vaporH.userData.i / 6) % 1);
       vaporH.position.y = 12.2 + f * 3.6;
       const s = 0.7 + f * 1.4; vaporH.scale.set(s, s * 0.7, s);
       vaporH.material.opacity = 0.7 * (1 - f);
     });
   }
    },
    (g) => {
etiqueta(g, 'VENAS HELADAS', -3.6, 17.6, -20, 8.5); guia(g, -3.6, 17.2, -20, -2.5, 12.4, -20.8);
   for (let i = 0; i < 5; i++) {
     const copoH = bolaB(g, 0.3, 0xbfe9f7, -6.5 + i * 3.1, 9.5, -19.6);
     MOV.push(t => {
       copoH.position.y = 11.4 - ((t * 0.55 + i / 5) % 1) * 7.5;
       copoH.scale.setScalar(1 + Math.sin(t * 3 + i * 2) * 0.35);
     });
   }
   flecha(g, 6.8, 12.6, 3.2, 10.2, -19.9, 0x7ec3ee);
    },
    (g) => {
etiqueta(g, '¿TÚNEL BAJO EL OCÉANO?', 0, 18.2, -20, 12); guia(g, 0, 17.8, -20, 0, 14.4, -22.8);
   const tunel = anillo(g, 2.5, 0.55, 0x5a6a7a, -8.4, 5.6, -17.8); tunel.rotation.x = 0;
   const tunelIn = cil(g, 2.15, 2.15, 0.3, 0x22303e, -8.4, 5.6, -18.1, 24); tunelIn.rotation.x = Math.PI / 2;
   bolaB(g, 0.5, 0xffd23f, -8.4, 5.6, -17.85);
   MOV.push(t => { tunel.scale.setScalar(1 + Math.sin(t * 2.2) * 0.05); });
   flecha(g, 5.6, 6.4, 9.6, 6.4, -17.6, 0xf2762e);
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
  { p0: [0, 7.5, 5], p1: [0, 7, 1], l0: [0, 5.6, -22], l1: [0, 5.6, -22] },
  { p0: [-11, 6.5, -5], p1: [-9.5, 6, -8], l0: [-1, 5.4, -22], l1: [-1, 5.4, -22] },
  { p0: [11, 7.5, -5], p1: [9.5, 7, -8], l0: [1, 5.6, -22], l1: [1, 5.6, -22] },
  { p0: [0, 15, -3], p1: [0, 13, -7], l0: [0, 4.2, -22], l1: [0, 4.2, -22] },
  { p0: [-6, 2.6, -3], p1: [-5, 3.1, -6.5], l0: [0, 6.2, -22], l1: [0, 6.2, -22] },
  { p0: [12, 11, -1], p1: [10, 10, -5], l0: [0, 5.2, -22], l1: [0, 5.2, -22] },
  { p0: [-12, 11, -1], p1: [-10, 10, -5], l0: [0, 5.2, -22], l1: [0, 5.2, -22] },
  { p0: [0, 9.5, 11], p1: [0, 8.5, 7], l0: [0, 5.8, -24], l1: [0, 5.8, -24] },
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
  animarChar(pers, TEX_P, t, b, 0.05 + PIE * 0.92);
  pers.scale.setScalar(pers.userData.baseScale * (1 + 0.075 * Math.sin(Math.min(1, kBeat * 2.2) * Math.PI) + 0.018 * Math.sin(t * 2.4)));
  
  const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
  const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
  const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
  persGrupo.position.copy(camera.position).addScaledVector(fwd, 12).addScaledVector(right, -2.0).addScaledVector(up2, -3.65 + Math.sin(t * 1.6) * 0.07);
  persGrupo.rotation.y = Math.atan2(camera.position.x - persGrupo.position.x, camera.position.z - persGrupo.position.z);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
