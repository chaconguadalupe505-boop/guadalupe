// ================= RÉCORDS Y EXTREMOS · VEINTICUATRO MINUTOS SIN RESPIRAR =================
// Una piscina tranquila y luminosa: un buzo hero flota boca abajo, inmóvil, junto a un cronómetro gigante, mientras una niña mira asombrada desde el borde.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8eef5, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf8ff, 0x3a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6fb2e0', medio: '#c4e8f5', abajo: '#eafaf0', nubes: 6, semilla: 61 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x9cc8a8, ancho: 360, alto: 46, y: 12, z: -125, semilla: 62 });
  FND.suelo(scene, { color: 0xd8e2e2, radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 63 });
  const p1 = FND.prop('cartel', { texto: 'RÉCORD', semilla: 4 }); p1.position.set(-14, 0, -23); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('banderines', {}); p2.position.set(0, 0, -29); entorno.add(p2);
  const p3 = FND.prop('silla', {}); p3.position.set(15, 0, -12); p3.rotation.y = -0.4; entorno.add(p3);
  const p4 = FND.prop('mesa', {}); p4.position.set(-16, 0, -13); entorno.add(p4);
  const p5 = FND.prop('planta', {}); p5.position.set(-18, 0, -6); entorno.add(p5);
  const p6 = FND.prop('planta', {}); p6.position.set(18, 0, -6); entorno.add(p6);
  const p7 = FND.prop('farol', { h: 4.6 }); p7.position.set(17, 0, -20); entorno.add(p7);
  FND.particulas(scene, { n: 34, color: 0xbfeaff, size: 0.45, centro: [0, 6, -14], dims: [38, 12, 24], vel: 0.25, opacidad: 0.5, semilla: 64 });
}
// ---------- prop del tema: piscina con el buzo hero y el cronómetro gigante ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 9, op: 0.3 });
// vaso de la piscina y agua
caja(hero, 15, 1.1, 10, 0xf2f2f2, 0, 0.55, 0);
const agua = caja(hero, 13.6, 0.35, 8.6, 0x3d9bd9, 0, 1.2, 0); agua.material = TOON(0x3d9bd9, { transparent: true, opacity: 0.82 });
// líneas del fondo de la piscina
for (let i = -1; i <= 1; i++) caja(hero, 0.4, 0.06, 8.2, 0x2c6ea8, i * 4, 1.13, 0);
// buzo flotando boca abajo, inmóvil
const buzo = new THREE.Group(); buzo.position.set(-1.5, 1.55, 0); hero.add(buzo);
const cuerpoB = cil(buzo, 0.55, 0.65, 3.4, 0x2e2a3a, 0, 0, 0, 12); cuerpoB.rotation.z = Math.PI / 2;
bola(buzo, 0.62, 0xe8a878, -2.1, -0.15, 0);
cil(buzo, 0.64, 0.64, 0.5, 0xd2483d, -2.1, 0.1, 0, 12).rotation.z = Math.PI / 2;
const br1 = cil(buzo, 0.16, 0.2, 1.9, 0x2e2a3a, -1.2, -0.5, 0.9, 8); br1.rotation.x = 0.7;
const br2 = cil(buzo, 0.16, 0.2, 1.9, 0x2e2a3a, -1.2, -0.5, -0.9, 8); br2.rotation.x = -0.7;
const pi1 = cil(buzo, 0.18, 0.22, 2, 0x2e2a3a, 2.3, -0.2, 0.45, 8); pi1.rotation.z = Math.PI / 2 - 0.25;
const pi2 = cil(buzo, 0.18, 0.22, 2, 0x2e2a3a, 2.3, -0.2, -0.45, 8); pi2.rotation.z = Math.PI / 2 + 0.25;
caja(buzo, 0.9, 0.12, 0.35, 0xffd83d, 3.4, -0.35, 0.6);
caja(buzo, 0.9, 0.12, 0.35, 0xffd83d, 3.4, -0.35, -0.6);
// cronómetro gigante junto a la piscina
const crono = new THREE.Group(); crono.position.set(7.6, 0, -1.5); hero.add(crono);
cil(crono, 0.4, 0.55, 2.2, 0x8a8a94, 0, 1.1, 0, 10);
const esfera = cil(crono, 2.3, 2.3, 0.4, 0xf7f1de, 0, 4.6, 0, 28); esfera.rotation.x = Math.PI / 2 - 0.25;
cil(crono, 2.5, 2.5, 0.3, 0xd2483d, 0, 4.55, -0.06, 28).rotation.x = Math.PI / 2 - 0.25;
const agujaCrono = new THREE.Group(); agujaCrono.position.set(7.6, 4.6, -1.05); hero.add(agujaCrono);
caja(agujaCrono, 0.16, 1.9, 0.08, 0xd2483d, 0, 0.9, 0);
bola(agujaCrono, 0.3, 0x2e2a26, 0, 0, 0);
hero.userData.buzo = buzo; hero.userData.aguja = agujaCrono;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: la superficie del agua en calma total con anillos suaves
{ const g = grupoBeat(-12, -14);
  caja(g, 6.4, 0.5, 5, 0x3d9bd9, 0, 0.6, 0);
  [1.8, 1.2, 0.65].forEach((r, i) => { const a = cil(g, r, r, 0.1, 0xbfeaff, 0, 0.95 + i * 0.06, 0, 24); a.scale.z = 0.7; });
  bola(g, 0.4, 0xffffff, -2.4, 1.1, 1.6); }
