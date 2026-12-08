// ================= CLIMA EXTREMO 60 · LA LLUVIA DE PECES DE YORO =================
// Pueblo tropical de Honduras tras la tormenta: peces simpáticos saltan en los charcos
// entre casas de colores, niños con cubos ríen y un arcoíris cruza el cielo limpio.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecf2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a7a4a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.5); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6ec2e8', medio: '#b8e4f2', abajo: '#fff3cf', nubes: 9, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0x6aa860, ancho: 360, alto: 58, y: 15, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0x77a24e, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 83 });
  // arcoíris de medio aro tras la lluvia
  const COLARCO = [0xd2483d, 0xf2a03d, 0xf2c53d, 0x57b84a, 0x3d7bd9];
  COLARCO.forEach((c, i) => {
    const aro = new THREE.Mesh(new THREE.TorusGeometry(34 - i * 1.6, 0.8, 8, 40, Math.PI), new THREE.MeshBasicMaterial({ color: c, transparent: true, opacity: 0.55 }));
    aro.position.set(6, 2, -70); entorno.add(aro);
  });
  // casas de colores del pueblo con tejados y puertas
  for (const [hx, hz, hc] of [[-24, -30, 0xf2a03d], [24, -32, 0x3ec6c6], [-30, -16, 0xf28ab2], [30, -18, 0xf2c53d]]) {
    caja(entorno, 11, 7.5, 7, hc, hx, 3.75, hz);
    caja(entorno, 12, 1.1, 8, 0x9a4a34, hx, 8.05, hz);
    caja(entorno, 2.2, 3.4, 0.3, 0x6a4226, hx, 1.7, hz + 3.6);
  }
  const cartel1 = FND.prop('cartel', { texto: 'YORO', semilla: 9 }); cartel1.position.set(-11, 0, -22); cartel1.rotation.y = 0.3; entorno.add(cartel1);
  const pal1 = FND.prop('arbol', { h: 7.5, semilla: 7 }); pal1.position.set(-18, 0, -24); entorno.add(pal1);
  const pal2 = FND.prop('arbol', { h: 6.2, semilla: 12 }); pal2.position.set(19, 0, -26); entorno.add(pal2);
  const arb3 = FND.prop('arbol', { h: 5.4, semilla: 4 }); arb3.position.set(26, 0, -8); entorno.add(arb3);
  const farol1 = FND.prop('farol', { h: 4.5 }); farol1.position.set(12, 0, -12); entorno.add(farol1);
  const band = FND.prop('banderines', {}); band.position.set(-6, 8.5, -14); entorno.add(band);
  for (const [fx, fz] of [[-8, -8], [9, -6], [-20, -6], [15, -20], [-14, -18]]) { const fl = FND.prop('flor', { semilla: 5 }); fl.position.set(fx, 0, fz); entorno.add(fl); }
  const hon1 = FND.prop('hongo', { semilla: 3 }); hon1.position.set(-16, 0, -10); entorno.add(hon1);
  const bus1 = FND.prop('arbusto', { semilla: 6 }); bus1.position.set(21, 0, -14); entorno.add(bus1);
  FND.particulas(scene, { n: 40, color: 0xbfeaff, size: 0.45, centro: [0, 6, -14], dims: [40, 11, 24], vel: 0.5, opacidad: 0.5, semilla: 84 });
}
// ---------- hero: los peces que saltan en los charcos ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.3 });
const peces = [];
{
  // charcos brillantes tras la lluvia
  for (const [cx, cz, cr] of [[-3.5, 1.5, 3.4], [3.8, 0.5, 2.8], [0, 3.6, 2.4], [-0.5, -2.6, 3.0]]) {
    const ch = cil(hero, cr, cr, 0.12, 0x5aa8d8, cx, 0.06, cz, 22); ch.scale.z = 0.7;
  }
  // pez simpático: cuerpo plateado, cola, aleta y ojo grande
  const mkPez = (x, z, color, fase) => {
    const g = new THREE.Group(); g.position.set(x, 0.4, z); hero.add(g);
    const cuerpo = bola(g, 0.85, color, 0, 0, 0); cuerpo.scale.set(1.5, 0.85, 0.6);
    const cola = cil(g, 0.02, 0.62, 1.0, color, -1.55, 0, 0, 4); cola.rotation.z = Math.PI / 2; cola.rotation.y = Math.PI / 4;
    cil(g, 0.02, 0.4, 0.7, color, 0.1, 0.75, 0, 4).rotation.x = 0.4;
    bola(g, 0.17, 0xffffff, 0.75, 0.25, 0.42); bola(g, 0.09, 0x22242a, 0.82, 0.25, 0.55);
    g.userData.fase = fase; peces.push(g); return g;
  };
  mkPez(-3.5, 1.5, 0xc8d4dc, 0.0);
  mkPez(3.8, 0.5, 0xf2a03d, 1.4);
  mkPez(0, 3.6, 0x7ad0f2, 2.6);
  mkPez(-0.5, -2.6, 0xf28ab2, 3.8);
  mkPez(1.8, 2.2, 0xa8e07a, 5.0);
}
// ---------- elementos por beat: uno distinto que ilustra cada frase ----------
const beatGrupos = [];
{
  const pezMini = (g, color) => { const b = bola(g, 0.6, color, 0, 1.0, 0); b.scale.set(1.5, 0.85, 0.6); const c = cil(g, 0.02, 0.45, 0.75, color, -1.1, 1.0, 0, 4); c.rotation.z = Math.PI / 2; };
  const defs = [
    g => { const n = FND.prop('nube', {}); n.position.set(0, 2.8, 0); g.add(n); pezMini(g, 0xc8d4dc); },
    g => { const c = FND.prop('cartel', { texto: 'YORO', semilla: 2 }); g.add(c); },
    g => { const ch = cil(g, 1.5, 1.5, 0.12, 0x5aa8d8, 0, 0.08, 0, 20); pezMini(g, 0xf2a03d); },
    g => { caja(g, 2.6, 1.6, 2.0, 0xf2a03d, 0, 0.8, 0); caja(g, 2.9, 0.5, 2.3, 0x9a4a34, 0, 1.85, 0); pezMini(g, 0x7ad0f2); },
    g => { const emb = cil(g, 0.3, 1.3, 2.6, 0x8fb8c8, 0, 2.2, 0, 14); emb.rotation.z = 0.5; pezMini(g, 0xc8d4dc); },
    g => { const t = FND.prop('tronco', {}); g.add(t); pezMini(g, 0xa8e07a); },
    g => { const cu = FND.prop('cubo', {}); cu.position.set(-0.9, 0, 0); g.add(cu); const b = FND.prop('banderines', {}); b.position.set(0.6, 0, 0); g.add(b); },
    g => { pezMini(g, 0xf28ab2); const cu = FND.prop('cubo', {}); cu.position.set(1.2, 0, 0.3); g.add(cu); }
  ];
  for (let i = 0; i < 8; i++) {
    const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 0, -25 - (i % 2) * 3); scene.add(g);
    defs[i](g);
    FND.sombra(g, { x: 0, z: 0, r: 1.3, op: 0.3 });
    beatGrupos.push(g);
  }
}
// personaje chibi cabeza grande: niño con impermeable amarillo y cubo
const CFG_P = { piel: '#a86a3e', iris: '#241a12', pelo: '#1d1410', estiloPelo: 'corto', ropa: '#f2c53d', acento: '#d2483d', camisa: '#3d7bd9' };
const CARAS_P = ['sorpresa', 'feliz', 'sorpresa', 'sorpresa', 'normal', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.8, 0, -9);
FND.sombra(scene, { x: -5.8, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 16], p1: [14, 11, 10], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [7, 5.5, 1], p1: [5.5, 4.8, -2], l0: [-5.8, 2.6, -9], l1: [-5.8, 2.6, -9] },
  { p0: [9, 6, -3], p1: [7, 5.2, -6], l0: [0, 2, -16], l1: [0, 2, -16] },
  { p0: [-10, 8, 2], p1: [-8, 7, -1], l0: [0, 3, -17], l1: [0, 3, -17] },
  { p0: [6, 9, -6], p1: [5, 8, -9], l0: [0, 3, -16], l1: [0, 3, -16] },
  { p0: [-7, 5, -4], p1: [-5.5, 4.4, -7], l0: [1, 2, -16], l1: [1, 2, -16] },
  { p0: [15, 12, 12], p1: [12, 10, 7], l0: [0, 4, -15], l1: [0, 4, -15] },
  { p0: [14, 11, 10], p1: [18, 13, 16], l0: [0, 4, -16], l1: [0, 4, -16] },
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
  pers.position.y = PIE + Math.abs(Math.sin(t * 3.2)) * 0.09;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });
  // los peces saltan en arcos alegres sobre los charcos, cada uno a su ritmo
  peces.forEach((p, i) => {
    const f = p.userData.fase;
    const salto = Math.abs(Math.sin(t * 2.1 + f));
    p.position.y = 0.4 + salto * 1.7;
    p.rotation.z = Math.sin(t * 2.1 + f) * 0.45;
    p.rotation.y = Math.sin(t * 0.9 + f) * 0.4;
  });
  hero.position.y = Math.sin(t * 1.2) * 0.03;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
