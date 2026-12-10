
// ================= Anne Bonny, la pirata que desapareció (ESCENARIO SixEqualsThree) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe0ea, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#35608e', medio: '#8fc3e8', abajo: '#ffe9b0', nubes: 24, semilla: 141 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x3d7ba8, ancho: 360, alto: 60, y: 16, z: -95, semilla: 142 });
  FND.suelo(scene, { color: 0x2e7fc4, manchas: ['#2568a8', '#4a9ad9', '#1f5a94'], radio: 90, x: 0, z: -30, y: -1.6, rep: 12, semilla: 143 });
  bola(entorno, 3.2, 0xffd23f, 25, 20, -56); const haloP = bola(entorno, 5.0, 0xffe98a, 25, 20, -57); haloP.material.transparent = true; haloP.material.opacity = 0.35;
  const rngN = rngSemilla(141 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['roca',{r:1.2}],['caja',{}],['tronco',{}],['arbusto',{r:1.3}],['arbol',{h:6}],['cartel',{texto:'CARIBE'}],['cubo',{color:0xd2483d}],['cerca',{}]];
  const rngS = rngSemilla(141 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 141 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xffffff, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 141 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#3a2c1e', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 12 });
  
  // olas del mar alrededor del barco
  const olasP = [];
  for (let i = 0; i < 16; i++) {
    const o = bola(entorno, 1, i % 2 ? 0x7ec3ee : 0xbfe3f2, -34 + (i % 8) * 9.5, -1.35, -40 + Math.floor(i / 8) * 22);
    o.scale.set(3.0, 0.4, 1.0); olasP.push(o);
  }
  MOV.push(t => olasP.forEach((o, i) => { o.position.y = -1.35 + Math.sin(t * 1.6 + i * 1.9) * 0.22; o.position.x += Math.sin(t * 0.8 + i) * 0.015; }));
  // isla lejana con palmera
  const islaP = cil(entorno, 9, 12, 2.2, 0xd9bd7f, -30, -0.8, -52, 20); islaP.scale.z = 0.6;
  const palmera = FND.prop('arbol', { h: 8, semilla: 44 }); palmera.position.set(-30, 0.4, -52); entorno.add(palmera);

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -19);
  const barco = new THREE.Group(); hero.add(barco);
  // casco y cubierta de tablones
  caja(barco, 21, 2.6, 7.5, 0x6e4525, 0, 0.4, 0);
  caja(barco, 21.6, 0.7, 8.1, 0x8a5a33, 0, 1.95, 0);
  for (let i = 0; i < 11; i++) caja(barco, 0.22, 0.14, 7.6, 0x5a3a20, -9.5 + i * 1.9, 2.36, 0);
  caja(barco, 21.6, 0.9, 0.5, 0x4a2c1a, 0, 2.75, 3.85);
  caja(barco, 21.6, 0.9, 0.5, 0x4a2c1a, 0, 2.75, -3.85);
  for (let i = 0; i < 9; i++) caja(barco, 0.34, 1.5, 0.34, 0x6e4525, -9.6 + i * 2.4, 3.1, 3.85);
  // proa y popa elevadas con farol
  const proa = caja(barco, 4.6, 3.4, 6.4, 0x7a4f2a, 11.6, 1.5, 0); proa.rotation.z = -0.16;
  caja(barco, 4.2, 3.8, 6.8, 0x7a4f2a, -11.4, 1.9, 0);
  caja(barco, 3.4, 2.2, 5.4, 0x8a5a33, -11.4, 4.6, 0);
  for (let i = 0; i < 3; i++) cajaB(barco, 0.85, 1.0, 0.2, 0xffdf9e, -12.6 + i * 1.25, 4.7, 2.78);
  const farolP = FND.prop('farol', { h: 3.4, semilla: 5 }); farolP.position.set(-11.4, 5.7, 0); barco.add(farolP);
  // mástil mayor, vela grande que se hincha y bandera pirata
  cil(barco, 0.32, 0.45, 15.5, 0x5a3a20, -1, 9.6, -1.2, 10);
  const verga = cil(barco, 0.16, 0.16, 10.5, 0x5a3a20, -1, 14.6, -1.2, 8); verga.rotation.z = Math.PI / 2;
  const vela = caja(barco, 9.2, 6.4, 0.28, 0xf7f1de, -1, 11.1, -1.05);
  caja(barco, 9.2, 0.85, 0.34, 0xd2483d, -1, 13.6, -1.02);
  caja(barco, 9.2, 0.85, 0.34, 0xd2483d, -1, 8.7, -1.02);
  const bandera = caja(barco, 3.1, 1.9, 0.14, 0x22242e, 0.75, 16.9, -1.2);
  bolaB(barco, 0.52, 0xffffff, 0.55, 17.05, -1.05);
  bolaB(barco, 0.14, 0x22242e, 0.38, 17.15, -0.98); bolaB(barco, 0.14, 0x22242e, 0.72, 17.15, -0.98);
  const hueso1 = cajaB(barco, 1.5, 0.2, 0.1, 0xffffff, 0.55, 16.35, -1.05); hueso1.rotation.z = 0.5;
  const hueso2 = cajaB(barco, 1.5, 0.2, 0.1, 0xffffff, 0.55, 16.35, -1.05); hueso2.rotation.z = -0.5;
  // mástil de proa con vela menor
  cil(barco, 0.26, 0.38, 11.5, 0x5a3a20, 7.6, 7.8, -1.4, 10);
  const vela2 = caja(barco, 6.2, 4.6, 0.26, 0xf2e8d2, 7.6, 9.4, -1.25);
  caja(barco, 6.2, 0.7, 0.32, 0x2c4a73, 7.6, 11.2, -1.22);
  // cuerdas (líneas guía gruesas)
  guia(barco, -1, 17.2, -1.2, 12.5, 3.6, 2.5, 0x3a2c1e);
  guia(barco, -1, 17.2, -1.2, -12.5, 5.6, 2.5, 0x3a2c1e);
  guia(barco, 7.6, 13.4, -1.4, 13.2, 3.4, 2.2, 0x3a2c1e);
  // cañones, barriles y cofre del tesoro en cubierta
  for (const cx of [-6.5, 4.8]) {
    const canon = cil(barco, 0.34, 0.48, 2.9, 0x2e2a26, cx, 3.15, 3.1, 12);
    canon.rotation.x = Math.PI / 2 - 0.14;
    caja(barco, 1.3, 0.75, 1.7, 0x6e4525, cx, 2.75, 2.2);
    bola(barco, 0.42, 0x2e2a26, cx + 1.15, 2.75, 2.6);
    bola(barco, 0.42, 0x2e2a26, cx + 1.15, 3.45, 2.6);
    bola(barco, 0.42, 0x2e2a26, cx + 1.9, 2.75, 2.6);
  }
  for (const [bx, bz] of [[-8.6, 1.6], [-7.4, 2.5], [9.2, 1.8], [6.2, -2.9]]) {
    cil(barco, 0.78, 0.86, 1.7, 0x9a6a3a, bx, 3.25, bz, 14);
    anillo(barco, 0.84, 0.07, 0x4a2c1a, bx, 3.7, bz);
    anillo(barco, 0.86, 0.07, 0x4a2c1a, bx, 2.85, bz);
  }
  const cofre = new THREE.Group(); cofre.position.set(-4.4, 2.4, 2.7); cofre.rotation.y = 0.4; barco.add(cofre);
  caja(cofre, 2.1, 1.05, 1.4, 0x6e4525, 0, 0.55, 0);
  const tapaC = cil(cofre, 0.72, 0.72, 2.1, 0x7a4f2a, 0, 1.1, 0, 14); tapaC.rotation.z = Math.PI / 2;
  caja(cofre, 0.4, 0.62, 0.18, 0xf2c53d, 0, 0.85, 0.74);
  for (let i = 0; i < 7; i++) bolaB(cofre, 0.2, 0xffd23f, -0.8 + i * 0.27, 1.32 + Math.sin(i * 2.4) * 0.1, 0.45);
  // timón
  const timon = anillo(barco, 1.25, 0.14, 0x8a5a33, -9.2, 4.3, 1.2); timon.rotation.x = 0; timon.rotation.y = 0.5;
  for (let i = 0; i < 6; i++) {
    const radio = caja(barco, 0.13, 3.1, 0.13, 0x6e4525, -9.2, 4.3, 1.2);
    radio.rotation.z = i * Math.PI / 6; radio.rotation.y = 0.5;
  }
  // muelle de tablones en primer plano donde pelea Anne
  caja(hero, 17, 0.55, 3.6, 0x8a5a33, 0, -0.28, 4.7);
  for (let i = 0; i < 9; i++) caja(hero, 0.22, 0.14, 3.6, 0x6e4525, -7.6 + i * 1.9, 0.05, 4.7);
  for (const px of [-7.5, -2.5, 2.5, 7.5]) cil(hero, 0.34, 0.4, 2.6, 0x5a3a20, px, -1.4, 6.1, 10);
  MOV.push(t => {
    barco.rotation.z = Math.sin(t * 0.75) * 0.022; // balanceo en el mar
    barco.rotation.x = Math.sin(t * 0.55 + 1) * 0.012;
    barco.position.y = Math.sin(t * 0.9) * 0.16;
    vela.scale.x = 1 + Math.sin(t * 1.7) * 0.025;
    vela2.scale.x = 1 + Math.sin(t * 1.9 + 1) * 0.03;
    bandera.rotation.y = Math.sin(t * 3.1) * 0.35;
    timon.rotation.z = Math.sin(t * 0.8) * 0.4;
  });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'largo', ropa: '#8a2432', acento: '#f2c53d', camisa: '#f7f1de', chaleco: '#4a2c1a', brazos: 'gesto' };
