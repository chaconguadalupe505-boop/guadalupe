// ================= PLANETA CURIOSO 60 · EL TARDÍGRADO QUE SOBREVIVE EN EL ESPACIO =================
// Un rincón de musgo a gran escala: un tardígrado hero gigante y tierno camina con sus ocho patitas entre hongos y gotas, se seca como bolita y termina flotando entre estrellas; un niño científico lo observa con su lupa.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8f0dc, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf0fff0, 0x3a5a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fc3a8', medio: '#c8ecd8', abajo: '#fdf3c8', nubes: 16, semilla: 71 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x6fae62, ancho: 380, alto: 76, y: 21, z: -125, semilla: 72 });
  FND.suelo(scene, { color: 0x5a8f3e, radio: 74, x: 0, z: -25, y: -0.02, rep: 10, semilla: 73 });
  FND.marcoFrente(scene, { tema: 'hojas', color: '#2e5a24', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 74 });
  const p1 = FND.prop('hongo', {}); p1.position.set(-14, 0, -20); p1.scale.setScalar(1.6); entorno.add(p1);
  const p2 = FND.prop('hongo', {}); p2.position.set(15, 0, -22); entorno.add(p2);
  const p3 = FND.prop('tronco', {}); p3.position.set(-17, 0, -11); entorno.add(p3);
  const p4 = FND.prop('planta', {}); p4.position.set(17, 0, -10); p4.scale.setScalar(1.4); entorno.add(p4);
  const p5 = FND.prop('roca', { r: 0.9, semilla: 6 }); p5.position.set(-11, 0, -6); entorno.add(p5);
  const p6 = FND.prop('flor', {}); p6.position.set(11, 0, -5); entorno.add(p6);
  const p7 = FND.prop('arbusto', {}); p7.position.set(19, 0, -18); entorno.add(p7);
  const p8 = FND.prop('arbol', {}); p8.position.set(-20, 0, -26); entorno.add(p8);
  // árboles altos de fondo: sus copas rompen el tercio superior del cielo
  const t1 = FND.prop('arbol', { h: 11, semilla: 21 }); t1.position.set(-27, 0, -33); entorno.add(t1);
  const t2 = FND.prop('arbol', { h: 10, semilla: 22 }); t2.position.set(27, 0, -32); entorno.add(t2);
  const t3 = FND.prop('arbol', { h: 9.5, semilla: 23 }); t3.position.set(-6, 0, -36); entorno.add(t3);
  const t4 = FND.prop('arbol', { h: 10.5, semilla: 24 }); t4.position.set(9, 0, -38); entorno.add(t4);
  const t5 = FND.prop('arbol', { h: 8.5, semilla: 25 }); t5.position.set(-33, 0, -20); entorno.add(t5);
  const t6 = FND.prop('arbol', { h: 9, semilla: 26 }); t6.position.set(33, 0, -18); entorno.add(t6);
  // hongos, flores y arbustos repartidos por el primer plano y el medio
  const h1 = FND.prop('hongo', {}); h1.position.set(-7, 0, -4); h1.scale.setScalar(1.3); entorno.add(h1);
  const h2 = FND.prop('hongo', {}); h2.position.set(8, 0, -3); h2.scale.setScalar(1.2); entorno.add(h2);
  const h3 = FND.prop('hongo', {}); h3.position.set(-22, 0, -4); entorno.add(h3);
  const f1 = FND.prop('flor', {}); f1.position.set(-8, 0, -8); entorno.add(f1);
  const f2 = FND.prop('flor', {}); f2.position.set(6, 0, -12); entorno.add(f2);
  const f3 = FND.prop('flor', {}); f3.position.set(21, 0, -6); entorno.add(f3);
  const f4 = FND.prop('flor', {}); f4.position.set(-24, 0, -13); entorno.add(f4);
  const a1 = FND.prop('arbusto', { r: 1.9, flores: 0xd2483d }); a1.position.set(-25, 0, -14); entorno.add(a1);
  const a2 = FND.prop('arbusto', { r: 1.7 }); a2.position.set(25, 0, -13); entorno.add(a2);
  const r1 = FND.prop('roca', { r: 1.3, semilla: 31 }); r1.position.set(21, 0, -4); entorno.add(r1);
  const r2 = FND.prop('roca', { r: 1.0, semilla: 32 }); r2.position.set(-21, 0, -6); entorno.add(r2);
  FND.particulas(scene, { n: 90, color: 0xeaffc8, size: 0.45, centro: [0, 8, -14], dims: [44, 18, 28], vel: 0.3, opacidad: 0.6, semilla: 74 });
}
// ---------- prop del tema: el tardígrado hero ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
// cuerpo segmentado y regordete, como un osito de agua
const segs = [];
[[-2.6, 1.55], [-0.9, 1.8], [0.9, 1.75], [2.5, 1.45]].forEach((s, i) => {
  const b = bola(hero, s[1], i % 2 ? 0xd9a066 : 0xe0aa6e, s[0], 2.1, 0); b.scale.y = 0.82; segs.push(b);
});
// hocico y ojos tiernos
bola(hero, 0.85, 0xe8b57e, -4.2, 1.9, 0);
bola(hero, 0.2, 0x2e2a26, -4.75, 2.35, 0.42);
bola(hero, 0.2, 0x2e2a26, -4.75, 2.35, -0.42);
bola(hero, 0.3, 0xc97e6e, -5.05, 1.75, 0);
// ocho patitas cortas con garritas
const patas = [];
for (let i = 0; i < 4; i++) {
  [-1, 1].forEach(lado => {
    const p = cil(hero, 0.22, 0.3, 1.3, 0xc98d54, -2.4 + i * 1.6, 0.65, lado * 1.35, 8);
    p.rotation.x = lado * 0.35; patas.push(p);
    bola(hero, 0.26, 0xb57a44, -2.4 + i * 1.6, 0.12, lado * 1.75);
  });
}
// hoja de musgo bajo sus patas
const hojaBase = caja(hero, 9.5, 0.3, 5, 0x6fae4e, 0, 0.15, 0); hojaBase.rotation.y = 0.1;
hero.userData.patas = patas; hero.userData.segs = segs;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: aguja gigante que marca su tamaño diminuto real
{ const g = grupoBeat(-12, -13);
  const a = cil(g, 0.12, 0.3, 6.5, 0xc0c0c8, 1.5, 3.2, 0, 10); a.rotation.z = 0.5;
  cil(g, 0.55, 0.55, 0.8, 0x8a8a94, 3.2, 0.9, 0, 12);
  const mini = bola(g, 0.55, 0xe0aa6e, -1.6, 0.6, 0); mini.scale.y = 0.8;
  bola(g, 0.14, 0x2e2a26, -2.05, 0.85, 0.3); }
