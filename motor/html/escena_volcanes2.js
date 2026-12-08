// ================= VOLCANES EN 60 · TAMBORA, EL VOLCÁN QUE DEJÓ UN AÑO SIN VERANO =================
// El volcán Tambora hero suelta una nube de ceniza enorme que oscurece el cielo; luego, un campo con nieve en verano. Tono serio pero cartoon amable.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xb8b0a2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf0ead8, 0x5a5044, 1.2); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe8c8, 1.25); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5a6a7a', medio: '#a8b0b2', abajo: '#e8ddc8', nubes: 10, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x6a5a52, ancho: 360, alto: 54, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x8a7a5f, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 83 });
  const p1 = FND.prop('cartel', { texto: 'TAMBORA', semilla: 12 }); p1.position.set(-13, 0, -21); p1.rotation.y = -0.3; entorno.add(p1);
  const p2 = FND.prop('tronco', {}); p2.position.set(14, 0, -16); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.1, semilla: 6 }); p3.position.set(17, 0, -9); entorno.add(p3);
  const p4 = FND.prop('roca', { r: 0.7, semilla: 19 }); p4.position.set(-16, 0, -11); entorno.add(p4);
  const p5 = FND.prop('cerca', {}); p5.position.set(-19, 0, -25); entorno.add(p5);
  const p6 = FND.prop('planta', {}); p6.position.set(10, 0, -8); entorno.add(p6);
  const p7 = FND.prop('arbol', {}); p7.position.set(-20, 0, -28); entorno.add(p7);
  FND.particulas(scene, { n: 55, color: 0x9a958c, size: 0.5, centro: [0, 9, -16], dims: [44, 16, 26], vel: 0.55, opacidad: 0.55, semilla: 84 });
}
// ---------- hero: el volcán Tambora ----------
const hero = new THREE.Group(); hero.position.set(1.5, 0, -19); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8.5, op: 0.35 });
cil(hero, 1.5, 6.8, 7.2, 0x7a5a48, 0, 3.6, 0, 18);
cil(hero, 2.1, 1.5, 0.9, 0x5a4234, 0, 7.4, 0, 18);
bola(hero, 0.85, 0xf2762e, 0, 7.7, 0);
bola(hero, 0.55, 0xf2c53d, 0.5, 7.85, 0.3);
cil(hero, 0.35, 0.7, 3.4, 0xf2762e, 1.8, 4.6, 1.2, 8);
cil(hero, 0.25, 0.5, 2.4, 0xd2483d, -2.2, 5.2, -0.8, 8);
const nubeCeniza = new THREE.Group(); nubeCeniza.position.set(0, 9.2, 0); hero.add(nubeCeniza);
[[0, 0, 0, 2.2], [2.2, 0.6, 0.5, 1.7], [-2.1, 0.5, -0.4, 1.8], [0.8, 1.4, -0.8, 1.5], [-0.9, 1.5, 0.7, 1.4], [3.4, 1.2, -0.6, 1.2], [-3.3, 1.1, 0.4, 1.25]].forEach(p => {
  const s = bola(nubeCeniza, p[3], 0x6e6a64, p[0], p[1], p[2]); s.scale.y = 0.75;
});
cil(nubeCeniza, 0.8, 1.5, 2.6, 0x7d7871, 0, -1.8, 0, 12);
hero.userData.nube = nubeCeniza;
// ---------- grupos por beat: un elemento distinto por frase ----------
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.3 }); beatGrupos.push(g); return g; }
{ // 1: el volcán despierta
  const g = grupoBeat(-11, -23);
  cil(g, 0.5, 2.0, 2.6, 0x7a5a48, 0, 1.3, 0, 14);
  bola(g, 0.5, 0xf2762e, 0, 2.9, 0);
  bola(g, 0.8, 0x6e6a64, 0, 3.7, 0);
}
{ // 2: la isla de Indonesia entre el mar
  const g = grupoBeat(11, -24);
  const mar = cil(g, 2.6, 2.6, 0.3, 0x3d7bd9, 0, 0.15, 0, 18); mar.scale.z = 0.7;
  cil(g, 0.35, 1.3, 1.7, 0x57b84a, 0, 1.0, 0, 12);
}
{ // 3: la columna de ceniza sube al cielo
  const g = grupoBeat(-13, -13);
  cil(g, 0.7, 1.1, 4.4, 0x7d7871, 0, 2.2, 0, 12);
  bola(g, 1.3, 0x6e6a64, 0, 4.8, 0); bola(g, 1.0, 0x8a857c, 1.1, 5.4, 0); bola(g, 0.9, 0x8a857c, -1.1, 5.3, 0);
}
{ // 4: el velo gris tapa el sol
  const g = grupoBeat(13, -14);
  bola(g, 1.15, 0xf2c53d, 0, 3.4, 0);
  const v = bola(g, 1.5, 0x8a857c, 0.4, 3.4, 0.5); v.scale.set(1.25, 0.8, 0.5);
}
{ // 5: nieve en pleno verano
  const g = grupoBeat(-9, -27);
  caja(g, 4.6, 0.35, 3.0, 0xf7f7f2, 0, 0.18, 0);
  bola(g, 0.32, 0xffffff, -1.2, 2.6, 0); bola(g, 0.26, 0xffffff, 0.4, 3.2, 0.4); bola(g, 0.3, 0xffffff, 1.4, 2.4, -0.3);
  const t = FND.prop('planta', {}); t.position.set(1.6, 0.3, 0); g.add(t);
}
{ // 6: cosechas perdidas y días oscuros
  const g = grupoBeat(9, -27);
  caja(g, 3.4, 0.25, 2.4, 0x6a5a44, 0, 0.13, 0);
  const p = FND.prop('planta', {}); p.position.set(-1, 0.25, 0); p.rotation.z = 0.9; g.add(p);
  const c = FND.prop('caja', {}); c.position.set(1.4, 0.25, 0.3); g.add(c);
}
{ // 7: la escritora inventa a Fránkenstein
  const g = grupoBeat(-14, -19);
  const l = FND.prop('libros', {}); l.position.set(0, 0, 0); g.add(l);
  caja(g, 0.35, 1.1, 0.35, 0xf2c53d, 1.5, 0.55, 0);
  bola(g, 0.3, 0xffe9a0, 1.5, 1.35, 0);
}
{ // 8: el sol pálido tras la ceniza
  const g = grupoBeat(14, -20);
  bola(g, 1.3, 0xf7d98a, 0, 3.6, 0);
  bola(g, 1.0, 0x9a958c, -0.9, 3.0, 0.4); bola(g, 0.85, 0x9a958c, 1.0, 4.2, 0.3);
}
// personaje chibi cabeza grande: la joven escritora
const CFG_P = { piel: '#f0c8a0', iris: '#3a4a5a', pelo: '#2e2a26', estiloPelo: 'largo', ropa: '#5a6a8a', vestido: '#7a5a8a', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'preocupada', 'sorpresa', 'preocupada', 'cansado', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -10);
FND.sombra(scene, { x: -5.6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [-2, 2.5, -12], l1: [-2, 2.5, -12] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [3, 6, -25], l1: [3, 6, -25] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 5, -15], l1: [0, 5, -15] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [0, 2.5, -14], l1: [0, 2.5, -14] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 3.5, -13], l1: [-1, 3.5, -13] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 7, -17], l1: [0, 7, -17] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },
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
  const pulso = 1 + Math.sin(t * 1.6) * 0.06 + (b === 1 ? kBeat * 0.25 : 0);
  hero.userData.nube.scale.setScalar(pulso);
  hero.userData.nube.position.y = 9.2 + Math.sin(t * 0.9) * 0.3 + (b === 2 ? kBeat * 1.2 : 0);
  hero.rotation.y = Math.sin(t * 0.4) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
