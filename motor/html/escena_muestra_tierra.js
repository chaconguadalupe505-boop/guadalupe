// ============ ¿QUÉ PASARÍA SI…? · LA TIERRA DEJA DE GIRAR 5 SEGUNDOS ============
// MUESTRA NUEVO ESTÁNDAR (2026-12-10): gancho en 2 s con texto gigante, primer
// fotograma tipo miniatura, 8 secciones distintas, medidores/contadores que se
// mueven, edición con zooms que empujan y punch-in en cada corte, final en loop
// (el plano 8 repite el encuadre y el título del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe0ee, 80, 280);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(14, 32, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#2e5f9e', medio: '#7fb6e6', abajo: '#ffe9b0', nubes: 30, semilla: 91 });
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 15), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function anillo(padre, r, tube, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 36), TOON(color));
  m.rotation.x = Math.PI / 2; m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// texto gigante motion-graphics (mismo acabado de la muestra aprobada)
function planoTexto(txt, w, { size = 200, color = '#ffffff', bg = null } = {}) {
  const lines = txt.split('\n');
  const cw = 1024;
  let fs = size;
  {
    const mc = lienzo(8, 8).getContext('2d');
    mc.font = '900 ' + fs + 'px Arial, sans-serif';
    let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
    if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max);
  }
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 30); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    const y = 18 + lh * (i + 0.5);
    if (!bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.92)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); }
    x.fillStyle = color; x.fillText(ln, cw / 2, y);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
const popK = (k, d = 0, dur = 0.35) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.35) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.16 * Math.sin(p * Math.PI))); };

