
// ================= Cómo se momificaba un faraón en setenta días (SISTEMA Lazy Motion) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8d8ae, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#7a5a8a', medio: '#d9a86a', abajo: '#ffe3ae', nubes: 18, semilla: 221 });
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
const CUMULATIVO = true;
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xc9a86a, ancho: 360, alto: 58, y: 16, z: -95, semilla: 222 });
  FND.suelo(scene, { color: 0xe3cd96, manchas: ['#d4ba7c', '#f0dcac', '#c4a868'], radio: 88, x: 0, z: -25, y: -0.02, rep: 12, semilla: 223 });
  bola(entorno, 3.6, 0xffc46b, 26, 19, -58); const haloM = bola(entorno, 5.8, 0xffe98a, 26, 19, -59); haloM.material.transparent = true; haloM.material.opacity = 0.4;
  const rngN = rngSemilla(221 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['roca',{r:1.0,color:0xc9a86a}],['arbusto',{r:1.1}],['tronco',{}],['cartel',{texto:'EGIPTO'}],['caja',{}],['planta',{}],['flor',{color:0xf2c53d}],['cerca',{}]];
  const rngS = rngSemilla(221 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 221 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xf2d894, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 221 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#8a6a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 24 });
  
  // pirámides y esfinge al fondo (capa lejana del tema)
  for (const [px, pz, ph] of [[-24, -52, 17], [-7, -58, 22], [17, -54, 14], [31, -48, 10]]) {
    const pir = cono(entorno, ph * 0.78, ph, 0xd9bd7f, px, ph / 2 - 0.4, pz);
    pir.rotation.y = Math.PI / 4; pir.scale.z = 0.82;
    const puntaPir = cono(entorno, ph * 0.2, ph * 0.26, 0xf2c53d, px, ph - ph * 0.13 - 0.4, pz);
    puntaPir.rotation.y = Math.PI / 4; puntaPir.scale.z = 0.82;
  }
  const esfinge = new THREE.Group(); esfinge.position.set(-19, 0, -36); esfinge.rotation.y = 0.5; entorno.add(esfinge);
  caja(esfinge, 7.5, 2.6, 3.2, 0xc9a86a, 0, 1.3, 0);
  caja(esfinge, 3.4, 1.1, 1.15, 0xd4ba7c, 4.6, 0.55, 1.0);
  caja(esfinge, 3.4, 1.1, 1.15, 0xd4ba7c, 4.6, 0.55, -1.0);
  bola(esfinge, 1.55, 0xd9bd7f, 3.3, 4.3, 0);
  caja(esfinge, 1.9, 2.6, 3.3, 0x2c4a73, 2.75, 4.15, 0);
  caja(esfinge, 1.95, 0.55, 3.35, 0xf2c53d, 2.75, 5.15, 0);
  // palmeras del Nilo
  for (const [px, pz] of [[14.5, -13], [-15, -15], [18, -28]]) {
    const troncoM = cil(entorno, 0.24, 0.38, 6.2, 0x8a6a44, px, 3.1, pz, 8); troncoM.rotation.z = 0.14;
    for (let i = 0; i < 6; i++) {
      const hojaM = bola(entorno, 1, 0x3f9e4d, px + 0.45 + Math.cos(i * 1.05) * 2.0, 6.5 + Math.sin(i * 2.1) * 0.3, pz + Math.sin(i * 1.05) * 2.0);
      hojaM.scale.set(2.2, 0.3, 0.8); hojaM.rotation.y = -i * 1.05;
    }
    bola(entorno, 0.34, 0xf2a03d, px + 0.7, 5.9, pz + 0.4);
    bola(entorno, 0.3, 0xf2a03d, px + 0.25, 5.8, pz - 0.45);
  }
  // franja del río Nilo a la derecha
  caja(entorno, 26, 0.28, 52, 0x2e8fc4, 33, 0.07, -28);
  caja(entorno, 26, 0.32, 4.5, 0x7ec3ee, 33, 0.11, -16);

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(-1.2, 0, -22);
  // taller de momificación: mesa de piedra con el cuerpo bajo lino (centro)
  caja(hero, 10.5, 0.7, 4.2, 0xb8a888, 0, 2.15, 0);
  caja(hero, 11.1, 0.45, 4.7, 0x9a8a68, 0, 1.65, 0);
  for (const sx of [-4.2, 4.2]) caja(hero, 1.1, 1.5, 3.4, 0xa89878, sx, 0.75, 0);
  for (let i = 0; i < 8; i++) cajaB(hero, 0.85, 0.55, 0.18, [0xf2c53d, 0x2c4a73, 0xd2483d, 0x2aa198][i % 4], -4.4 + i * 1.26, 1.68, 2.42);
  // el cuerpo: forma alargada que gana vendas beat a beat
  const cuerpo = bola(hero, 1, 0xd9b88a, 0.3, 3.05, 0); cuerpo.scale.set(4.3, 0.92, 1.5);
  const cabezaM = bola(hero, 0.92, 0xe0bc8e, -4.55, 3.3, 0);
  const vendas = [];
  for (let i = 0; i < 11; i++) {
    const v = anillo(hero, 1.18, 0.3, i % 2 ? 0xf7f1de : 0xeadfc2, -3.3 + i * 0.72, 3.05, 0);
    v.rotation.x = 0; v.rotation.y = Math.PI / 2; v.scale.set(1, 0.82, 1.28);
    v.visible = false; vendas.push(v);
  }
  const mascara = bola(hero, 0.98, 0xf2c53d, -4.62, 3.42, 0.18); mascara.scale.set(0.92, 1.05, 0.82);
  mascara.visible = false;
  MOV.push((t, b, k) => {
    const nVendas = b < 6 ? 0 : (b === 6 ? Math.floor(k * 11) + 1 : 11);
    vendas.forEach((v, i) => { v.visible = i < nVendas; });
    mascara.visible = b >= 7;
    cuerpo.scale.y = 0.92 + Math.sin(t * 1.2) * 0.015;
    // natrón: montón de sal que cubre el cuerpo en el beat 5
    salMonton.visible = b === 4 || b === 5;
    if (salMonton.visible) {
      const crece = b === 4 ? 0.4 + k * 0.6 : 1 - k * 0.75;
      salMonton.scale.set(4.5 * crece, 1.25 * crece, 1.75 * crece);
    }
  });
  const salMonton = bola(hero, 1, 0xffffff, 0.3, 3.35, 0);
  salMonton.visible = false;
  for (let i = 0; i < 8; i++) bola(hero, 0.34, 0xf2ecd8, -3.4 + i * 0.95, 4.05 - Math.abs(i - 3.5) * 0.16, 0.9).visible = false;
  // vasos canopos con cabezas de dioses (eslabón que se queda)
  const canopos = [];
  const cabezasDios = [0xf2c53d, 0x37424e, 0xc96a2c, 0x8a6a7a];
  cabezasDios.forEach((col, i) => {
    const vaso = new THREE.Group(); vaso.position.set(-6.9 + i * 1.85, 0, 4.3); hero.add(vaso);
    cil(vaso, 0.62, 0.78, 2.1, 0xe8dcc0, 0, 1.05, 0, 16);
    cil(vaso, 0.68, 0.68, 0.3, 0x2c4a73, 0, 1.75, 0, 16);
    bola(vaso, 0.58, col, 0, 2.55, 0);
    if (i === 1) { // chacal: orejas largas y hocico
      cono(vaso, 0.2, 0.95, col, -0.3, 3.35, 0); cono(vaso, 0.2, 0.95, col, 0.3, 3.35, 0);
      const hocico = caja(vaso, 0.5, 0.42, 1.05, col, 0, 2.42, 0.72);
    } else if (i === 2) { // halcón: pico
      const pico = cono(vaso, 0.3, 0.85, 0xf2a03d, 0, 2.5, 0.72); pico.rotation.x = Math.PI / 2.4;
    } else if (i === 0) { // humano: peluca
      const peluca = bola(vaso, 0.64, 0x2c4a73, 0, 2.72, -0.12); peluca.scale.set(1, 0.85, 1);
    } else { // babuino: melena
      const melena = bola(vaso, 0.78, 0xb8a888, 0, 2.6, -0.18); melena.scale.set(1.1, 1, 0.8);
    }
    bolaB(vaso, 0.11, 0x22242e, -0.22, 2.68, 0.52); bolaB(vaso, 0.11, 0x22242e, 0.22, 2.68, 0.52);
    canopos.push(vaso);
  });
  MOV.push((t, b, k) => canopos.forEach((v, i) => {
    const entra = b < 2 ? 0.25 : (b === 2 ? 0.25 + k * 0.75 : 1);
    v.scale.setScalar(entra * (1 + Math.sin(t * 1.9 + i * 1.6) * 0.03));
    v.position.y = Math.abs(Math.sin(t * 1.9 + i * 1.6)) * 0.07;
  }));
  // sarcófago pintado a la derecha (destino final)
  const sarcofago = new THREE.Group(); sarcofago.position.set(8.3, 0, 1.6); sarcofago.rotation.y = -0.38; hero.add(sarcofago);
  caja(sarcofago, 3.1, 6.4, 1.9, 0x2c4a73, 0, 3.2, 0);
  caja(sarcofago, 3.35, 0.65, 2.1, 0xf2c53d, 0, 6.55, 0);
  const rostroS = bola(sarcofago, 1.05, 0xf2c53d, 0, 5.35, 0.85); rostroS.scale.set(0.95, 1.1, 0.6);
  caja(sarcofago, 2.5, 2.9, 0.35, 0x1e3a5c, 0, 5.3, 0.55);
  bolaB(sarcofago, 0.16, 0x22242e, -0.38, 5.6, 1.42); bolaB(sarcofago, 0.16, 0x22242e, 0.38, 5.6, 1.42);
  for (let i = 0; i < 5; i++) cajaB(sarcofago, 2.3, 0.52, 0.2, [0xf2c53d, 0xd2483d, 0x2aa198, 0xf2c53d, 0xd2483d][i], 0, 3.9 - i * 0.78, 1.0);
  const tapaSar = caja(sarcofago, 3.15, 6.45, 0.4, 0xf2c53d, 2.6, 3.2, 0.9);
  MOV.push((t, b, k) => {
    const abre = b < 7 ? 0 : k;
    tapaSar.position.x = 0 + abre * 2.9;
    tapaSar.rotation.y = abre * 0.85;
    sarcofago.position.y = Math.sin(t * 1.1) * 0.05;
  });
  // antorchas con llama viva + ánforas de aceites y rollos de lino
  const llamas = [];
  for (const tx of [-8.6, 6.4]) {
    cil(hero, 0.16, 0.22, 4.6, 0x5a3a20, tx, 2.3, 3.6, 10);
    cil(hero, 0.55, 0.3, 0.8, 0x8a5a33, tx, 4.95, 3.6, 12);
    const llama = cono(hero, 0.52, 1.7, 0xff8a3d, tx, 6.05, 3.6);
    llama.material = BASICO(0xff8a3d, { transparent: true, opacity: 0.92, fog: false });
    const llama2 = cono(hero, 0.3, 1.15, 0xffd23f, tx, 5.95, 3.65);
    llama2.material = BASICO(0xffd23f, { fog: false });
    llamas.push({ llama, llama2, tx });
  }
  MOV.push(t => llamas.forEach(({ llama, llama2, tx }, i) => {
    llama.scale.set(1 + Math.sin(t * 9 + i * 3) * 0.16, 1 + Math.sin(t * 11 + i) * 0.2, 1);
    llama.rotation.z = Math.sin(t * 7 + i * 2) * 0.12;
    llama2.scale.y = 1 + Math.cos(t * 12 + i) * 0.22;
  }));
  for (let i = 0; i < 4; i++) {
    const anfora = new THREE.Group(); anfora.position.set(-8.9 + i * 1.5, 0, -3.4); hero.add(anfora);
    const panza = bola(anfora, 0.72, [0xc96a2c, 0x2aa198, 0xb87a52, 0x8a6a7a][i], 0, 0.85, 0);
    panza.scale.set(1, 1.25, 1);
    cil(anfora, 0.3, 0.42, 0.85, 0xe8dcc0, 0, 1.95, 0, 12);
    anillo(anfora, 0.36, 0.08, 0xf2c53d, 0, 2.32, 0);
  }
  for (let i = 0; i < 4; i++) {
    const rollo = cil(hero, 0.55, 0.55, 2.3, i % 2 ? 0xf7f1de : 0xeadfc2, 5.4 + (i % 2) * 1.25, 0.58 + Math.floor(i / 2) * 1.05, 4.5, 16);
    rollo.rotation.z = Math.PI / 2;
    anillo(hero, 0.57, 0.07, 0xd2483d, 5.4 + (i % 2) * 1.25, 0.58 + Math.floor(i / 2) * 1.05, 4.5).rotation.y = Math.PI / 2;
  }
  // obelisco con jeroglíficos de colores
  const obelisco = caja(hero, 1.5, 9.5, 1.5, 0xd9bd7f, -10.6, 4.75, -2.5);
  cono(hero, 1.25, 1.7, 0xf2c53d, -10.6, 10.3, -2.5).rotation.y = Math.PI / 4;
  for (let i = 0; i < 7; i++) cajaB(hero, 0.8, 0.7, 0.18, [0x2c4a73, 0xd2483d, 0x2aa198, 0xf2a03d][i % 4], -10.6, 8.4 - i * 1.15, -1.68);
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'cofia', ropa: '#f2c53d', acento: '#2c4a73', camisa: '#f7f1de', colgante: true, brazos: 'senala' };
const CARAS_P = ["sorpresa", "normal", "normal", "feliz", "normal", "feliz", "feliz", "feliz"];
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

