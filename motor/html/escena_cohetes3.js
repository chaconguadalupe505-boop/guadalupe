
// ================= La Voyager, la nave más lejos de la Tierra (TECNICO OddFrame 2D) · tanda 60 n.º 3, lote 5 =================
// ADN del estilo aprobado + movimiento continuo en todo beat («sin lageeos»):
// partículas, balanceos y tweens suaves con easing; nada congelado.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x141c34, 70, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BASICO = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#0a1028', medio: '#1c2c54', abajo: '#3a4a7a', nubes: 6, noche: true, semilla: 281 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x1c2c54, ancho: 360, alto: 52, y: 12, z: -110, semilla: 282 });
  FND.suelo(scene, { color: 0x141c34, manchas: ['#1c2c54', '#101830', '#24365e'], radio: 120, x: 0, z: -30, y: -8, rep: 10, semilla: 283 });
  
  const rngN = rngSemilla(281 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0x3a4a7a);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [];
  const rngS = rngSemilla(281 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 281 + i * 3 });
    const lado = 0 !== 0 ? 0 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xffffff, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 281 + 11 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#101830', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 33 });
  
  // campo de estrellas en 3 capas + nebulosas suaves
  const rngEst = rngSemilla(291);
  const estrellas = [];
  for (let i = 0; i < 130; i++) {
    const e = bolaB(entorno, entre(rngEst, 0.09, 0.3), [0xffffff, 0xbfe3f2, 0xffe9b8][i % 3],
      entre(rngEst, -58, 58), entre(rngEst, -4, 34), entre(rngEst, -85, -38));
    e.userData.fase = rngEst() * 6.28; estrellas.push(e);
  }
  MOV.push(t => estrellas.forEach(e => {
    const s = 1 + Math.sin(t * 2.6 + e.userData.fase) * 0.45;
    e.scale.setScalar(s);
  }));
  for (const [nx, ny, nz, col] of [[-26, 20, -70, 0x5a4a8a], [24, 26, -76, 0x2c5a7a], [4, 30, -82, 0x7a3a5e], [-34, 6, -64, 0x2c4a73]]) {
    const neb = bola(entorno, 7, col, nx, ny, nz);
    neb.scale.set(1.7, 0.85, 0.5);
    neb.material.transparent = true; neb.material.opacity = 0.34;
    MOV.push(t => { neb.position.x = nx + Math.sin(t * 0.22 + nx) * 1.6; });
  }
  // planetas lejanos que derivan despacio
  const planetaLejos = bola(entorno, 2.6, 0xc98a5a, -30, 24, -66);
  anillo(entorno, 4.1, 0.4, 0xe3cd96, -30, 24, -66).rotation.x = Math.PI / 2.4;
  MOV.push(t => { planetaLejos.rotation.y = t * 0.12; });

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(0, 7.6, -24);
  const nave = new THREE.Group(); hero.add(nave);
  // antena parabólica gigante (la oreja que escucha a la Tierra)
  const plato = cil(nave, 4.3, 1.1, 1.7, 0xf4f7fa, -1.2, 2.2, 0, 28);
  const platoIn = cil(nave, 3.95, 1.5, 0.5, 0xdfe7ee, -1.2, 2.95, 0, 28);
  anillo(nave, 4.32, 0.17, 0xf2c53d, -1.2, 3.08, 0);
  for (let i = 0; i < 4; i++) {
    const pataA = cil(nave, 0.09, 0.09, 3.6, 0x9fb2c4, -1.2 + Math.cos(i * 1.57) * 1.9, 4.15, Math.sin(i * 1.57) * 1.9, 8);
    pataA.rotation.z = Math.cos(i * 1.57) * 0.62;
    pataA.rotation.x = -Math.sin(i * 1.57) * 0.62;
  }
  const receptor = bolaB(nave, 0.42, 0xd2483d, -1.2, 5.15, 0);
  MOV.push(t => { receptor.scale.setScalar(1 + Math.sin(t * 3.6) * 0.28); });
  // cuerpo decagonal con instrumentos
  const cuerpoN = cil(nave, 2.15, 2.15, 1.5, 0xc9a86a, -1.2, 0.55, 0, 10);
  for (let i = 0; i < 6; i++)
    caja(nave, 0.85, 0.7, 0.5, [0x37424e, 0x8a6a44, 0x46586a][i % 3],
      -1.2 + Math.cos(i * 1.05) * 2.05, 0.55, Math.sin(i * 1.05) * 2.05);
  // disco de oro en el costado (beat 4)
  const discoOro = cil(nave, 1.05, 1.05, 0.18, 0xf2c53d, -1.2, 0.55, 2.28, 26);
  discoOro.rotation.x = Math.PI / 2;
  const discoIn = cil(nave, 0.62, 0.62, 0.22, 0xd8a03d, -1.2, 0.55, 2.3, 22);
  discoIn.rotation.x = Math.PI / 2;
  bolaB(nave, 0.24, 0x8a5a1e, -1.2, 0.55, 2.45);
  // brazo largo con cámaras y sensores (boom científico)
  const brazo = cil(nave, 0.14, 0.14, 10.5, 0x9fb2c4, 3.6, -0.7, -0.6, 8);
  brazo.rotation.z = Math.PI / 2 - 0.16;
  for (let i = 0; i < 5; i++) anillo(nave, 0.3, 0.07, 0xf2c53d, 0.6 + i * 1.9, -0.25 - i * 0.3, -0.6).rotation.y = Math.PI / 2;
  const camaraN = new THREE.Group(); camaraN.position.set(8.7, -1.55, -0.6); nave.add(camaraN);
  caja(camaraN, 1.5, 1.1, 1.1, 0xdfe7ee, 0, 0, 0);
  const lenteN = cil(camaraN, 0.42, 0.52, 0.8, 0x22303e, 1.05, 0, 0, 14); lenteN.rotation.z = Math.PI / 2;
  bolaB(camaraN, 0.3, 0x7ec3ee, 1.5, 0, 0);
  const destello = bolaB(camaraN, 0.34, 0xffffff, 1.55, 0.55, 0.4, 0);
  MOV.push(t => { destello.material.opacity = Math.sin(t * 2.1) > 0.92 ? 0.95 : 0; });
  // generador RTG en otro brazo (la batería nuclear que se apaga despacio)
  const brazoR = cil(nave, 0.13, 0.13, 6.4, 0x9fb2c4, -5.6, -1.15, 0.9, 8);
  brazoR.rotation.z = Math.PI / 2 + 0.2;
  const rtg = new THREE.Group(); rtg.position.set(-8.5, -1.85, 0.9); rtg.rotation.z = 0.2; nave.add(rtg);
  const rtgCuerpo = cil(rtg, 0.85, 0.85, 3.4, 0x46586a, 0, 0, 0, 14); rtgCuerpo.rotation.z = Math.PI / 2;
  for (let i = 0; i < 6; i++) {
    const aleta = caja(rtg, 3.2, 0.14, 1.9, 0x5a6a7a, 0, 0, 0);
    aleta.rotation.x = i * Math.PI / 6;
  }
  const calorRtg = bolaB(rtg, 0.55, 0xff8a3d, 1.85, 0, 0, 0.85);
  MOV.push(t => { calorRtg.scale.setScalar(1 + Math.sin(t * 2.8) * 0.2); });
  // mástil de magnetómetro larguísimo hacia atrás
  const mastil = cil(nave, 0.06, 0.06, 12, 0xb8c4d4, -4.4, 3.9, -2.6, 6);
  mastil.rotation.z = 1.15; mastil.rotation.y = 0.4;
  bolaB(nave, 0.3, 0x7ef0d4, -9.6, 6.6, -4.6);
  // ondas de radio hacia la Tierra (salen sin parar)
  const ondasN = [];
  for (let i = 0; i < 4; i++) {
    const o = anillo(nave, 0.9, 0.08, 0x7ef0d4, -1.2, 5.6, 0.4);
    o.rotation.x = 0.5;
    o.material = BASICO(0x7ef0d4, { transparent: true, opacity: 0.8, fog: false });
    o.userData.i = i; ondasN.push(o);
  }
  MOV.push(t => ondasN.forEach(o => {
    const f = ((t * 0.36 + o.userData.i / 4) % 1);
    const s = 0.6 + f * 4.2; o.scale.set(s, s, 1);
    o.position.y = 5.6 + f * 2.6;
    o.material.opacity = 0.85 * (1 - f);
  }));
  MOV.push(t => {
    nave.rotation.y = Math.sin(t * 0.32) * 0.14;
    nave.rotation.z = Math.sin(t * 0.45) * 0.03;
    nave.position.y = Math.sin(t * 0.7) * 0.3;
    discoOro.rotation.z = t * 0.5;
  });
  // Júpiter y Saturno del viaje (eslabones del beat 2, quedan al fondo)
  const jupiter = new THREE.Group(); jupiter.position.set(-13.5, 4.6, -9); hero.add(jupiter);
  bola(jupiter, 3.1, 0xd9a86a, 0, 0, 0);
  for (let i = 0; i < 4; i++) {
    const banda = anillo(jupiter, 3.12 - Math.abs(i - 1.5) * 0.34, 0.34, [0xb87a52, 0xf2e2c4, 0xc98a5a, 0xe8d8b8][i], 0, -1.5 + i * 1.0, 0);
    banda.scale.z = 0.92;
  }
  const mancha = bola(jupiter, 0.85, 0xd2483d, 1.15, -0.75, 2.75); mancha.scale.set(1.35, 0.8, 0.45);
  const saturno = new THREE.Group(); saturno.position.set(13.8, 6.4, -11); hero.add(saturno);
  bola(saturno, 2.5, 0xe3cd96, 0, 0, 0);
  const anilloSat = anillo(saturno, 4.3, 0.55, 0xd9c184, 0, 0, 0); anilloSat.rotation.x = Math.PI / 2.35;
  const anilloSat2 = anillo(saturno, 5.3, 0.3, 0xcbb27f, 0, 0, 0); anilloSat2.rotation.x = Math.PI / 2.35;
  bola(saturno, 0.62, 0xf2e2c4, 4.6, 1.7, 1.2); // Titán
  MOV.push(t => {
    jupiter.rotation.y = t * 0.16;
    jupiter.position.y = 4.6 + Math.sin(t * 0.6) * 0.25;
    saturno.rotation.y = -t * 0.11;
    saturno.position.y = 6.4 + Math.cos(t * 0.5) * 0.28;
  });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#f6c89f', iris: '#3a2a20', pelo: '#6e4525', estiloPelo: 'corto', ropa: '#2c4a73', acento: '#f2c53d', camisa: '#f7f1de', chaleco: '#1e3a5c', gafas: true, brazos: 'senala' };
