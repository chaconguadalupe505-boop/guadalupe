
// ================= El volcán que crea tierra nueva cada día (SISTEMA Lazy Motion) · tanda 60 n.º 3, lote 5 =================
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
FND.cielo(scene, { arriba: '#2f6a9a', medio: '#8fc3e8', abajo: '#ffe3ae', nubes: 22, semilla: 121 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x4a7a52, ancho: 360, alto: 62, y: 17, z: -95, semilla: 122 });
  FND.suelo(scene, { color: 0x6a5f4a, manchas: ['#574c3a', '#7d7057', '#463d30'], radio: 85, x: 0, z: -25, y: -0.02, rep: 12, semilla: 123 });
  bola(entorno, 3.4, 0xffd23f, -26, 21, -58); const haloS = bola(entorno, 5.4, 0xffe98a, -26, 21, -59); haloS.material.transparent = true; haloS.material.opacity = 0.35;
  const rngN = rngSemilla(121 + 3);
  for (let i = 0; i < 9; i++)
    nubeRacimo(entorno, entre(rngN, -48, 48), entre(rngN, 15, 26), entre(rngN, -64, -42),
      entre(rngN, 1.0, 2.2), entre(rngN, 0.7, 1.6), 0xffffff);
  // props del tema en los bordes (capa media, sin tapar el centro)
  const scatter = [['arbol',{h:7}],['arbusto',{r:1.5}],['roca',{r:1.1}],['planta',{}],['flor',{color:0xe2483d}],['tronco',{}],['hongo',{}],['cartel',{texto:'KILAUEA'}]];
  const rngS = rngSemilla(121 + 7);
  for (let i = 0; scatter.length && i < 20; i++) {
    const [tipo, opts] = scatter[i % scatter.length];
    const p = FND.prop(tipo, { ...opts, semilla: 121 + i * 3 });
    const lado = -1 !== 0 ? -1 : (i % 2 ? 1 : -1);
    p.position.set(lado * entre(rngS, 11.5, 23), 0, entre(rngS, -36, -9));
    p.scale.setScalar(entre(rngS, 0.85, 1.5));
    p.rotation.y = entre(rngS, -0.5, 0.5);
    entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xffc46b, size: 0.42, centro: [0, 7, -18], dims: [46, 15, 30], vel: 0.45, opacidad: 0.5, semilla: 121 + 11 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 9 });
  
  // mar a la derecha (donde nace la tierra nueva) con olas animadas
  caja(entorno, 60, 0.3, 46, 0x2e7fc4, 34, 0.08, -26);
  caja(entorno, 60, 0.34, 5, 0x7ec3ee, 34, 0.12, -14);
  const olas = [];
  for (let i = 0; i < 12; i++) {
    const o = bola(entorno, 1, 0xbfe3f2, 12 + (i % 4) * 9, 0.28, -38 + Math.floor(i / 4) * 11);
    o.scale.set(2.6, 0.32, 0.9); olas.push(o);
  }
  MOV.push(t => olas.forEach((o, i) => { o.position.x += Math.sin(t * 1.1 + i * 1.7) * 0.012; o.scale.y = 0.32 + Math.sin(t * 2 + i) * 0.07; }));
  // palmeras del borde de la isla
  for (const [px, pz] of [[-15, -13], [-19, -24], [13.5, -36], [-13, -34]]) {
    const troncoP = cil(entorno, 0.22, 0.34, 5.2, 0x8a6a44, px, 2.6, pz, 8); troncoP.rotation.z = 0.16;
    for (let i = 0; i < 6; i++) {
      const hojaP = bola(entorno, 1, 0x3f9e4d, px + 0.4 + Math.cos(i * 1.05) * 1.7, 5.5 + Math.sin(i * 2.1) * 0.25, pz + Math.sin(i * 1.05) * 1.7);
      hojaP.scale.set(1.9, 0.28, 0.7); hojaP.rotation.y = -i * 1.05;
    }
  }

}
// ---------- héroe / escenario principal ----------
const hero = new THREE.Group(); scene.add(hero);

