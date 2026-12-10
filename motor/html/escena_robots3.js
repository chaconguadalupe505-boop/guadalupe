
// ================= El robot cirujano que opera dentro de ti (TECNICO OddFrame 2D) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe4ee, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#2c5a7a', medio: '#7fb8d9', abajo: '#dff2f2', nubes: 18, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x5a7a8a, ancho: 360, alto: 60, y: 16, z: -95, semilla: 102 });
  FND.suelo(scene, { color: 0x9fc4c4, manchas: ['#7fa8a8', '#bfe0dc', '#6f9a9e'], radio: 80, x: 0, z: -25, y: -0.02, rep: 12, semilla: 103 });
  
  const rngN = rngSemilla(101 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['planta',{}],['farol',{}],['mesa',{}],['silla',{}],['libros',{}],['ventana',{}],['caja',{}],['puerta',{}]];
  const rngS = rngSemilla(101 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 101 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xbfeef2, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 101 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#2c4a5a', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 6 });
  
  // quirófano: pared de paneles con ventanales y franja luminosa (capa fondo)
  caja(entorno, 64, 26, 1.2, 0xdceef2, 0, 11, -46);
  for (let i = 0; i < 7; i++) {
    cajaB(entorno, 6.4, 9, 0.3, i % 2 ? 0x9fd4e8 : 0xbfe6f2, -24 + i * 8, 15.5, -45.2);
    caja(entorno, 6.8, 0.35, 0.4, 0x5a7a8a, -24 + i * 8, 20.2, -45.1);
    caja(entorno, 6.8, 0.35, 0.4, 0x5a7a8a, -24 + i * 8, 10.8, -45.1);
  }
  cajaB(entorno, 64, 0.8, 0.4, 0x2aa198, 0, 6.2, -45.2);
  for (let i = 0; i < 10; i++) bolaB(entorno, 0.22, 0x7ef0d4, -27 + i * 6, 6.2, -44.9);
  // baldosas del suelo del quirófano
  for (let i = 0; i < 9; i++) caja(entorno, 0.18, 0.06, 34, 0x6f9a9e, -24 + i * 6, 0.05, -22);
  for (let i = 0; i < 6; i++) caja(entorno, 52, 0.06, 0.18, 0x6f9a9e, 0, 0.05, -38 + i * 6);

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -22);
  // mesa de operaciones con paciente bajo manta (capa media)
  caja(hero, 9.5, 0.55, 3.4, 0x5a6a7a, 0, 2.5, 0);
  caja(hero, 9.9, 0.3, 3.8, 0x37424e, 0, 2.2, 0);
  for (const sx of [-3.6, 3.6]) caja(hero, 0.7, 2.1, 2.6, 0x46586a, sx, 1.05, 0);
  const manta = bola(hero, 1, 0x7ec3ee, -0.4, 3.05, 0); manta.scale.set(4.1, 0.85, 1.55);
  const manta2 = bola(hero, 1, 0x5aa8d9, 1.8, 3.15, 0.2); manta2.scale.set(2.2, 0.7, 1.35);
  bola(hero, 0.85, 0xf6c89f, -4.35, 3.35, 0); // cabeza del paciente
  const gorro = bola(hero, 0.88, 0x2aa198, -4.45, 3.6, 0); gorro.scale.set(1, 0.62, 1);
  MOV.push(t => { manta.scale.y = 0.85 + Math.sin(t * 1.5) * 0.045; manta2.scale.y = 0.7 + Math.sin(t * 1.5 + 0.4) * 0.04; }); // respira
  // columna central del robot + carro
  caja(hero, 3.4, 1.1, 3.2, 0xe8eef4, 0, 0.55, -3.6);
  caja(hero, 3.8, 0.35, 3.6, 0x2aa198, 0, 1.25, -3.6);
  for (const [rx, rz] of [[-1.4, -2.4], [1.4, -2.4], [-1.4, -4.8], [1.4, -4.8]])
    bola(hero, 0.42, 0x37424e, rx, 0.42, rz);
  const columna = cil(hero, 0.85, 1.05, 6.4, 0xf4f7fa, 0, 4.6, -3.6, 18);
  cil(hero, 1.0, 1.0, 0.5, 0x2aa198, 0, 6.4, -3.6, 18);
  cil(hero, 0.95, 0.95, 0.4, 0xf2c53d, 0, 3.4, -3.6, 18);
  cajaB(hero, 1.1, 1.5, 0.15, 0x123a4a, 0, 5.1, -2.62);
  for (let i = 0; i < 4; i++) bolaB(hero, 0.11, [0x7ef0d4, 0xffd23f, 0xff5a4d, 0x7ec3ee][i], -0.36 + i * 0.24, 5.45, -2.5);
  // CUATRO brazos articulados sobre el paciente (se mueven siempre, suaves)
  const brazos = [];
  const bases = [[-2.6, 7.6, -3.4], [-0.9, 8.1, -3.7], [0.9, 8.1, -3.7], [2.6, 7.6, -3.4]];
  bases.forEach(([bx, by, bz], i) => {
    const hombro = new THREE.Group(); hombro.position.set(bx, by, bz); hero.add(hombro);
    bola(hombro, 0.55, 0xdfe7ee, 0, 0, 0);
    bola(hombro, 0.34, 0x2aa198, 0, 0, 0.42);
    const seg1 = cil(hombro, 0.3, 0.36, 3.4, 0xf4f7fa, 0, -1.7, 0, 12);
    caja(hombro, 0.75, 0.5, 0.75, 0xf2c53d, 0, -0.6, 0);
    const codo = new THREE.Group(); codo.position.set(0, -3.4, 0); hombro.add(codo);
    bola(codo, 0.46, 0xdfe7ee, 0, 0, 0);
    cil(codo, 0.2, 0.26, 3.0, 0xe8eef4, 0, -1.5, 0, 12);
    const muneca = new THREE.Group(); muneca.position.set(0, -3.0, 0); codo.add(muneca);
    bola(muneca, 0.3, 0x2aa198, 0, 0, 0);
    cil(muneca, 0.07, 0.07, 1.7, 0x9fb2c4, 0, -0.85, 0, 8); // instrumento fino
    const pinza1 = caja(muneca, 0.09, 0.55, 0.09, 0x5a6a7a, -0.13, -1.85, 0); pinza1.rotation.z = 0.3;
    const pinza2 = caja(muneca, 0.09, 0.55, 0.09, 0x5a6a7a, 0.13, -1.85, 0); pinza2.rotation.z = -0.3;
    hombro.rotation.x = -0.55 - (i % 2) * 0.18;
    hombro.rotation.z = (i - 1.5) * 0.16;
    codo.rotation.x = 0.75;
    brazos.push({ hombro, codo, muneca, fase: i * 1.7 });
  });
  MOV.push(t => {
    for (const b of brazos) {
      b.hombro.rotation.x = -0.98 + Math.sin(t * 0.9 + b.fase) * 0.07;
      b.hombro.rotation.z = Math.sin(t * 0.7 + b.fase * 2) * 0.06 + (b.fase / 1.7 - 1.5) * 0.16;
      b.codo.rotation.x = 0.52 + Math.sin(t * 1.1 + b.fase) * 0.1;
      b.muneca.rotation.y = Math.sin(t * 1.6 + b.fase) * 0.8; // la muñeca gira
      b.muneca.rotation.x = Math.cos(t * 1.3 + b.fase) * 0.25;
    }
    columna.rotation.y = Math.sin(t * 0.4) * 0.05;
  });
  // lámpara quirúrgica con haz de luz
  const lampara = new THREE.Group(); lampara.position.set(-6.8, 10.6, -1); hero.add(lampara);
  cil(lampara, 0.16, 0.16, 5.5, 0x9fb2c4, 0, 2.4, 0, 8);
  const foco = cil(lampara, 1.7, 1.25, 0.7, 0xf4f7fa, 0, 0, 0, 20);
  const discoLuz = cil(lampara, 1.35, 1.35, 0.16, 0xfff3b0, 0, -0.38, 0, 20);
  discoLuz.material = BASICO(0xfff3b0, { fog: false });
  for (let i = 0; i < 6; i++) bolaB(lampara, 0.2, 0xffffff, Math.cos(i * 1.05) * 0.85, -0.48, Math.sin(i * 1.05) * 0.85);
  const haz = cil(hero, 1.5, 3.6, 7.2, 0xfff3b0, -4.6, 6.6, -0.6, 18);
  haz.material = BASICO(0xfff3b0, { transparent: true, opacity: 0.13, fog: false, depthWrite: false });
  haz.rotation.z = 0.32;
  MOV.push(t => { lampara.rotation.z = Math.sin(t * 0.6) * 0.05; haz.material.opacity = 0.11 + Math.sin(t * 2) * 0.025; });
  // monitor de constantes con línea de latido animada
  const mon = pantalla(hero, 7.2, 7.6, -2.5, 4.6, 3.1, 0x0e2a3a, -0.35);
  cil(hero, 0.18, 0.18, 5.6, 0x5a6a7a, 7.6, 3.4, -3.2, 8);
  const latido = [];
  for (let i = 0; i < 14; i++) latido.push(cajaB(mon, 0.3, 0.12, 0.06, 0x7ef0d4, -1.95 + i * 0.3, 0.3, 0.14));
  for (let i = 0; i < 3; i++) cajaB(mon, 1.1, 0.42, 0.06, [0xff5a4d, 0xffd23f, 0x7ec3ee][i], -1.4 + i * 1.4, -0.95, 0.14);
  MOV.push(t => {
    latido.forEach((p, i) => {
      const f = (t * 2.2 + i * 0.45) % 6.28;
      p.position.y = 0.3 + (Math.sin(f) > 0.86 ? 0.75 : Math.sin(f * 3) * 0.14);
    });
  });
  // consola del cirujano a la derecha (mandos)
  const consola = new THREE.Group(); consola.position.set(8.6, 0, 2.6); consola.rotation.y = -0.5; hero.add(consola);
  caja(consola, 3.6, 2.6, 2.2, 0xe8eef4, 0, 1.3, 0);
  caja(consola, 3.8, 0.35, 2.4, 0x2aa198, 0, 2.75, 0);
  const visor = pantalla(consola, 0, 4.3, -0.4, 3.2, 2.2, 0x123a4a);
  visor.rotation.x = -0.18;
  for (const sx of [-1.05, 1.05]) {
    bola(consola, 0.34, 0x37424e, sx, 3.15, 0.75);
    const palanca = cil(consola, 0.09, 0.09, 0.9, 0x9fb2c4, sx, 3.6, 0.75, 8);
    MOV.push(t => { palanca.rotation.z = Math.sin(t * 1.8 + sx * 3) * 0.35; palanca.rotation.x = Math.cos(t * 1.5 + sx) * 0.3; });
  }
  // carrito de instrumental + gotero (props del tema)
  caja(hero, -0.1, 0.1, 0.1, 0xffffff, 0, -10, 0);
  const carrito = new THREE.Group(); carrito.position.set(-8.4, 0, 1.8); hero.add(carrito);
  caja(carrito, 3.0, 0.25, 2.0, 0xbfe0dc, 0, 2.2, 0);
  caja(carrito, 3.0, 0.25, 2.0, 0xbfe0dc, 0, 1.1, 0);
  for (const [cx, cz] of [[-1.35, -0.85], [1.35, -0.85], [-1.35, 0.85], [1.35, 0.85]]) {
    cil(carrito, 0.09, 0.09, 2.2, 0x9fb2c4, cx, 1.1, cz, 8);
    bola(carrito, 0.24, 0x37424e, cx, 0.24, cz);
  }
  for (let i = 0; i < 5; i++) caja(carrito, 0.16, 0.7, 0.16, 0xdfe7ee, -1.1 + i * 0.55, 2.65, 0.3 - (i % 2) * 0.6);
  cil(hero, 0.09, 0.09, 6.4, 0x9fb2c4, -6.2, 3.2, 2.2, 8);
  const bolsaSuero = cajaB(hero, 0.85, 1.3, 0.3, 0xbfeef2, -6.2, 5.6, 2.2, 0.85);
  MOV.push(t => { bolsaSuero.position.y = 5.6 + Math.sin(t * 1.2) * 0.05; });
  const gota = bolaB(hero, 0.13, 0x7ec3ee, -6.2, 4.6, 2.2);
  MOV.push(t => { gota.position.y = 4.9 - ((t * 0.7) % 1) * 1.6; });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'cofia', ropa: '#2aa198', acento: '#f7f1de', bata: '#f4f8f8', esteto: true, brazos: 'senala' };
