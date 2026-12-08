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
FND.cielo(scene, { arriba: '#7fb8e0', medio: '#d8ecf5', abajo: '#ffe9b8', nubes: 15, semilla: 81 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xd9b878, ancho: 380, alto: 70, y: 19, z: -125, semilla: 82 });
  FND.suelo(scene, { color: 0xe0c088, manchas: ['#d9b878', '#e8cc96', '#c9a25e'], radio: 76, x: 0, z: -25, y: -0.02, rep: 10, semilla: 83 });
  FND.marcoFrente(scene, { tema: 'ramas', color: '#8a6a3a', x: 0, y: 9, z: 7, ancho: 34, alto: 30, semilla: 84 });
  const p1 = FND.prop('cartel', { texto: 'EGIPTO', semilla: 5 }); p1.position.set(-14, 0, -23); p1.rotation.y = 0.3; entorno.add(p1);
  const p2 = FND.prop('roca', { r: 1.2, semilla: 8 }); p2.position.set(16, 0, -12); entorno.add(p2);
  const p3 = FND.prop('roca', { r: 0.8, semilla: 13 }); p3.position.set(-17, 0, -10); entorno.add(p3);
  const p4 = FND.prop('planta', {}); p4.position.set(-18, 0, -5); entorno.add(p4);
  const p5 = FND.prop('planta', {}); p5.position.set(18, 0, -5); entorno.add(p5);
  const p6 = FND.prop('farol', { h: 4.8 }); p6.position.set(14, 0, -21); entorno.add(p6);
  const p7 = FND.prop('banderines', {}); p7.position.set(0, 0, -29); entorno.add(p7);
  // pirámides grandes al fondo y palmeras del desierto: rompen el cielo
  const pirG1 = cil(entorno, 0.2, 9, 13, 0xd9b878, -32, 6.5, -48, 4); pirG1.rotation.y = Math.PI / 4;
  const pirG2 = cil(entorno, 0.18, 6.5, 9.5, 0xc9a878, 30, 4.75, -50, 4); pirG2.rotation.y = Math.PI / 4;
  const pal1 = FND.prop('arbol', { h: 9, hojas: ['#c9a227', '#d9b878', '#b58a3a'], tronco: 0x8a6a44, semilla: 31 }); pal1.position.set(-28, 0, -24); entorno.add(pal1);
  const pal2 = FND.prop('arbol', { h: 8, hojas: ['#c9a227', '#d9b878', '#b58a3a'], tronco: 0x8a6a44, semilla: 32 }); pal2.position.set(28, 0, -22); entorno.add(pal2);
  const pal3 = FND.prop('arbol', { h: 8.5, hojas: ['#c9a227', '#d9b878', '#b58a3a'], tronco: 0x8a6a44, semilla: 33 }); pal3.position.set(-4, 0, -40); entorno.add(pal3);
  const r3 = FND.prop('roca', { r: 1.5, semilla: 34 }); r3.position.set(-24, 0, -16); entorno.add(r3);
  const r4 = FND.prop('roca', { r: 1.0, semilla: 35 }); r4.position.set(22, 0, -18); entorno.add(r4);
  const r5 = FND.prop('roca', { r: 0.9, semilla: 36 }); r5.position.set(-8, 0, -4); entorno.add(r5);
  const pl3 = FND.prop('planta', {}); pl3.position.set(-10, 0, -18); entorno.add(pl3);
  const pl4 = FND.prop('planta', {}); pl4.position.set(10, 0, -18); entorno.add(pl4);
  const far2 = FND.prop('farol', { h: 4.8 }); far2.position.set(-14, 0, -21); entorno.add(far2);
  const bd2 = FND.prop('banderines', {}); bd2.position.set(21, 0, -27); bd2.rotation.y = -0.5; entorno.add(bd2);
  const bd3 = FND.prop('banderines', {}); bd3.position.set(-21, 0, -27); bd3.rotation.y = 0.5; entorno.add(bd3);
  FND.particulas(scene, { n: 85, color: 0xffe98a, size: 0.45, centro: [0, 8, -14], dims: [44, 18, 28], vel: 0.3, opacidad: 0.6, semilla: 84 });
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
  const pir = cil(g, 0.18, 4.4, 5.6, 0xd9b878, -1.2, 2.8, 0, 4); pir.rotation.y = Math.PI / 4;
  const pir2 = cil(g, 0.14, 3.0, 3.8, 0xc9a878, 3.4, 1.9, -1, 4); pir2.rotation.y = Math.PI / 4;
  const pir3 = cil(g, 0.12, 2.2, 2.8, 0xe8cc96, -4.6, 1.4, -1.5, 4); pir3.rotation.y = Math.PI / 4;
  bola(g, 1.1, 0xffd83d, 4.8, 6.4, -1);
  const pal = FND.prop('planta', {}); pal.position.set(5.6, 0, 1.2); g.add(pal); }
