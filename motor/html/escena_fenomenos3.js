
// ================= Las piedras que se mueven solas en el desierto (SISTEMA Lazy Motion) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2e2c4, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#3568a8', medio: '#9cc8e8', abajo: '#ffe9b8', nubes: 16, semilla: 201 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xa87a5e, ancho: 360, alto: 60, y: 17, z: -95, semilla: 202 });
  FND.suelo(scene, { color: 0xdcc49a, manchas: ['#cbb384', '#ecd8ae', '#bfa476'], radio: 88, x: 0, z: -25, y: -0.02, rep: 14, semilla: 203 });
  bola(entorno, 3.4, 0xffd23f, -25, 21, -57); const haloF = bola(entorno, 5.4, 0xffe98a, -25, 21, -58); haloF.material.transparent = true; haloF.material.opacity = 0.4;
  const rngN = rngSemilla(201 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['roca',{r:1.1,color:0x8a7a68}],['arbusto',{r:1.1}],['tronco',{}],['cartel',{texto:'VALLE DE LA MUERTE'}],['roca',{r:0.8,color:0x9a8a76}],['planta',{}],['caja',{}],['flor',{color:0xf2a03d}]];
  const rngS = rngSemilla(201 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 201 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xffe9b8, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 201 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#8a6a44', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 21 });
  
  // grietas del barro seco de la playa (red de líneas oscuras)
  const rngG = rngSemilla(211);
  for (let i = 0; i < 34; i++) {
    const grietaF = caja(entorno, entre(rngG, 2.2, 5.2), 0.07, 0.16, 0xa8905f,
      entre(rngG, -24, 24), 0.05, entre(rngG, -38, -8));
    grietaF.rotation.y = rngG() * 3.14;
  }
  // montañas cercanas a los lados del valle
  for (const [mx, mz, mh] of [[-27, -42, 15], [27, -44, 17], [-31, -26, 11], [31, -24, 12]]) {
    const montF = cono(entorno, mh * 0.72, mh, 0xb87a52, mx, mh / 2 - 0.5, mz);
    cono(entorno, mh * 0.3, mh * 0.4, 0xc98a5a, mx, mh - mh * 0.2 - 0.5, mz);
  }
  // cactus del desierto
  for (const [cx, cz] of [[-14.5, -12], [15, -14], [-17, -30]]) {
    cil(entorno, 0.4, 0.5, 3.2, 0x3f8f4d, cx, 1.6, cz, 12);
    cil(entorno, 0.28, 0.28, 1.5, 0x3f8f4d, cx + 0.9, 2.3, cz, 10);
    bola(entorno, 0.28, 0xe88bb0, cx, 3.35, cz);
  }

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 0, -22);
  // la playa: lámina de agua/hielo invernal sobre el barro (aparece por fases)
  const lamina = cil(hero, 13.5, 13.5, 0.22, 0x9fd4e8, 0, 0.16, 0, 36);
  lamina.scale.z = 0.62;
  lamina.material = BASICO(0x9fd4e8, { transparent: true, opacity: 0.0, fog: false });
  const placas = [];
  for (let i = 0; i < 9; i++) {
    const placa = cajaB(hero, 4.6 - (i % 3) * 0.8, 0.16, 3.0, 0xd8f2fa, -8.5 + (i % 3) * 8.2, 0.34, -4.6 + Math.floor(i / 3) * 4.4, 0);
    placa.rotation.y = i * 0.42;
    placas.push(placa);
  }
  MOV.push((t, b, k) => {
    // agua en el beat 3, hielo en el 4, placas a la deriva desde el 5
    const agua = b < 2 ? 0 : (b === 2 ? k : 1);
    lamina.material.opacity = agua * (b >= 4 ? 0.34 : 0.55);
    lamina.material.color.set(b >= 3 ? 0xcfeef8 : 0x7ec3ee);
    placas.forEach((p, i) => {
      const hielo = b < 3 ? 0 : (b === 3 ? k : 1);
      p.material.opacity = hielo * 0.88;
      const deriva = b < 4 ? 0 : (b === 4 ? k : 1);
      p.position.x = -8.5 + (i % 3) * 8.2 + deriva * (1.6 + (i % 3) * 0.7) + Math.sin(t * 0.7 + i * 2) * 0.14 * deriva;
      p.rotation.y = i * 0.42 + deriva * 0.16 * Math.sin(t * 0.5 + i);
    });
  });
  // piedras viajeras con su surco (puntos del rastro que se quedan)
  const piedras = [];
  const rutas = [
    { x0: -8.5, z: 3.6, r: 0.95, col: 0x6a5a4a },
    { x0: -5.5, z: 0.6, r: 0.72, col: 0x7a6a58 },
    { x0: -9.5, z: -2.6, r: 1.15, col: 0x5d5044 },
    { x0: -3.0, z: -5.2, r: 0.62, col: 0x8a7a68 },
    { x0: 1.5, z: 4.9, r: 0.8, col: 0x6e5f4e },
  ];
  rutas.forEach((ruta, idx) => {
    for (let i = 0; i < 22; i++) {
      const f = i / 22;
      const punto = bola(hero, 0.3, 0xbfa476, ruta.x0 + f * 13.5, 0.1, ruta.z + Math.sin(f * 7 + idx * 2.1) * 0.85);
      punto.scale.set(1.5, 0.32, 0.8);
    }
    const piedra = new THREE.Mesh(new THREE.DodecahedronGeometry(ruta.r, 0), TOON(ruta.col));
    piedra.rotation.set(idx, idx * 2.3, 0.4);
    hero.add(piedra);
    const sombraP = bola(hero, ruta.r * 1.15, 0xa8905f, 0, 0.09, 0);
    sombraP.scale.set(1.25, 0.16, 1);
    piedras.push({ piedra, sombraP, ruta, idx });
  });
  MOV.push((t, b, k) => {
    piedras.forEach(({ piedra, sombraP, ruta, idx }) => {
      // quietas hasta el beat 6; luego avanzan con el hielo, despacio y suave
      let avance = 0;
      if (b === 5) avance = k * 0.55;
      else if (b > 5) avance = 0.55 + Math.min(0.45, (b - 5) * 0.3 + k * 0.15);
      const f = avance;
      const x = ruta.x0 + f * 13.5;
      const z = ruta.z + Math.sin(f * 7 + idx * 2.1) * 0.85;
      piedra.position.set(x, ruta.r * 0.82 + Math.sin(t * 1.8 + idx * 2) * 0.03, z);
      piedra.rotation.z = -f * 2.2;
      sombraP.position.set(x + 0.35, 0.09, z + 0.3);
    });
  });
  // viento: líneas de aire que cruzan la playa sin parar
  const vientos = [];
  for (let i = 0; i < 10; i++) {
    const v = cajaB(hero, 2.6, 0.11, 0.11, 0xffffff, 0, 1.6 + (i % 4) * 0.85, -5 + (i * 1.31) % 10, 0.55);
    v.userData.i = i; vientos.push(v);
  }
  MOV.push((t, b) => vientos.forEach(v => {
    const f = ((t * 0.16 + v.userData.i / 10) % 1);
    v.position.x = -15 + f * 30;
    v.position.y = 1.6 + (v.userData.i % 4) * 0.85 + Math.sin(t * 2.2 + v.userData.i * 2) * 0.22;
    v.material.opacity = (b >= 4 ? 0.75 : 0.35) * Math.sin(f * Math.PI);
    v.scale.x = 0.7 + Math.sin(f * Math.PI) * 0.9;
  }));
  // sol grande + termómetro de invierno
  const solF = bolaB(hero, 1.9, 0xffd23f, 10.5, 11.8, -7);
  const haloSol = bolaB(hero, 2.9, 0xffe98a, 10.5, 11.8, -7.3, 0.4);
  MOV.push((t, b, k) => {
    const sube = b < 4 ? 0 : (b === 4 ? k : 1);
    solF.position.y = 9.2 + sube * 3.4 + Math.sin(t * 0.9) * 0.15;
    haloSol.position.y = solF.position.y;
  });
  // cámara de sensores del beat 7 (presente desde el inicio, en un trípode)
  const camF = new THREE.Group(); camF.position.set(11.8, 0, 4.6); camF.rotation.y = -0.7; hero.add(camF);
  for (let i = 0; i < 3; i++) {
    const pataF = cil(camF, 0.09, 0.09, 3.4, 0x37424e, Math.cos(i * 2.1) * 0.85, 1.6, Math.sin(i * 2.1) * 0.85, 8);
    pataF.rotation.z = Math.cos(i * 2.1) * 0.42; pataF.rotation.x = -Math.sin(i * 2.1) * 0.42;
  }
  caja(camF, 1.5, 1.0, 1.9, 0x46586a, 0, 3.55, 0);
  const lenteF = cil(camF, 0.4, 0.48, 0.7, 0x22303e, 0, 3.55, 1.2, 14); lenteF.rotation.x = Math.PI / 2;
  bolaB(camF, 0.28, 0x7ec3ee, 0, 3.55, 1.58);
  const recF = bolaB(camF, 0.15, 0xff5a4d, 0.55, 3.95, 0.98);
  MOV.push(t => { recF.scale.setScalar(Math.sin(t * 4.2) > 0 ? 1.3 : 0.55); camF.rotation.y = -0.7 + Math.sin(t * 0.45) * 0.16; });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#f2a03d', ropa: '#c96a2c', acento: '#37424e', camisa: '#f7f1de', brazos: 'senala' };
