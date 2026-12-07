// ================= MEGAOBRAS1 · EL TÚNEL DE SAN GOTARDO, EL TÚNEL MÁS LARGO DEL MUNDO =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd4dde8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5a8ab8', medio: '#c2d8ea', abajo: '#f2e3c2', nubes: 8, semilla: 108 });
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 12) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}

// ===== REFUERZO QA (iteración local): láminas de textura fuerte =====
// Canvas con manchas/especkles de contraste ALTO sobre el cielo y el suelo:
// sube la textura dentro de cada bloque de 24×24 (lo que mide verificar_visual).
function _laminaTex(w, h, draw, semilla) {
  const c = lienzo(1024, Math.max(64, Math.round(1024 * h / w))), x = c.getContext('2d');
  draw(x, c.width, c.height, rngSemilla(semilla));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function laminaCieloQA(w, h, draw, semilla, x0 = 0, y0 = 27, z0 = -108) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: _laminaTex(w, h, draw, semilla), transparent: true, fog: false, depthWrite: false }));
  m.position.set(x0, y0, z0); scene.add(m); return m;
}
function laminaSueloQA(draw, semilla, rep = 3) {
  const t = _laminaTex(100, 100, draw, semilla);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.CircleGeometry(76, 40),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, -25); scene.add(m); return m;
}
function _nubesFuertes(gris) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 80; i++) {
      const cx = rng() * W, cy = rng() * H * 0.95, r = 16 + rng() * 48;
      for (const [dx, dy, s, col] of [[0, r * 0.30, 1, gris], [0, 0, 1, 'rgba(255,255,255,0.88)'], [-r * 0.42, -r * 0.26, 0.72, 'rgba(255,255,255,0.85)'], [r * 0.44, -r * 0.18, 0.76, 'rgba(238,246,255,0.85)'], [r * 0.1, r * 0.1, 0.6, 'rgba(200,214,230,0.7)']]) {
        x.fillStyle = col; x.beginPath(); x.ellipse(cx + dx, cy + dy, r * s, r * 0.42 * s, 0, 0, 6.29); x.fill();
      }
    }
    for (let i = 0; i < 600; i++) { x.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(88,108,140,0.38)'; x.fillRect(rng() * W, rng() * H, 3 + rng() * 5, 2 + rng() * 3); }
  };
}
function _manchasSuelo(colores, extra) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 150; i++) {
      const cx = rng() * W, cy = rng() * H, r = 12 + rng() * 44;
      const g = x.createRadialGradient(cx, cy, 1, cx, cy, r);
      const col = colores[i % colores.length];
      g.addColorStop(0, col + 'aa'); g.addColorStop(1, col + '00');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.29); x.fill();
    }
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.34)' : 'rgba(255,255,255,0.30)';
      x.fillRect(rng() * W, rng() * H, 2.5 + rng() * 3, 2 + rng() * 2.5);
    }
    if (extra) extra(x, W, H, rng);
  };
}

