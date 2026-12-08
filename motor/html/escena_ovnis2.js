// ================= OVNIS EN 60 · RENDLESHAM, EL ROSWELL DE INGLATERRA =================
// Bosque de pinos de noche con niebla y luna llena: luces de colores flotan entre los árboles mientras un soldado chibi con linterna y libreta patrulla el claro.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x16213a, 45, 200);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xaac4ea, 0x1c2a1e, 1.1); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xd8e6ff, 1.15); luz.position.set(-14, 30, 8); scene.add(luz);
FND.cielo(scene, { arriba: '#0d1526', medio: '#1d2c4e', abajo: '#3d4a6e', nubes: 6, semilla: 91 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x1e3328, ancho: 360, alto: 58, y: 15, z: -125, semilla: 92 });
  FND.suelo(scene, { color: 0x2e4034, radio: 74, x: 0, z: -25, y: -0.02, rep: 9, semilla: 93 });
  const luna = FND.prop('luna', {}); luna.position.set(-15, 16, -58); luna.scale.setScalar(1.3); entorno.add(luna);
  const p1 = FND.prop('arbol', { h: 8, semilla: 3 }); p1.position.set(-14, 0, -14); entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 9, semilla: 9 }); p2.position.set(14, 0, -16); entorno.add(p2);
  const p3 = FND.prop('arbol', { h: 7, semilla: 14 }); p3.position.set(-18, 0, -22); entorno.add(p3);
  const p4 = FND.prop('arbol', { h: 8.5, semilla: 21 }); p4.position.set(18, 0, -24); entorno.add(p4);
  const p5 = FND.prop('tronco', { semilla: 5 }); p5.position.set(-9, 0, -8); entorno.add(p5);
  const p6 = FND.prop('hongo', { semilla: 4 }); p6.position.set(9.5, 0, -9); entorno.add(p6);
  const p7 = FND.prop('arbusto', { semilla: 8 }); p7.position.set(11, 0, -7); entorno.add(p7);
  const p8 = FND.prop('roca', { r: 0.9, semilla: 6 }); p8.position.set(-11.5, 0, -6); entorno.add(p8);
  FND.particulas(scene, { n: 55, color: 0xcfe0ff, size: 0.4, centro: [0, 5, -15], dims: [40, 10, 26], vel: 0.18, opacidad: 0.5, semilla: 94 });
}
// ---------- hero: las luces misteriosas flotando entre los pinos ----------
const hero = new THREE.Group(); hero.position.set(1, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6, op: 0.3 });
// pinos cercanos que enmarcan el claro
[[-7, -2, 10], [7.5, -3, 11], [-9.5, 2, 9], [10, 2.5, 10.5]].forEach((p, i) => {
  const a = FND.prop('arbol', { h: p[2], semilla: 30 + i }); a.position.set(p[0], 0, p[1]); hero.add(a);
});
const lucesHero = [];
[[0xf2c53d, 0, 8.5, 0, 1.15], [0x57c8f2, -3.4, 6.8, -1, 0.85], [0xf27ab0, 3.6, 7.4, -0.5, 0.9], [0x8af27a, -1.6, 10.2, 0.8, 0.65], [0xf28a3d, 2.2, 10.8, -1.4, 0.6]].forEach(d => {
  const s = bola(hero, d[4], d[0], d[1], d[2], d[3]);
  s.material = TOON(d[0], { emissive: d[0], emissiveIntensity: 0.75 });
  s.userData.y0 = d[2]; s.userData.fase = d[1] * 1.7;
  lucesHero.push(s);
});
// la nave triangular apoyada en el claro (aparece con la luz principal)
const nave = new THREE.Group(); nave.position.set(0, 1.1, -2.5); hero.add(nave);
{
  const cuerpoN = new THREE.Mesh(new THREE.CylinderGeometry(0.4, 3.4, 1.5, 3), TOON(0x8a94a6));
  cuerpoN.position.y = 0.8; nave.add(cuerpoN);
  bola(nave, 0.4, 0xf2c53d, -1.4, 0.7, 0.9); bola(nave, 0.4, 0x57c8f2, 1.4, 0.7, 0.9); bola(nave, 0.4, 0xf27ab0, 0, 0.7, -1.6);
  caja(nave, 1.2, 0.7, 0.15, 0xffe9a8, 0, 0.85, 1.55);
}
hero.userData.luces = lucesHero; hero.userData.nave = nave;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.35 }); beatGrupos.push(g); return g; }
{ // 1: el claro del bosque con las primeras luces entre pinos
  const g = grupoBeat(-13, -12);
  const a = FND.prop('arbol', { h: 6.5, semilla: 41 }); a.position.set(-1.2, 0, -0.5); g.add(a);
  const b1 = bola(g, 0.55, 0xf2c53d, 1.3, 3.4, 0); b1.material = TOON(0xf2c53d, { emissive: 0xf2c53d, emissiveIntensity: 0.7 });
  const b2 = bola(g, 0.4, 0x57c8f2, 2.1, 2.4, 0.4); b2.material = TOON(0x57c8f2, { emissive: 0x57c8f2, emissiveIntensity: 0.7 });
}
{ // 2: la base militar junto al bosque: garita y cartel
  const g = grupoBeat(-8.5, -9);
  caja(g, 2.2, 2.6, 2.2, 0x6a7256, 0, 1.3, 0); caja(g, 2.7, 0.35, 2.7, 0x4a5240, 0, 2.8, 0);
  caja(g, 0.8, 0.9, 0.12, 0xffe9a8, 0, 1.5, 1.12);
  const p = FND.prop('cartel', { texto: 'BASE', semilla: 3 }); p.position.set(2.2, 0, 0.6); p.scale.setScalar(0.85); g.add(p);
}
{ // 3: la nave triangular de cerca con sus símbolos
  const g = grupoBeat(-3.5, -8);
  const n = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 2.6, 1.2, 3), TOON(0x9aa4b6)); n.position.y = 1.1; g.add(n);
  caja(g, 0.9, 0.55, 0.12, 0xffe9a8, 0, 1.15, 1.25);
  bola(g, 0.3, 0xf27ab0, -1, 0.95, 0.8); bola(g, 0.3, 0xf2c53d, 1, 0.95, 0.8);
}
{ // 4: la libreta del soldado con el dibujo
  const g = grupoBeat(5.5, -8);
  caja(g, 2.4, 3.0, 0.25, 0xf2ede2, 0, 1.6, 0, 0.15);
  const n = new THREE.Mesh(new THREE.CylinderGeometry(0.15, 1.1, 0.6, 3), TOON(0x3a3f47)); n.position.set(0, 2.0, 0.2); g.add(n);
  caja(g, 1.6, 0.18, 0.18, 0x3a3f47, 0, 0.95, 0.2);
  caja(g, 0.5, 1.3, 0.3, 0xf2c53d, 1.7, 0.65, 0.3);
}
{ // 5: rayos de colores dividiéndose sobre el bosque
  const g = grupoBeat(10, -10);
  const cols = [0xf2c53d, 0x57c8f2, 0xf27ab0, 0x8af27a];
  cols.forEach((c, i) => { const b = bola(g, 0.42, c, -1.8 + i * 1.2, 3.2 + (i % 2) * 0.7, 0); b.material = TOON(c, { emissive: c, emissiveIntensity: 0.8 }); });
  cil(g, 0.07, 0.07, 2.6, 0xffe9a8, 0, 1.6, 0, 6).rotation.z = 0.5;
  cil(g, 0.07, 0.07, 2.6, 0xffe9a8, 0.8, 1.6, 0, 6).rotation.z = -0.4;
}
{ // 6: la grabadora con la cinta de la patrulla
  const g = grupoBeat(12.5, -15);
  caja(g, 2.6, 1.7, 0.7, 0x3a3f47, 0, 1.2, 0);
  const r1 = cil(g, 0.5, 0.5, 0.2, 0xd8dce2, -0.65, 1.3, 0.4, 16); r1.rotation.x = Math.PI / 2;
  const r2 = cil(g, 0.5, 0.5, 0.2, 0xd8dce2, 0.65, 1.3, 0.4, 16); r2.rotation.x = Math.PI / 2;
  cil(g, 0.08, 0.08, 2.2, 0x9aa2ae, 1.1, 3.0, 0, 6).rotation.z = -0.4;
}
{ // 7: el expediente oficial: carpeta con informes y marcas en el suelo
  const g = grupoBeat(-11, -17);
  caja(g, 2.6, 0.35, 1.9, 0xd8a03d, 0, 0.5, 0, 0.2); caja(g, 2.3, 0.2, 1.6, 0xf2ede2, 0, 0.75, 0, 0.35);
  caja(g, 2.6, 0.3, 1.9, 0xd8a03d, 0, 1.0, 0, 0.2);
  cil(g, 0.55, 0.55, 0.1, 0x1c2a1e, -2, 0.06, 1, 14); cil(g, 0.45, 0.45, 0.1, 0x1c2a1e, 2.1, 0.06, 0.8, 14);
}
{ // 8: el bosque entero brillando bajo la luna, el misterio abierto
  const g = grupoBeat(7.5, -19);
  const l = FND.prop('luna', {}); l.position.set(0, 3.6, -0.5); g.add(l);
  const a = FND.prop('arbol', { h: 5.5, semilla: 55 }); a.position.set(-2.2, 0, 0); g.add(a);
  const b = bola(g, 0.5, 0xf2c53d, 1.8, 2.6, 0.5); b.material = TOON(0xf2c53d, { emissive: 0xf2c53d, emissiveIntensity: 0.8 });
}
// personaje chibi cabeza grande: el soldado con linterna y libreta
const CFG_P = { piel: '#d89a68', iris: '#1e2a38', pelo: '#241c14', estiloPelo: 'gorra', ropa: '#4a5a44', vestido: '#5e7050', acento: '#2e3a2c', camisa: '#c8cbb0' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'preocupada', 'sorpresa', 'preocupada', 'normal', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.2, 0, -10);
FND.sombra(scene, { x: -5.2, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [17, 12, 16], p1: [13, 10, 10], l0: [1, 6, -18], l1: [1, 6, -18] },
  { p0: [5, 5, 0], p1: [3.5, 4.2, -3], l0: [-3, 3, -12], l1: [-3, 3, -12] },
  { p0: [10, 8, 5], p1: [8, 7, 1], l0: [2, 5, -21], l1: [2, 5, -21] },
  { p0: [6, 6.5, 2], p1: [4.5, 5.6, -2], l0: [0, 4, -15], l1: [0, 4, -15] },
  { p0: [3.5, 4, -3], p1: [2.5, 3.6, -5], l0: [1, 5, -14], l1: [1, 5, -14] },
  { p0: [8, 6, 1], p1: [6, 5.2, -2], l0: [-1, 4, -13], l1: [-1, 4, -13] },
  { p0: [14, 10, 11], p1: [11, 8.5, 6], l0: [0, 6, -16], l1: [0, 6, -16] },
  { p0: [13, 10, 10], p1: [17, 12, 16], l0: [1, 6, -18], l1: [1, 6, -18] },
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
  hero.userData.luces.forEach((s, i) => {
    s.position.y = s.userData.y0 + Math.sin(t * 1.3 + s.userData.fase) * 0.55;
    s.position.x += Math.sin(t * 0.7 + i * 2.0) * 0.004;
    s.scale.setScalar(1 + Math.sin(t * 2.4 + i * 1.6) * 0.18);
  });
  hero.userData.nave.visible = (b >= 2);
  hero.userData.nave.position.y = 1.1 + Math.sin(t * 1.1) * 0.12;
  hero.userData.nave.rotation.y = Math.sin(t * 0.5) * 0.15;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