// 2: la gota de miel junto a una gotita de agua diminuta: casi no tiene agua
{ const g = grupoBeat(-12, -24);
  // panel de panal detrás: la miel casi no tiene agua
  for (let f = 0; f < 2; f++) for (let cix = 0; cix < 3; cix++)
    caja(g, 1.05, 1.05, 0.7, (f + cix) % 2 ? 0xf2b53d : 0xffc93d, -4.4 + cix * 1.1, 1.2 + f * 1.1, -1.2, Math.PI / 4);
  const gota = bola(g, 1.9, 0xffc93d, -0.8, 2.1, 0); gota.scale.y = 1.3;
  const gota2 = bola(g, 0.9, 0xffb52d, 2.4, 1.2, 0.4); gota2.scale.y = 1.3;
  const gotita = bola(g, 0.38, 0x57b8e8, 3.4, 0.5, 0.8); gotita.scale.y = 1.3;
  const s1 = caja(g, 0.34, 1.5, 0.1, 0xd2483d, 3.4, 1.9, 0.8); s1.rotation.z = 0.6;
  const s2 = caja(g, 0.34, 1.5, 0.1, 0xd2483d, 3.4, 1.9, 0.8); s2.rotation.z = -0.6;
  // cuchara de madera con miel y frasco pequeño
  const cuch = cil(g, 0.09, 0.09, 3.4, 0x8a6a44, -3.6, 1.0, 1.2, 8); cuch.rotation.z = 1.1;
  bola(g, 0.6, 0x8a6a44, -2.1, 2.2, 1.2);
  bola(g, 0.45, 0xffc93d, -2.1, 2.3, 1.2); }
// 3: el escudo invisible: anillo protector alrededor de un frasco
{ const g = grupoBeat(12, -25);
  cil(g, 1.15, 1.3, 2.6, 0xffc93d, 0, 1.6, 0, 14);
  cil(g, 1.25, 1.25, 0.4, 0x8a6a44, 0, 3.1, 0, 14);
  for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2; bola(g, 0.38, 0x57b84a, Math.cos(a) * 2.7, 1.6, Math.sin(a) * 2.7); }
  for (let i = 0; i < 8; i++) { const a = (i + 0.5) / 8 * Math.PI * 2; bola(g, 0.24, 0x57b8e8, Math.cos(a) * 3.4, 1.6, Math.sin(a) * 3.4); }
  bola(g, 0.4, 0xd2483d, -4.0, 0.7, 1.6); bola(g, 0.35, 0xd2483d, 4.2, 0.6, -1.2);
  const h = FND.prop('planta', {}); h.position.set(-4.4, 0, -1.6); g.add(h);
  // palmera y nube alta en este encuadre: rompen el tercio superior del cielo
  const pal = FND.prop('arbol', { h: 9, hojas: ['#c9a227', '#d9b878', '#b58a3a'], tronco: 0x8a6a44, semilla: 43 }); pal.position.set(6.5, 0, -4); g.add(pal);
  const nb = FND.prop('nube', { t: 3.6, x: 0 }); nb.position.set(0, 10.5, -7); g.add(nb); }