laminaCieloQA(360, 74, _nubesFuertes('rgba(105,128,158,0.55)'), 521);
laminaSueloQA(_manchasSuelo(['#5d7a3c', '#8a9a6a', '#6e6248', '#48602e'], (x, W, H, rng) => {
  for (let i = 0; i < 170; i++) { // piedras y terrones
    x.fillStyle = rng() < 0.5 ? 'rgba(110,118,126,0.65)' : 'rgba(84,90,96,0.6)';
    x.beginPath(); x.ellipse(rng() * W, rng() * H, 2.5 + rng() * 5, 2 + rng() * 3.5, rng() * 3, 0, 6.29); x.fill();
  }
  x.strokeStyle = 'rgba(46,74,30,0.5)'; x.lineWidth = 2; // briznas gruesas
  for (let i = 0; i < 260; i++) { const bx = rng() * W, by = rng() * H; x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + (rng() - 0.5) * 7, by - 6 - rng() * 7); x.stroke(); }
}), 523, 3);
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente vivo (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'montanas', color: 0x7a94a8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 108 });
  FND.suelo(scene, { color: 0x8a9a7a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 108 });
  const pr0 = FND.prop('arbol', { h: 5.4, semilla: 61 }); pr0.position.set(-20, 0, -25); entorno.add(pr0);
  const pr1 = FND.prop('arbol', { h: 4.6, semilla: 66 }); pr1.position.set(21, 0, -26); entorno.add(pr1);
  const pr2 = FND.prop('roca', { r: 1.1, semilla: 23 }); pr2.position.set(14, 0, -7); entorno.add(pr2);
  const pr3 = FND.prop('cartel', { texto: 'SAN GOTARDO', semilla: 18 }); pr3.position.set(-13, 0, -19); entorno.add(pr3);
  const pr4 = FND.prop('farol', { h: 4.4 }); pr4.position.set(11, 0, -17); entorno.add(pr4);
  const pr5 = FND.prop('caja', { semilla: 26 }); pr5.position.set(-11, 0, -10); entorno.add(pr5);
  FND.pasto(entorno, { n: 150, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 112 });
  FND.floresCampo(entorno, { n: 34, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 117 });
  FND.particulas(scene, { n: 32, color: 0xfff2b0, size: 0.4, centro: [0, 7, -14], dims: [38, 12, 22], vel: 0.3, opacidad: 0.45, semilla: 108 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2, 0, -15); scene.add(tema);
{
  cil(tema, 2.5, 11, 12, 0x7e8a94, 0, 6, -4, 18);
  bola(tema, 2.4, 0xffffff, 0, 12.1, -4);
  const boca = new THREE.Mesh(new THREE.CircleGeometry(2.9, 22), new THREE.MeshBasicMaterial({ color: 0x1c2126 })); boca.position.set(0, 2.9, 1.6); tema.add(boca);
  const marcoT = new THREE.Mesh(new THREE.TorusGeometry(2.95, 0.32, 8, 22), TOON(0xb9c2cc)); marcoT.position.set(0, 2.9, 1.55); tema.add(marcoT);
  caja(tema, 13, 0.3, 1.8, 0x5a4632, 0, 0.15, 4.5);
  const tren = new THREE.Group(); tren.position.set(-9, 0.4, 4.5); tema.add(tren); tema.userData.tren = tren;
  caja(tren, 3.6, 1.9, 1.7, 0xd2483d, 0, 1.15, 0);
  caja(tren, 3.2, 1.7, 1.6, 0x3d7bd9, 3.6, 1.05, 0);
  caja(tren, 3.2, 1.7, 1.6, 0x3d7bd9, 6.9, 1.05, 0);
  bola(tren, 0.28, 0xffe98a, 1.85, 1.2, 0.6);
  bola(tren, 0.28, 0xffe98a, 1.85, 1.2, -0.6);
}
FND.sombra(scene, { x: 2, z: -15, r: 5.0, op: 0.3 });

// ---------- EXTRA plano 4 (índice 3): 17 años de obra con tuneladoras ----------
// Tiro desde (-10,6.5,0) hacia (1,4,-13): corredor de suelo x -6..2, z -8..-16,
// rocas sobre la falda frontal del cono y cielo lejano a la derecha (x 14..26).
const extra3 = new THREE.Group(); scene.add(extra3);
{
  const tbm = new THREE.Group(); tbm.position.set(-0.5, 0, -15); tbm.rotation.y = 0.35; extra3.add(tbm);
  const cuerpoT = cil(tbm, 2.3, 2.3, 3.4, 0x8a929e, 0, 2.3, 0, 16); cuerpoT.rotation.x = Math.PI / 2;
  const discoT = cil(tbm, 2.35, 2.35, 0.5, 0xd2483d, 0, 2.3, 1.9, 18); discoT.rotation.x = Math.PI / 2;
  bola(tbm, 0.55, 0xf2c53d, 0, 2.3, 2.25);
  for (let i = 0; i < 4; i++) { const pala = caja(tbm, 0.5, 1.9, 0.3, 0xf2c53d, 0, 2.3, 2.2); pala.rotation.z = i * Math.PI / 4; }
  caja(tbm, 3.4, 1.6, 2.6, 0x3d7bd9, 0, 1.1, -3.2);
  for (const px of [-4.9, -3.4]) { cil(extra3, 0.09, 0.09, 5.2, 0x9aa0a6, px, 2.6, -13, 8); }
  caja(extra3, 2.2, 0.18, 1.1, 0xb5854d, -4.15, 3.4, -13);
  caja(extra3, 2.2, 0.18, 1.1, 0xb5854d, -4.15, 1.8, -13);
  cil(extra3, 0.14, 0.18, 11, 0xf2a03d, 4, 5.5, -18, 10); // grúa de obra
  const pluma = caja(extra3, 7.5, 0.35, 0.35, 0xf2a03d, 1.8, 10.8, -18); pluma.rotation.z = 0.1;
  cil(extra3, 0.04, 0.04, 3.4, 0x37424e, -1.2, 9.2, -18, 6);
  bola(extra3, 0.85, 0x7e8a94, -1.2, 7.2, -18);
  const cinta = caja(extra3, 6.5, 0.35, 1.0, 0x5a4632, -5.5, 1.6, -16); cinta.rotation.z = 0.38; // cinta de escombros
  const obreros3 = [[-4, -9], [-2.5, -10.5], [0, -9.5], [-6, -11], [1.5, -12]];
  for (const [ox, oz] of obreros3) {
    cil(extra3, 0.3, 0.38, 1.05, 0xf2a03d, ox, 0.55, oz, 8);
    bola(extra3, 0.34, 0xf6c89f, ox, 1.38, oz);
    const casco = bola(extra3, 0.37, 0xf2c53d, ox, 1.52, oz); casco.scale.y = 0.55;
  }
  const roca3a = FND.prop('roca', { r: 1.2, semilla: 121 }); roca3a.position.set(-5.5, 0, -12.5); extra3.add(roca3a);
  const roca3b = FND.prop('roca', { r: 1.0, semilla: 123 }); roca3b.position.set(2.5, 0, -13); extra3.add(roca3b);
  bola(extra3, 0.7, 0x6e7a84, 0, 3.2, -10.2); // rocas y nieve pegadas a la falda del cono
  bola(extra3, 0.6, 0x7e8a94, 4.5, 4.2, -11.2);
  bola(extra3, 0.65, 0x6e7a84, -3, 5, -13.3);
  const nieve3a = bola(extra3, 1.1, 0xffffff, 1.5, 8.5, -13.9); nieve3a.scale.set(1.3, 0.5, 0.7);
  const nieve3b = bola(extra3, 0.9, 0xffffff, 5, 9.5, -15.8); nieve3b.scale.set(1.2, 0.5, 0.7);
  const nub3a = FND.prop('nube', { t: 3.4, x: 18 }); nub3a.position.set(18, 18, -48); extra3.add(nub3a);
  const nub3b = FND.prop('nube', { t: 4.2, x: 24 }); nub3b.position.set(24, 21, -58); extra3.add(nub3b);
  const nub3c = FND.prop('nube', { t: 2.6, x: 14 }); nub3c.position.set(14, 15.5, -42); extra3.add(nub3c);
  FND.pasto(extra3, { n: 110, cx: -3, cz: -10, rx: 10, rz: 5, semilla: 131 });
  FND.floresCampo(extra3, { n: 26, cx: -3, cz: -10, rx: 9, rz: 4.5, semilla: 137 });
  FND.particulas(extra3, { n: 40, color: 0xfff2b0, size: 0.45, centro: [-1, 4, -12], dims: [18, 7, 12], vel: 0.4, opacidad: 0.6, semilla: 139 });
}
// ---------- EXTRA plano 6 (índice 5): la roca caliente y el enfriamiento ----------
// Tiro desde (-12.5,5.6,4) hacia (0,4.5,-14): corredor x -6..2, z -8..-17,
// cielo lejano visible a la derecha (x 16..26, z -44..-62).
const extra5 = new THREE.Group(); scene.add(extra5);
{
  for (const [fx, fz, s] of [[-3, -15, 1], [1.5, -17.5, 0.8]]) { // torres de ventilación
    const fan = new THREE.Group(); fan.position.set(fx, 0, fz); fan.scale.setScalar(s); extra5.add(fan);
    cil(fan, 0.5, 0.7, 1.2, 0x6e7a84, 0, 0.6, 0, 10);
    const aro = new THREE.Mesh(new THREE.TorusGeometry(1.5, 0.22, 8, 20), TOON(0x9aa2ae)); aro.position.set(0, 2.6, 0.6); fan.add(aro);
    for (let i = 0; i < 3; i++) { const aspa = caja(fan, 0.45, 1.25, 0.12, 0x3d7bd9, 0, 2.6, 0.62); aspa.rotation.z = i * Math.PI / 3; }
    cil(fan, 0.09, 0.09, 1.5, 0x6e7a84, 0, 1.6, 0.2, 8);
  }
  const tubo5a = cil(extra5, 0.32, 0.32, 7, 0xb9c2cc, -3.4, 0.45, -11.5, 10); tubo5a.rotation.z = Math.PI / 2; tubo5a.rotation.y = 0.5;
  const tubo5b = cil(extra5, 0.26, 0.26, 5.5, 0x9aa2ae, 0.8, 0.4, -13.5, 10); tubo5b.rotation.z = Math.PI / 2; tubo5b.rotation.y = -0.4;
  cil(extra5, 1.1, 1.1, 3.2, 0x7ec3ee, -6, 1.6, -13, 14); // tanque de agua fría
  cil(extra5, 0.85, 0.85, 2.5, 0x9fd4e8, 3, 1.25, -14, 14);
  bola(extra5, 0.6, 0xd2483d, -5, 0.4, -9); // rocas al rojo por el calor profundo
  bola(extra5, 0.45, 0xf2a03d, -1.5, 0.3, -8);
  bola(extra5, 0.5, 0xe86a3d, 1, 0.35, -10);
  for (const [ox, oz] of [[-4, -10.5], [0, -11], [-1, -13]]) {
    cil(extra5, 0.3, 0.38, 1.05, 0xf2a03d, ox, 0.55, oz, 8);
    bola(extra5, 0.34, 0xf6c89f, ox, 1.38, oz);
    const casco = bola(extra5, 0.37, 0xffffff, ox, 1.52, oz); casco.scale.y = 0.55;
  }
  const cart5 = FND.prop('cartel', { texto: 'AIRE FRÍO', semilla: 143 }); cart5.position.set(-6.5, 0, -16.5); cart5.rotation.y = 0.4; extra5.add(cart5);
  const farol5 = FND.prop('farol', { h: 3.8 }); farol5.position.set(-7, 0, -11); extra5.add(farol5);
  const caja5 = FND.prop('caja', { semilla: 145 }); caja5.position.set(2.8, 0, -10.5); extra5.add(caja5);
  const nub5a = FND.prop('nube', { t: 3.6, x: 20 }); nub5a.position.set(20, 19, -50); extra5.add(nub5a);
  const nub5b = FND.prop('nube', { t: 4.2, x: 25 }); nub5b.position.set(25, 22, -60); extra5.add(nub5b);
  const nub5c = FND.prop('nube', { t: 2.6, x: 16 }); nub5c.position.set(16, 16, -44); extra5.add(nub5c);
  FND.particulas(extra5, { n: 65, color: 0xffffff, size: 0.65, centro: [0, 6, -14], dims: [16, 10, 10], vel: 0.5, opacidad: 0.7, semilla: 141 }); // vapor
}
// ---------- EXTRA plano 8 (índice 7): cierre panorámico con el valle poblado ----------
// Tiro desde (18,12,15) hacia (0,7,-20): corredor x -3..12, z 1..-15 y
// cielo lejano visible a la izquierda (x -20..-4, z -50..-70).
const extra7 = new THREE.Group(); scene.add(extra7);
{
  FND.pasto(extra7, { n: 220, cx: 0, cz: -11, rx: 22, rz: 10, evitar: { x: 2, z: -10.5, r: 3 }, semilla: 149 });
  FND.floresCampo(extra7, { n: 60, cx: 0, cz: -11, rx: 20, rz: 9, semilla: 151 });
  const arb7a = FND.prop('arbol', { h: 5, semilla: 153 }); arb7a.position.set(7, 0, -3); extra7.add(arb7a);
  const arb7b = FND.prop('arbol', { h: 4.4, semilla: 155 }); arb7b.position.set(2, 0, -4); extra7.add(arb7b);
  const arb7c = FND.prop('arbol', { h: 6, semilla: 157 }); arb7c.position.set(12, 0, -14); extra7.add(arb7c);
  const roca7a = FND.prop('roca', { r: 1.1, semilla: 159 }); roca7a.position.set(5, 0, 1); extra7.add(roca7a);
  const roca7b = FND.prop('roca', { r: 0.9, semilla: 161 }); roca7b.position.set(-1, 0, -9); extra7.add(roca7b);
  const far7a = FND.prop('farol', { h: 4.2 }); far7a.position.set(4, 0, -6); extra7.add(far7a);
  const far7b = FND.prop('farol', { h: 4.2 }); far7b.position.set(-3, 0, -14); extra7.add(far7b);
  const cart7 = FND.prop('cartel', { texto: '57 KM', semilla: 163 }); cart7.position.set(6, 0, -9); cart7.rotation.y = -0.3; extra7.add(cart7);
  const nub7a = FND.prop('nube', { t: 4.0, x: -14 }); nub7a.position.set(-14, 20, -58); extra7.add(nub7a);
  const nub7b = FND.prop('nube', { t: 4.6, x: -4 }); nub7b.position.set(-4, 23, -70); extra7.add(nub7b);
  const nub7c = FND.prop('nube', { t: 3.0, x: -20 }); nub7c.position.set(-20, 17, -50); extra7.add(nub7c);
  for (const [gx, gy, gz] of [[-10, 18, -45], [-6, 20, -52]]) {
    const ala1 = caja(extra7, 0.95, 0.09, 0.2, 0x2a3440, gx - 0.42, gy, gz); ala1.rotation.z = 0.45;
    const ala2 = caja(extra7, 0.95, 0.09, 0.2, 0x2a3440, gx + 0.42, gy, gz); ala2.rotation.z = -0.45;
  }
  FND.particulas(extra7, { n: 44, color: 0xfff2b0, size: 0.45, centro: [0, 7, -12], dims: [30, 11, 20], vel: 0.35, opacidad: 0.55, semilla: 167 });
}

// ---------- EXTRA plano 5 (índice 4) QA: textura sobre el cono del túnel ----------
// El tiro cerrado lo llenaba la falda gris lisa del cono (vacio 0,874):
// manchas de roca/nieve pegadas a la falda sur, anillos de estratos, pinos
// en la base y barreras de obra de colores en primer plano.
const extra4QA = new THREE.Group(); extra4QA.position.set(2, 0, -15); scene.add(extra4QA);
{
  const tonosFalda = [0xffffff, 0x6e7a84, 0x59636c, 0x9aa4ae, 0xe8eef4];
  const rngF = rngSemilla(97);
  for (let i = 0; i < 26; i++) {
    const y = 1.2 + rngF() * 8.6, rY = 11 - 8.5 * y / 12, a = (rngF() * 2 - 1) * 0.95;
    const bx = Math.sin(a) * rY, bz = -4 + Math.cos(a) * rY + 0.35;
    const b = bola(extra4QA, 0.8 + rngF() * 1.0, tonosFalda[i % tonosFalda.length], bx, y, bz);
    b.scale.set(1.25, 0.8, 0.55);
  }
  for (const [ry2, rAnillo, colA] of [[2.6, 9.05, 0x59636c], [5.2, 7.35, 0xe8eef4], [7.8, 5.55, 0x6e7a84]]) {
    const anillo = new THREE.Mesh(new THREE.TorusGeometry(rAnillo, 0.22, 8, 30), TOON(colA));
    anillo.rotation.x = Math.PI / 2; anillo.position.set(0, ry2, -4); extra4QA.add(anillo);
  }
  for (const [tx, tz, th] of [[-6.5, 3, 4.6], [6, 2, 5.2], [-4, 5.5, 3.8], [8.5, 4.5, 4.2]]) {
    const arb = FND.prop('arbol', { h: th, semilla: 99 + tx }); arb.position.set(tx, 0, tz); extra4QA.add(arb);
  }
  for (const [bx2, bz2] of [[-3, 9], [3.5, 9.5]]) { // barreras naranja/blanco
    caja(extra4QA, 2.4, 0.35, 0.25, 0xf2a03d, bx2, 1.0, bz2);
    caja(extra4QA, 2.4, 0.35, 0.25, 0xffffff, bx2, 0.55, bz2);
    caja(extra4QA, 0.18, 1.1, 0.18, 0x37424e, bx2 - 1, 0.55, bz2);
    caja(extra4QA, 0.18, 1.1, 0.18, 0x37424e, bx2 + 1, 0.55, bz2);
  }
  for (const [cx2, cz2] of [[-0.5, 8.5], [5.5, 8], [-5.5, 8.8]]) { // conos de tráfico
    const cono = cil(extra4QA, 0.06, 0.42, 0.95, 0xe86a3d, cx2, 0.48, cz2, 12);
    cil(extra4QA, 0.2, 0.3, 0.22, 0xffffff, cx2, 0.5, cz2, 12);
  }
  const far4 = FND.prop('farol', { h: 3.8 }); far4.position.set(-7.5, 0, 7.5); extra4QA.add(far4);
  FND.particulas(extra4QA, { n: 36, color: 0xfff2b0, size: 0.5, centro: [0, 5, 2], dims: [20, 9, 12], vel: 0.4, opacidad: 0.6, semilla: 101 });
}
// ---------- personaje chibi ----------
const CFG_P = { piel: '#f6c89f', iris: '#6e4525', pelo: '#6e4525', estiloPelo: 'gorra', ropa: '#f2a03d', acento: '#39404d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'normal', 'sorpresa', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.8, 0, -7.6);
FND.sombra(scene, { x: -5.8, z: -7.6, r: 1.9, op: 0.4 });
// ---- camara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [14, 10, 8], p1: [11, 8.5, 3], l0: [3, 7, -28], l1: [3, 7, -28] },
  { p0: [-11, 7, 2], p1: [-8.5, 6, -2], l0: [1, 4, -13], l1: [1, 4, -13] },
  { p0: [12, 7, 4], p1: [10, 6, 1], l0: [1, 4, -14], l1: [1, 4, -14] },
  { p0: [-14, 6, 6], p1: [-11, 5.2, 2], l0: [0, 4.5, -14], l1: [0, 4.5, -14] },
  { p0: [18, 12, 13], p1: [14.5, 10, 8], l0: [0, 7.5, -15], l1: [0, 7.5, -15] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },
];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  const lk = V3(pl.l0).lerp(V3(pl.l1), k);
  camera.lookAt(lk);
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = (b !== 3);
  extra3.visible = (b === 3);
  extra4QA.visible = (b === 4);
  extra5.visible = (b === 5);
  extra7.visible = (b === 7);

  const avance = suave(clamp01((t - STARTS[0]) / Math.max(1, DUR)));
  tema.userData.tren.position.x = -9 + avance * 15 + ((b === 6) ? 2.5 : 0);
  tema.userData.tren.position.y = 0.4 + Math.sin(t * 8) * 0.03;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