const CARAS_P = ["sorpresa", "feliz", "normal", "feliz", "sorpresa", "feliz", "normal", "feliz"];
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
etiqueta(g, 'DESDE 1977', -4.6, 16.4, -20, 6.5); guia(g, -4.6, 16.0, -20, -1.2, 13.2, -23.6);
   const cohete = new THREE.Group(); cohete.position.set(8.6, 5.2, -20.4); cohete.rotation.z = -0.5; g.add(cohete);
   const cuerpoCo = cil(cohete, 0.85, 1.0, 4.6, 0xf4f7fa, 0, 0, 0, 16);
   cono(cohete, 0.88, 1.9, 0xd2483d, 0, 3.2, 0);
   for (let i = 0; i < 3; i++) {
     const aletaCo = caja(cohete, 0.18, 1.7, 1.15, 0xd2483d, Math.cos(i * 2.1) * 1.0, -2.3, Math.sin(i * 2.1) * 1.0);
     aletaCo.rotation.y = -i * 2.1;
   }
   const llamaCo = cono(cohete, 0.72, 2.6, 0xff8a3d, 0, -3.6, 0); llamaCo.rotation.x = Math.PI;
   llamaCo.material = BASICO(0xff8a3d, { transparent: true, opacity: 0.92, fog: false });
   MOV.push(t => {
     cohete.position.y = 5.2 + Math.sin(t * 1.3) * 0.3;
     llamaCo.scale.y = 1 + Math.sin(t * 11) * 0.22;
   });
   flecha(g, 6.4, 8.6, 1.8, 11.4, -21.4, 0xf2762e);
    },
    (g) => {
etiqueta(g, 'JÚPITER Y SATURNO', 0, 16.4, -20, 10.5); guia(g, -3.4, 16.0, -20, -12.8, 12.8, -32.5);
   anilloPulso(g, 3.9, 0xf2c53d, -13.5, 12.2, -32.6);
   anilloPulso(g, 3.6, 0xe3cd96, 13.8, 14.0, -34.2);
   flecha(g, -9.8, 12.6, -3.4, 11.2, -26.5, 0xf2c53d);
    },
    (g) => {
etiqueta(g, 'LA OREJA GIGANTE', -3.4, 16.4, -20, 9.5); guia(g, -3.4, 16.0, -20, -1.2, 13.4, -23.8);
   anilloPulso(g, 4.9, 0x7ef0d4, -1.2, 10.9, -23.4);
   flecha(g, 4.8, 13.8, 0.8, 12.2, -22.6, 0x7ef0d4);
    },
    (g) => {
etiqueta(g, 'DISCO DE ORO', 4.2, 16.4, -20, 7.5); guia(g, 2.6, 16.0, -20, -1.2, 9.3, -21.4);
   const discoG = cil(g, 2.3, 2.3, 0.24, 0xf2c53d, 7.8, 10.6, -20.2, 30); discoG.rotation.x = Math.PI / 2;
   const discoGIn = cil(g, 1.35, 1.35, 0.3, 0xd8a03d, 7.8, 10.6, -20.15, 24); discoGIn.rotation.x = Math.PI / 2;
   bolaB(g, 0.5, 0x8a5a1e, 7.8, 10.6, -19.95);
   for (let i = 0; i < 8; i++) bolaB(g, 0.17, 0x8a5a1e, 7.8 + Math.cos(i * 0.79) * 1.85, 10.6 + Math.sin(i * 0.79) * 1.85, -19.98);
   MOV.push(t => { discoG.rotation.z = t * 0.7; discoGIn.rotation.z = -t * 0.7; });
   const nota = bolaB(g, 0.42, 0x7ef0d4, 4.9, 13.6, -20.2);
   cajaB(g, 0.16, 1.5, 0.14, 0x7ef0d4, 5.28, 14.3, -20.2);
   MOV.push(t => { nota.position.y = 13.6 + Math.sin(t * 2.6) * 0.24; });
    },
    (g) => {
etiqueta(g, 'UN PUNTO AZUL PÁLIDO', 0, 16.4, -20, 11.5); guia(g, 2.8, 16.0, -20, 8.2, 8.2, -23.6);
   const rayo = cajaB(g, 1.5, 15, 0.2, 0xffe9b8, 6.4, 9.6, -23.2, 0.32);
   rayo.rotation.z = 0.32;
   const tierra = bolaB(g, 0.34, 0x5ab8e8, 8.35, 7.4, -23.0);
   const haloTierra = bolaB(g, 0.85, 0x9fd4e8, 8.35, 7.4, -23.15, 0.45);
   MOV.push(t => {
     const s = 1 + Math.sin(t * 3.2) * 0.3;
     tierra.scale.setScalar(s); haloTierra.scale.setScalar(2 - s * 0.6);
   });
   anilloPulso(g, 1.35, 0x5ab8e8, 8.35, 7.4, -22.9);
    },
    (g) => {
etiqueta(g, 'ESPACIO INTERESTELAR', 0, 16.4, -20, 12); guia(g, 0, 16.0, -20, 0, 12.6, -23.6);
   const frontera = anillo(g, 7.6, 0.22, 0x7ef0d4, 0, 8.4, -25.5); frontera.rotation.x = 0;
   frontera.material = BASICO(0x7ef0d4, { transparent: true, opacity: 0.65, fog: false });
   MOV.push(t => {
     const s = 1 + Math.sin(t * 1.8) * 0.045;
     frontera.scale.set(s, s, 1);
     frontera.material.opacity = 0.5 + Math.sin(t * 2.4) * 0.2;
   });
   flecha(g, -7.6, 4.6, 7.6, 4.6, -22.8, 0x7ef0d4);
    },
    (g) => {
etiqueta(g, '24 000 MILLONES DE KM', 0, 16.4, -20, 12.5); guia(g, 0, 16.0, -20, -1.2, 13.2, -23.6);
   const relojN = cil(g, 1.55, 1.55, 0.38, 0xf7f1de, 8.2, 12.4, -20.4, 24); relojN.rotation.x = Math.PI / 2;
   anillo(g, 1.62, 0.17, 0x2c4a73, 8.2, 12.4, -20.3).rotation.x = 0;
   const agujaN = caja(g, 0.15, 1.35, 0.12, 0xd2483d, 8.2, 12.75, -20.15); agujaN.geometry.translate(0, 0.45, 0);
   MOV.push(t => { agujaN.rotation.z = -t * 0.55; });
   for (let i = 0; i < 6; i++) {
     const senal = bolaB(g, 0.26, 0x7ef0d4, -1.2, 13.4, -22.6);
     senal.userData.i = i;
     MOV.push(t => {
       const f = ((t * 0.2 + senal.userData.i / 6) % 1);
       senal.position.set(-1.2 + f * 9.4, 13.4 - f * 1.0 + Math.sin(f * 12) * 0.3, -22.6 + f * 2.0);
       senal.scale.setScalar(0.7 + Math.sin(f * Math.PI) * 0.8);
     });
   }
    },
    (g) => {
etiqueta(g, '¿Y LA SONDA QUE TOCÓ EL SOL?', 0, 17.0, -20, 15); guia(g, 0, 16.6, -20, -1.2, 13.4, -23.6);
   const solG = bolaB(g, 2.5, 0xffb340, -9.2, 7.2, -21.6);
   const haloSolG = bolaB(g, 3.7, 0xffe98a, -9.2, 7.2, -21.9, 0.4);
   for (let i = 0; i < 8; i++) {
     const rayoS = cajaB(g, 0.34, 1.7, 0.2, 0xffd23f, -9.2 + Math.cos(i * 0.79) * 3.6, 7.2 + Math.sin(i * 0.79) * 3.6, -21.7);
     rayoS.rotation.z = i * 0.79 + Math.PI / 2;
     MOV.push(t => { rayoS.scale.y = 1 + Math.sin(t * 3.4 + i * 1.9) * 0.3; });
   }
   MOV.push(t => { solG.scale.setScalar(1 + Math.sin(t * 2.2) * 0.06); haloSolG.scale.setScalar(1 + Math.sin(t * 1.8) * 0.1); });
   flecha(g, 6.2, 5.6, 10.2, 5.6, -21.2, 0xf2762e);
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
