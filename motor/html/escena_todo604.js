// ================= TODO EN 60 · EL MISTERIO DE LOS CALCETINES QUE DESAPARECEN =================
// Una lavadora gigante con la puerta abierta deja escapar calcetines de colores con vida propia mientras un niño ríe sosteniendo uno solo.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdcecf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2fbff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff2c8, 1.45); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fb2d9', medio: '#d6eef7', abajo: '#fff3cf', nubes: 8, semilla: 161 });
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
// calcetín con vida: talón, punta y ojitos
function calcetin(padre, color, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  caja(g, 0.55, 1.1, 0.3, color, 0, 0.55, 0);
  const punta = caja(g, 0.95, 0.5, 0.3, color, 0.2, 0.12, 0); punta.rotation.z = 0.15;
  caja(g, 0.57, 0.22, 0.32, 0xf7f1de, 0, 1.05, 0);
  bola(g, 0.07, 0x2e2a26, -0.12, 0.78, 0.17); bola(g, 0.07, 0x2e2a26, 0.12, 0.78, 0.17);
  return g;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xa8c4d4, ancho: 360, alto: 52, y: 14, z: -125, semilla: 162 });
  FND.suelo(scene, { color: 0xcfd8da, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 163 });
  const p1 = FND.prop('cartel', { texto: 'LAVANDERÍA', semilla: 3 }); p1.position.set(-13, 0, -22); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('cubo', { }); p2.position.set(13, 0, -13); entorno.add(p2);
  const p3 = FND.prop('caja', { }); p3.position.set(-16, 0, -12); entorno.add(p3);
  const p4 = FND.prop('planta', { }); p4.position.set(17, 0, -20); entorno.add(p4);
  const p5 = FND.prop('ventana', { }); p5.position.set(-18, 0, -24); p5.rotation.y = 0.3; entorno.add(p5);
  const p6 = FND.prop('banderines', { }); p6.position.set(2, 7, -27); entorno.add(p6);
  FND.particulas(scene, { n: 44, color: 0xffffff, size: 0.5, centro: [0, 6, -14], dims: [36, 12, 22], vel: 0.5, opacidad: 0.55, semilla: 164 });
}
// ---------- hero: la lavadora gigante con la puerta abierta ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 7.5, op: 0.35 });
caja(hero, 7.5, 8.5, 4.5, 0xf2f4f6, 0, 4.25, 0);
caja(hero, 7.5, 1.1, 4.6, 0x3d7bd9, 0, 7.9, 0);
bola(hero, 0.32, 0xd2483d, -2.6, 7.9, 2.35); bola(hero, 0.32, 0x57b84a, -1.7, 7.9, 2.35); bola(hero, 0.32, 0xf2c53d, -0.8, 7.9, 2.35);
const tambor = cil(hero, 2.6, 2.6, 0.5, 0x9aa4ac, 0, 3.9, 2.2, 28); tambor.rotation.x = Math.PI / 2;
const fondoT = cil(hero, 2.3, 2.3, 0.3, 0x5a646c, 0, 3.9, 2.0, 28); fondoT.rotation.x = Math.PI / 2;
const puerta = new THREE.Group(); puerta.position.set(-3.4, 3.9, 2.4); hero.add(puerta);
const aroP = cil(puerta, 2.75, 2.75, 0.28, 0xd8dde2, 0, 0, 0, 28); aroP.rotation.x = Math.PI / 2;
const vidrioP = cil(puerta, 2.4, 2.4, 0.1, 0xdff2fa, 0, 0, 0.1, 28); vidrioP.rotation.x = Math.PI / 2; vidrioP.material.transparent = true; vidrioP.material.opacity = 0.3;
puerta.rotation.y = -1.9;
const fugitivos = [];
const COLORES_CAL = [0xd2483d, 0x3d7bd9, 0xf2c53d, 0x57b84a, 0xb45fd0, 0xf28c3d];
for (let i = 0; i < 6; i++) {
  const c = calcetin(hero, COLORES_CAL[i], -1.5 + i * 0.7, 2.6 + (i % 3) * 0.5, 3.4 + (i % 2) * 0.5, 0.9);
  c.rotation.z = (i % 2 ? -0.3 : 0.3);
  fugitivos.push(c);
}
hero.userData.tambor = tambor; hero.userData.fugitivos = fugitivos; hero.userData.puerta = puerta;
// elementos por beat: un objeto distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-13, -10); calcetin(g, 0xd2483d, -0.5, 0.2, 0, 1.2); const lupaB = bola(g, 0.45, 0xdff2fa, 0.9, 1.6, 0); lupaB.material.transparent = true; lupaB.material.opacity = 0.5; cil(g, 0.09, 0.09, 1.2, 0x8a6a44, 1.25, 0.8, 0, 8); }
{ const g = beatBase(-9, -23); const t2 = cil(g, 1.3, 1.3, 0.5, 0x9aa4ac, 0, 1.0, 0, 20); t2.rotation.x = Math.PI / 2; cil(g, 1.05, 1.05, 0.4, 0xd2483d, 0, 1.0, 0.35, 20); calcetin(g, 0x3d7bd9, 0, 1.6, 0.3, 0.8); }
{ const g = beatBase(10, -24); bola(g, 0.8, 0xbfe6f7, 0, 1.4, 0); bola(g, 0.55, 0xbfe6f7, 0.9, 0.9, 0.2); bola(g, 0.45, 0xbfe6f7, -0.8, 0.8, 0.1); calcetin(g, 0xf2c53d, 0.1, 1.5, 0.3, 0.9); }
{ const g = beatBase(14, -11); const tubo = cil(g, 0.45, 0.45, 2.6, 0x7d97a8, 0, 0.5, 0, 14); tubo.rotation.z = Math.PI / 2; calcetin(g, 0x57b84a, 1.8, 0.6, 0, 0.85); bola(g, 0.3, 0xbfe6f7, -1.6, 0.4, 0.3); }
{ const g = beatBase(-16, -19); caja(g, 2.6, 0.35, 1.8, 0xf7f1de, 0, 1.0, 0, 0.15); caja(g, 2.2, 0.3, 1.5, 0x9ec7e8, 0, 1.35, 0, -0.1); calcetin(g, 0xb45fd0, 0.2, 1.6, 0.2, 0.8); const rayo = caja(g, 0.22, 0.9, 0.1, 0xf2c53d, -0.9, 1.9, 0.3); rayo.rotation.z = 0.4; }
{ const g = beatBase(16, -20); for (let i = 0; i < 4; i++) calcetin(g, COLORES_CAL[i], -1.2 + i * 0.8, 0.15, (i % 2) * 0.5, 0.75); }
{ const g = beatBase(-11, -25); caja(g, 1.7, 1.5, 0.25, 0xf2c53d, 0, 1.1, 0); caja(g, 1.7, 0.25, 0.3, 0xd2483d, 0, 1.95, 0); calcetin(g, 0xd2483d, -0.3, 0.9, 0.25, 0.7); calcetin(g, 0x3d7bd9, 0.35, 0.9, 0.25, 0.7); }
{ const g = beatBase(12, -14); caja(g, 2.4, 1.6, 1.2, 0x8a6a44, 0, 0.8, 0); caja(g, 2.6, 0.25, 1.4, 0x6a4e30, 0, 1.7, 0); calcetin(g, 0xf28c3d, 0, 1.85, 0, 0.9); }
// personaje chibi cabeza grande: niño riendo con un calcetín solo en alto
const CFG_P = { piel: '#c97e4e', iris: '#2e2a26', pelo: '#241a12', estiloPelo: 'corto', ropa: '#f2a03d', vestido: '#3d7bd9', acento: '#d2483d', camisa: '#fdf6e3' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'feliz', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9);
FND.sombra(scene, { x: -5.6, z: -9, r: 1.9, op: 0.4 });
const calcetinMano = calcetin(scene, 0xd2483d, -4.2, 3.6, -8.6, 0.85); calcetinMano.rotation.z = -0.5;
const VISIBLES = [0, 1, 2, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 6, -17], l1: [0, 6, -17] },
  { p0: [6, 5, 1], p1: [4.5, 4.4, -2], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [2, 5, -22], l1: [2, 5, -22] },
  { p0: [-7, 6, 3], p1: [-5.5, 5.2, -1], l0: [2, 3.5, -15], l1: [2, 3.5, -15] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [1, 3.5, -15], l1: [1, 3.5, -15] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 6, -15], l1: [0, 6, -15] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 6, -17], l1: [0, 6, -17] },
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
  pers.position.y = PIE + Math.abs(Math.sin(t * 2.4)) * 0.12;
  pers.visible = VISIBLES.includes(b);
  calcetinMano.visible = pers.visible;
  calcetinMano.position.y = 3.6 + Math.abs(Math.sin(t * 2.4)) * 0.15;
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2.2 + i) * 0.07; }
  });
  hero.userData.tambor.rotation.z = t * 1.6;
  hero.userData.puerta.rotation.y = -1.9 + Math.sin(t * 0.8) * 0.15;
  hero.userData.fugitivos.forEach((c, i) => {
    c.position.y = 2.6 + (i % 3) * 0.5 + Math.abs(Math.sin(t * 3 + i * 1.3)) * 0.45;
    c.rotation.z = Math.sin(t * 2.5 + i) * 0.35;
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