// ---------- entorno: plaza de ciudad en 3 capas ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x5a7ba6, ancho: 380, alto: 70, y: 20, z: -105, semilla: 92 });
  FND.suelo(scene, { color: 0x8a939c, manchas: ['#79828c', '#9aa3ab', '#6e777f'], radio: 85, x: 0, z: -25, y: -0.02, rep: 10, semilla: 93 });
  // calle con franjas y acera
  caja(entorno, 160, 0.14, 9, 0x3c434c, 0, 0.05, -8);
  for (let i = -8; i <= 8; i++) caja(entorno, 3.4, 0.18, 0.5, 0xf7f1de, i * 8, 0.07, -8);
  caja(entorno, 160, 0.3, 4.5, 0xb9c0c7, 0, 0.1, -14.5);
  // edificios medios con ventanas encendidas
  const rngE = rngSemilla(94);
  const colsE = [0xc96a4a, 0x8a9bb5, 0xd9b36c, 0x7a9e7e, 0xb5836d, 0x6d8ea8];
  for (let i = 0; i < 11; i++) {
    const bx = -52 + i * 10.5 + rngE() * 2, bh = 13 + rngE() * 17, bw = 7.5 + rngE() * 2.5;
    caja(entorno, bw, bh, 7, colsE[i % colsE.length], bx, bh / 2, -34 - rngE() * 8);
    caja(entorno, bw + 0.5, 0.7, 7.5, 0x4a4238, bx, bh + 0.35, -34);
    for (let wy = 2.4; wy < bh - 1.4; wy += 2.9)
      for (let wx = -bw / 2 + 1.4; wx < bw / 2 - 0.8; wx += 2.1)
        if (rngE() > 0.35) caja(entorno, 1.15, 1.5, 0.18, rngE() > 0.5 ? 0xffe9a8 : 0xbfe3f2, bx + wx, wy, -30.3);
  }
  // sol con halo
  bola(entorno, 3.4, 0xffd23f, -27, 23, -58);
  const halo = bola(entorno, 5.4, 0xffe98a, -27, 23, -59); halo.material.transparent = true; halo.material.opacity = 0.35;
  const props = [
    ['arbol', { h: 6.5, semilla: 5 }, -12, -18], ['arbol', { h: 5.4, semilla: 9 }, 13, -19],
    ['arbol', { h: 7, semilla: 17 }, -20, -24], ['arbol', { h: 5, semilla: 23 }, 21, -25],
    ['farol', {}, -6.5, -12.5], ['farol', {}, 7.5, -12.5],
    ['arbusto', { r: 1.3 }, -16, -14], ['arbusto', { r: 1.1 }, 16, -13.5],
    ['cartel', { texto: 'PLAZA', semilla: 8 }, -10, -21],
    ['flor', { color: 0xf2a03d }, -8, -11], ['flor', { color: 0xe88bb0 }, 9, -10.5],
    ['cerca', {}, 24, -20], ['banderines', {}, 0, -22],
  ];
  for (const [tipo, opts, px, pz] of props) {
    const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); entorno.add(p);
  }
  FND.particulas(scene, { n: 80, color: 0xfff2b0, size: 0.38, centro: [0, 7, -16], dims: [44, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 95 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e4a3a', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
}
// ---------- personaje (presente y reaccionando en TODOS los beats) ----------
const CFG = { piel: '#e8a878', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'corto', ropa: '#d63a2f', acento: '#ffd23f', camisa: '#f7f1de', chaleco: '#8a2a20' };
const CARAS = ['sorpresa', 'preocupada', 'mareado', 'preocupada', 'cansado', 'sorpresa', 'preocupada', 'sorpresa'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(0, 0, -14); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0], 0, 0, 0);
FND.sombra(scene, { x: 0, z: -13, r: 2.2, op: 0.35 });
// título miniatura (beats 1 y 8: loop) + dato gigante del gancho
const titulo = planoTexto('¿5 SEGUNDOS\nSIN GIRAR?', 10.5, { size: 230, color: '#ffd23f' });
titulo.position.set(0, 10.1, -20); scene.add(titulo);
const datoGancho = planoTexto('1.670 km/h', 8.2, { size: 250, color: '#ffffff', bg: 'rgba(190,40,30,0.92)' });
datoGancho.position.set(0, 6.9, -19); scene.add(datoGancho);
// líneas de velocidad (vuelan hacia el este en beats 1-4)
const lineasVel = new THREE.Group(); scene.add(lineasVel);
const lineas = [];
{
  const rngL = rngSemilla(96);
  for (let i = 0; i < 34; i++) {
    const l = caja(lineasVel, 2.2 + rngL() * 3.4, 0.09, 0.09, 0xffffff, 0, 0, 0);
    l.material = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55 });
    l.userData = { x: -34 + rngL() * 68, y: 0.6 + rngL() * 9.5, z: -22 + rngL() * 13, v: 26 + rngL() * 30 };
    lineas.push(l);
  }
}
// ---------- velocímetro (beat 1 y 8) ----------
function velocimetro(padre, x, y, z) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g);
  cil(g, 2.5, 2.5, 0.35, 0xf7f1de, 0, 0, 0, 28).rotation.x = Math.PI / 2;
  anillo(g, 2.5, 0.22, 0x37424e, 0, 0, 0.1).rotation.x = 0;
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI * 0.85 - i * Math.PI * 0.17;
    caja(g, 0.14, i % 5 === 0 ? 0.62 : 0.38, 0.1, i > 7 ? 0xd2483d : 0x37424e,
      Math.cos(a) * 2.0, Math.sin(a) * 2.0, 0.24).rotation.z = a - Math.PI / 2;
  }
  const aguja = caja(g, 0.2, 2.0, 0.12, 0xd2483d, 0, 0.85, 0.3);
  const pivote = new THREE.Group(); pivote.position.set(0, 0, 0.3); g.add(pivote);
  aguja.position.set(0, 0.85, 0); pivote.add(aguja);
  bola(g, 0.34, 0x37424e, 0, 0, 0.36);
  const txt = planoTexto('km/h', 2.6, { size: 190, color: '#37424e' });
  txt.position.set(0, -1.35, 0.3); g.add(txt);
  g.userData.aguja = pivote;
  return g;
}
// ---------- grupos por beat: 8 secciones distintas ----------
const beatGrupos = [];
const builders = [
  (g) => { // b1 FRENAZO: velocímetro cayendo + auto frenando con humo
    g.userData.vel = velocimetro(g, 2.55, 3.2, 0); g.userData.vel.scale.setScalar(0.58);
    const auto = new THREE.Group(); auto.position.set(-3.4, 0, 3.2); auto.scale.setScalar(0.85); auto.rotation.y = 0.12; g.add(auto);
    caja(auto, 4.0, 1.0, 2.0, 0x3d7bd9, 0, 1.0, 0);
    caja(auto, 2.1, 0.9, 1.8, 0x2c5ea8, -0.2, 1.9, 0);
    caja(auto, 1.7, 0.62, 1.84, 0xbfe3f2, -0.2, 1.92, 0);
    for (const [wx, wz] of [[-1.35, 1.0], [1.35, 1.0], [-1.35, -1.0], [1.35, -1.0]]) {
      const r = cil(auto, 0.52, 0.52, 0.28, 0x2e2a26, wx, 0.52, wz, 14); r.rotation.x = Math.PI / 2;
    }
    bola(auto, 0.17, 0xffd23f, 2.05, 1.05, 0.62); bola(auto, 0.17, 0xffd23f, 2.05, 1.05, -0.62);
    g.userData.humo = [];
    for (let i = 0; i < 7; i++) {
      const h = bola(g, 0.4 + i * 0.13, 0xd8dde2, -1.7 - i * 0.7, 0.55 + i * 0.16, 3.6);
      h.material.transparent = true; h.material.opacity = 0.75 - i * 0.08;
      h.userData.i = i; g.userData.humo.push(h);
    }
    const cart = FND.prop('cartel', { texto: '¡FRENAZO!', semilla: 61, ancho: 5.4, alto: 1.7, h: 2.6 });
    cart.scale.setScalar(0.62); cart.position.set(-2.9, 0, -2.6); g.add(cart);
  },
  (g) => { // b2 TODO VUELA: objetos en el aire hacia el este + flechas
    g.userData.voladores = [];
    const rngV = rngSemilla(97);
    const cosas = [[1.1, 0.8, 0.8, 0xc98a4a], [0.8, 1.1, 0.6, 0xd2483d], [1.4, 0.5, 0.9, 0x3d8bd9],
      [0.7, 0.7, 0.7, 0xf2a03d], [1.0, 0.6, 1.2, 0x7a9e7e], [0.6, 0.9, 0.5, 0xe88bb0]];
    cosas.forEach(([w, h, d, col], i) => {
      const m = caja(g, w, h, d, col, -9 + i * 3.4, 2.4 + rngV() * 4.2, -3.2 + rngV() * 1.6);
      m.userData = { x0: m.position.x, y0: m.position.y, fase: rngV() * 6.28, giro: 1.2 + rngV() * 2 };
      g.userData.voladores.push(m);
    });
    const sombrilla = cil(g, 1.7, 0.25, 0.7, 0xe2483d, 4.5, 6.4, 0.5, 12);
    sombrilla.userData = { x0: 4.5, y0: 6.4, fase: 2.1, giro: 3.2 };
    g.userData.voladores.push(sombrilla);
    g.userData.flechas = [];
    for (const fy of [1.6, 3.4, 5.2]) {
      const fl = new THREE.Group(); fl.position.set(-6, fy, 1.6); g.add(fl);
      caja(fl, 3.6, 0.34, 0.2, 0xffd23f, 0, 0, 0);
      const punta = new THREE.Mesh(new THREE.ConeGeometry(0.62, 1.3, 10), TOON(0xf2a03d));
      punta.position.set(2.4, 0, 0); punta.rotation.z = -Math.PI / 2; fl.add(punta);
      fl.userData.y0 = fy; g.userData.flechas.push(fl);
    }
    const txt = planoTexto('¡TODO SIGUE\nMOVIÉNDOSE!', 4.6, { size: 210, color: '#ffd23f' });
    txt.position.set(1.0, 8.2, -3); g.add(txt); g.userData.txt = txt;
  },
  (g) => { // b3 ATMÓSFERA: remolinos, nubes rápidas, contador de viento
    g.userData.remolinos = [];
    for (const [rx, rz, s] of [[-3.3, -2, 0.9], [3.5, -3.5, 1.15], [0.4, -7, 0.75]]) {
      const rem = new THREE.Group(); rem.position.set(rx, 0, rz); rem.scale.setScalar(s); g.add(rem);
      for (let i = 0; i < 5; i++) {
        const an = anillo(rem, 0.55 + i * 0.42, 0.17, i % 2 ? 0xdfe9f2 : 0xb9c9d9, 0, 0.7 + i * 1.05, 0);
        an.material.transparent = true; an.material.opacity = 0.9 - i * 0.1;
      }
      rem.userData.fase = rx; g.userData.remolinos.push(rem);
    }
    g.userData.nubes = [];
    for (let i = 0; i < 5; i++) {
      const n = FND.prop('nube', {}); n.scale.setScalar(1.1 + i * 0.22);
      n.position.set(-18 + i * 8, 10.5 + (i % 3) * 1.8, -8 - i * 1.5);
      n.userData = { x0: n.position.x, v: 7 + i * 1.6 }; g.add(n); g.userData.nubes.push(n);
    }
    const txt = planoTexto('VIENTO\nIMPOSIBLE', 4.6, { size: 220, color: '#ffffff' });
    txt.position.set(-0.7, 8.5, -4); g.add(txt); g.userData.txt = txt;
    // anemómetro girando
    const ane = new THREE.Group(); ane.position.set(3.0, 4.4, 1); ane.scale.setScalar(0.8); g.add(ane);
    cil(ane, 0.09, 0.09, 4.6, 0x37424e, 0, -2.3, 0);
    const rotor = new THREE.Group(); ane.add(rotor);
    for (let i = 0; i < 3; i++) {
      const brazo = caja(rotor, 1.5, 0.1, 0.1, 0x37424e, 0.75, 0, 0);
      const copa = bola(rotor, 0.34, 0xd2483d, 1.55, 0, 0); copa.scale.set(1, 0.75, 0.75);
      const holder = new THREE.Group(); holder.rotation.z = i * Math.PI * 2 / 3;
      rotor.remove(brazo); rotor.remove(copa); holder.add(brazo); holder.add(copa); rotor.add(holder);
    }
    g.userData.rotor = rotor;
  },
  (g) => { // b4 OCÉANOS: ola gigante, barco, medidor de nivel
    const ola = new THREE.Group(); ola.position.set(-7.3, 0, -4.5); g.add(ola);
    const cuerpo = cil(ola, 3.7, 3.7, 15, 0x2e7fc9, 0, 2.7, 0, 22);
    cuerpo.rotation.z = Math.PI / 2; cuerpo.scale.set(1, 1, 0.62);
    const cresta = cil(ola, 1.25, 1.25, 15, 0xeaf6ff, 2.1, 5.9, 0, 16);
    cresta.rotation.z = Math.PI / 2; cresta.scale.set(1, 1, 0.7);
    for (let i = 0; i < 12; i++) bola(ola, 0.3 + (i % 3) * 0.13, 0xffffff, 2.8 + (i % 4) * 0.45, 5.4 - (i % 3) * 0.7, -6 + i * 1.1);
    caja(g, 44, 0.5, 16, 0x3d8bd9, 0, 0.22, -2);       // lámina de mar
    caja(g, 44, 0.55, 2.2, 0x7ec3ee, 0, 0.3, 3.4);     // espuma de orilla
    const barco = new THREE.Group(); barco.position.set(2.9, 0.6, 1.2); barco.scale.setScalar(0.7); barco.rotation.z = -0.18; g.add(barco);
    caja(barco, 4.4, 1.1, 1.9, 0x8a5a34, 0, 0.6, 0);
    caja(barco, 3.6, 0.7, 1.6, 0xa8743f, 0, 1.35, 0);
    cil(barco, 0.11, 0.11, 4.4, 0x5a4230, -0.3, 3.4, 0);
    const vela = caja(barco, 0.14, 3.0, 2.2, 0xf7f1de, 0.55, 3.6, 0); vela.rotation.y = 0.5;
    bola(barco, 0.3, 0xd2483d, -0.3, 5.75, 0);
    g.userData.barco = barco; g.userData.ola = ola;
    const txt = planoTexto('TSUNAMI\nPLANETARIO', 4.6, { size: 220, color: '#bfe9ff' });
    txt.position.set(-0.5, 8.9, -5); g.add(txt); g.userData.txt = txt;
  },
  (g) => { // b5 DÍA/NOCHE: mitad sol, mitad luna, reloj de meses
    const panelDia = caja(g, 17, 17, 0.4, 0xffd98a, -8.6, 8.5, -9);
    panelDia.material.transparent = true; panelDia.material.opacity = 0.5;
    const panelNoche = caja(g, 17, 17, 0.4, 0x16233d, 8.6, 8.5, -9);
    panelNoche.material.transparent = true; panelNoche.material.opacity = 0.72;
    bola(g, 1.9, 0xffd23f, -3.5, 10.6, -7.5);
    const luna = FND.prop('luna', {}); luna.scale.setScalar(0.4); luna.position.set(3.4, 10.2, -7.5); g.add(luna);
    const rngS = rngSemilla(98);
    for (let i = 0; i < 26; i++) bola(g, 0.13, 0xffffff, 2.5 + rngS() * 13, 6 + rngS() * 9.5, -7.8);
    // reloj de meses: disco con aguja que barre 6 meses
    const reloj = new THREE.Group(); reloj.position.set(0, 6.5, -6); reloj.scale.setScalar(0.68); g.add(reloj);
    cil(reloj, 2.7, 2.7, 0.35, 0xf7f1de, 0, 0, 0, 28).rotation.x = Math.PI / 2;
    anillo(reloj, 2.7, 0.2, 0x37424e, 0, 0, 0.1).rotation.x = 0;
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      caja(reloj, 0.16, 0.55, 0.1, i < 6 ? 0xf2a03d : 0x3d7bd9, Math.sin(a) * 2.15, Math.cos(a) * 2.15, 0.24).rotation.z = -a;
    }
    const piv = new THREE.Group(); piv.position.z = 0.32; reloj.add(piv);
    caja(piv, 0.2, 2.1, 0.1, 0xd2483d, 0, 0.9, 0);
    bola(reloj, 0.34, 0x37424e, 0, 0, 0.38);
    g.userData.agujaReloj = piv;
    const txtD = planoTexto('6 MESES\nDE DÍA', 4.4, { size: 210, color: '#7a4a12' });
    txtD.position.set(-2.55, 3.7, -6.5); g.add(txtD);
    const txtN = planoTexto('6 MESES\nDE NOCHE', 4.4, { size: 210, color: '#bfe9ff' });
    txtN.position.set(2.55, 3.7, -6.5); g.add(txtN);
    g.userData.txt = txtD;
  },
  (g) => { // b6 REVELACIÓN: globo con océanos en los polos y ecuador seco
    const globo = new THREE.Group(); globo.position.set(0, 6.7, -6.5); g.add(globo);
    bola(globo, 3.95, 0xd9b36c, 0, 0, 0);                       // ecuador seco
    const poloN = bola(globo, 3.97, 0x2e7fc9, 0, 2.35, 0); poloN.scale.y = 0.46;
    const poloS = bola(globo, 3.97, 0x2e7fc9, 0, -2.35, 0); poloS.scale.y = 0.46;
    const rngC = rngSemilla(99);
    for (let i = 0; i < 16; i++) {                              // grietas del ecuador
      const a = rngC() * Math.PI * 2, yy = (rngC() - 0.5) * 2.6;
      const rr2 = Math.sqrt(Math.max(0.1, 3.95 * 3.95 - yy * yy));
      const gr = caja(globo, 0.9 + rngC(), 0.13, 0.13, 0x8a6a34, Math.cos(a) * rr2, yy, Math.sin(a) * rr2);
      gr.rotation.y = -a; gr.rotation.z = rngC() * 0.9 - 0.45;
    }
    anillo(globo, 4.08, 0.09, 0xf7f1de, 0, 0, 0);               // ecuador marcado
    const eje = cil(globo, 0.09, 0.09, 12.4, 0x37424e, 0, 0, 0); eje.rotation.z = 0.41;
    globo.rotation.z = 0.0;
    g.userData.globo = globo;
    const txt = planoTexto('LOS OCÉANOS\nA LOS POLOS', 6.0, { size: 215, color: '#ffd23f' });
    txt.position.set(0, 11.2, -5); g.add(txt); g.userData.txt = txt;
    const et1 = planoTexto('OCÉANO', 2.7, { size: 200, color: '#ffffff', bg: 'rgba(30,90,160,0.92)' });
    et1.position.set(1.85, 9.5, -0.5); g.add(et1);
    const et2 = planoTexto('TIERRA SECA', 3.2, { size: 200, color: '#5a3d12', bg: 'rgba(247,225,170,0.95)' });
    et2.position.set(1.95, 6.1, -0.5); g.add(et2);
    const et3 = planoTexto('OCÉANO', 2.7, { size: 200, color: '#ffffff', bg: 'rgba(30,90,160,0.92)' });
    et3.position.set(-1.85, 3.9, -0.5); g.add(et3);
    g.userData.etiquetas = [et1, et2, et3];
  },
  (g) => { // b7 EL DAÑO: escombros, árbol caído, contador de segundos
    const rngD = rngSemilla(100);
    for (let i = 0; i < 16; i++) {
      const m = caja(g, 0.7 + rngD() * 1.5, 0.5 + rngD() * 0.9, 0.7 + rngD(),
        [0x9aa0a6, 0xc96a4a, 0x8a939c, 0xb5836d][i % 4],
        -11 + rngD() * 22, 0.35, -3.5 + rngD() * 6.5, rngD() * 1.2);
      m.rotation.z = (rngD() - 0.5) * 0.5;
    }
    const arbol = FND.prop('arbol', { h: 6.4, semilla: 31 });
    arbol.position.set(-3.7, 0.4, -1.5); arbol.scale.setScalar(0.85); arbol.rotation.z = 1.32; g.add(arbol);
    const auto2 = new THREE.Group(); auto2.position.set(3.8, 0.7, 1.6); auto2.scale.setScalar(0.82); auto2.rotation.set(0, 0.5, 2.85); g.add(auto2);
    caja(auto2, 3.8, 0.95, 1.9, 0xd2483d, 0, 0.95, 0);
    caja(auto2, 2.0, 0.85, 1.7, 0xb03024, -0.2, 1.8, 0);
    for (const [wx, wz] of [[-1.3, 0.95], [1.3, 0.95], [-1.3, -0.95], [1.3, -0.95]]) {
      const r = cil(auto2, 0.5, 0.5, 0.26, 0x2e2a26, wx, 0.5, wz, 14); r.rotation.x = Math.PI / 2;
    }
    const txt = planoTexto('5 SEGUNDOS\nBASTARON', 4.6, { size: 220, color: '#ffffff', bg: 'rgba(40,44,52,0.9)' });
    txt.position.set(1.0, 8.7, -4.5); g.add(txt); g.userData.txt = txt;
    g.userData.polvo = [];
    for (let i = 0; i < 10; i++) {
      const p = bola(g, 0.35 + rngD() * 0.5, 0xcfc4ae, -9 + rngD() * 18, 0.8 + rngD() * 2.6, -2 + rngD() * 4);
      p.material.transparent = true; p.material.opacity = 0.4;
      p.userData = { y0: p.position.y, fase: rngD() * 6.28 }; g.add(p); g.userData.polvo.push(p);
    }
  },
  (g) => { // b8 LOOP: mismo encuadre del 1, velocímetro de vuelta, gancho
    g.userData.vel = velocimetro(g, 2.55, 3.2, 0); g.userData.vel.scale.setScalar(0.58);
    const txt = planoTexto('¿Y SI GIRARA\nAL REVÉS?', 6.0, { size: 225, color: '#ffd23f' });
    txt.position.set(0, 11.4, -5); g.add(txt); g.userData.txt = txt;
    const cart = FND.prop('cartel', { texto: 'OTRA VEZ…', semilla: 62, ancho: 5.2, alto: 1.6, h: 2.4 });
    cart.scale.setScalar(0.62); cart.position.set(-2.9, 0, -2.4); g.add(cart);
  },
];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(0, 0, -14); scene.add(g);
  builders[i](g);
  beatGrupos.push(g);
}
// ---- cámara: 8 tomas distintas, zooms que empujan (push/pull) + punch-in al corte
const PLANOS = [
  { p0: [0, 6.4, 2.5], p1: [0, 5.8, -2.5], l0: [0.4, 3.9, -14], l1: [0.4, 3.6, -14] },
  { p0: [-5.2, 4.2, -4], p1: [-4.0, 3.7, -7], l0: [0.5, 3.0, -14], l1: [0.5, 2.9, -14] },
  { p0: [4.8, 6.2, -3], p1: [3.4, 5.2, -6.5], l0: [-0.5, 4.0, -15], l1: [-0.5, 3.7, -15] },
  { p0: [5.8, 5.0, -1], p1: [4.4, 4.5, -5], l0: [-1.2, 3.4, -15], l1: [-1.2, 3.2, -15] },
  { p0: [0, 7.6, 1], p1: [0, 7.0, -3.5], l0: [0, 4.6, -15], l1: [0, 4.4, -15] },
  { p0: [0, 5.8, 0.5], p1: [0, 6.4, -4], l0: [0, 5.6, -16], l1: [0, 5.9, -16] },
  { p0: [-5.4, 3.6, -2], p1: [-4.2, 3.2, -5.5], l0: [0.5, 2.9, -14], l1: [0.5, 2.7, -14] },
  { p0: [0, 6.4, 2.5], p1: [0, 5.8, -2.5], l0: [0.4, 3.9, -14], l1: [0.4, 3.6, -14] },
];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  // respiración de cámara: leve deriva lateral continua (nada congelado)
  camera.position.x += Math.sin(t * 0.55) * 0.22;
  camera.position.y += Math.sin(t * 0.8 + 1.3) * 0.12;
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
  // punch-in de edición: zoom rápido al entrar cada sección
  const dt = t - t0;
  camera.fov = 58 + 9 * Math.exp(-dt * 7);
  camera.updateProjectionMatrix();
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const lt = t - t0, k = clamp01(lt / Math.max(0.001, t1 - t0));
  // personaje: siempre en cuadro, inclinado por el viento en beats de caos
  const inclin = [0.16, 0.3, 0.38, 0.24, 0.05, 0.02, 0.12, 0.16][b];
  persGrupo.rotation.z = -inclin + Math.sin(t * 2.1) * 0.045;
  persGrupo.position.x = Math.sin(t * 0.9) * 0.18;
  animarChar(pers, TEX_P, t, b, PIE);
  // título miniatura + dato: grandes al abrir (y al cerrar: loop)
  const enLoop = (b === 0 || b === 7);
  titulo.visible = enLoop;
  datoGancho.visible = (b === 0);
  if (b === 0) {
    const s = (lt <= 0.05 ? 1 : popS(lt, 0, 0.4)) * (lt > 2.6 ? Math.max(0.55, 1 - (lt - 2.6) * 0.16) : 1);
    titulo.scale.setScalar(s);
    titulo.position.y = 10.1 + Math.sin(t * 1.7) * 0.14 + (lt > 2.6 ? (lt - 2.6) * 0.55 : 0);
    const sd = popS(lt, 1.15, 0.38);
    datoGancho.scale.setScalar(sd);
    datoGancho.rotation.z = Math.sin(t * 2.3) * 0.02;
  } else if (b === 7) {
    titulo.scale.setScalar(popS(k, 0.55, 0.3));
    titulo.position.y = 9.1 + Math.sin(t * 1.7) * 0.14;
  }
  // líneas de velocidad hacia el este (beats de caos)
  const velActiva = [1, 1, 0.85, 0.6, 0, 0, 0.35, 0.8][b];
  lineasVel.visible = velActiva > 0;
  if (lineasVel.visible) for (const l of lineas) {
    const span = 76;
    l.position.set(-38 + ((l.userData.x + 38 + t * l.userData.v * velActiva) % span),
      l.userData.y + Math.sin(t * 3 + l.userData.x) * 0.12, l.userData.z);
    l.material.opacity = 0.5 * velActiva;
  }
  // grupos por beat + animación propia de cada sección
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (!g.visible) return;
    if (g.userData.txt) g.userData.txt.scale.setScalar(popS(lt, 0.25, 0.4));
    if (g.userData.vel) {
      // aguja: de 1.670 a 0 en el frenazo; de vuelta al final (loop)
      const frac = i === 0 ? Math.max(0, 1 - suave(clamp01(lt / 2.2))) : suave(clamp01(k * 1.15));
      g.userData.vel.userData.aguja.rotation.z = lerp(2.35, -2.35, frac) + Math.sin(t * 9) * 0.02 * frac;
      g.userData.vel.position.y = 3.2 + Math.sin(t * 1.9) * 0.1;
    }
    if (g.userData.humo) g.userData.humo.forEach(h => {
      const s = 1 + Math.sin(t * 2.6 + h.userData.i) * 0.16;
      h.scale.set(s, s * 0.8, s);
    });
    if (g.userData.voladores) g.userData.voladores.forEach(m => {
      const span = 26;
      m.position.x = -13 + ((m.userData.x0 + 13 + t * 4.6) % span);
      m.position.y = m.userData.y0 + Math.sin(t * 2.2 + m.userData.fase) * 0.55;
      m.rotation.z = t * m.userData.giro;
      m.rotation.x = Math.sin(t * 1.7 + m.userData.fase) * 0.6;
    });
    if (g.userData.flechas) g.userData.flechas.forEach((f, j) => {
      f.position.x = -11 + ((t * 5.2 + j * 7) % 24);
      f.position.y = f.userData.y0 + Math.sin(t * 2.4 + j * 2) * 0.18;
    });
    if (g.userData.remolinos) g.userData.remolinos.forEach(r => {
      r.rotation.y = t * 3.4 + r.userData.fase;
      r.position.x += Math.sin(t * 0.7 + r.userData.fase) * 0.006;
    });
    if (g.userData.nubes) g.userData.nubes.forEach(n => {
      n.position.x = -26 + ((n.userData.x0 + 26 + t * n.userData.v) % 54);
    });
    if (g.userData.rotor) g.userData.rotor.rotation.z = -t * 11;
    if (g.userData.ola) {
      g.userData.ola.position.x = -7.3 + suave(clamp01(lt / 3.2)) * 3.4;
      g.userData.ola.position.y = Math.sin(t * 1.8) * 0.22;
    }
    if (g.userData.barco) {
      g.userData.barco.rotation.z = -0.18 + Math.sin(t * 2.0) * 0.13;
      g.userData.barco.position.y = 0.6 + Math.sin(t * 1.6 + 1) * 0.3;
    }
    if (g.userData.agujaReloj) g.userData.agujaReloj.rotation.z = -suave(k) * Math.PI;
    if (g.userData.globo) {
      g.userData.globo.rotation.y = t * 0.22;
      const s = popS(lt, 0.1, 0.55);
      g.userData.globo.scale.setScalar(s);
    }
    if (g.userData.etiquetas) g.userData.etiquetas.forEach((e, j) => {
      e.scale.setScalar(popS(lt, 0.7 + j * 0.55, 0.35));
    });
    if (g.userData.polvo) g.userData.polvo.forEach(p => {
      p.position.y = p.userData.y0 + Math.sin(t * 0.9 + p.userData.fase) * 0.35;
      p.position.x += Math.sin(t * 0.5 + p.userData.fase) * 0.004;
    });
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