const CARAS_P = ["preocupada", "feliz", "preocupada", "sorpresa", "preocupada", "normal", "mareado", "feliz"];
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
  barraMedidor = caja(medidor, 0.8, 1, 0.3, 0xd2483d, 0, 0.5, 0);
  const cab = FND.prop('cartel', { texto: 'PELIGRO', semilla: 33, ancho: 3.6, alto: 1.1, h: 0.9 });
  cab.scale.setScalar(0.62); cab.position.set(0, 5.7, 0); medidor.add(cab);
  const etiquetas = [
    ['ABORDAJE', 0.55],
    ['CAPTURA', 1.85],
    ['JUICIO', 3.15],
    ['HORCA', 4.45]
  ];
  etiquetas.forEach(([txt, hy], i) => {
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.4, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.4); c.position.set(1.8, hy - 0.55, 0); medidor.add(c);
    caja(medidor, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
}
const NIVELES_MED = [0.35, 0.2, 0.55, 0.8, 0.95, 0.6, 0.25, 0.1];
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
etiqueta(g, '¡AL ABORDAJE!', -3.6, 9.8, -16.5, 7.5); guia(g, -3.6, 9.4, -16.5, 0, 4.6, -14.5);
   const espada = caja(g, 0.14, 2.3, 0.3, 0xdfe7ee, 1.7, 3.9, -14.2); espada.rotation.z = -0.65;
   caja(g, 0.85, 0.16, 0.4, 0xf2c53d, 1.05, 3.15, -14.2);
   for (let i = 0; i < 5; i++) bolaB(g, 0.16, 0xffd23f, 2.6 + Math.cos(i * 2.2) * 0.7, 4.9 + Math.sin(i * 2.2) * 0.7, -14.1);
   MOV.push(t => { espada.rotation.z = -0.65 + Math.sin(t * 3.4) * 0.3; });
   const escudo = cil(g, 1.05, 1.05, 0.22, 0x8a5a33, -2.3, 3.2, -14.1, 18); escudo.rotation.x = Math.PI / 2;
   bola(g, 0.34, 0xf2c53d, -2.3, 3.2, -13.9);
    },
    (g) => {
etiqueta(g, 'MARINERA PIRATA', -3.4, 9.8, -16.5, 8); guia(g, -3.4, 9.4, -16.5, -1.6, 4.8, -14.5);
   const sombrero = new THREE.Group(); sombrero.position.set(-1.6, 5.15, -14.4); g.add(sombrero);
   const ala = cil(sombrero, 1.35, 1.45, 0.22, 0x2e2a26, 0, 0, 0, 18); ala.scale.z = 0.8;
   cil(sombrero, 0.78, 0.92, 0.85, 0x37424e, 0, 0.5, 0, 16);
   bolaB(sombrero, 0.3, 0xffffff, 0, 0.55, 0.85);
   MOV.push(t => { sombrero.position.y = 5.15 + Math.abs(Math.sin(t * 2.2)) * 0.14; sombrero.rotation.z = Math.sin(t * 1.8) * 0.09; });
   const mapa = caja(g, 2.6, 1.8, 0.12, 0xf2e2b8, 2.9, 3.4, -14.3); mapa.rotation.z = 0.12;
   bolaB(g, 0.22, 0xd2483d, 3.5, 3.8, -14.15);
   const ruta = cajaB(g, 1.7, 0.14, 0.08, 0x8a5a33, 2.75, 3.3, -14.15); ruta.rotation.z = 0.45;
    },
    (g) => {
etiqueta(g, 'ANNE Y MARY', -3.8, 9.8, -16.5, 7); guia(g, -3.8, 9.4, -16.5, 1.2, 4.8, -14.5);
   const maryTex = texAnim({ piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'mono', ropa: '#2c4a73', acento: '#f7f1de', camisa: '#f7f1de', brazos: 'gesto', cara: 'preocupada' });
   const mary = persona(g, maryTex[0], 3.6, 2.35, -15.2, 1.12);
   MOV.push(t => animarChar(mary, [maryTex, maryTex, maryTex, maryTex, maryTex, maryTex, maryTex, maryTex], t, 0, 2.35 + PIE * 1.12));
   const espada2 = caja(g, 0.14, 2.1, 0.3, 0xdfe7ee, 5.2, 5.6, -14.9); espada2.rotation.z = 0.6;
   MOV.push(t => { espada2.rotation.z = 0.6 + Math.sin(t * 3.1 + 2) * 0.3; });
    },
    (g) => {
etiqueta(g, '¡NOS ATACAN!', -3.6, 9.8, -16.5, 7); guia(g, -3.6, 9.4, -16.5, 0, 4.8, -14.5);
   const humoC = [];
   for (let i = 0; i < 8; i++) {
     const h = bola(g, 0.75, 0xe8e2d8, 4.8, 3.4, -15.6);
     h.material.transparent = true; h.userData.i = i; humoC.push(h);
   }
   MOV.push(t => humoC.forEach(h => {
     const f = ((t * 0.35 + h.userData.i / 8) % 1);
     h.position.set(4.8 + f * 3.6, 3.4 + f * 2.6, -15.6 + Math.sin(f * 8) * 0.4);
     const s = 0.6 + f * 1.7; h.scale.set(s, s * 0.75, s);
     h.material.opacity = 0.75 * (1 - f);
   }));
   bolaB(g, 0.55, 0xff8a3d, 4.9, 3.5, -15.4);
   for (let i = 0; i < 6; i++) bolaB(g, 0.15, 0xffd23f, 4.9 + Math.cos(i * 1.05) * 1.1, 3.5 + Math.sin(i * 1.05) * 1.1, -15.3);
    },
    (g) => {
etiqueta(g, 'CONDENADA', -3.8, 9.8, -16.5, 6.5); guia(g, -3.8, 9.4, -16.5, -0.8, 4.8, -14.8);
   for (let i = 0; i < 7; i++) cil(g, 0.11, 0.11, 5.6, 0x37424e, -3.3 + i * 0.85, 2.8, -13.6, 8);
   caja(g, 5.6, 0.4, 0.4, 0x2e2a26, -0.75, 5.55, -13.6);
   caja(g, 5.6, 0.4, 0.4, 0x2e2a26, -0.75, 0.35, -13.6);
   const mazo = new THREE.Group(); mazo.position.set(3.9, 4.6, -14.6); g.add(mazo);
   cil(mazo, 0.13, 0.13, 2.0, 0x8a5a33, 0, -0.7, 0, 8);
   const cabezaM = cil(mazo, 0.52, 0.52, 1.35, 0x6e4525, 0, 0.45, 0, 14); cabezaM.rotation.z = Math.PI / 2;
   MOV.push(t => { mazo.rotation.z = -0.5 + Math.abs(Math.sin(t * 2.4)) * 0.55; });
    },
    (g) => {
etiqueta(g, 'LA EJECUCIÓN ESPERA', -2.6, 9.8, -16.5, 9); guia(g, -2.6, 9.4, -16.5, 0.6, 4.8, -14.8);
   const reloj = cil(g, 1.35, 1.35, 0.35, 0xf7f1de, 4.1, 5.6, -14.8, 22); reloj.rotation.x = Math.PI / 2;
   anillo(g, 1.4, 0.16, 0xf2c53d, 4.1, 5.6, -14.75).rotation.x = 0;
   const agujaH = caja(g, 0.14, 0.95, 0.1, 0x37424e, 4.1, 5.95, -14.55); agujaH.geometry.translate(0, 0.3, 0);
   const agujaM = caja(g, 0.11, 1.25, 0.1, 0xd2483d, 4.1, 5.95, -14.5); agujaM.geometry.translate(0, 0.42, 0);
   MOV.push(t => { agujaM.rotation.z = -t * 0.9; agujaH.rotation.z = -t * 0.075 - 1.2; });
   bolaB(g, 0.34, 0xf2a8c0, 0.6, 2.5, -13.9); anilloPulso(g, 0.75, 0xf2a8c0, 0.6, 2.5, -13.85);
    },
    (g) => {
etiqueta(g, 'SIN NINGÚN REGISTRO', -2.4, 9.8, -16.5, 9.5); guia(g, -2.4, 9.4, -16.5, 2.6, 4.8, -15.5);
   const nieblaB = [];
   for (let i = 0; i < 9; i++) {
     const n = bola(g, 1.3, 0xeef4f8, -4 + i * 1.35, 2.4 + (i % 3) * 0.9, -14.6);
     n.material.transparent = true; n.material.opacity = 0.5; n.scale.set(1.2, 0.48, 1); n.userData.i = i; nieblaB.push(n);
   }
   MOV.push(t => nieblaB.forEach(n => {
     n.position.x = -4 + n.userData.i * 1.35 + Math.sin(t * 0.7 + n.userData.i * 1.6) * 0.85;
     n.material.opacity = 0.24 + Math.sin(t * 1.1 + n.userData.i) * 0.1;
   }));
   const papel = caja(g, 2.2, 2.9, 0.12, 0xf7f1de, -4.6, 5.4, -15.2); papel.rotation.z = -0.1;
   bolaB(g, 0.55, 0xd2483d, -4.6, 6.15, -15.05);
   for (let i = 0; i < 4; i++) cajaB(g, 1.5, 0.16, 0.06, 0x8a939c, -4.6, 5.3 - i * 0.42, -15.08);
    },
    (g) => {
etiqueta(g, '¿DÓNDE FUE?', -3.8, 9.8, -16.5, 6.5); guia(g, -3.8, 9.4, -16.5, 2.2, 4.4, -15);
   const interrog = [];
   for (let i = 0; i < 4; i++) {
     const q = FND.prop('cartel', { texto: '?', semilla: 90 + i, ancho: 1.6, alto: 1.6, h: 0.7 });
     q.position.set(-1.5 + i * 2.1, 5.2 + (i % 2) * 1.1, -15.4); g.add(q); interrog.push(q);
   }
   MOV.push(t => interrog.forEach((q, i) => { q.position.y = 5.2 + (i % 2) * 1.1 + Math.sin(t * 2 + i * 1.8) * 0.28; q.rotation.z = Math.sin(t * 1.7 + i) * 0.14; }));
   flecha(g, 5.6, 3.2, 8.6, 3.2, -14.6, 0xf2762e);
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
  
  const CHARPOS = [[0, -14.5], [-1.6, -14.5], [1.2, -14.5], [0, -14.5], [-0.8, -14.8], [0.6, -14.8], [2.6, -15.5], [7.5, -13]];
  persGrupo.position.set(CHARPOS[b][0] + Math.sin(t * 1.1) * 0.14, 0 + Math.abs(Math.sin(t * 2.2)) * 0.06, CHARPOS[b][1]);
  persGrupo.rotation.z = Math.sin(t * 1.4) * 0.03;
  persGrupo.rotation.y = Math.sin(t * 0.7) * 0.12;
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