{
  hero.position.set(-1.5, 0, -23);
  // volcán en escudo por capas (ancho y bajo, como el Kilauea)
  const capasV = [[11.5, 1.6, 0x6a5a48], [9.6, 1.7, 0x7a6852], [7.8, 1.7, 0x8a7660], [6.0, 1.7, 0x99856c], [4.3, 1.6, 0xa89076]];
  capasV.forEach(([r, h, col], i) => {
    const c = cil(hero, r * 0.86, r, h, col, 0, 0.8 + i * 1.55, 0, 26);
    c.scale.z = 0.78;
  });
  // cráter con lago de lava brillante que burbujea
  const crater = cil(hero, 3.1, 3.6, 1.1, 0x38322a, 0, 8.15, 0, 24); crater.scale.z = 0.78;
  const lago = cil(hero, 2.55, 2.55, 0.35, 0xff6a1f, 0, 8.62, 0, 24); lago.scale.z = 0.78;
  lago.material = BASICO(0xff6a1f, { fog: false });
  const lago2 = cil(hero, 1.6, 1.6, 0.4, 0xffc46b, 0.3, 8.68, 0.2, 20); lago2.scale.z = 0.78;
  lago2.material = BASICO(0xffc46b, { fog: false });
  const burbujas = [];
  for (let i = 0; i < 9; i++) {
    const b = bolaB(hero, 0.3, i % 2 ? 0xffd23f : 0xff8a3d, Math.cos(i * 2.4) * 1.7, 8.85, Math.sin(i * 2.4) * 1.25);
    b.userData.fase = i * 1.31; burbujas.push(b);
  }
  MOV.push(t => {
    lago.material.color.setHSL(0.055 + Math.sin(t * 1.8) * 0.012, 1, 0.55 + Math.sin(t * 2.3) * 0.05);
    burbujas.forEach(b => { const s = 0.7 + Math.abs(Math.sin(t * 2.1 + b.userData.fase)) * 0.9; b.scale.set(s, s * 0.75, s); });
  });
  // columna de humo/vapor que sube sin parar
  const humo = [];
  for (let i = 0; i < 11; i++) {
    const h = bola(hero, 1, i % 2 ? 0xe8e2d8 : 0xcfc8bc, 0, 9.6 + i * 1.05, 0);
    h.material.transparent = true; h.material.opacity = 0.75 - i * 0.05;
    h.userData.i = i; humo.push(h);
  }
  MOV.push(t => humo.forEach(h => {
    const f = ((t * 0.14 + h.userData.i / 11) % 1);
    h.position.set(Math.sin(f * 9 + h.userData.i) * (0.5 + f * 2.2) + f * 3.2, 9.4 + f * 11, Math.cos(f * 7) * 0.5);
    const s = 0.8 + f * 2.4; h.scale.set(s, s * 0.72, s);
    h.material.opacity = 0.8 * (1 - f * 0.75);
  }));
  // río de lava: esferas brillantes que bajan por la ladera hasta el mar
  const rio = [];
  for (let i = 0; i < 26; i++) {
    const s = bolaB(hero, 0.74, i % 3 ? 0xff6a1f : 0xffc46b, 0, 0, 0);
    s.userData.f = i / 26; rio.push(s);
  }
  const rutaLava = f => {
    // del cráter (0,8.4) baja la ladera y corre hacia el mar (+x)
    if (f < 0.45) { const k = f / 0.45; return [1.2 + k * 6.4, 8.5 - k * 7.3, 2.4 + k * 4.8]; }
    const k = (f - 0.45) / 0.55; return [7.6 + k * 9.5, 1.2 - k * 0.6, 7.2 - k * 1.6];
  };
  MOV.push(t => rio.forEach(s => {
    const f = (s.userData.f + t * 0.045) % 1;
    const [x, y, z] = rutaLava(f);
    s.position.set(x + Math.sin(f * 22) * 0.35, y, z);
    const esc = 1.15 - f * 0.45; s.scale.set(esc * 1.35, esc * 0.62, esc);
  }));
  // cauce oscuro bajo el río + rocas de basalto
  for (let i = 0; i < 12; i++) {
    const [x, y, z] = rutaLava(i / 12);
    const cauce = bola(hero, 0.95, 0x2e2a24, x, y - 0.32, z); cauce.scale.set(1.5, 0.4, 1.05);
  }
  const rngR = rngSemilla(131);
  for (let i = 0; i < 16; i++) {
    const a = rngR() * 6.28, rr2 = 8.5 + rngR() * 5;
    const rocaV = new THREE.Mesh(new THREE.DodecahedronGeometry(0.5 + rngR() * 0.8, 0), TOON(0x45403a));
    rocaV.position.set(Math.cos(a) * rr2, 0.4, Math.sin(a) * rr2 * 0.7);
    rocaV.rotation.set(rngR() * 3, rngR() * 3, 0); hero.add(rocaV);
  }
  // corte subterráneo: cámara de magma bajo el volcán (eslabón 1 del sistema)
  caja(hero, 13, 3.4, 0.7, 0x6a4a34, -1, -1.15, 5.6);
  const camaraMagma = bolaB(hero, 1, 0xff6a1f, -1, -1.25, 6.0); camaraMagma.scale.set(4.6, 1.35, 0.5);
  const camaraMagma2 = bolaB(hero, 1, 0xffc46b, -1.6, -1.15, 6.15); camaraMagma2.scale.set(2.8, 0.85, 0.5);
  MOV.push(t => { camaraMagma.scale.y = 1.35 + Math.sin(t * 1.9) * 0.1; camaraMagma2.scale.x = 2.8 + Math.sin(t * 2.4) * 0.25; });
  for (let i = 0; i < 5; i++) { // grietas que suben
    const grieta = cajaB(hero, 0.34, 3.6, 0.3, 0xff8a3d, -3.4 + i * 1.25, 1.6, 5.75);
    grieta.rotation.z = Math.sin(i * 2.2) * 0.22;
  }
  // tierra nueva en el mar: isla negra que crece beat a beat
  const isla = new THREE.Group(); isla.position.set(17.5, 0, 5.4); hero.add(isla);
  const islaBase = cil(isla, 3.4, 4.3, 1.15, 0x38322a, 0, 0.45, 0, 20); islaBase.scale.z = 0.8;
  const islaTop = cil(isla, 2.5, 3.2, 0.8, 0x4a4438, 0.3, 1.25, 0, 18); islaTop.scale.z = 0.8;
  const vapor = [];
  for (let i = 0; i < 7; i++) {
    const v = bola(isla, 0.8, 0xffffff, Math.cos(i * 2.6) * 2.6, 1.5, Math.sin(i * 2.6) * 1.9);
    v.material.transparent = true; v.material.opacity = 0.65; v.userData.i = i; vapor.push(v);
  }
  MOV.push((t, b, k) => {
    const crece = 0.45 + (Math.min(b, 5) + (b === 5 ? k : 0)) / 5 * 0.75;
    isla.scale.set(crece, 0.8 + crece * 0.35, crece);
    vapor.forEach(v => {
      const f = ((t * 0.3 + v.userData.i / 7) % 1);
      v.position.y = 1.3 + f * 3.4;
      const s = 0.7 + f * 1.5; v.scale.set(s, s * 0.7, s);
      v.material.opacity = 0.65 * (1 - f);
    });
  });
}