// 1: silueta del buzo inmóvil vista de lado con flotador de juez
{ const g = grupoBeat(12, -15);
  const c = cil(g, 0.45, 0.55, 3, 0x2e2a3a, 0, 1.3, 0, 12); c.rotation.z = Math.PI / 2;
  bola(g, 0.5, 0xe8a878, -1.9, 1.2, 0);
  caja(g, 5.6, 0.35, 3.6, 0x57b8d9, 0, 0.4, 0);
  bola(g, 0.35, 0xd2483d, 2.4, 1, 1.4); }
// 2: tanque de oxígeno puro listo en el borde
{ const g = grupoBeat(-12, -24);
  const t1 = cil(g, 0.75, 0.75, 3.4, 0x57b84a, -1, 1.7, 0, 16);
  cil(g, 0.3, 0.3, 0.7, 0xc0c0c8, -1, 3.7, 0, 10);
  const t2 = cil(g, 0.75, 0.75, 3.4, 0x3d9bd9, 1.2, 1.7, 0, 16);
  cil(g, 0.3, 0.3, 0.7, 0xc0c0c8, 1.2, 3.7, 0, 10);
  caja(g, 4.4, 0.4, 2, 0x8a8a94, 0, 0.2, 0); }
// 3: corazón gigante que late despacio
let corazon = null;
{ const g = grupoBeat(12, -25);
  corazon = new THREE.Group(); corazon.position.set(0, 2.6, 0); g.add(corazon);
  const c1 = bola(corazon, 1.05, 0xd2483d, -0.6, 0.3, 0);
  const c2 = bola(corazon, 1.05, 0xd2483d, 0.6, 0.3, 0);
  const punta = caja(corazon, 1.7, 1.7, 1.5, 0xd2483d, 0, -0.7, 0); punta.rotation.z = Math.PI / 4;
  cil(g, 0.3, 0.4, 1.6, 0x8a6a44, 0, 0.8, 0, 8); }
// 4: mesa de jueces con cartel y silbato
{ const g = grupoBeat(-11, -6);
  const m = FND.prop('mesa', {}); m.position.set(0, 0, 0); g.add(m);
  const c = FND.prop('cartel', { texto: 'JUECES', semilla: 11 }); c.position.set(0, 0, -2.2); g.add(c);
  const s = FND.prop('silla', {}); s.position.set(-2.2, 0, 0.6); g.add(s);
  bola(g, 0.35, 0xffd83d, 1.8, 1.3, 0.4); }
