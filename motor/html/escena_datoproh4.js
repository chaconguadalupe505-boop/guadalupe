// ================= EL DATO PROHIBIDO · NADIE DOBLA UN PAPEL MÁS DE SIETE VECES =================
// Un taller luminoso con una mesa grande: una hoja de papel hero se dobla y engrosa capa a capa mientras una pila de papel crece hasta el cielo; una niña con coleta lo intenta con todas sus fuerzas.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2e8d8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e8, 0x6a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8fc3e8', medio: '#d8f0f8', abajo: '#ffedb8', nubes: 7, semilla: 51 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xa8c890, ancho: 360, alto: 48, y: 13, z: -125, semilla: 52 });
  FND.suelo(scene, { color: 0xb08954, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 53 });
  const p1 = FND.prop('cartel', { texto: 'PAPEL', semilla: 3 }); p1.position.set(-13, 0, -22); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('ventana', {}); p2.position.set(13, 0, -24); entorno.add(p2);
  const p3 = FND.prop('libros', {}); p3.position.set(-16, 0, -12); entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(15, 0, -13); p4.rotation.y = -0.5; entorno.add(p4);
  const p5 = FND.prop('planta', {}); p5.position.set(-18, 0, -6); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.4 }); p6.position.set(18, 0, -7); entorno.add(p6);
  const p7 = FND.prop('banderines', {}); p7.position.set(0, 0, -28); entorno.add(p7);
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 54 });
}
// ---------- prop del tema: mesa con la hoja hero que se dobla ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.35 });
// mesa grande de madera
caja(hero, 11, 0.5, 6.5, 0x9a6a3d, 0, 2.6, 0);
[[-5, -2.8], [5, -2.8], [-5, 2.8], [5, 2.8]].forEach(p => caja(hero, 0.5, 2.6, 0.5, 0x7a5230, p[0], 1.3, p[1]));
// capas de la hoja: cada beat suma capas y la hoja se achica y engrosa
const capasHoja = [];
for (let i = 0; i < 8; i++) capasHoja.push(caja(hero, 6.4, 0.16, 4.6, i % 2 ? 0xffffff : 0xf2ead8, 0, 3.0 + i * 0.17, 0));
// lápiz y regla junto a la hoja
const lapiz = cil(hero, 0.09, 0.09, 2.4, 0xf2a03d, -4.4, 3.0, 1.8, 8); lapiz.rotation.z = Math.PI / 2; lapiz.rotation.y = 0.4;
caja(hero, 2.6, 0.08, 0.5, 0x3d7bd9, 4.3, 2.9, 1.9, 0.3);
hero.userData.capas = capasHoja;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: hoja plana gigante lista para el reto
{ const g = grupoBeat(-12, -13);
  caja(g, 5.4, 0.14, 3.8, 0xffffff, 0, 1.6, 0, 0.2);
  caja(g, 4.6, 0.5, 3, 0xc9a06a, 0, 0.7, 0);
  bola(g, 0.4, 0xd2483d, -2.2, 2.1, 1.4); }
// 1: la hoja doblada a la mitad, dos capas visibles
{ const g = grupoBeat(12, -14);
  caja(g, 2.8, 0.16, 3.8, 0xffffff, -1.4, 1.7, 0);
  const d = caja(g, 2.8, 0.16, 3.8, 0xf2ead8, -1.35, 1.95, 0); d.rotation.z = 0.35;
  caja(g, 5.8, 0.4, 4.4, 0x9a6a3d, 0, 0.9, 0); }
// 2: torres de bolas que cuentan dos, cuatro, ocho capas
{ const g = grupoBeat(-13, -24);
  [[-3.2, 2], [0, 4], [3.2, 8]].forEach(t => {
    for (let i = 0; i < t[1]; i++) bola(g, 0.42, i % 2 ? 0xffffff : 0xf2c53d, t[0], 0.45 + i * 0.8, 0);
    caja(g, 1.3, 0.25, 1.3, 0x8a6a44, t[0], 0.12, 0); }); }
// 3: un mazo de cartas entero, grueso como la hoja al séptimo doblez
{ const g = grupoBeat(13, -25);
  for (let i = 0; i < 7; i++) caja(g, 3.4, 0.32, 4.6, i % 2 ? 0xffffff : 0xdfe8f2, 0, 0.4 + i * 0.34, 0, (i % 2) * 0.06);
  caja(g, 3.6, 0.3, 4.8, 0xd2483d, 0, 2.9, 0); }