// ---------- personaje cabeza grande según contexto (se mueve siempre) ----------
const CFG_P = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorra', gorra: '#e2483d', ropa: '#f2a03d', acento: '#37424e', camisa: '#f7f1de', brazos: 'senala' };
const CARAS_P = ["sorpresa", "normal", "feliz", "normal", "sorpresa", "feliz", "feliz", "feliz"];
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
etiqueta(g, 'LAVA AL MAR', 2.2, 13.4, -20, 7); guia(g, 2.2, 13.0, -20, 9.5, 2.2, -17.5);
   flecha(g, 6.5, 4.6, 13.5, 2.4, -17.8);
    },
    (g) => {
etiqueta(g, 'CÁMARA DE MAGMA', -3.4, 13.4, -20, 9); guia(g, -3.6, 13.0, -20, -3.2, 0.4, -17);
   flecha(g, -5.5, 0.6, -3.6, 6.8, -17.6, 0xff6a1f);
    },
    (g) => {
etiqueta(g, 'RÍO DE LAVA', 3.4, 13.4, -20, 7.5); guia(g, 3.4, 13.0, -20, 3.2, 5.2, -18.5);
   flecha(g, -0.5, 8.6, 5.8, 3.4, -18.2, 0xff6a1f);
    },
    (g) => {
etiqueta(g, 'TÚNELES DE ROCA', -3.8, 13.4, -20, 9); guia(g, -3.8, 13.0, -20, 6.8, 1.2, -18.4);
   const tubo = cil(g, 1.05, 1.05, 6.4, 0x554c3e, 7.6, 0.95, -18.2, 16); tubo.rotation.z = Math.PI / 2 - 0.1;
   const boca = cil(g, 0.78, 0.78, 0.3, 0xff6a1f, 10.75, 0.72, -18.2, 16); boca.rotation.z = Math.PI / 2 - 0.1;
   boca.material = BASICO(0xff6a1f, { fog: false });
   flecha(g, 4.8, 2.6, 10.4, 2.0, -17.9, 0xffc46b);
    },
    (g) => {
etiqueta(g, 'ROCA NUEVA', 4.6, 13.4, -20, 7); guia(g, 4.6, 13.0, -20, 15.5, 2.6, -17.6);
   flecha(g, 11.5, 3.4, 15.2, 2.8, -17.7, 0x7ec3ee);
   anilloPulso(g, 3.6, 0xffffff, 16, 0.7, -17.6);
    },
    (g) => {
etiqueta(g, '350 HECTÁREAS', 0.4, 14.2, -20, 8.5); guia(g, 2.5, 13.8, -20, 15.5, 3.4, -17.6);
   for (let i = 0; i < 6; i++) { const p = FND.prop('roca', { r: 0.65, semilla: 60 + i }); p.position.set(12.6 + i * 1.5, 0, -15.6 - (i % 2)); g.add(p); }
   flecha(g, 12.8, 5.2, 16.4, 4.4, -17.7, 0xf2762e);
    },
    (g) => {
etiqueta(g, 'LA VIDA VUELVE', -3.6, 14.2, -20, 8.5); guia(g, -1.5, 13.8, -20, 15.8, 3.2, -17.6);
   for (let i = 0; i < 5; i++) {
     const arb = FND.prop(i % 2 ? 'arbusto' : 'planta', { r: 0.9, semilla: 70 + i });
     arb.position.set(14.2 + i * 1.15, 1.55, -18.4 + (i % 2) * 1.6); arb.scale.setScalar(0.8); g.add(arb);
     const fl = FND.prop('flor', { color: 0xe2483d, semilla: 80 + i });
     fl.position.set(14.6 + i * 1.1, 1.5, -16.9); g.add(fl);
   }
   flecha(g, 15.8, 6.4, 12.2, 9.6, -18.4, 0x57b84a);
    },
    (g) => {
etiqueta(g, 'EL CICLO SIGUE', 0, 14.6, -20, 8.5);
   flecha(g, 11.8, 10.2, 1.5, 11.6, -19.2, 0x57b84a);
   flecha(g, -6.8, 6.8, -6.2, 1.2, -18.2, 0xf2762e);
   anilloPulso(g, 2.2, 0xffd23f, -1.5, 9.2, -20.5);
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
