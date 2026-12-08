// ================= LABORATORIO EN 60 · EL EXPERIMENTO DEL MALVAVISCO =================
// Cuarto del experimento: una mesa con un malvavisco hero gigante en su plato y su campana, reloj de pared y un niño chibi que se tapa los ojos para no caer en la tentación.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2e4cc, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e0, 0x6a5a44, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(10, 26, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8ab8d8', medio: '#d8ecf2', abajo: '#ffedb8', nubes: 6, semilla: 71 });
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
  m.position.set(x, y + PIE * s, z); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xa89878, ancho: 350, alto: 50, y: 13, z: -124, semilla: 72 });
  FND.suelo(scene, { color: 0xa8845c, manchas: ['#987850', '#b89268', '#8a6c44'], radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 73 });
  const p1 = FND.prop('ventana', { ancho: 4.6, alto: 5.6, luz: 0xfff0bc }); p1.position.set(-13, 1.4, -26); entorno.add(p1);
  const p2 = FND.prop('puerta', { ancho: 2.6, alto: 4.8 }); p2.position.set(14, 0, -26); entorno.add(p2);
  const p3 = FND.prop('mesa', { ancho: 5.6 }); p3.position.set(-12, 0, -18); p3.rotation.y = 0.4; entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(11, 0, -17); p4.rotation.y = -0.5; entorno.add(p4);
  const p5 = FND.prop('libros', { n: 4 }); p5.position.set(-13.5, 1.65, -18.4); entorno.add(p5);
  const p6 = FND.prop('planta', { semilla: 24 }); p6.position.set(16, 0, -12); entorno.add(p6);
  const p7 = FND.prop('caja', { t: 1.6, color: 0x7f9bb3 }); p7.position.set(-16, 0, -11); entorno.add(p7);
  const p8 = FND.prop('banderines', { }); p8.position.set(6, 0, -26); entorno.add(p8);
  FND.particulas(scene, { n: 30, color: 0xffeec0, size: 0.4, centro: [0, 6, -14], dims: [34, 11, 20], vel: 0.22, opacidad: 0.4, semilla: 74 });
}
// ---------- hero: la mesa con el malvavisco gigante y la campana ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -15); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 5.5, op: 0.4 });
{
  caja(hero, 7.2, 0.35, 4.2, 0x8a5a34, 0, 2.6, 0);
  cil(hero, 0.18, 0.24, 2.6, 0x6a4226, -3.2, 1.3, -1.8, 8);
  cil(hero, 0.18, 0.24, 2.6, 0x6a4226, 3.2, 1.3, -1.8, 8);
  cil(hero, 0.18, 0.24, 2.6, 0x6a4226, -3.2, 1.3, 1.8, 8);
  cil(hero, 0.18, 0.24, 2.6, 0x6a4226, 3.2, 1.3, 1.8, 8);
  const plato = cil(hero, 1.9, 1.4, 0.3, 0xf7f1de, 0, 2.95, 0, 22);
}
const malvavisco = new THREE.Group(); malvavisco.position.set(0, 3.1, 0); hero.add(malvavisco);
{
  const cuerpo = cil(malvavisco, 1.05, 1.05, 1.5, 0xfff6ee, 0, 0.75, 0, 20);
  const tapa = bola(malvavisco, 1.05, 0xfff6ee, 0, 1.5, 0); tapa.scale.y = 0.45;
  bola(malvavisco, 0.16, 0xe77fb1, -0.4, 1.05, 0.95);
  bola(malvavisco, 0.16, 0xe77fb1, 0.45, 0.8, 0.92);
}
hero.userData.malvavisco = malvavisco;
const campanaHero = new THREE.Group(); campanaHero.position.set(2.9, 2.78, 0.8); hero.add(campanaHero);
{
  const dome = bola(campanaHero, 0.95, 0xd8ecf2, 0, 0.55, 0);
  dome.material = new THREE.MeshToonMaterial({ color: 0xd8ecf2, gradientMap: gradMap, transparent: true, opacity: 0.45 });
  dome.scale.y = 1.15;
  bola(campanaHero, 0.18, 0xf2c53d, 0, 1.75, 0);
  cil(campanaHero, 1.0, 1.05, 0.12, 0x8a6a44, 0, 0.06, 0, 20);
}
// reloj de pared con aguja que se mueve
const reloj = new THREE.Group(); reloj.position.set(-6.5, 6.8, -24); scene.add(reloj);
{
  const cara = cil(reloj, 1.9, 1.9, 0.3, 0xf7f1de, 0, 0, 0, 26); cara.rotation.x = Math.PI / 2;
  const borde = cil(reloj, 2.05, 2.05, 0.22, 0xd2483d, 0, 0, -0.05, 26); borde.rotation.x = Math.PI / 2;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; caja(reloj, 0.16, 0.4, 0.08, 0x2e2a26, Math.cos(a) * 1.5, Math.sin(a) * 1.5, 0.2); }
  const aguja = caja(reloj, 0.14, 1.35, 0.08, 0x2e2a26, 0, 0.5, 0.22);
  const agujaG = new THREE.Group(); agujaG.add(aguja); reloj.add(agujaG); reloj.userData.aguja = agujaG;
  bola(reloj, 0.2, 0xd2483d, 0, 0, 0.24);
}
// silla del niño frente a la mesa
const sillaNino = FND.prop('silla', {}); sillaNino.position.set(0, 0, -9.5); sillaNino.rotation.y = Math.PI; scene.add(sillaNino);
// elementos por beat: uno distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-6, -20); cil(g, 1.1, 0.85, 0.22, 0xf7f1de, 0, 0.12, 0, 18); const m = cil(g, 0.55, 0.55, 0.8, 0xfff6ee, 0, 0.6, 0, 16); bola(g, 0.55, 0xfff6ee, 0, 1.0, 0).scale.y = 0.45; }
{ const g = beatBase(7, -21); for (let i = 0; i < 2; i++) { cil(g, 1.0, 0.8, 0.2, 0xf7f1de, -1.1 + i * 2.2, 0.1, 0, 16); cil(g, 0.5, 0.5, 0.75, 0xfff6ee, -1.1 + i * 2.2, 0.55, 0, 14); } }
{ const g = beatBase(-11, -14); caja(g, 1.5, 1.0, 0.9, 0x2e2a26, 0, 2.0, 0); const lente = cil(g, 0.34, 0.4, 0.55, 0x4a4a55, 0, 2.0, 0.65, 12); lente.rotation.x = Math.PI / 2; bola(g, 0.14, 0xd2483d, 0.5, 2.6, 0.3); cil(g, 0.08, 0.08, 1.6, 0x4a4a55, -0.4, 0.8, 0, 8); cil(g, 0.08, 0.08, 1.6, 0x4a4a55, 0.4, 0.8, 0, 8); }
{ const g = beatBase(11, -13); bola(g, 0.55, 0xf2c53d, -0.7, 2.2, 0); caja(g, 0.14, 1.1, 0.14, 0x2e2a26, -0.35, 2.6, 0); bola(g, 0.4, 0x57b84a, 0.8, 1.7, 0); caja(g, 0.12, 0.85, 0.12, 0x2e2a26, 1.05, 2.0, 0); }
{ const g = beatBase(-4, -24); caja(g, 2.2, 2.8, 0.18, 0xf7f1de, 0, 1.6, 0); for (let f = 0; f < 3; f++) for (let c = 0; c < 4; c++) caja(g, 0.36, 0.36, 0.06, (f + c) % 2 ? 0xe8b8b8 : 0xb8d8e8, -0.75 + c * 0.5, 2.5 - f * 0.55, 0.12); }
{ const g = beatBase(5, -23); const l = FND.prop('libros', { n: 4 }); g.add(l); }
{ const g = beatBase(-13, -19); const med = cil(g, 0.85, 0.85, 0.18, 0xf2c53d, 0, 2.0, 0, 20); med.rotation.x = Math.PI / 2; caja(g, 0.5, 1.1, 0.12, 0xd2483d, -0.25, 2.9, 0); caja(g, 0.5, 1.1, 0.12, 0x3d7bd9, 0.25, 2.9, 0); cil(g, 0.1, 0.14, 1.6, 0x8a6a44, 0, 0.8, 0, 8); }
{ const g = beatBase(13, -20); const c = FND.prop('cartel', { texto: '¿ESPERARÍAS?', semilla: 5 }); g.add(c); }
// personaje chibi cabeza grande: el niño que se tapa los ojos
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#3a2410', estiloPelo: 'corto', ropa: '#3d7bd9', vestido: '#3d7bd9', acento: '#f2a03d', camisa: '#f7f1de' };
const CARAS_P = ['normal', 'sorpresa', 'preocupada', 'cansado', 'feliz', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 0, 0, -9);
FND.sombra(scene, { x: 0, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [11, 8, 4], p1: [8, 6.5, 0], l0: [0, 3.5, -14], l1: [0, 3.5, -14] },
  { p0: [4.5, 4.5, -3], p1: [3, 3.8, -6], l0: [0, 3.2, -14], l1: [0, 3.2, -14] },
  { p0: [8, 6, 1], p1: [6, 5, -2], l0: [-3, 3, -13], l1: [-3, 3, -13] },
  { p0: [5, 5, -1], p1: [3.5, 4.2, -4], l0: [0, 3.4, -12], l1: [0, 3.4, -12] },
  { p0: [9, 7.5, 3], p1: [7, 6, -1], l0: [-4, 5, -20], l1: [-4, 5, -20] },
  { p0: [6, 5.5, 0], p1: [4.5, 4.6, -3], l0: [1, 3, -13], l1: [1, 3, -13] },
  { p0: [12, 9, 7], p1: [9, 7, 3], l0: [0, 4, -15], l1: [0, 4, -15] },
  { p0: [8, 6.5, 0], p1: [11, 8, 4], l0: [0, 3.5, -14], l1: [0, 3.5, -14] },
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
  pers.position.y = PIE + Math.sin(t * 1.6) * 0.05;
  pers.position.x = (b === 3) ? Math.sin(t * 3.0) * 0.15 : 0;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.07; }
  });
  const pulso = 1 + Math.sin(t * 2.2) * 0.045;
  hero.userData.malvavisco.scale.set(pulso, 1 + Math.sin(t * 2.2) * 0.06, pulso);
  hero.userData.malvavisco.rotation.y = Math.sin(t * 0.6) * 0.15;
  reloj.userData.aguja.rotation.z = -t * 0.55;
  campanaHero.position.y = 2.78 + Math.sin(t * 1.4) * 0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