// 4: el limón ácido que representa el ambiente que ahuyenta microbios
{ const g = grupoBeat(-11, -6);
  const lim = bola(g, 1.6, 0xf2e53d, -1.4, 1.6, 0); lim.scale.set(1.25, 0.95, 0.95);
  bola(g, 0.38, 0xd8cf6a, -3.5, 1.6, 0);
  const lim2 = bola(g, 1.15, 0xf2e53d, 1.8, 1.2, 1.4); lim2.scale.set(1.25, 0.95, 0.95);
  const mitad = cil(g, 1.0, 1.0, 0.45, 0xf7f1a8, 2.2, 1.15, 0.6, 16); mitad.rotation.x = Math.PI / 2 - 0.4;
  const mitad2 = cil(g, 0.8, 0.8, 0.4, 0xf7f1a8, -0.2, 0.5, 1.9, 16); mitad2.rotation.x = Math.PI / 2 - 0.9;
  // cesta con limones y rodajas
  caja(g, 2.6, 1.1, 1.8, 0xa06a38, 4.2, 0.55, -1.2, 0.3);
  bola(g, 0.55, 0xf2e53d, 3.9, 1.35, -1.2); bola(g, 0.5, 0xe8d83d, 4.5, 1.3, -1.0);
  const h = FND.prop('planta', {}); h.position.set(3.4, 0, -1.4); g.add(h);
  const h2 = FND.prop('planta', {}); h2.position.set(-4.6, 0, 1.2); g.add(h2); }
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
  const frasco = cil(g, 1.4, 1.55, 3.2, 0xffc93d, 0, 1.9, 0, 16);
  cil(g, 1.6, 1.6, 0.55, 0xd2483d, 0, 3.75, 0, 16);
  caja(g, 5.2, 0.4, 3.6, 0xc9a878, 0, 0.2, 0);
  const frasco2 = cil(g, 0.9, 1.0, 2.0, 0xffb52d, -3.2, 1.2, 0.8, 14);
  cil(g, 1.0, 1.0, 0.4, 0x3d7bd9, -3.2, 2.4, 0.8, 14);
  bola(g, 0.45, 0x57b8e8, 3.6, 0.45, 1.6); bola(g, 0.35, 0xff8c42, -4.4, 0.4, -1.2); }
// 7: la cuchara con la gota viajera y la luna
{ const g = grupoBeat(0, -31);
  const cuch = cil(g, 0.09, 0.09, 4.6, 0xc0c0c8, -1.4, 2.2, 0, 8); cuch.rotation.z = 0.9;
  bola(g, 0.75, 0xc0c0c8, 0.9, 3.6, 0);
  const gota = bola(g, 0.55, 0xffc93d, 0.9, 3.75, 0); gota.scale.y = 1.2;
  const l = FND.prop('luna', {}); l.position.set(5.5, 8.5, 0); g.add(l);
  bola(g, 0.35, 0xfff2b0, -4, 6.5, -1); bola(g, 0.28, 0xfff2b0, -2, 8, -1); }
// personaje chibi cabeza grande: niña exploradora en Egipto, con sombrero de ala ancha color paja y su cámara para documentar el hallazgo
const CFG_P = { piel: '#f6c89f', iris: '#6e4525', pelo: '#c96a2c', estiloPelo: 'sombreroAncho', sombrero: '#d9b878', ropa: '#b5502f', vestido: '#b5502f', acento: '#3f7a3a', camisa: '#f7f1de', prop: 'camara', brazos: 'camara' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'normal', 'feliz', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.6, 0, -10);
FND.sombra(scene, { x: 6.6, z: -10, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [13, 9.5, 12], p1: [10, 8, 9], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
  { p0: [7, 4, -3], p1: [6, 3.8, -5], l0: [10, 3, -15], l1: [10, 3, -15] },
  { p0: [-8.5, 4, -10], p1: [-7.5, 3.8, -13], l0: [-11, 2, -23], l1: [-11, 2, -23] },
  { p0: [9, 4.5, -11], p1: [8, 4, -14], l0: [11, 2.5, -24], l1: [11, 2.5, -24] },
  { p0: [-6, 3.8, -2], p1: [-5, 3.5, -3.5], l0: [-10, 2, -7], l1: [-10, 2, -7] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [10, 3, -7], l1: [10, 3, -7] },
  { p0: [7, 6, -8], p1: [6, 5.5, -11], l0: [0, 3, -26], l1: [0, 3, -26] },
  { p0: [10, 8, 9], p1: [13, 9.5, 12], l0: [0, 4.5, -17], l1: [0, 4.5, -17] },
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