// 1: un osito de peluche junto a él: así camina el oso de agua
{ const g = grupoBeat(12, -14);
  bola(g, 1.15, 0xb57a9e, 0, 1.6, 0);
  bola(g, 0.8, 0xc98ab2, 0, 3.2, 0);
  bola(g, 0.32, 0xb57a9e, -0.65, 3.95, 0); bola(g, 0.32, 0xb57a9e, 0.65, 3.95, 0);
  bola(g, 0.28, 0x2e2a26, 0, 3.1, 0.75);
  cil(g, 0.22, 0.28, 1.1, 0xb57a9e, -0.8, 0.55, 0.3, 8); cil(g, 0.22, 0.28, 1.1, 0xb57a9e, 0.8, 0.55, -0.3, 8); }
// 2: musgo húmedo con gotas y plantitas diminutas
{ const g = grupoBeat(-13, -24);
  for (let i = 0; i < 7; i++) { const h = FND.prop('planta', {}); h.position.set(-4.6 + i * 1.55, 0, (i % 2) * 1.8 - 0.9); g.add(h); }
  [[-2.6, 1.5], [-0.6, 2.0], [1.2, 1.4], [2.8, 1.9], [0.2, 2.6]].forEach(p => { const d = bola(g, 0.46, 0x7fc8e8, p[0], p[1], 0.6); d.scale.y = 1.25; });
  const hg = FND.prop('hongo', {}); hg.position.set(3.4, 0, -1.4); hg.scale.setScalar(1.5); g.add(hg);
  const mini = bola(g, 0.5, 0xe0aa6e, 0, 0.5, 1.6); mini.scale.y = 0.8;
  const rk = FND.prop('roca', { r: 0.8, semilla: 41 }); rk.position.set(-3.8, 0, 1.4); g.add(rk); }
