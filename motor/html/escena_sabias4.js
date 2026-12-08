// ================= ¿SABÍAS QUE? 60 · LA MIEL DE TRES MIL AÑOS =================
// Una tumba egipcia amable y luminosa, sin terror: una vasija dorada hero llena de miel brilla sobre su pedestal entre pirámides, abejas y panales; una niña exploradora con sombrero prueba una gota.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf5e8cc, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff6e0, 0x6a5a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffe9b0, 1.5); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7fb8e0', medio: '#d8ecf5', abajo: '#ffe9b8', nubes: 6, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xd9b878, ancho: 360, alto: 52, y: 14, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xe0c088, radio: 76, x: 0, z: -25, y: -0.02, rep: 6, semilla: 83 });
  const p1 = FND.prop('cartel', { texto: 'EGIPTO', semilla: 5 }); p1.position.set(-14, 0, -23); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.2, semilla: 8 }); p2.position.set(16, 0, -12); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 0.8, semilla: 13 }); p3.position.set(-17, 0, -10); entorno.add(p3);
  const p4 = FND.prop('planta', {}); p4.position.set(-18, 0, -5); entorno.add(p4);
  const p5 = FND.prop('planta', {}); p5.position.set(18, 0, -5); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.8 }); p6.position.set(14, 0, -21); entorno.add(p6);
  const p7 = FND.prop('banderines', {}); p7.position.set(0, 0, -29); entorno.add(p7);
  FND.particulas(scene, { n: 38, color: 0xffe98a, size: 0.45, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.3, opacidad: 0.55, semilla: 84 });
}
// ---------- prop del tema: la vasija dorada hero ----------
const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
// pedestal de piedra con escalones
caja(hero, 7.5, 0.6, 7.5, 0xc9a878, 0, 0.3, 0);
caja(hero, 5.8, 0.6, 5.8, 0xd8bc8e, 0, 0.9, 0);
caja(hero, 4.2, 0.6, 4.2, 0xc9a878, 0, 1.5, 0);
// cuerpo de la vasija: panza redonda, cuello y boca
const panza = bola(hero, 2.5, 0xe8a825, 0, 4.1, 0); panza.scale.y = 1.05;
cil(hero, 1.15, 1.7, 1.3, 0xd8941a, 0, 6.4, 0, 16);
cil(hero, 1.45, 1.45, 0.35, 0xf2c53d, 0, 7.15, 0, 16);
// la miel brillante asomando por la boca
const mielTop = bola(hero, 1.25, 0xffc93d, 0, 7.3, 0); mielTop.scale.y = 0.45;
// asas laterales y adornos
[-1, 1].forEach(lado => {
  const asa = cil(hero, 0.18, 0.18, 1.8, 0xb57a10, lado * 2.6, 4.8, 0, 8); asa.rotation.z = lado * 0.5;
  bola(hero, 0.35, 0x3d9bd9, lado * 1.9, 3.4, 1.9);
});
bola(hero, 0.4, 0xd2483d, 0, 4.6, 2.45);
// antorchas amables a los lados del pedestal
[-4.6, 4.6].forEach(x => {
  cil(hero, 0.14, 0.2, 2.6, 0x6e4525, x, 1.3, 2.6, 8);
  bola(hero, 0.45, 0xff8c42, x, 2.95, 2.6);
  bola(hero, 0.28, 0xffd83d, x, 3.15, 2.6);
});
hero.userData.miel = mielTop; hero.userData.panza = panza;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 2.2, op: 0.3 }); beatGrupos.push(g); return g; }
// 0: la vasija sellada recién descubierta entre columnas
{ const g = grupoBeat(-12, -14);
  caja(g, 0.8, 4.4, 0.8, 0xd8bc8e, -2.6, 2.2, 0); caja(g, 0.8, 4.4, 0.8, 0xd8bc8e, 2.6, 2.2, 0);
  caja(g, 6.4, 0.7, 1.2, 0xc9a878, 0, 4.7, 0);
  const v = bola(g, 1.15, 0xe8a825, 0, 1.5, 0); v.scale.y = 1.05;
  cil(g, 1.25, 1.25, 0.3, 0x8a6a44, 0, 2.85, 0, 14); }
// 1: las pirámides de cuando esa miel era nueva
{ const g = grupoBeat(11, -16);
  const pir = cil(g, 0.15, 3.6, 4.6, 0xd9b878, -1.2, 2.3, 0, 4); pir.rotation.y = Math.PI / 4;
  const pir2 = cil(g, 0.12, 2.4, 3, 0xc9a878, 3, 1.5, -1, 4); pir2.rotation.y = Math.PI / 4;
  bola(g, 0.9, 0xffd83d, 4.5, 5.4, -1); }
// 2: la gota de miel junto a una gotita de agua diminuta: casi no tiene agua
{ const g = grupoBeat(-12, -24);
  const gota = bola(g, 1.5, 0xffc93d, -1.2, 1.7, 0); gota.scale.y = 1.3;
  const gotita = bola(g, 0.32, 0x57b8e8, 2.2, 0.45, 0.6); gotita.scale.y = 1.3;
  const s1 = caja(g, 0.3, 1.3, 0.1, 0xd2483d, 2.2, 1.7, 0.6); s1.rotation.z = 0.6;
  const s2 = caja(g, 0.3, 1.3, 0.1, 0xd2483d, 2.2, 1.7, 0.6); s2.rotation.z = -0.6; }
