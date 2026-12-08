// ================= DETODITO 60 · ¿POR QUÉ EL HIELO FLOTA EN TU VASO? =================
// Un vaso gigante con cubos flotantes y burbujas da paso, al fondo, a un lago congelado con peces nadando bajo el hielo; una niña con bufanda mira asombrada.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdceef4, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf2fbff, 0x46606e, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff2c8, 1.45); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6fa8cf', medio: '#cfe8f4', abajo: '#ffeec4', nubes: 8, semilla: 181 });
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
// pez sencillo con cola triangular
function pez(padre, color, x, y, z, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s); padre.add(g);
  const cuerpo = bola(g, 0.55, color, 0, 0, 0); cuerpo.scale.set(1.5, 0.8, 0.55);
  const colaP = cil(g, 0.02, 0.42, 0.7, color, -0.95, 0, 0, 4); colaP.rotation.z = Math.PI / 2;
  bola(g, 0.09, 0x2e2a26, 0.45, 0.12, 0.28);
  return g;
}
// cubo de hielo redondeado con brillo
function cuboHielo(padre, x, y, z, s = 1, ry = 0.3) {
  const c = caja(padre, 1.15, 1.15, 1.15, 0xdff2fa, x, y, z, ry);
  c.material.transparent = true; c.material.opacity = 0.85;
  bola(padre, 0.16, 0xffffff, x - 0.3, y + 0.3, z + 0.55);
  return c;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'montanas', color: 0xa8c4da, ancho: 380, alto: 56, y: 15, z: -128, semilla: 182 });
  FND.suelo(scene, { color: 0xdcebf2, radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 183 });
  const p1 = FND.prop('cartel', { texto: 'LAGO HELADO', semilla: 4 }); p1.position.set(13, 0, -30); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5 }); p2.position.set(-16, 0, -26); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 4.2 }); p3.position.set(18, 0, -24); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.8, semilla: 6 }); p4.position.set(-18, 0, -12); entorno.add(p4);
  const p5 = FND.prop('hongo', { }); p5.position.set(15, 0, -13); entorno.add(p5);
  const p6 = FND.prop('nube', { }); p6.position.set(-12, 10, -42); entorno.add(p6);
  FND.particulas(scene, { n: 40, color: 0xffffff, size: 0.45, centro: [0, 7, -16], dims: [38, 13, 24], vel: 0.45, opacidad: 0.6, semilla: 184 });
}
// ---------- el lago congelado del fondo, con peces bajo el hielo ----------
const lago = new THREE.Group(); lago.position.set(0, 0, -38); scene.add(lago);
const aguaLago = caja(lago, 34, 2.6, 10, 0x3d7bd9, 0, 1.0, 0); aguaLago.material.transparent = true; aguaLago.material.opacity = 0.75;
caja(lago, 34.5, 0.55, 10.5, 0xeaf7fd, 0, 2.55, 0);
const pecesLago = [];
pecesLago.push(pez(lago, 0xf28c3d, -8, 1.1, 1, 1.1));
pecesLago.push(pez(lago, 0xf2c53d, 2, 0.7, -1, 0.9));
pecesLago.push(pez(lago, 0xd4697a, 9, 1.3, 0.5, 1.0));
// ---------- hero: el vaso gigante con cubos flotantes ----------
const hero = new THREE.Group(); hero.position.set(-2, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.3 });
const paredVaso = cil(hero, 3.1, 2.5, 7.5, 0xdff2fa, 0, 3.75, 0, 26); paredVaso.material.transparent = true; paredVaso.material.opacity = 0.3;
const aguaVaso = cil(hero, 2.85, 2.3, 5.6, 0x57a8d8, 0, 3.1, 0, 26); aguaVaso.material.transparent = true; aguaVaso.material.opacity = 0.65;
cil(hero, 2.55, 2.55, 0.35, 0xbfe0ee, 0, 0.2, 0, 26);
const popote = cil(hero, 0.22, 0.22, 6.5, 0xd2483d, 2.2, 7.6, 0, 10); popote.rotation.z = -0.28;
const cubos = [];
cubos.push(cuboHielo(hero, -1.1, 5.9, 0.6, 1, 0.3));
cubos.push(cuboHielo(hero, 1.2, 6.05, -0.5, 0.9, 0.8));
cubos.push(cuboHielo(hero, 0.1, 5.75, 1.2, 0.8, 0.1));
const burbujas = [];
for (let i = 0; i < 7; i++) { const b = bola(hero, 0.14 + (i % 3) * 0.07, 0xeaf7fd, -1.8 + i * 0.6, 1 + i * 0.6, 0.9 - (i % 2) * 1.4); b.material.transparent = true; b.material.opacity = 0.7; burbujas.push(b); }
hero.userData.cubos = cubos; hero.userData.burbujas = burbujas; hero.userData.peces = pecesLago;
// elementos por beat: un objeto distinto que ilustra cada frase
const beatGrupos = [];
function beatBase(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.28 }); beatGrupos.push(g); return g; }
{ const g = beatBase(-12, -9); const term = cil(g, 0.28, 0.28, 2.4, 0xf7f1de, 0, 1.2, 0, 12); bola(g, 0.45, 0x3d7bd9, 0, 0.35, 0); cil(g, 0.1, 0.1, 1.7, 0x3d7bd9, 0, 1.5, 0, 8); cuboHielo(g, 1.1, 0.8, 0.2, 0.8, 0.4); }
{ const g = beatBase(-8, -22); for (let i = 0; i < 3; i++) { bola(g, 0.34, 0xbfe0ee, -0.9 + i * 0.9, 1.2, 0); bola(g, 0.34, 0xbfe0ee, -0.45 + i * 0.9, 1.95, 0); } bola(g, 0.34, 0xbfe0ee, 0, 2.7, 0); cil(g, 0.07, 0.07, 1.0, 0x57a8d8, -0.9, 0.6, 0, 6); cil(g, 0.07, 0.07, 1.0, 0x57a8d8, 0, 0.6, 0, 6); cil(g, 0.07, 0.07, 1.0, 0x57a8d8, 0.9, 0.6, 0, 6); }
{ const g = beatBase(9, -23); const balon = bola(g, 1.0, 0xdff2fa, 0, 1.15, 0); balon.material.transparent = true; balon.material.opacity = 0.6; const balon2 = bola(g, 0.62, 0xbfe0ee, 1.5, 0.75, 0); balon2.material.transparent = true; balon2.material.opacity = 0.6; caja(g, 2.6, 0.18, 0.4, 0x8a6a44, 0, 0.1, 0); }
{ const g = beatBase(14, -10); caja(g, 2.2, 0.3, 1.4, 0x57a8d8, 0, 0.5, 0); cuboHielo(g, 0, 1.15, 0, 0.9, 0.5); const barco = caja(g, 0.9, 0.3, 0.4, 0xd2483d, -1.6, 0.85, 0.3); }
{ const g = beatBase(-15, -18); caja(g, 2.8, 0.4, 1.8, 0xeaf7fd, 0, 2.0, 0); caja(g, 2.8, 1.8, 1.8, 0x3d7bd9, 0, 0.9, 0); const flecha = caja(g, 0.25, 1.1, 0.25, 0xd2483d, 0, 2.9, 0); flecha.rotation.z = Math.PI; }
{ const g = beatBase(16, -19); caja(g, 3.0, 0.45, 2.0, 0xeaf7fd, 0, 1.9, 0); caja(g, 3.0, 1.7, 2.0, 0x57a8d8, 0, 0.85, 0); pez(g, 0xf28c3d, 0, 0.9, 0.3, 0.9); }
{ const g = beatBase(-10, -25); pez(g, 0xf2c53d, -0.7, 0.9, 0, 1.0); pez(g, 0xd4697a, 0.8, 0.6, 0.3, 0.8); caja(g, 2.6, 0.3, 1.6, 0xeaf7fd, 0, 1.9, 0); bola(g, 0.4, 0xffe9a8, 1.7, 2.8, 0); }
{ const g = beatBase(11, -13); cuboHielo(g, 0, 1.0, 0, 1.3, 0.4); bola(g, 0.35, 0xffe9a8, 0, 2.6, 0); const signo = caja(g, 0.28, 0.9, 0.15, 0xf2c53d, 0, 3.3, 0); }
// personaje chibi cabeza grande: niña con bufanda y gorro de lana
const CFG_P = { piel: '#e8a878', iris: '#2e2a26', pelo: '#3a2415', estiloPelo: 'largo', ropa: '#3d7bd9', vestido: '#b45fd0', acento: '#f2c53d', camisa: '#fdf6e3' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'feliz', 'preocupada', 'normal', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 5.6, 0, -9);
FND.sombra(scene, { x: 5.6, z: -9, r: 1.9, op: 0.35 });
const VISIBLES = [0, 1, 2, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 18], p1: [13, 10, 12], l0: [-1, 5, -17], l1: [-1, 5, -17] },
  { p0: [5, 4.6, 0], p1: [3.5, 4, -3], l0: [-2, 4.5, -15], l1: [-2, 4.5, -15] },
  { p0: [11, 8, 5], p1: [9, 7, 1], l0: [-1, 5, -20], l1: [-1, 5, -20] },
  { p0: [-8, 6, 3], p1: [-6, 5.2, -1], l0: [0, 3, -18], l1: [0, 3, -18] },
  { p0: [6, 4.5, -6], p1: [4, 4, -9], l0: [0, 2.5, -34], l1: [0, 2.5, -34] },
  { p0: [9, 6, 2], p1: [7, 5.2, -2], l0: [0, 2.5, -30], l1: [0, 2.5, -30] },
  { p0: [15, 11, 13], p1: [12, 9.5, 8], l0: [0, 5, -22], l1: [0, 5, -22] },
  { p0: [13, 10, 12], p1: [17, 12, 18], l0: [-1, 5, -17], l1: [-1, 5, -17] },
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
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  hero.userData.cubos.forEach((c, i) => {
    c.position.y = [5.9, 6.05, 5.75][i] + Math.sin(t * 1.6 + i * 2.1) * 0.16;
    c.rotation.y += 0.004;
  });
  hero.userData.burbujas.forEach((bb, i) => {
    bb.position.y = 1 + ((t * 0.7 + i * 0.85) % 4.6);
  });
  hero.userData.peces.forEach((p, i) => {
    p.position.x = [-8, 2, 9][i] + Math.sin(t * 0.5 + i * 2.4) * 2.2;
    p.rotation.y = Math.cos(t * 0.5 + i * 2.4) > 0 ? 0 : Math.PI;
  });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