// 4: bloque pequeño y durísimo que ya no se puede curvar
{ const g = grupoBeat(-11, -7);
  caja(g, 2, 1.7, 2.8, 0xf2ead8, 0, 1.2, 0, 0.15);
  const signo = caja(g, 0.35, 1.5, 0.1, 0xd2483d, 0, 3, 1.2); signo.rotation.z = 0.6;
  const signo2 = caja(g, 0.35, 1.5, 0.1, 0xd2483d, 0, 3, 1.2); signo2.rotation.z = -0.6; }
// 5: la fórmula de la estudiante en un cartel con libros
{ const g = grupoBeat(11, -6);
  const c = FND.prop('cartel', { texto: 'FÓRMULA', semilla: 8 }); c.position.set(0, 0, 0); g.add(c);
  const l = FND.prop('libros', {}); l.position.set(-2.6, 0, 1); g.add(l);
  bola(g, 0.5, 0x3d7bd9, 2.6, 0.5, 1); }
// 6: la hoja gigante larguísima como un pasillo
{ const g = grupoBeat(0, -27);
  caja(g, 16, 0.14, 3.2, 0xffffff, 0, 0.5, 0);
  caja(g, 3.4, 0.16, 3.2, 0xf2ead8, -6.4, 0.75, 0);
  caja(g, 1.8, 0.16, 3.2, 0xffffff, -8.6, 1, 0);
  cil(g, 0.5, 0.5, 3.2, 0xd2483d, 8.6, 0.6, 0, 12).rotation.x = Math.PI / 2; }
// 7: la pila de papel que crece hasta el cielo y la Luna
{ const g = grupoBeat(0, -30);
  for (let i = 0; i < 9; i++) caja(g, 3.6 - i * 0.12, 0.5, 3.6 - i * 0.12, i % 2 ? 0xffffff : 0xf2ead8, 0, 0.3 + i * 0.52, 0, (i % 3) * 0.05);
  const l = FND.prop('luna', {}); l.position.set(5.5, 9, 0); g.add(l);
  bola(g, 0.45, 0xffd83d, 0, 5.4, 0); }
// personaje chibi cabeza grande: niña con coleta
const CFG_P = { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#6e4525', estiloPelo: 'coleta', ropa: '#3f9e4d', vestido: '#f2c53d', acento: '#e2483d', camisa: '#fff3f8' };
const CARAS_P = ['feliz', 'normal', 'sorpresa', 'preocupada', 'preocupada', 'feliz', 'sorpresa', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9.5);
FND.sombra(scene, { x: -5.6, z: -9.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 12, 16], p1: [12, 10, 10], l0: [-6, 3, -15], l1: [-6, 3, -15] },
  { p0: [4, 4.5, 1], p1: [3, 4, -2], l0: [11, 2, -14], l1: [11, 2, -14] },
  { p0: [-7, 5, 0], p1: [-5.5, 4.5, -3], l0: [-12, 3, -23], l1: [-12, 3, -23] },
  { p0: [7, 6, 2], p1: [5.5, 5, -1], l0: [12, 2.5, -24], l1: [12, 2.5, -24] },
  { p0: [-4, 4.5, -1], p1: [-3, 4, -3], l0: [-10, 2, -8], l1: [-10, 2, -8] },
  { p0: [5, 5, 1], p1: [4, 4.4, -2], l0: [10, 2, -7], l1: [10, 2, -7] },
  { p0: [10, 6.5, 2], p1: [8, 5.8, -1], l0: [0, 1.5, -26], l1: [0, 1.5, -26] },
  { p0: [12, 10, 10], p1: [16, 12, 16], l0: [-6, 3, -15], l1: [-6, 3, -15] },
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
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // la hoja hero se dobla con los beats: menos capas al inicio, bloque grueso al final
  hero.userData.capas.forEach((c, i) => {
    const n = 1 + b; // capas visibles según el beat
    c.visible = i < n;
    const f = Math.pow(0.82, b); // la hoja se achica al doblarse
    c.scale.set(f, 1, f);
    c.position.y = 3.0 + i * (0.17 + b * 0.05);
    c.rotation.y = (i % 2) * 0.03 * b;
  });
  hero.rotation.y = Math.sin(t * 0.3) * 0.04;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