const CARAS_P = ["sorpresa", "preocupada", "normal", "sorpresa", "feliz", "feliz", "sorpresa", "feliz"];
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
etiqueta(g, 'PIEDRAS QUE CAMINAN', 0, 13.6, -20, 10); guia(g, -2.5, 13.2, -20, -6.5, 1.6, -18.4);
   flecha(g, -7.5, 3.4, -1.5, 3.4, -17.9, 0xf2762e);
    },
    (g) => {
etiqueta(g, '¿IMANES? ¿BROMISTAS?', 0, 13.6, -20, 10.5); guia(g, 2.5, 13.2, -20, 2.0, 1.8, -17.1);
   const iman = new THREE.Group(); iman.position.set(-7.6, 6.4, -18.6); g.add(iman);
   const arcoI = new THREE.Mesh(new THREE.TorusGeometry(1.35, 0.5, 10, 22, Math.PI), TOON(0xd2483d));
   iman.add(arcoI);
   caja(iman, 1.0, 1.7, 1.0, 0xd2483d, -1.35, -0.8, 0);
   caja(iman, 1.0, 1.7, 1.0, 0xd2483d, 1.35, -0.8, 0);
   caja(iman, 1.02, 0.62, 1.02, 0xf4f7fa, -1.35, -1.75, 0);
   caja(iman, 1.02, 0.62, 1.02, 0xf4f7fa, 1.35, -1.75, 0);
   MOV.push(t => { iman.position.y = 6.4 + Math.sin(t * 1.7) * 0.22; iman.rotation.z = Math.sin(t * 1.3) * 0.1; });
   const cruzI1 = caja(g, 3.6, 0.5, 0.25, 0x37424e, -7.6, 6.2, -18.0); cruzI1.rotation.z = 0.78;
   const cruzI2 = caja(g, 3.6, 0.5, 0.25, 0x37424e, -7.6, 6.2, -18.0); cruzI2.rotation.z = -0.78;
   flecha(g, -4.6, 5.2, 0.5, 3.2, -17.8, 0x9a8a76);
    },
    (g) => {
etiqueta(g, 'SE INUNDA EN INVIERNO', 0, 13.6, -20, 11); guia(g, 0, 13.2, -20, 0, 0.9, -18.5);
   for (let i = 0; i < 7; i++) {
     const gotaF = bolaB(g, 0.2, 0x7ec3ee, -7.5 + i * 2.5, 5.5, -18.2);
     gotaF.scale.y = 1.6; gotaF.userData.i = i;
     MOV.push(t => { gotaF.position.y = 6.4 - ((t * 0.6 + gotaF.userData.i / 7) % 1) * 5.2; });
   }
   flecha(g, -9.5, 2.2, 9.5, 2.2, -17.6, 0x3d8bd9);
    },
    (g) => {
etiqueta(g, 'HIELO FINÍSIMO', -3.4, 13.6, -20, 8.5); guia(g, -3.4, 13.2, -20, -4, 1.1, -18.6);
   const copoG = new THREE.Group(); copoG.position.set(7.8, 7.6, -18.8); g.add(copoG);
   for (let i = 0; i < 3; i++) { const brazo = cajaB(copoG, 0.3, 3.6, 0.16, 0xbfe9f7, 0, 0, 0); brazo.rotation.z = i * Math.PI / 3; }
   bolaB(copoG, 0.42, 0xffffff, 0, 0, 0.1);
   MOV.push(t => { copoG.rotation.z = t * 0.45; copoG.position.y = 7.6 + Math.sin(t * 1.4) * 0.25; });
   flecha(g, 5.2, 5.4, 1.2, 2.4, -18.0, 0x7ec3ee);
    },
    (g) => {
etiqueta(g, 'SOL Y BRISA', 3.6, 14.4, -20, 7); guia(g, 5.2, 14.0, -20, 10.5, 12.2, -29);
   flecha(g, -11, 5.6, -3, 5.6, -18.2, 0xffffff);
   flecha(g, -8, 4.2, 0.5, 4.2, -17.8, 0xbfe3f2);
   flecha(g, -5, 2.9, 3.5, 2.9, -17.5, 0xffffff);
    },
    (g) => {
etiqueta(g, 'SE DESLIZAN CON EL HIELO', 0, 13.6, -20, 12); guia(g, 0, 13.2, -20, -1, 1.6, -18.4);
   flecha(g, -6.5, 2.6, 2.5, 2.6, -17.7, 0xf2762e);
   flecha(g, -4.5, 1.5, 4.5, 1.5, -17.4, 0xffc46b);
    },
    (g) => {
etiqueta(g, 'GRABADO EN 2014', 2.8, 13.6, -20, 9); guia(g, 4.6, 13.2, -20, 11.8, 4.2, -17.4);
   anilloPulso(g, 1.5, 0xff5a4d, 11.8, 3.6, -16.9);
   const satelite = new THREE.Group(); satelite.position.set(-8.2, 10.6, -19.5); g.add(satelite);
   caja(satelite, 1.7, 1.7, 1.7, 0xdfe7ee, 0, 0, 0);
   cajaB(satelite, 3.4, 1.25, 0.14, 0x2c4a73, -2.9, 0, 0);
   cajaB(satelite, 3.4, 1.25, 0.14, 0x2c4a73, 2.9, 0, 0);
   const platoS = cil(satelite, 0.85, 0.3, 0.6, 0xf4f7fa, 0, -1.25, 0, 16);
   MOV.push(t => { satelite.position.x = -8.2 + Math.sin(t * 0.5) * 1.3; satelite.position.y = 10.6 + Math.sin(t * 1.1) * 0.25; satelite.rotation.z = Math.sin(t * 0.7) * 0.08; });
   flecha(g, -6.4, 8.6, -2.2, 3.4, -18.4, 0xf2c53d);
    },
    (g) => {
etiqueta(g, 'EL CICLO DE INVIERNO', 0, 14.2, -20, 11);
   flecha(g, 9.5, 6.8, 3.5, 10.8, -19.4, 0x57b84a);
   flecha(g, -3.5, 10.8, -9.5, 6.8, -19.4, 0x3d8bd9);
   flecha(g, -10.5, 4.6, -10.5, 1.8, -18.6, 0x7ec3ee);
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