// 3: el escudo invisible: anillo protector alrededor de un frasco
{ const g = grupoBeat(12, -25);
  cil(g, 0.95, 1.1, 2.2, 0xffc93d, 0, 1.4, 0, 14);
  cil(g, 1.05, 1.05, 0.35, 0x8a6a44, 0, 2.65, 0, 14);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bola(g, 0.3, 0x57b84a, Math.cos(a) * 2.3, 1.4, Math.sin(a) * 2.3); }
  bola(g, 0.35, 0xd2483d, -3.4, 0.6, 1.5); bola(g, 0.3, 0xd2483d, 3.6, 0.5, -1); }
// 4: el limón ácido que representa el ambiente que ahuyenta microbios
{ const g = grupoBeat(-11, -6);
  const lim = bola(g, 1.25, 0xf2e53d, -1.2, 1.3, 0); lim.scale.set(1.25, 0.95, 0.95);
  bola(g, 0.3, 0xd8cf6a, -2.75, 1.3, 0);
  const mitad = cil(g, 0.85, 0.85, 0.4, 0xf7f1a8, 1.6, 1, 0.4, 16); mitad.rotation.x = Math.PI / 2 - 0.4;
  const h = FND.prop('planta', {}); h.position.set(2.8, 0, -0.8); g.add(h); }
// 5: las abejas y su panal con el conservante natural
const abejas = new THREE.Group();
{ const g = grupoBeat(11, -6);
  for (let f = 0; f < 3; f++) for (let cix = 0; cix < 3; cix++)
    caja(g, 0.95, 0.95, 0.7, (f + cix) % 2 ? 0xf2b53d : 0xffc93d, -3 + cix * 1, 0.6 + f * 1, 0, Math.PI / 4);
  cil(g, 0.25, 0.35, 1.6, 0x8a6a44, -2, 3.6, 0, 8);
  abejas.position.set(1.8, 3.4, 0.6); g.add(abejas);
  for (let i = 0; i < 3; i++) {
    const ab = new THREE.Group(); ab.position.set(Math.cos(i * 2.1) * 1.6, Math.sin(i * 2.4) * 0.5, Math.sin(i * 2.1) * 1.2); abejas.add(ab);
    const cuerpo = bola(ab, 0.42, 0xffd83d, 0, 0, 0); cuerpo.scale.z = 1.3;
    caja(ab, 0.5, 0.55, 0.14, 0x2e2a26, 0, 0, 0.1);
    const ala = caja(ab, 0.55, 0.06, 0.4, 0xeaf6ff, 0, 0.45, 0); ala.rotation.z = 0.4;
  } }
// 6: el frasco moderno bien cerrado y seco
{ const g = grupoBeat(0, -27);
  const frasco = cil(g, 1.15, 1.3, 2.8, 0xffc93d, 0, 1.7, 0, 16);
  cil(g, 1.35, 1.35, 0.5, 0xd2483d, 0, 3.35, 0, 16);
  caja(g, 4.6, 0.35, 3.2, 0xc9a878, 0, 0.18, 0);
  bola(g, 0.4, 0x57b8e8, -3.2, 0.4, 1.4); }
// 7: la cuchara con la gota viajera y la luna
{ const g = grupoBeat(0, -31);
  const cuch = cil(g, 0.09, 0.09, 4.6, 0xc0c0c8, -1.4, 2.2, 0, 8); cuch.rotation.z = 0.9;
  bola(g, 0.75, 0xc0c0c8, 0.9, 3.6, 0);
  const gota = bola(g, 0.55, 0xffc93d, 0.9, 3.75, 0); gota.scale.y = 1.2;
  const l = FND.prop('luna', {}); l.position.set(5.5, 8.5, 0); g.add(l);
  bola(g, 0.35, 0xfff2b0, -4, 6.5, -1); bola(g, 0.28, 0xfff2b0, -2, 8, -1); }
// personaje chibi cabeza grande: niña exploradora con sombrero
const CFG_P = { piel: '#f6c89f', iris: '#6e4525', pelo: '#c96a2c', estiloPelo: 'largo', ropa: '#b5502f', vestido: '#f2c53d', acento: '#3f7a3a', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.6, 0, -10);
FND.sombra(scene, { x: 6.6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 12, 16], p1: [12, 10, 10], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [5, 5, 1], p1: [3.5, 4.4, -2], l0: [10, 3, -15], l1: [10, 3, -15] },
  { p0: [-6, 5, 0], p1: [-4.5, 4.4, -3], l0: [-11, 2, -23], l1: [-11, 2, -23] },
  { p0: [7, 6, 2], p1: [5.5, 5.2, -1], l0: [11, 2.5, -24], l1: [11, 2.5, -24] },
  { p0: [-4, 4.5, -1], p1: [-3, 4, -3], l0: [-10, 2, -7], l1: [-10, 2, -7] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [10, 3, -7], l1: [10, 3, -7] },
  { p0: [11, 8, 6], p1: [9, 7, 3], l0: [0, 3, -26], l1: [0, 3, -26] },
  { p0: [12, 10, 10], p1: [16, 12, 16], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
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
  // la vasija hero respira con un brillo suave y la miel asoma y se hunde
  hero.userData.panza.scale.y = 1.05 + Math.sin(t * 1.2) * 0.02;
  hero.userData.miel.position.y = 7.3 + Math.sin(t * 1.2) * 0.08;
  hero.rotation.y = Math.sin(t * 0.25) * 0.05;
  // las abejas del beat cinco orbitan alrededor de su panal
  if (b === 5) { abejas.rotation.y = t * 1.4; abejas.position.y = 3.4 + Math.sin(t * 2.2) * 0.25; }
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