const medidor = new THREE.Group(); medidor.position.set(8.6, 0, -17.5); scene.add(medidor);
let barraMedidor;
{
  caja(medidor, 1.5, 5.6, 0.12, 0xf7f1de, 0, 2.8, -0.18);
  caja(medidor, 0.2, 5.8, 0.2, 0x5a4632, -0.85, 2.9, 0);
  caja(medidor, 0.2, 5.8, 0.2, 0x5a4632, 0.85, 2.9, 0);
  barraMedidor = caja(medidor, 0.8, 1, 0.3, 0xf2a03d, 0, 0.5, 0);
  const cab = FND.prop('cartel', { texto: 'DÍAS', semilla: 33, ancho: 3.6, alto: 1.1, h: 0.9 });
  cab.scale.setScalar(0.62); cab.position.set(0, 5.7, 0); medidor.add(cab);
  const etiquetas = [
    ['DÍA 1', 0.55],
    ['DÍA 20', 1.85],
    ['DÍA 40', 3.15],
    ['DÍA 70', 4.45]
  ];
  etiquetas.forEach(([txt, hy], i) => {
    const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.4, alto: 1.1, h: 0.9 });
    c.scale.setScalar(0.4); c.position.set(1.8, hy - 0.55, 0); medidor.add(c);
    caja(medidor, 1.5, 0.09, 0.09, 0x37424e, 0, hy, 0.05);
  });
}
const NIVELES_MED = [0.05, 0.14, 0.3, 0.45, 0.62, 0.78, 0.9, 1.0];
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
etiqueta(g, '70 DÍAS EXACTOS', 0, 13.8, -20, 9); guia(g, 0, 13.4, -20, -1.2, 4.6, -22);
   flecha(g, -7.5, 6.2, -3.5, 4.4, -19.4, 0xf2a03d);
    },
    (g) => {
etiqueta(g, 'LAVADO DEL NILO', -3.6, 13.8, -20, 9); guia(g, -3.6, 13.4, -20, -3.5, 4.4, -22);
   for (let i = 0; i < 9; i++) {
     const gotaM = bolaB(g, 0.19, 0x7ec3ee, -5.6 + i * 0.95, 6.8, -20.6);
     gotaM.scale.y = 1.6; gotaM.userData.i = i;
     MOV.push(t => { gotaM.position.y = 7.6 - ((t * 0.75 + gotaM.userData.i / 9) % 1) * 3.4; });
   }
   const anforaG = bola(g, 0.85, 0xc96a2c, -7.3, 6.3, -20.4); anforaG.scale.set(1, 1.25, 1); anforaG.rotation.z = 0.85;
   flecha(g, -6.6, 5.6, -3.2, 4.6, -20.2, 0x3d8bd9);
    },
    (g) => {
etiqueta(g, 'VASOS CANOPOS', -3.8, 13.8, -20, 8.5); guia(g, -4.6, 13.4, -20, -6.2, 3.6, -17.7);
   flecha(g, -2.2, 4.9, -5.4, 3.8, -18.6, 0xf2762e);
   anilloPulso(g, 3.4, 0xf2c53d, -5.1, 0.45, -17.7);
    },
    (g) => {
etiqueta(g, 'EL CORAZÓN SE QUEDA', 0.4, 13.8, -20, 10.5); guia(g, 0.4, 13.4, -20, -2.6, 4.5, -21.6);
   const corM = bolaB(g, 0.78, 0xe2483d, -2.9, 5.6, -20.4); corM.scale.set(1.15, 1, 0.7);
   bolaB(g, 0.52, 0xe2483d, -3.32, 6.0, -20.4); bolaB(g, 0.52, 0xe2483d, -2.48, 6.0, -20.4);
   const puntaCor = cono(g, 0.62, 1.15, 0xe2483d, -2.9, 4.85, -20.4); puntaCor.rotation.x = Math.PI;
   MOV.push(t => { const s = 1 + Math.sin(t * 3.8) * 0.13; corM.scale.set(1.15 * s, s, 0.7); });
   anilloPulso(g, 1.5, 0xe2483d, -2.9, 5.5, -20.2);
    },
    (g) => {
etiqueta(g, 'SAL DE NATRÓN · 40 DÍAS', 0, 13.8, -20, 11.5); guia(g, 0, 13.4, -20, -0.9, 4.8, -21.8);
   for (let i = 0; i < 12; i++) {
     const grano = bolaB(g, 0.15, 0xffffff, -4.6 + (i * 0.73) % 7.5, 6.6, -20.8);
     grano.userData.i = i;
     MOV.push(t => { grano.position.y = 7.2 - ((t * 0.65 + grano.userData.i / 12) % 1) * 2.6; });
   }
   flecha(g, 5.6, 6.4, 2.6, 4.9, -20.4, 0xf2a03d);
    },
    (g) => {
etiqueta(g, 'ACEITES Y RESINAS', 3.4, 13.8, -20, 9.5); guia(g, 3.4, 13.4, -20, 0.5, 4.6, -21.8);
   const jarraO = bola(g, 0.95, 0x2aa198, 5.9, 6.6, -20.4); jarraO.scale.set(1, 1.3, 1); jarraO.rotation.z = -0.8;
   cil(g, 0.34, 0.46, 0.9, 0xe8dcc0, 5.05, 7.35, -20.4, 12).rotation.z = -0.8;
   for (let i = 0; i < 6; i++) {
     const gotaO = bolaB(g, 0.18, 0xf2c53d, 4.55, 6.9, -20.4);
     gotaO.scale.y = 1.55; gotaO.userData.i = i;
     MOV.push(t => { gotaO.position.y = 6.9 - ((t * 0.7 + gotaO.userData.i / 6) % 1) * 2.5; gotaO.position.x = 4.55 - ((t * 0.7 + gotaO.userData.i / 6) % 1) * 1.6; });
   }
   flecha(g, -6.8, 5.2, -3.4, 4.5, -20.2, 0x2aa198);
    },
    (g) => {
etiqueta(g, 'CIENTOS DE METROS DE LINO', 0, 13.8, -20, 12.5); guia(g, 0, 13.4, -20, -0.9, 4.7, -21.8);
   const cinta = caja(g, 8.6, 0.85, 0.14, 0xf7f1de, -0.9, 6.3, -20.2);
   MOV.push(t => { cinta.rotation.z = Math.sin(t * 1.9) * 0.055; cinta.position.y = 6.3 + Math.sin(t * 1.5) * 0.16; });
   for (let i = 0; i < 4; i++) {
     const amuleto = bolaB(g, 0.34, 0xf2c53d, -3.9 + i * 2.0, 5.25, -20.1);
     MOV.push(t => { amuleto.position.y = 5.25 + Math.sin(t * 2.4 + i * 1.7) * 0.18; amuleto.scale.setScalar(1 + Math.sin(t * 3 + i) * 0.2); });
   }
   flecha(g, 4.9, 3.2, 6.6, 3.9, -19.2, 0xf2762e);
    },
    (g) => {
etiqueta(g, 'DÍA 70 · AL SARCÓFAGO', 0, 14.4, -20, 11.5); guia(g, 3.2, 14.0, -20, 7.1, 7.2, -20.4);
   flecha(g, 2.8, 5.6, 5.9, 5.2, -19.8, 0xf2c53d);
   flecha(g, -8.6, 8.4, -2.5, 10.9, -20.6, 0x57b84a);
   anilloPulso(g, 2.3, 0xf2c53d, 7.1, 4.4, -19.9);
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
