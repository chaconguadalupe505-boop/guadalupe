// ================= MÚSICA EN 60 · EL TEREMÍN =================
// Sala de conciertos cálida y dorada: un teremín hero con sus dos antenas y ondas
// sonoras visibles en el aire, tocado sin tocarlo por una música de moño elegante.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8d3ae, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff2d8, 0x7a5a34, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffdf9e, 1.5); luz.position.set(10, 30, 16); scene.add(luz);
FND.cielo(scene, { arriba: '#c98a5a', medio: '#f2cf92', abajo: '#ffe9c4', nubes: 5, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0xc9a06a, ancho: 360, alto: 54, y: 15, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x9a6a42, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 73 });
  // la sala: tarima, cortinas doradas, ventana con luz cálida y butacas
  caja(entorno, 32, 1.0, 18, 0x7a4a2c, 0, 0.5, -21);
  const cortL = caja(entorno, 5, 16, 1.0, 0xb8862e, -13, 8, -25); cortL.rotation.y = 0.2;
  const cortR = caja(entorno, 5, 16, 1.0, 0xb8862e, 13, 8, -25); cortR.rotation.y = -0.2;
  const vent = FND.prop('ventana', {}); vent.position.set(9, 5.5, -26); vent.scale.setScalar(1.6); entorno.add(vent);
  const cartel1 = FND.prop('cartel', { texto: 'CONCIERTO', semilla: 8 }); cartel1.position.set(-15, 0, -13); cartel1.rotation.y = 0.35; entorno.add(cartel1);
  const mesa1 = FND.prop('mesa', {}); mesa1.position.set(-12, 0, -8); entorno.add(mesa1);
  const libros1 = FND.prop('libros', {}); libros1.position.set(-12, 1.05, -8); entorno.add(libros1);
  for (const [sx, sz] of [[-7, -3], [-3.5, -3], [3.5, -3], [7, -3]]) { const s = FND.prop('silla', {}); s.position.set(sx, 0, sz); s.rotation.y = Math.PI; entorno.add(s); }
  const farol1 = FND.prop('farol', { h: 4.6 }); farol1.position.set(-10, 0, -16); entorno.add(farol1);
  const farol2 = FND.prop('farol', { h: 4.6 }); farol2.position.set(11, 0, -16); entorno.add(farol2);
  const planta1 = FND.prop('planta', {}); planta1.position.set(14, 0, -7); entorno.add(planta1);
  const planta2 = FND.prop('planta', {}); planta2.position.set(-15, 0, -20); entorno.add(planta2);
  const band = FND.prop('banderines', {}); band.position.set(0, 11, -12); entorno.add(band);
  FND.particulas(scene, { n: 42, color: 0xffe9a8, size: 0.5, centro: [0, 7, -15], dims: [38, 13, 24], vel: 0.3, opacidad: 0.5, semilla: 74 });
}
// ---------- hero: el teremín, caja con dos antenas y ondas en el aire ----------
const hero = new THREE.Group(); hero.position.set(2.5, 1.0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 3.4, op: 0.4 });
const ondas = [];
{
  for (const [px, pz] of [[-1.5, 1.1], [1.5, 1.1], [-1.5, -1.1], [1.5, -1.1]]) cil(hero, 0.09, 0.13, 1.6, 0x4a3220, px, 0.8, pz, 8); // patas
  caja(hero, 3.8, 1.7, 2.8, 0x8a5a2e, 0, 2.4, 0);                        // caja de madera
  caja(hero, 4.1, 0.35, 3.1, 0xc9a227, 0, 3.4, 0);                       // tapa dorada
  bola(hero, 0.28, 0xd2483d, -1.2, 2.5, 1.45);                           // botón rojo
  bola(hero, 0.28, 0x3d7bd9, 1.2, 2.5, 1.45);                            // botón azul
  cil(hero, 0.06, 0.06, 4.6, 0xb8bcc2, 1.55, 5.6, 0, 8);                 // antena vertical de la nota
  bola(hero, 0.17, 0xd8dce2, 1.55, 7.95, 0);
  const aro = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.09, 10, 28), TOON(0xb8bcc2)); // antena de aro del volumen
  aro.position.set(-2.6, 3.4, 0); aro.rotation.y = Math.PI / 2; hero.add(aro);
  cil(hero, 0.06, 0.06, 1.6, 0xb8bcc2, -1.75, 3.4, 0, 8).rotation.z = Math.PI / 2;
  // ondas sonoras visibles: aros que nacen en la antena y se expanden
  for (let i = 0; i < 4; i++) {
    const o = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 8, 30), new THREE.MeshBasicMaterial({ color: 0x7ad0f2, transparent: true, opacity: 0 }));
    o.position.set(1.55, 6.4, 0); hero.add(o); o.userData.i = i; ondas.push(o);
  }
}
// ---------- elementos por beat: notas y objetos que ilustran cada frase ----------
const beatGrupos = [];
{
  const nota = (g, x, y, color, s = 1) => { const b = bola(g, 0.42 * s, color, x, y, 0); b.scale.x = 1.25; const p = cil(g, 0.07 * s, 0.07 * s, 1.5 * s, color, x + 0.5 * s, y + 0.7 * s, 0, 8); return b; };
  const defs = [
    g => { nota(g, 0, 1.2, 0x3d7bd9, 1.2); nota(g, 1.6, 2.0, 0xd2483d, 0.9); },
    g => { caja(g, 2.4, 1.5, 1.6, 0x8a5a2e, 0, 1.1, 0); cil(g, 0.05, 0.05, 2.6, 0xb8bcc2, 0.8, 3.2, 0, 8); },
    g => { nota(g, -0.9, 1.4, 0x57b84a, 1.0); nota(g, 0.9, 1.4, 0xf2a03d, 1.0); },
    g => { const l = FND.prop('libros', {}); l.position.set(0, 0.5, 0); g.add(l); nota(g, 0.4, 2.4, 0xb45ae0, 0.8); },
    g => { const l = FND.prop('luna', {}); l.position.set(0, 2.6, 0); g.add(l); nota(g, -1.0, 1.2, 0x7ad0f2, 0.9); },
    g => { caja(g, 2.6, 1.8, 0.15, 0x2c2c38, 0, 1.5, 0); bola(g, 0.3, 0xffd76a, 0, 1.5, 0.2); },
    g => { nota(g, 0, 1.6, 0xd2483d, 1.3); },
    g => { const b = FND.prop('banderines', {}); g.add(b); nota(g, 0, 2.6, 0xc9a227, 0.9); }
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 1.0, -23 - (i % 2) * 3); scene.add(g);
    defs[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande: la música, de moño y vestido elegante
const CFG_P = { piel: '#f0c8a8', iris: '#4a2a3a', pelo: '#3a2430', estiloPelo: 'mono', ropa: '#5a2a6e', vestido: '#6e3a8a', acento: '#e8c87a', camisa: '#f7ecd8' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'preocupada', 'normal', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -1.8, 1.0, -12.5);
FND.sombra(scene, { x: -1.8, z: -12.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 12, 13], p1: [12, 10, 8], l0: [1, 5, -17], l1: [1, 5, -17] },
  { p0: [8, 6, -4], p1: [6.5, 5.4, -7], l0: [2.5, 3.5, -17], l1: [2.5, 3.5, -17] },
  { p0: [-6, 6, -2], p1: [-4.5, 5.4, -5], l0: [0.5, 3.5, -14], l1: [0.5, 3.5, -14] },
  { p0: [11, 8, 1], p1: [9, 7, -2], l0: [2.5, 4, -17], l1: [2.5, 4, -17] },
  { p0: [5, 5, -6], p1: [4, 4.4, -8], l0: [3.5, 6, -17], l1: [3.5, 6, -17] },
  { p0: [-10, 9, 3], p1: [-8, 8, 0], l0: [0, 5, -18], l1: [0, 5, -18] },
  { p0: [14, 11, 10], p1: [11, 9.5, 6], l0: [1, 5, -16], l1: [1, 5, -16] },
  { p0: [12, 10, 8], p1: [16, 12, 13], l0: [1, 5, -17], l1: [1, 5, -17] },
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
  pers.position.y = PIE + 1.0 + Math.sin(t * 1.6) * 0.05;
  pers.rotation.y = Math.sin(t * 0.8) * 0.06;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = 1.0 + Math.sin(t * 2 + i) * 0.08; }
  });
  // las ondas nacen en la antena alta, crecen y se desvanecen sin parar
  for (const o of ondas) {
    const k = ((t * 0.55 + o.userData.i * 0.25) % 1);
    o.scale.setScalar(0.4 + k * 2.6);
    o.position.y = 6.4 + Math.sin(t * 2.1) * 0.35;
    o.material.opacity = 0.55 * (1 - k);
  }
  hero.position.y = 1.0 + Math.sin(t * 1.3) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