// 5: medalla de la calma: sol suave y anillos de respiración
{ const g = grupoBeat(11, -6);
  bola(g, 1.3, 0xffd83d, 0, 3.4, 0);
  [2, 1.5, 1].forEach((r, i) => { const a = cil(g, r, r, 0.09, 0x57b8d9, 0, 0.7 + i * 0.35, 0, 24); });
  caja(g, 4.6, 0.35, 3.4, 0xd8e2e2, 0, 0.3, 0); }
// 6: señal de peligro: nunca intentarlo en casa
{ const g = grupoBeat(0, -27);
  const c = FND.prop('cartel', { texto: '¡PELIGRO!', semilla: 14 }); c.position.set(0, 0, 0); c.scale.setScalar(1.3); g.add(c);
  const s1 = caja(g, 0.35, 1.6, 0.12, 0xd2483d, -3, 2.2, 0.8); s1.rotation.z = 0.6;
  const s2 = caja(g, 0.35, 1.6, 0.12, 0xd2483d, -3, 2.2, 0.8); s2.rotation.z = -0.6; }
// 7: la marca final: corona de laurel junto al cronómetro
{ const g = grupoBeat(0, -31);
  for (let i = 0; i < 9; i++) { const a = (i / 8) * Math.PI; const h = bola(g, 0.42, 0x57b84a, Math.cos(a) * 2.2, 1 + Math.sin(a) * 2.2, 0); h.scale.y = 1.5; h.rotation.z = -a + Math.PI / 2; }
  bola(g, 0.7, 0xffd83d, 0, 1.1, 0);
  const l = FND.prop('luna', {}); l.position.set(6, 8, 0); g.add(l); }
// personaje chibi cabeza grande: niña con moño mirando desde el borde
const CFG_P = { piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'mono', ropa: '#e2483d', vestido: '#57b8d9', acento: '#ffd83d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'sorpresa', 'normal', 'preocupada', 'normal', 'feliz', 'preocupada', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -8.6, 0, -10.5);
FND.sombra(scene, { x: -8.6, z: -10.5, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 3, 4, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 15], p1: [12, 9, 10], l0: [0, 3, -17], l1: [0, 3, -17] },
  { p0: [4, 4, 1], p1: [3, 3.6, -2], l0: [11, 2, -14], l1: [11, 2, -14] },
  { p0: [-7, 5, 0], p1: [-5.5, 4.4, -3], l0: [-11, 3, -23], l1: [-11, 3, -23] },
  { p0: [7, 6, 2], p1: [5.5, 5.2, -1], l0: [11, 3, -24], l1: [11, 3, -24] },
  { p0: [-4, 4.2, -1], p1: [-3, 3.8, -3], l0: [-10, 2, -7], l1: [-10, 2, -7] },
  { p0: [6, 5, 1], p1: [4.5, 4.4, -2], l0: [10, 2.5, -7], l1: [10, 2.5, -7] },
  { p0: [11, 8, 6], p1: [9, 7, 3], l0: [0, 3, -26], l1: [0, 3, -26] },
  { p0: [12, 9, 10], p1: [16, 11, 15], l0: [0, 3, -17], l1: [0, 3, -17] },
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
  // el buzo apenas se mueve: flotación quieta, solo un vaivén mínimo
  hero.userData.buzo.position.y = 1.55 + Math.sin(t * 0.55) * 0.05;
  hero.userData.buzo.rotation.z = Math.sin(t * 0.4) * 0.015;
  // la aguja del cronómetro avanza lenta durante todo el video
  hero.userData.aguja.rotation.z = -t / DUR * Math.PI * 1.6;
  // el corazón del beat tres late despacio
  if (corazon && b === 3) { const s = 1 + Math.max(0, Math.sin(t * 1.6)) * 0.1; corazon.scale.setScalar(s); }
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