// 3: la bolita seca y arrugada sobre una roca
{ const g = grupoBeat(13, -25);
  const r = FND.prop('roca', { r: 2.0, semilla: 15 }); r.position.set(0, 0, 0); g.add(r);
  const b = bola(g, 1.2, 0xa87848, 0, 2.4, 0); b.scale.set(1, 0.78, 1);
  const b2 = bola(g, 0.75, 0x96683c, 0.6, 2.7, 0.35); b2.scale.set(1, 0.7, 1);
  const b3 = bola(g, 0.55, 0xa87848, -1.4, 2.3, 0.4); b3.scale.set(1, 0.75, 1);
  bola(g, 0.35, 0xd8c8a8, -3.0, 0.35, 1.4); bola(g, 0.3, 0xd8c8a8, 3.1, 0.3, 1.2); bola(g, 0.28, 0xc9b48a, 2.4, 0.28, -1.3);
  // ramitas secas y hojas caídas alrededor de la roca
  for (let i = 0; i < 4; i++) { const ram = cil(g, 0.06, 0.09, 1.6, 0x8a6a44, -3.6 + i * 0.5, 0.5, 1.8 - (i % 2), 6); ram.rotation.z = 0.5 + i * 0.2; }
  bola(g, 0.32, 0xc9a24a, -2.2, 0.3, -1.6); bola(g, 0.28, 0xb58a3a, 2.8, 0.28, 1.8); }
// 4: cubo de hielo y olla: hervido y congelado lo soporta todo
{ const g = grupoBeat(-11, -6);
  const hielo = caja(g, 3.3, 3.3, 3.3, 0xbfeaff, -1.7, 1.85, 0); hielo.material = TOON(0xbfeaff, { transparent: true, opacity: 0.7 });
  const h2 = caja(g, 1.4, 1.4, 1.4, 0xd8f4ff, -3.6, 0.85, 1.1, 0.4); h2.material = TOON(0xd8f4ff, { transparent: true, opacity: 0.75 });
  const h3 = caja(g, 1.1, 1.8, 1.1, 0xa8dcf5, -0.2, 1.0, 1.6, -0.3); h3.material = TOON(0xa8dcf5, { transparent: true, opacity: 0.75 });
  const mini = bola(g, 0.7, 0xe0aa6e, -1.7, 1.85, 0); mini.scale.y = 0.8;
  cil(g, 1.55, 1.25, 1.9, 0x8a8a94, 2.2, 0.95, 0, 14);
  bola(g, 0.45, 0xff8c42, 2.2, 2.3, 0.5); bola(g, 0.36, 0xffd83d, 1.7, 2.45, -0.4); bola(g, 0.3, 0xff8c42, 2.7, 2.2, -0.6);
  // nieve y escarcha alrededor
  [[-4.4, 2.2], [-3.4, -1.4], [0.4, -1.8], [3.8, 1.6], [1.2, 2.4]].forEach(p => bola(g, 0.3, 0xffffff, p[0], 0.32, p[1]));
  bola(g, 0.22, 0xeaf6ff, -2.6, 3.9, 0.4); bola(g, 0.18, 0xeaf6ff, -0.9, 4.1, -0.3); }
// 5: el espacio: flota entre estrellas con la luna
{ const g = grupoBeat(0, -28);
  const l = FND.prop('luna', {}); l.position.set(-6, 8.5, 0); g.add(l);
  [[-3, 6], [0, 8], [3, 5.5], [5.5, 7.5], [-5.5, 4.5]].forEach((p, i) => bola(g, 0.3 + (i % 3) * 0.12, 0xfff2b0, p[0], p[1], -1));
  const viajero = bola(g, 1.15, 0xe0aa6e, 0, 3.4, 0); viajero.scale.y = 0.82;
  bola(g, 0.16, 0x2e2a26, -1.05, 3.7, 0.35);
  for (let i = 0; i < 4; i++) cil(g, 0.14, 0.2, 0.9, 0xc98d54, -0.9 + i * 0.6, 2.5, 0.8, 8); }
// 6: una sola gota de agua que lo despierta
let gotaBeat = null;
{ const g = grupoBeat(11, -7);
  const r = FND.prop('roca', { r: 1.3, semilla: 18 }); r.position.set(0, 0, 0); g.add(r);
  const b = bola(g, 0.85, 0xa87848, 0, 1.6, 0); b.scale.set(1, 0.78, 1);
  gotaBeat = bola(g, 0.65, 0x57b8e8, 0, 5.2, 0); gotaBeat.scale.y = 1.35;
  const h = FND.prop('planta', {}); h.position.set(2.4, 0, 0.8); g.add(h); }
