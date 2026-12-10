
// ================= El Concorde, más rápido que una bala (TECNICO OddFrame 2D) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfe0f4, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#17457e', medio: '#3f8ad9', abajo: '#bfe0f4', nubes: 26, semilla: 261 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x8fc3e8, ancho: 360, alto: 56, y: 14, z: -100, semilla: 262 });
  FND.suelo(scene, { color: 0xf4f7fa, manchas: ['#d7e2ec', '#e8eef4', '#c9d6e2'], radio: 115, x: 0, z: -28, y: -6.5, rep: 12, semilla: 263 });
  
  const rngN = rngSemilla(261 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [];
  const rngS = rngSemilla(261 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 261 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xffffff, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 261 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#2c4a73', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 30 });
  
  // mar de nubes bajo el avión + sol de altura
  const rngNubes = rngSemilla(271);
  for (let i = 0; i < 18; i++)
    nubeRacimo(entorno, entre(rngNubes, -52, 52), entre(rngNubes, -5.2, -2.6), entre(rngNubes, -58, -6),
      entre(rngNubes, 1.6, 3.4), entre(rngNubes, 1.8, 3.4), i % 3 ? 0xffffff : 0xdfe9f2);
  for (let i = 0; i < 8; i++)
    nubeRacimo(entorno, entre(rngNubes, -50, 50), entre(rngNubes, 16, 26), entre(rngNubes, -68, -44),
      entre(rngNubes, 1.0, 2.0), entre(rngNubes, 2.0, 3.6));
  bola(entorno, 3.8, 0xffd23f, 28, 24, -60);
  const haloC = bola(entorno, 6.0, 0xffe98a, 28, 24, -61); haloC.material.transparent = true; haloC.material.opacity = 0.35;
  // líneas de velocidad del aire
  const lineasAire = [];
  for (let i = 0; i < 14; i++) {
    const l = cajaB(entorno, 3.4, 0.1, 0.1, 0xffffff, 0, 2 + (i * 1.13) % 15, -14 - (i % 4) * 4, 0.5);
    l.userData.i = i; lineasAire.push(l);
  }
  MOV.push(t => lineasAire.forEach(l => {
    const f = ((t * 0.34 + l.userData.i / 14) % 1);
    l.position.x = 26 - f * 52;
    l.material.opacity = 0.55 * Math.sin(f * Math.PI);
    l.scale.x = 0.6 + Math.sin(f * Math.PI) * 1.5;
  }));

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 8.6, -24);
  hero.scale.setScalar(1.12);
  const avion = new THREE.Group(); hero.add(avion);
  // fuselaje largo y fino del Concorde
  const fus = cil(avion, 1.05, 1.28, 14.5, 0xf7fafc, 0, 0, 0, 20); fus.rotation.z = Math.PI / 2;
  const colaCono = cil(avion, 0.32, 1.05, 3.6, 0xe8eef4, -8.9, 0.28, 0, 14); colaCono.rotation.z = Math.PI / 2 - 0.14;
  for (const s of [1, -1]) {
    caja(avion, 11.5, 0.34, 0.1, 0x1e3a5c, -0.4, 0.34, s * 1.22); // ventanillas
    caja(avion, 12.5, 0.42, 0.1, 0xd2483d, -0.4, -0.42, s * 1.24); // franja roja
    for (let v = 0; v < 12; v++) bolaB(avion, 0.13, 0x9fd4e8, -5.4 + v * 0.92, 0.34, s * 1.3);
  }
  // morro larguísimo que se dobla para aterrizar (beat 3)
  const morroG = new THREE.Group(); morroG.position.set(7.1, 0, 0); avion.add(morroG);
  const morro = cil(morroG, 0.16, 1.02, 5.2, 0xf7fafc, 2.55, -0.12, 0, 16);
  morro.rotation.z = Math.PI / 2 + 0.045;
  const puntaMorro = cono(morroG, 0.3, 1.5, 0xe8eef4, 5.55, -0.34, 0); puntaMorro.rotation.z = -Math.PI / 2 - 0.045;
  caja(morroG, 1.7, 0.42, 1.5, 0x22303e, 0.55, 0.72, 0); // cristal de cabina
  MOV.push((t, b, k) => {
    const dobla = b < 2 ? 0 : (b === 2 ? k : (b === 3 ? 1 - k : 0));
    morroG.rotation.z = -dobla * 0.34 + Math.sin(t * 1.4) * 0.008;
  });
  // ala en delta gigante (la firma del Concorde)
  for (const s of [1, -1]) {
    const ala = caja(avion, 7.6, 0.24, 6.4, 0xdfe7ee, -2.6, -0.72, s * 3.6);
    ala.rotation.y = s * 0.52;
    const borde = caja(avion, 7.7, 0.3, 0.5, 0x1e3a5c, -2.6, -0.66, s * 3.6);
    borde.rotation.y = s * 0.52; borde.position.x -= Math.cos(0.52) * 0.1;
    const tipAla = caja(avion, 1.6, 0.85, 0.18, 0xd2483d, -5.9, -0.35, s * 6.55);
    tipAla.rotation.y = s * 0.52;
  }
  // cola vertical alta con franja
  const finC = caja(avion, 2.9, 4.1, 0.28, 0x1e3a5c, -8.3, 2.5, 0); finC.rotation.z = -0.34;
  const finFranja = caja(avion, 2.2, 0.85, 0.34, 0xd2483d, -8.75, 3.7, 0); finFranja.rotation.z = -0.34;
  bolaB(avion, 0.3, 0xff5a4d, -10.5, 0.75, 0);
  // 4 motores Olympus con postquemador (llamas en el beat 4)
  const llamasMotor = [];
  for (const [ex, ez] of [[-1.6, 3.1], [-3.1, 5.0], [-1.6, -3.1], [-3.1, -5.0]]) {
    const mot = cil(avion, 0.62, 0.72, 3.4, 0x9fb2c4, ex, -1.5, ez, 14); mot.rotation.z = Math.PI / 2;
    const bocaM = cil(avion, 0.5, 0.5, 0.22, 0x22303e, ex + 1.78, -1.5, ez, 12); bocaM.rotation.z = Math.PI / 2;
    const llama = cono(avion, 0.55, 3.4, 0xff8a3d, ex - 3.3, -1.5, ez);
    llama.rotation.z = Math.PI / 2;
    llama.material = BASICO(0xff8a3d, { transparent: true, opacity: 0.35, fog: false });
    const llamaIn = cono(avion, 0.32, 2.2, 0xffd23f, ex - 2.75, -1.5, ez);
    llamaIn.rotation.z = Math.PI / 2;
    llamaIn.material = BASICO(0xffd23f, { transparent: true, opacity: 0.4, fog: false });
    const estela = caja(avion, 9.5, 0.34, 0.7, 0xffffff, ex - 7.2, -1.42, ez);
    estela.material.transparent = true; estela.material.opacity = 0.38;
    llamasMotor.push({ llama, llamaIn, estela, ex });
  }
  MOV.push((t, b, k) => {
    const post = b < 3 ? 0.35 : (b === 3 ? 0.35 + k * 0.65 : 0.55);
    llamasMotor.forEach(({ llama, llamaIn, estela }, i) => {
      const pulso = 1 + Math.sin(t * 13 + i * 2.4) * 0.14;
      llama.scale.set(post * pulso, 1, 1);
      llama.material.opacity = 0.3 + post * 0.6;
      llamaIn.scale.set(post * (2 - pulso), 1, 1);
      llamaIn.material.opacity = 0.35 + post * 0.6;
      estela.material.opacity = 0.3 + Math.sin(t * 3 + i * 1.7) * 0.1;
    });
    avion.position.y = Math.sin(t * 0.85) * 0.34;
    avion.rotation.z = Math.sin(t * 0.6) * 0.02;
    avion.rotation.x = Math.sin(t * 0.5 + 1) * 0.014;
    // el fuselaje se estira con el calor (beat 5)
    const estira = b < 4 ? 0 : (b === 4 ? k : 0.55);
    avion.scale.x = 1 + estira * 0.045;
  });
  // cono de choque supersónico translúcido
  const conoChoque = cono(avion, 4.6, 13, 0xbfe3f2, 2.2, 0, 0);
  conoChoque.rotation.z = Math.PI / 2;
  conoChoque.material = BASICO(0xbfe3f2, { transparent: true, opacity: 0.10, fog: false, depthWrite: false, side: THREE.DoubleSide });
  MOV.push((t, b, k) => {
    const mach = b === 0 ? 0.4 + k * 0.6 : 1;
    conoChoque.material.opacity = 0.07 + mach * 0.07 + Math.sin(t * 2.4) * 0.018;
    conoChoque.scale.set(1, mach, mach);
  });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#1e3a5c', ropa: '#1e3a5c', acento: '#f2c53d', camisa: '#f7f1de', corbata: '#d2483d', brazos: 'senala' };
const CARAS_P = ["sorpresa", "normal", "feliz", "sorpresa", "preocupada", "normal", "feliz", "feliz"];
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
etiqueta(g, 'MACH 2', -4.4, 15.8, -20, 5.5); guia(g, -4.4, 15.4, -20, 2.5, 10.6, -23.5);
   const bala = new THREE.Group(); bala.position.set(-7.8, 6.2, -19.6); g.add(bala);
   const cuerpoBala = cil(bala, 0.42, 0.42, 2.2, 0xf2c53d, 0, 0, 0, 12); cuerpoBala.rotation.z = Math.PI / 2;
   const puntaBala = cono(bala, 0.42, 1.15, 0xd8a03d, 1.65, 0, 0); puntaBala.rotation.z = -Math.PI / 2;
   MOV.push(t => { bala.position.x = -7.8 + Math.sin(t * 1.1) * 1.1; bala.position.y = 6.2 + Math.sin(t * 2.3) * 0.16; });
   flecha(g, -5.2, 6.2, -0.5, 6.2, -19.6, 0xf2c53d);
   flecha(g, -5.2, 8.1, 3.5, 8.1, -19.9, 0xd2483d);
    },
    (g) => {
etiqueta(g, 'ALA EN DELTA', -3.8, 15.8, -20, 7.5); guia(g, -3.8, 15.4, -20, -3.2, 8.2, -20.6);
   const delta = cono(g, 2.1, 3.6, 0xf2762e, 6.6, 12.6, -19.8); delta.rotation.z = -Math.PI / 2; delta.scale.z = 0.35;
   MOV.push(t => { delta.position.y = 12.6 + Math.sin(t * 1.9) * 0.22; delta.rotation.y = Math.sin(t * 1.2) * 0.3; });
   anilloPulso(g, 3.4, 0xf2762e, -3.0, 7.9, -20.2);
    },
    (g) => {
etiqueta(g, 'MORRO QUE SE DOBLA', 0, 15.8, -20, 10); guia(g, 2.6, 15.4, -20, 11.5, 7.6, -23.8);
   const arcoM = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.15, 8, 28, Math.PI * 0.62), TOON(0xf2762e));
   arcoM.position.set(10.6, 10.3, -21.5); arcoM.rotation.z = -1.9; g.add(arcoM);
   const puntaArco = cono(g, 0.46, 1.1, 0xf2762e, 12.35, 8.6, -21.5); puntaArco.rotation.z = 2.6;
   MOV.push(t => { arcoM.rotation.z = -1.9 + Math.sin(t * 1.7) * 0.16; });
   const pista = caja(g, 13, 0.4, 3.4, 0x46586a, 4.5, 1.1, -19.6); pista.rotation.y = 0.12;
   for (let i = 0; i < 6; i++) cajaB(g, 1.15, 0.16, 0.42, 0xffffff, -0.6 + i * 2.05, 1.36, -19.6 + (i - 2.5) * -0.24);
    },
    (g) => {
etiqueta(g, '2 100 KM/H', -4.2, 15.8, -20, 6.5); guia(g, -4.2, 15.4, -20, -4.5, 7.2, -20.4);
   const veloc = cil(g, 1.65, 1.65, 0.4, 0xf7f1de, 7.4, 12.9, -20.2, 24); veloc.rotation.x = Math.PI / 2;
   anillo(g, 1.72, 0.18, 0xd2483d, 7.4, 12.9, -20.1).rotation.x = 0;
   for (let i = 0; i < 7; i++) {
     const marca = caja(g, 0.14, 0.5, 0.12, 0x37424e, 7.4 + Math.cos(2.5 - i * 0.72) * 1.32, 12.9 + Math.sin(2.5 - i * 0.72) * 1.32, -19.95);
     marca.rotation.z = 2.5 - i * 0.72 + Math.PI / 2;
   }
   const agujaVel = caja(g, 0.16, 1.45, 0.12, 0xd2483d, 7.4, 13.25, -19.9); agujaVel.geometry.translate(0, 0.5, 0);
   MOV.push((t, b, k) => { agujaVel.rotation.z = 2.2 - (0.35 + k * 0.65) * 3.9 + Math.sin(t * 6) * 0.03; });
   bolaB(g, 0.3, 0x37424e, 7.4, 12.9, -19.85);
    },
    (g) => {
etiqueta(g, 'SE ESTIRA CON EL CALOR', 0, 15.8, -20, 12); guia(g, 0, 15.4, -20, 0, 10.2, -23.6);
   const termC = cil(g, 0.4, 0.4, 5.2, 0xf7f1de, -8.6, 9.8, -20.2, 14);
   const mercC = cil(g, 0.23, 0.23, 1, 0xd2483d, -8.6, 7.9, -19.95, 10);
   bolaB(g, 0.64, 0xd2483d, -8.6, 7.05, -20.1);
   MOV.push((t, b, k) => { const alto = 2.4 + k * 2.0 + Math.sin(t * 2) * 0.18; mercC.scale.y = alto; mercC.position.y = 7.35 + alto / 2; });
   flecha(g, 5.8, 11.6, 10.6, 11.6, -21.4, 0xd2483d);
   flecha(g, -5.8, 11.6, -10.6, 11.6, -21.4, 0xd2483d);
   for (let i = 0; i < 6; i++) {
     const ondaCalor = bolaB(g, 0.34, 0xffb340, -5 + i * 2.1, 10.6, -22.6, 0.75);
     MOV.push(t => { ondaCalor.position.y = 10.6 + Math.sin(t * 3.4 + i * 1.9) * 0.34; ondaCalor.scale.setScalar(1 + Math.sin(t * 4 + i) * 0.3); });
   }
    },
    (g) => {
etiqueta(g, 'EQUILIBRIO CON QUEROSENO', 0, 15.8, -20, 13); guia(g, 0, 15.4, -20, 0, 10.0, -23.4);
   const balanza = new THREE.Group(); balanza.position.set(0, 12.9, -20.6); g.add(balanza);
   caja(balanza, 8.6, 0.32, 0.32, 0x8a6a44, 0, 0.9, 0);
   cil(balanza, 0.2, 0.3, 2.2, 0x5a4632, 0, -0.3, 0, 10);
   const plato1 = cil(balanza, 1.35, 0.95, 0.42, 0xf2c53d, -4.1, 0.1, 0, 16);
   const plato2 = cil(balanza, 1.35, 0.95, 0.42, 0xf2c53d, 4.1, 0.1, 0, 16);
   bolaB(balanza, 0.62, 0xffb340, -4.1, 0.72, 0); bolaB(balanza, 0.5, 0xffb340, -3.55, 0.62, 0.3);
   MOV.push(t => {
     balanza.rotation.z = Math.sin(t * 1.25) * 0.085;
     plato1.position.y = 0.1 - Math.sin(t * 1.25) * 0.34;
     plato2.position.y = 0.1 + Math.sin(t * 1.25) * 0.34;
   });
   flecha(g, -6.8, 7.0, 6.8, 7.0, -21.8, 0xffb340);
    },
    (g) => {
etiqueta(g, '100 PASAJEROS DE LUJO', 0, 15.8, -20, 12); guia(g, 0, 15.4, -20, 0, 10.1, -23.4);
   for (let i = 0; i < 4; i++) {
     const asiento = new THREE.Group(); asiento.position.set(-5.4 + i * 3.4, 4.6, -19.8); g.add(asiento);
     caja(asiento, 1.7, 2.3, 0.5, 0x8a2432, 0, 1.15, -0.55);
     caja(asiento, 1.7, 0.55, 1.6, 0xa83240, 0, 0.35, 0.2);
     caja(asiento, 0.4, 0.9, 1.4, 0x6e1c28, -1.0, 0.75, 0.2);
     caja(asiento, 0.4, 0.9, 1.4, 0x6e1c28, 1.0, 0.75, 0.2);
     bola(asiento, 0.52, [0xf6c89f, 0xe8a878, 0xc97e4e, 0xf6c89f][i], 0, 1.95, 0.1);
     MOV.push(t => { asiento.position.y = 4.6 + Math.sin(t * 1.8 + i * 1.6) * 0.13; });
   }
   const copa = cil(g, 0.42, 0.16, 0.85, 0xf2c53d, 7.6, 7.6, -19.9, 12);
   cil(g, 0.07, 0.07, 0.85, 0xd8d2c4, 7.6, 6.85, -19.9, 8);
   MOV.push(t => { copa.rotation.z = Math.sin(t * 2) * 0.09; });
    },
    (g) => {
etiqueta(g, '¿Y EL QUE NUNCA ATERRIZA?', 0, 16.2, -20, 13.5); guia(g, 0, 15.8, -20, 0, 10.4, -23.6);
   flecha(g, 6.2, 5.4, 10.4, 5.4, -20.6, 0xf2762e);
   anilloPulso(g, 2.6, 0xf2c53d, 0, 8.6, -21.2);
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