const CARAS_P = ["sorpresa", "normal", "feliz", "sorpresa", "normal", "feliz", "preocupada", "feliz"];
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
etiqueta(g, '4 BRAZOS', -3.4, 12.6, -20, 6); guia(g, -3.4, 12.2, -20, -1.6, 8.6, -25);
   for (let i = 0; i < 4; i++) anilloPulso(g, 0.85, 0xf2c53d, -2.6 + i * 1.73, 8.4 - Math.abs(i - 1.5) * 0.3, -24.6);
   bolaB(g, 0.5, 0xff5a4d, 5.6, 11.4, -19); MOV.push(t => { g.position.y = Math.sin(t * 1.4) * 0.05; });
    },
    (g) => {
etiqueta(g, 'MANDOS DEL CIRUJANO', 2.6, 12.6, -20, 9); guia(g, 3.4, 12.2, -20, 8.4, 5.4, -19.4);
   flecha(g, 6.4, 6.4, 1.8, 8.6, -19.5, 0x2aa198);
   anilloPulso(g, 1.5, 0x2aa198, 8.6, 3.6, -19.2);
    },
    (g) => {
etiqueta(g, 'MUÑECA QUE GIRA MÁS', -2.2, 12.6, -20, 9.5); guia(g, -2.2, 12.2, -20, 0.9, 3.6, -21);
   const arco = new THREE.Mesh(new THREE.TorusGeometry(1.9, 0.14, 8, 30, Math.PI * 1.5), TOON(0xf2762e));
   arco.position.set(2.8, 4.6, -19.6); g.add(arco);
   const puntaA = cono(g, 0.42, 1.0, 0xf2762e, 2.8, 6.55, -19.6); puntaA.rotation.z = -1.2;
   MOV.push(t => { arco.rotation.z = Math.sin(t * 1.6) * 0.5; puntaA.position.x = 2.8 + Math.sin(t * 1.6) * 0.5; });
   bola(g, 0.55, 0xf6c89f, 5.4, 4.2, -19.8); anilloPulso(g, 0.95, 0x9fb2c4, 5.4, 4.2, -19.6);
    },
    (g) => {
etiqueta(g, 'VE 10 VECES MÁS', -2.6, 12.6, -20, 8.5); guia(g, -2.6, 12.2, -20, -0.9, 4.4, -21);
   const lupa = anillo(g, 1.9, 0.22, 0xf2c53d, 4.6, 6.4, -19.4); lupa.rotation.x = 0;
   const cristal = cil(g, 1.75, 1.75, 0.1, 0xbfeef2, 4.6, 6.4, -19.5, 24); cristal.rotation.x = Math.PI / 2;
   cristal.material = BASICO(0xbfeef2, { transparent: true, opacity: 0.35, fog: false });
   const mango = cil(g, 0.2, 0.24, 2.4, 0x7a5230, 6.1, 4.4, -19.4, 10); mango.rotation.z = 0.7;
   bolaB(g, 0.62, 0xff8fa8, 4.6, 6.4, -19.3);
   MOV.push(t => { lupa.position.y = 6.4 + Math.sin(t * 1.5) * 0.22; cristal.position.y = lupa.position.y; mango.position.y = 4.4 + Math.sin(t * 1.5) * 0.22; });
    },
    (g) => {
etiqueta(g, 'SIN TEMBLOR', -3.2, 12.6, -20, 7); guia(g, -3.2, 12.2, -20, -0.9, 3.8, -21);
   for (let i = 0; i < 9; i++) bolaB(g, 0.2, 0xff5a4d, -6.4 + i * 0.62, 7.6 + Math.sin(i * 1.9) * 0.85, -19.6);
   for (let i = 0; i < 9; i++) bolaB(g, 0.2, 0x2aa198, 1.2 + i * 0.62, 7.6, -19.6);
   flecha(g, -0.9, 7.6, 0.9, 7.6, -19.6, 0xf2c53d);
    },
    (g) => {
etiqueta(g, 'CORTES DE 8 MM', -2.8, 12.6, -20, 8.5); guia(g, -2.8, 12.2, -20, -0.4, 3.9, -21.5);
   for (let i = 0; i < 4; i++) { bolaB(g, 0.17, 0xd2483d, -1.8 + i * 0.95, 3.95, -20.3); anilloPulso(g, 0.42, 0xf2c53d, -1.8 + i * 0.95, 3.95, -20.2); }
   const una = bola(g, 0.85, 0xf6c89f, 5.2, 5.6, -19.8); una.scale.set(1, 1.25, 0.55);
   const unaTip = bola(g, 0.6, 0xfbe3d8, 5.2, 6.15, -19.55); unaTip.scale.set(0.85, 0.95, 0.4);
   MOV.push(t => { una.position.y = 5.6 + Math.sin(t * 1.8) * 0.18; unaTip.position.y = 6.15 + Math.sin(t * 1.8) * 0.18; });
    },
    (g) => {
etiqueta(g, 'ÉL NO DECIDE', -3.2, 12.6, -20, 7.5); guia(g, -3.2, 12.2, -20, 0, 8.8, -25.4);
   const cruz1 = caja(g, 2.6, 0.55, 0.3, 0xd2483d, 4.9, 7.4, -19.6); cruz1.rotation.z = 0.78;
   const cruz2 = caja(g, 2.6, 0.55, 0.3, 0xd2483d, 4.9, 7.4, -19.6); cruz2.rotation.z = -0.78;
   anilloPulso(g, 1.75, 0xd2483d, 4.9, 7.4, -19.7);
   MOV.push(t => { const s = 1 + Math.sin(t * 2.6) * 0.08; cruz1.scale.set(s, 1, 1); cruz2.scale.set(s, 1, 1); });
    },
    (g) => {
etiqueta(g, '¿CIRUJANO EN OTRO PAÍS?', 0, 12.8, -20, 10.5); guia(g, 0, 12.3, -20, 0, 9.2, -25);
   const globo = bola(g, 1.9, 0x3d8bd9, -6.2, 7.8, -19.8);
   bola(g, 0.75, 0x57b84a, -6.7, 8.35, -18.25).scale.set(1.3, 0.8, 0.5);
   bola(g, 0.55, 0x57b84a, -5.5, 7.3, -18.3).scale.set(1.1, 0.9, 0.5);
   flecha(g, -4.6, 8.6, 5.8, 6.2, -19.6, 0xf2762e);
   MOV.push(t => { globo.rotation.y = t * 0.35; globo.position.y = 7.8 + Math.sin(t * 1.3) * 0.16; });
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