// 7: despierto y caminando feliz entre banderines
{ const g = grupoBeat(0, -31);
  const bd = FND.prop('banderines', {}); bd.position.set(0, 0, -1); g.add(bd);
  const caminante = bola(g, 1.2, 0xe0aa6e, 0, 1.5, 0); caminante.scale.y = 0.82;
  bola(g, 0.17, 0x2e2a26, -1.1, 1.8, 0.35); bola(g, 0.17, 0x2e2a26, -1.1, 1.8, -0.35);
  for (let i = 0; i < 4; i++) cil(g, 0.15, 0.22, 0.95, 0xc98d54, -1 + i * 0.65, 0.45, 0.95, 8);
  const f = FND.prop('flor', {}); f.position.set(3.2, 0, 1); g.add(f); }
// personaje chibi cabeza grande: niño científico explorador de la naturaleza, con gorra, chaleco de campo y su lupa en la mano
const CFG_P = { piel: '#d99a63', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'gorra', ropa: '#2aa198', vestido: false, acento: '#f2c53d', camisa: '#f7f1de', chaleco: '#5a7a3a', prop: 'lupa', brazos: 'lupa' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'preocupada', 'cansado', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.8, 0, -9.5);
FND.sombra(scene, { x: 6.8, z: -9.5, r: 1.9, op: 0.4 });
// su lupa apoyada junto a él
{ const lupa = new THREE.Group(); lupa.position.set(5.2, 0, -8.6); scene.add(lupa);
  const aro = cil(lupa, 0.85, 0.85, 0.12, 0xd2483d, 0, 1.7, 0, 20); aro.rotation.x = Math.PI / 2 - 0.3;
  const mango = cil(lupa, 0.09, 0.11, 1.4, 0x6e4525, 0.55, 0.7, 0.2, 8); mango.rotation.z = -0.5; }
const VISIBLES = [0, 1, 2, 4, 5, 7];
// ---- cámara
const PLANOS = [
  { p0: [13, 9.5, 12], p1: [10, 8, 9], l0: [0, 3, -16], l1: [0, 3, -16] },
  { p0: [6.5, 4, -1], p1: [5, 3.6, -3], l0: [11, 2.5, -13], l1: [11, 2.5, -13] },
  { p0: [-8.5, 4.2, -9], p1: [-7.5, 3.8, -12], l0: [-12, 2, -23], l1: [-12, 2, -23] },
  { p0: [9.5, 4.5, -11], p1: [8.5, 4, -14], l0: [12, 2.5, -24], l1: [12, 2.5, -24] },
  { p0: [-6.5, 4, -2], p1: [-5.5, 3.6, -3.5], l0: [-10, 2, -7], l1: [-10, 2, -7] },
  { p0: [8, 7, 3], p1: [6.5, 6.2, 0], l0: [0, 5, -27], l1: [0, 5, -27] },
  { p0: [5, 5, 1], p1: [4, 4.4, -2], l0: [10, 3, -8], l1: [10, 3, -8] },
  { p0: [10, 8, 9], p1: [13, 9.5, 12], l0: [0, 3, -16], l1: [0, 3, -16] },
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
  animarChar(pers, TEX_P, t, b, PIE);
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.85 + 0.15 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // el tardígrado camina: patitas alternas y balanceo; en el beat del espacio flota
  hero.userData.patas.forEach((p, i) => { p.rotation.z = Math.sin(t * 3 + i * 1.7) * 0.18; });
  if (b === 5) {
    hero.position.y = 2.2 + Math.sin(t * 0.9) * 0.4;
    hero.rotation.z = Math.sin(t * 0.6) * 0.08;
  } else if (b === 3) {
    hero.position.y = 0; hero.rotation.z = 0;
    hero.scale.setScalar(0.55 + 0.45 * (1 - kBeat)); // se encoge como bolita
  } else {
    hero.position.y = Math.abs(Math.sin(t * 3)) * 0.08;
    hero.rotation.z = 0; hero.scale.setScalar(1);
    hero.position.x = 0.5 + Math.sin(t * 0.5) * 0.7;
  }
  if (gotaBeat && b === 6) gotaBeat.position.y = 5.2 - kBeat * 2.6 + Math.sin(t * 2) * 0.1;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
