// ================= HC MISTERIOS · EL MANUSCRITO VOYNICH =================
// Biblioteca antigua de noche: un libro abierto con letras extrañas y plantas imposibles descansa bajo la luz de los faroles, vigilado por un investigador con lupa.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x232c44, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#1c2440', medio: '#33456e', abajo: '#6a5a7a', nubes: 2, semilla: 81 });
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
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x2c3648, ancho: 360, alto: 56, y: 15, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x5a5a66, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const luna = FND.prop('luna', {}); luna.position.set(16, 13, -60); entorno.add(luna);
  const p1 = FND.prop('cartel', { texto: 'BIBLIOTECA', semilla: 9 }); p1.position.set(-14, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('farol', { h: 4.6 }); p2.position.set(13, 0, -19); entorno.add(p2);
  const p3 = FND.prop('farol', { h: 4.6 }); p3.position.set(-17, 0, -13); entorno.add(p3);
  const p4 = FND.prop('libros', { n: 4 }); p4.position.set(16, 0, -12); entorno.add(p4);
  const p5 = FND.prop('mesa', {}); p5.position.set(11, 0, -22); entorno.add(p5);
  const p6 = FND.prop('silla', {}); p6.position.set(13.5, 0, -21); p6.rotation.y = -0.7; entorno.add(p6);
  const p7 = FND.prop('ventana', {}); p7.position.set(-19, 0, -25); p7.rotation.y = 0.4; entorno.add(p7);
  FND.particulas(scene, { n: 38, color: 0xcfd8ff, size: 0.4, centro: [0, 7, -14], dims: [38, 12, 24], vel: 0.2, opacidad: 0.5, semilla: 84 });
}
// ---------- prop del tema ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.35 });
caja(hero, 5.4, 1.1, 3.6, 0x6a4a2f, 0, 0.55, 0);
caja(hero, 6.0, 0.35, 4.2, 0x8a6a44, 0, 1.25, 0);
function texPagina(sem, conPlanta) {
  const c = lienzo(256, 320), x = c.getContext('2d');
  x.fillStyle = '#f3e6c8'; x.fillRect(0, 0, 256, 320);
  x.strokeStyle = 'rgba(120,90,40,0.35)'; x.lineWidth = 2; x.strokeRect(8, 8, 240, 304);
  const rng = rngSemilla(sem);
  x.strokeStyle = '#4a3620'; x.fillStyle = '#4a3620'; x.lineWidth = 2.4;
  if (conPlanta) {
    x.beginPath(); x.moveTo(128, 290); x.quadraticCurveTo(118, 200, 132, 130); x.stroke();
    for (let i = 0; i < 6; i++) {
      const a = i * 1.05, px = 128 + Math.cos(a) * 42, py = 105 + Math.sin(a) * 34;
      x.beginPath(); x.ellipse(px, py, 20, 10, a, 0, 6.3); x.stroke();
    }
    x.beginPath(); x.arc(128, 105, 13, 0, 6.3); x.fill();
  }
  const filas = conPlanta ? [225, 252, 279] : [40, 70, 100, 130, 160, 190, 220, 250, 280];
  for (const fy of filas) {
    let px = 26;
    while (px < 205) {
      const w = 8 + rng() * 16;
      x.beginPath();
      x.moveTo(px, fy);
      x.quadraticCurveTo(px + w * 0.4, fy - 7 - rng() * 6, px + w, fy + (rng() - 0.5) * 5);
      x.stroke();
      if (rng() > 0.55) { x.beginPath(); x.arc(px + w * 0.5, fy - 9, 2.2, 0, 6.3); x.fill(); }
      px += w + 7 + rng() * 6;
    }
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
const libro = new THREE.Group(); libro.position.set(0, 1.45, 0); libro.rotation.x = -0.18; hero.add(libro);
const cubiertaI = caja(libro, 3.6, 0.22, 4.6, 0x7a2e2e, -1.72, 0, 0); cubiertaI.rotation.z = 0.16;
const cubiertaD = caja(libro, 3.6, 0.22, 4.6, 0x7a2e2e, 1.72, 0, 0); cubiertaD.rotation.z = -0.16;
const pagI = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.3), new THREE.MeshBasicMaterial({ map: texPagina(91, true), side: THREE.DoubleSide }));
pagI.rotation.x = -Math.PI / 2; pagI.rotation.z = 0.16; pagI.position.set(-1.62, 0.22, 0); libro.add(pagI);
const pagD = new THREE.Mesh(new THREE.PlaneGeometry(3.3, 4.3), new THREE.MeshBasicMaterial({ map: texPagina(97, false), side: THREE.DoubleSide }));
pagD.rotation.x = -Math.PI / 2; pagD.rotation.z = -0.16; pagD.position.set(1.62, 0.22, 0); libro.add(pagD);
const lupa = new THREE.Group(); lupa.position.set(4.6, 2.6, 1.8); lupa.rotation.z = -0.5; hero.add(lupa);
const aro = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.11, 8, 22), TOON(0xc9a227)); lupa.add(aro);
const cristal = new THREE.Mesh(new THREE.CircleGeometry(0.9, 22), new THREE.MeshBasicMaterial({ color: 0xbfe3f2, transparent: true, opacity: 0.35, side: THREE.DoubleSide }));
lupa.add(cristal);
cil(lupa, 0.09, 0.11, 1.5, 0x6a4a2f, 0, -1.55, 0, 8);
hero.userData.libro = libro; hero.userData.lupa = lupa;
// elementos distintos por beat: uno por frase, solo visible el del beat actual
const beatGrupos = [];
{
  const POSB = [[-15, -23], [-10.7, -26], [-6.4, -23], [-2.1, -26], [2.2, -23], [6.5, -26], [10.8, -23], [15.1, -26]];
  const builders = [
    (g) => {
      caja(g, 1.7, 2.3, 0.45, 0x7a2e2e, 0, 1.15, 0).rotation.y = 0.3;
      caja(g, 1.45, 2.05, 0.5, 0xf3e6c8, 0, 1.15, 0.03).rotation.y = 0.3;
      bola(g, 0.5, 0xc9a227, 0.9, 2.9, 0.3);
      bola(g, 0.22, 0xc9a227, 1.05, 2.15, 0.3);
    },
    (g) => {
      const pl = FND.prop('planta', { h: 1.8 }); pl.position.set(0, 0, 0); g.add(pl);
      bola(g, 0.45, 0xe88bb0, 0, 2.9, 0);
      bola(g, 0.3, 0x7a4fb0, 0.7, 2.4, 0.3);
      bola(g, 0.28, 0xf2c53d, -0.7, 2.5, -0.2);
    },
    (g) => {
      cil(g, 0.55, 0.55, 2.2, 0x9fd4e8, -0.8, 1.1, 0, 12);
      cil(g, 0.55, 0.55, 2.2, 0x9fd4e8, 0.8, 1.1, 0, 12);
      bola(g, 0.5, 0xf5c99a, 0, 2.6, 0);
      bola(g, 0.35, 0xffd23f, 1.3, 3.1, -0.3);
      bola(g, 0.28, 0xffffff, -1.4, 3.3, 0.2);
    },
    (g) => {
      caja(g, 2.0, 1.5, 0.5, 0x4a5a7a, 0, 1.2, 0);
      const eng = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.16, 6, 10), TOON(0xc9a227)); eng.position.set(0, 1.2, 0.4); g.add(eng);
      caja(g, 0.5, 0.5, 0.2, 0xd2483d, -0.65, 1.2, 0.35);
      cil(g, 0.12, 0.16, 0.9, 0x7a5230, 0, 0.45, 0, 8);
    },
    (g) => {
      cil(g, 0.5, 0.62, 1.6, 0x57b84a, -0.7, 0.8, 0, 12);
      caja(g, 0.7, 0.22, 0.22, 0xffffff, 0.8, 1.9, 0);
      caja(g, 0.22, 0.7, 0.22, 0xffffff, 0.8, 1.9, 0);
      caja(g, 1.1, 1.4, 0.35, 0xf3e6c8, 0.9, 0.7, 0).rotation.z = -0.15;
    },
    (g) => {
      caja(g, 2.6, 0.18, 1.9, 0xd9b98a, 0, 1.0, 0).rotation.z = 0.1;
      caja(g, 2.2, 0.14, 1.6, 0xc9a86a, 0, 1.35, 0).rotation.z = -0.08;
      bola(g, 0.4, 0x7a2e2e, 1.5, 1.1, 0.6);
    },
    (g) => {
      caja(g, 1.2, 3.6, 1.2, 0x8a7a5a, -0.9, 1.8, 0);
      caja(g, 1.5, 4.6, 1.5, 0x9a8a6a, 0.7, 2.3, -0.3);
      caja(g, 1.7, 0.5, 1.7, 0x6a5a44, 0.7, 4.85, -0.3);
      caja(g, 0.45, 0.6, 0.12, 0xffdf9e, 0.7, 3.4, 0.5);
      caja(g, 0.4, 0.5, 0.12, 0xffdf9e, -0.9, 2.2, 0.65);
    },
    (g) => {
      const aro2 = new THREE.Mesh(new THREE.TorusGeometry(0.95, 0.11, 8, 22), TOON(0xc9a227)); aro2.position.set(0, 2.3, 0); g.add(aro2);
      cil(g, 0.09, 0.11, 1.4, 0x6a4a2f, 0.55, 0.9, 0, 8).rotation.z = 0.65;
      caja(g, 1.6, 2.0, 0.35, 0xf3e6c8, -0.4, 0.9, -0.5).rotation.y = 0.4;
    },
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(POSB[i][0], 0, POSB[i][1]); scene.add(g);
    builders[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#d99a68', iris: '#2e2015', pelo: '#3a3a3a', estiloPelo: 'corto', ropa: '#4a5a7a', vestido: '#6a4a2f', acento: '#c9a227', camisa: '#e8e0cc' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'normal', 'preocupada', 'normal', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6, 0, -9.5);
FND.sombra(scene, { x: 6, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
];;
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
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  hero.userData.libro.position.y = 1.45 + Math.sin(t * 1.1) * 0.07;
  hero.userData.libro.rotation.z = Math.sin(t * 0.6) * 0.02;
  hero.userData.lupa.position.y = 2.6 + Math.sin(t * 1.4 + 1) * 0.25;
  hero.userData.lupa.rotation.y = Math.sin(t * 0.9) * 0.3;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
