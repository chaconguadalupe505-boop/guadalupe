// ================= TU MASCOTA EN 60 · ¿POR QUÉ LOS GATOS AMASAN CON LAS PATITAS? =================
// Sala acogedora al atardecer: un gato tierno amasa una manta sobre el sofá con las patitas animadas mientras una niña lo acaricia junto a una lámpara cálida.
// 8 planos distintos, el 8 repite el encuadre del 1 (bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2d8b8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xfff2dd, 0x8a6a52, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xffd9a0, 1.45); luz.position.set(-12, 26, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#f2a65e', medio: '#f7c489', abajo: '#ffe9c4', nubes: 7, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0xe0aa72, ancho: 360, alto: 50, y: 14, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0xc99a6a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 103 });
  const v = FND.prop('ventana', {}); v.position.set(-11, 2.2, -24); v.scale.setScalar(1.6); entorno.add(v);
  const p1 = FND.prop('planta', { semilla: 4 }); p1.position.set(12.5, 0, -12); entorno.add(p1);
  const p2 = FND.prop('libros', { semilla: 7 }); p2.position.set(-13, 0, -11); entorno.add(p2);
  const p3 = FND.prop('mesa', {}); p3.position.set(13, 0, -20); entorno.add(p3);
  const p4 = FND.prop('silla', {}); p4.position.set(11.2, 0, -18.5); p4.rotation.y = -0.5; entorno.add(p4);
  const p5 = FND.prop('farol', { h: 4.2 }); p5.position.set(-14, 0, -19); entorno.add(p5);
  const p6 = FND.prop('banderines', { semilla: 9 }); p6.position.set(0, 6.5, -23); entorno.add(p6);
  FND.particulas(scene, { n: 34, color: 0xffe2ae, size: 0.42, centro: [0, 6, -14], dims: [36, 12, 24], vel: 0.22, opacidad: 0.55, semilla: 104 });
}
// ---------- hero: el sofá con el gato amasando su manta ----------
const hero = new THREE.Group(); hero.position.set(0.5, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
// sofá acogedor con cojines
caja(hero, 10.5, 2.2, 4.2, 0xd97757, 0, 1.1, 0);
caja(hero, 10.5, 3.4, 1.1, 0xc96547, 0, 3.4, -1.8);
caja(hero, 1.3, 2.6, 4.2, 0xc96547, -5.4, 2.2, 0); caja(hero, 1.3, 2.6, 4.2, 0xc96547, 5.4, 2.2, 0);
caja(hero, 2.2, 2.2, 0.7, 0xf2c53d, -3.4, 3.1, -1.2, 0.15); caja(hero, 2.2, 2.2, 0.7, 0x57b8a2, 3.4, 3.1, -1.2, -0.15);
// la manta que amasa
const manta = caja(hero, 4.6, 0.5, 3.2, 0x7ab5d9, 0, 2.45, 0.6);
manta.rotation.x = -0.06;
// el gato hero, tierno y redondito
const gato = new THREE.Group(); gato.position.set(0, 2.7, 0.6); hero.add(gato);
const cuerpoG = bola(gato, 1.35, 0xf2a65e, 0, 0.75, -0.5); cuerpoG.scale.set(1.15, 0.85, 1.3);
bola(gato, 0.35, 0xfff2dd, 0, 0.45, 0.55);
const cabezaG = bola(gato, 1.0, 0xf2a65e, 0, 1.55, 0.75);
const orejaI = cil(gato, 0.02, 0.34, 0.62, 0xf2a65e, -0.62, 2.35, 0.75, 4); orejaI.rotation.y = Math.PI / 4;
const orejaD = cil(gato, 0.02, 0.34, 0.62, 0xf2a65e, 0.62, 2.35, 0.75, 4); orejaD.rotation.y = Math.PI / 4;
bola(gato, 0.16, 0xf27ab0, 0, 1.45, 1.68);
bola(gato, 0.13, 0x2e2a26, -0.38, 1.75, 1.6); bola(gato, 0.13, 0x2e2a26, 0.38, 1.75, 1.6);
const colaG = cil(gato, 0.16, 0.22, 1.9, 0xf2a65e, -1.55, 0.9, -1.2, 8); colaG.rotation.z = 0.9;
// las patitas que amasan, animadas alternando
const pataI = bola(gato, 0.34, 0xfff2dd, -0.55, 0.35, 1.05); pataI.scale.set(1, 0.75, 1.25);
const pataD = bola(gato, 0.34, 0xfff2dd, 0.55, 0.35, 1.05); pataD.scale.set(1, 0.75, 1.25);
bola(gato, 0.3, 0xfff2dd, -0.85, 0.2, -1.35); bola(gato, 0.3, 0xfff2dd, 0.85, 0.2, -1.35);
hero.userData.gato = gato; hero.userData.pataI = pataI; hero.userData.pataD = pataD; hero.userData.cola = colaG; hero.userData.cabeza = cabezaG;
// grupos por beat: un elemento distinto que ilustra cada frase
const beatGrupos = [];
function grupoBeat(x, z) { const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g); FND.sombra(g, { x: 0, z: 0, r: 1.6, op: 0.35 }); beatGrupos.push(g); return g; }
{ // 1: masa de pan y rodillo: el gesto de amasar
  const g = grupoBeat(-12.5, -11);
  const m = FND.prop('mesa', {}); m.position.set(0, 0, 0); g.add(m);
  bola(g, 0.8, 0xf7ead2, 0, 1.55, 0);
  const r = cil(g, 0.22, 0.22, 2.0, 0xa87c4c, 0, 2.1, 0.9, 10); r.rotation.z = Math.PI / 2;
}
{ // 2: la mamá gata con sus gatitos tomando leche
  const g = grupoBeat(-8, -9);
  const mg = bola(g, 1.0, 0xd98a4e, 0, 0.8, 0); mg.scale.set(1.3, 0.8, 1);
  bola(g, 0.62, 0xd98a4e, -1.25, 1.0, 0.2);
  bola(g, 0.42, 0xf7c489, -0.3, 0.4, 0.95); bola(g, 0.42, 0xe8e0cc, 0.55, 0.4, 0.95); bola(g, 0.42, 0xb8bcc2, 1.3, 0.4, 0.8);
}
{ // 3: un corazón grande: el recuerdo feliz grabado
  const g = grupoBeat(-3.5, -8);
  const c1 = bola(g, 0.85, 0xf27a8a, -0.5, 2.2, 0); const c2 = bola(g, 0.85, 0xf27a8a, 0.5, 2.2, 0);
  const c3 = caja(g, 1.5, 1.5, 0.9, 0xf27a8a, 0, 1.35, 0); c3.rotation.z = Math.PI / 4;
  bola(g, 0.22, 0xfff2dd, -0.55, 2.5, 0.45);
}
{ // 4: cojines y mantas apiladas para dormir
  const g = grupoBeat(5.5, -8);
  caja(g, 2.6, 0.6, 2.0, 0x7ab5d9, 0, 0.3, 0, 0.1); caja(g, 2.3, 0.55, 1.8, 0xf27ab0, 0, 0.9, 0, -0.12); caja(g, 2.0, 0.55, 1.6, 0xf2c53d, 0, 1.45, 0, 0.2);
  bola(g, 0.35, 0xffffff, 1.5, 2.6, 0); bola(g, 0.28, 0xffffff, 2.1, 3.1, 0);
}
{ // 5: ojitos cerrados y ronroneo: notas musicales suaves
  const g = grupoBeat(9.5, -10);
  [[0xf27ab0, -0.9, 2.2], [0x57b8a2, 0.1, 3.0], [0xf2c53d, 1.1, 2.3]].forEach(n => { bola(g, 0.34, n[0], n[1], n[2], 0); caja(g, 0.14, 1.0, 0.14, n[0], n[1] + 0.3, n[2] + 0.5, 0); });
  bola(g, 0.5, 0xf2a65e, 0, 0.9, 0.6); cil(g, 0.02, 0.2, 0.4, 0xf2a65e, -0.3, 1.45, 0.6, 4); cil(g, 0.02, 0.2, 0.4, 0xf2a65e, 0.3, 1.45, 0.6, 4);
}
{ // 6: un marco de familia: tú eres su hogar
  const g = grupoBeat(12, -15);
  caja(g, 3.0, 3.4, 0.25, 0xa87c4c, 0, 2.0, 0);
  caja(g, 2.5, 2.9, 0.15, 0xfff6dd, 0, 2.0, 0.08);
  bola(g, 0.5, 0xf27a8a, 0, 2.6, 0.2); bola(g, 0.42, 0xf2a65e, -0.7, 1.5, 0.2); bola(g, 0.42, 0x7ab5d9, 0.7, 1.5, 0.2);
}
{ // 7: la manta gruesa protectora contra las uñitas
  const g = grupoBeat(-11, -17);
  caja(g, 3.4, 0.45, 2.4, 0x57b84a, 0, 0.6, 0, 0.15); caja(g, 3.0, 0.4, 2.1, 0x8ad97a, 0, 1.05, 0, -0.1);
  bola(g, 0.3, 0xfff2dd, -0.8, 1.45, 0.6); bola(g, 0.3, 0xfff2dd, 0.6, 1.45, 0.6);
}
{ // 8: la luna por la ventana: hora de dormir abrazados
  const g = grupoBeat(7, -20);
  const v = FND.prop('ventana', {}); v.position.set(0, 1.6, -0.5); v.scale.setScalar(1.3); g.add(v);
  const l = FND.prop('luna', {}); l.position.set(0.4, 3.2, -1); l.scale.setScalar(0.7); g.add(l);
  bola(g, 0.45, 0xf2a65e, -1.6, 0.5, 0.6);
}
// personaje chibi cabeza grande: la niña que acaricia al gato
const CFG_P = { piel: '#f2c49b', iris: '#4a3220', pelo: '#6a3a20', estiloPelo: 'coleta', ropa: '#f27ab0', vestido: '#f7a8c4', acento: '#f2c53d', camisa: '#fff2dd' };
const CARAS_P = ['feliz', 'normal', 'feliz', 'cansado', 'dormido', 'feliz', 'sorpresa', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 6.8, 0, -13.5, 0.92);
FND.sombra(scene, { x: 6.8, z: -13.5, r: 1.8, op: 0.4 });
const VISIBLES = [0, 1, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [16, 11, 15], p1: [12, 9, 9], l0: [0, 3.5, -18], l1: [0, 3.5, -18] },
  { p0: [5, 4.5, 0], p1: [3.5, 3.8, -3], l0: [-1, 3, -14], l1: [-1, 3, -14] },
  { p0: [9, 7, 4], p1: [7, 6, 0], l0: [1, 4, -20], l1: [1, 4, -20] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [0, 3, -15], l1: [0, 3, -15] },
  { p0: [3.5, 3.6, -5], p1: [2.5, 3.3, -7], l0: [0.5, 3.4, -16], l1: [0.5, 3.4, -16] },
  { p0: [7.5, 5.5, 1], p1: [6, 4.8, -2], l0: [1, 3, -13], l1: [1, 3, -13] },
  { p0: [13, 9.5, 10], p1: [10.5, 8, 5], l0: [0, 4, -16], l1: [0, 4, -16] },
  { p0: [12, 9, 9], p1: [16, 11, 15], l0: [0, 3.5, -18], l1: [0, 3.5, -18] },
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
  pers.position.y = PIE * 0.92 + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.06; }
  });
  // el amasado: las patitas suben y bajan alternando, la manta se hunde suave
  const amasa = Math.sin(t * 3.4);
  hero.userData.pataI.position.y = 0.35 + Math.max(0, amasa) * 0.22;
  hero.userData.pataD.position.y = 0.35 + Math.max(0, -amasa) * 0.22;
  hero.userData.pataI.position.z = 1.05 + Math.max(0, amasa) * 0.1;
  hero.userData.pataD.position.z = 1.05 + Math.max(0, -amasa) * 0.1;
  hero.userData.gato.position.y = 2.7 + Math.sin(t * 1.7) * 0.05;
  hero.userData.cabeza.rotation.z = Math.sin(t * 0.9) * 0.07;
  hero.userData.cola.rotation.x = Math.sin(t * 1.3) * 0.25;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
