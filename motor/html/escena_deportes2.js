// ================= DEPORTES EN 60 · EL MARATÓN NACIÓ DE UN MENSAJERO QUE CORRIÓ HASTA CAER =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf0e0b8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#4a90c8', medio: '#a8d4f0', abajo: '#ffe9b0', nubes: 14, semilla: 401 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x7a9a4e, ancho: 360, alto: 56, y: 15, z: -125, semilla: 402 });
  FND.suelo(scene, { color: 0xc8b088, manchas: ['#a8895e', '#d8c090', '#8a6f45'], radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 403 });
  const p1 = FND.prop('arbol', { h: 6.2, semilla: 41 }); p1.position.set(-19, 0, -26);  entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.4, semilla: 42 }); p2.position.set(19, 0, -24);  entorno.add(p2);
  const p3 = FND.prop('cartel', { texto: 'ATENAS', semilla: 43 }); p3.position.set(12, 0, -21); p3.rotation.y = -0.3; entorno.add(p3);
  const p4 = FND.prop('roca', { r: 1.2, semilla: 44 }); p4.position.set(-14, 0, -9);  entorno.add(p4);
  const p5 = FND.prop('arbusto', { semilla: 45 }); p5.position.set(16, 0, -15);  entorno.add(p5);
  const p6 = FND.prop('cerca', {  }); p6.position.set(-20, 0, -23);  entorno.add(p6);
  const p7 = FND.prop('planta', { semilla: 46 }); p7.position.set(7, 0, -7);  entorno.add(p7);
  const p8 = FND.prop('banderines', { ancho: 12 }); p8.position.set(0, 0, -28);  entorno.add(p8);
  // rompedores de cielo: nubes 3D grandes (el tercio superior era plano)
  const n1 = FND.prop('nube', { semilla: 51, x: -16 }); n1.position.set(-16, 12, -45); n1.scale.setScalar(2.2); entorno.add(n1);
  const n2 = FND.prop('nube', { semilla: 52, x: 10 }); n2.position.set(10, 15, -52); n2.scale.setScalar(2.6); entorno.add(n2);
  const n3 = FND.prop('nube', { semilla: 53, x: -4 }); n3.position.set(-4, 9, -62); n3.scale.setScalar(2.0); entorno.add(n3);
  const n4 = FND.prop('nube', { semilla: 54, x: 22 }); n4.position.set(22, 11, -38); n4.scale.setScalar(1.8); entorno.add(n4);
  // olivos altos y farol que rompen el horizonte + marco de ramas al frente
  const p9 = FND.prop('arbol', { h: 8, semilla: 71, hojas: ['#7a9a4e', '#8aa85e', '#6a8a42'] }); p9.position.set(-24, 0, -30); entorno.add(p9);
  const p10 = FND.prop('arbol', { h: 7, semilla: 72, hojas: ['#7a9a4e', '#8aa85e', '#6a8a42'] }); p10.position.set(23, 0, -28); entorno.add(p10);
  const p11 = FND.prop('farol', { h: 5 }); p11.position.set(-15, 0, -12); entorno.add(p11);
  const p12 = FND.prop('roca', { r: 1.5, semilla: 73 }); p12.position.set(20, 0, -10); entorno.add(p12);
  FND.marcoFrente(scene, { tema: 'ramas', color: '#8a6a3a', semilla: 45 });
  // textura viva del suelo seco: pasto dorado + flores del camino
  FND.pasto(scene, { n: 180, cx: 0, cz: -16, rx: 30, rz: 16, colores: [0xb8a05a, 0x9a8a4a, 0xc8b878], semilla: 405 });
  FND.floresCampo(scene, { n: 40, cx: 0, cz: -16, rx: 28, rz: 15, colores: [0xd2483d, 0xf2c53d, 0xffffff], semilla: 406 });
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 404 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(0, 0, -16); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6.5, op: 0.35 });
// sol enorme al fondo
const solD = bola(hero, 2.6, 0xf7c53d, 6.5, 8.5, -6); solD.scale.z = 0.4;
// mensajero hero corriendo: túnica, cabeza, brazos y piernas en zancada
const corredor = new THREE.Group(); corredor.position.set(-1, 0, 0); hero.add(corredor);
const torsoC = caja(corredor, 1.5, 2.1, 0.9, 0xf7f1de, 0, 3.1, 0); torsoC.rotation.z = 0.18;
caja(corredor, 1.6, 0.5, 1.0, 0xc23a2e, 0, 2.2, 0);
bola(corredor, 1.0, 0xe0a878, 0.45, 4.9, 0);
caja(corredor, 1.9, 0.45, 0.5, 0x6a3a1e, 0.45, 5.65, 0);
const brazoD = cil(corredor, 0.2, 0.24, 1.9, 0xe0a878, 1.35, 3.6, 0.3, 8); brazoD.rotation.z = -0.9;
const brazoI = cil(corredor, 0.2, 0.24, 1.9, 0xe0a878, -0.9, 3.4, -0.3, 8); brazoI.rotation.z = 0.9;
const piernaD = cil(corredor, 0.26, 0.3, 2.1, 0xe0a878, 0.8, 1.0, 0.2, 8); piernaD.rotation.z = -0.85;
const piernaI = cil(corredor, 0.26, 0.3, 2.1, 0xe0a878, -0.7, 1.0, -0.2, 8); piernaI.rotation.z = 0.75;
// antorcha apagada en la mano
const antorcha = new THREE.Group(); antorcha.position.set(2.1, 4.6, 0.3); corredor.add(antorcha);
cil(antorcha, 0.09, 0.13, 1.3, 0x8a5a2a, 0, 0, 0, 8);
cil(antorcha, 0.34, 0.16, 0.6, 0x8a8f96, 0, 0.9, 0, 10);
bola(antorcha, 0.2, 0x5a5a5a, 0, 1.25, 0);
// cinta de meta entre dos postes
caja(hero, 0.3, 4.6, 0.3, 0xc23a2e, 5.6, 2.3, 1.5);
caja(hero, 0.3, 4.6, 0.3, 0xc23a2e, 5.6, 2.3, -2.5);
const cinta = caja(hero, 0.18, 0.85, 4.0, 0xffffff, 5.6, 4.1, -0.5); cinta.rotation.x = 0.04;
hero.userData.corredor = corredor; hero.userData.cinta = cinta; hero.userData.piernaD = piernaD; hero.userData.piernaI = piernaI;

// marcadores por beat: un elemento distinto por frase que ilustra la narración
const beatGrupos = [];
const COLORES_BEAT = [0xe0a878, 0xd8c9a8, 0x9ab86a, 0xd8dee8, 0xf7c53d, 0x3d7bd9, 0xf2c53d, 0x8a8f96];
const BEAT_POS = [[5, -19], [2.5, -12], [7.5, -25], [4.5, -15], [4.5, -14], [3.5, -13], [5, -16], [5, -19]];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(BEAT_POS[i][0], 0, BEAT_POS[i][1]); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.4, op: 0.3 });

  if (i === 0) { cil(g, 0.2, 0.26, 2.0, 0xe0a878, 0, 1.4, 0, 8); bola(g, 0.62, 0xe0a878, 0.2, 2.9, 0); caja(g, 1.2, 0.4, 0.4, 0x6a3a1e, 0.2, 3.5, 0); }
  if (i === 1) { caja(g, 1.9, 1.3, 0.2, 0xd8c9a8, 0, 1.6, 0); bola(g, 0.4, 0xc23a2e, 0, 1.7, 0.2); caja(g, 0.3, 2.6, 0.3, 0x9aa0a6, -1.3, 1.3, 0); }
  if (i === 2) { caja(g, 2.6, 0.5, 1.1, 0xc8b088, 0, 0.6, 0); bola(g, 0.8, 0x9ab86a, -1.2, 1.2, 0); bola(g, 0.8, 0x9ab86a, 1.3, 1.2, 0); }
  if (i === 3) { caja(g, 2.4, 3.0, 0.4, 0xd8dee8, -0.8, 1.5, 0); caja(g, 2.4, 3.0, 0.4, 0xd8dee8, 0.9, 1.5, 0); caja(g, 5.0, 0.5, 0.5, 0x8a5a2a, 0, 3.2, 0); }
  if (i === 4) { bola(g, 1.15, 0xf7c53d, 0, 2.6, 0); bola(g, 0.55, 0xfff2b0, 0, 2.6, 0.3); cil(g, 0.07, 0.07, 1.5, 0xd98a3d, 0, 0.9, 0, 6); }
  if (i === 5) { for (let k = 0; k < 5; k++) { const an2 = new THREE.Mesh(new THREE.TorusGeometry(0.42, 0.09, 8, 18), TOON([0xf2c53d, 0x2a2a2a, 0xd2483d, 0x3d7bd9, 0x3f9e4d][k])); an2.position.set(-1.1 + (k % 3) * 1.1, 2.2 - Math.floor(k / 3) * 0.8, 0); g.add(an2); } }
  if (i === 6) { bola(g, 0.62, 0xf2c53d, 0, 2.5, 0); caja(g, 0.5, 0.7, 0.12, 0xd2483d, 0, 1.75, 0); caja(g, 0.3, 4.0, 0.3, 0xc23a2e, -1.2, 2.0, 0); caja(g, 0.3, 4.0, 0.3, 0xc23a2e, 1.2, 2.0, 0); }
  if (i === 7) { cil(g, 0.09, 0.13, 1.6, 0x8a5a2a, 0, 1.2, 0, 8); cil(g, 0.36, 0.18, 0.65, 0x8a8f96, 0, 2.3, 0, 10); bola(g, 0.55, 0xf7c53d, 0, 3.2, 0); }

  beatGrupos.push(g);
}
// personaje chibi cabeza grande
// el atleta con camiseta deportiva roja y gorra azul, junto a la meta
const CFG_P = { piel: '#c68642', iris: '#241a10', pelo: '#3a2410', estiloPelo: 'gorra', gorra: '#2a4a8a', ropa: '#d2483d', vestido: false, acento: '#f2c53d', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'cansado', 'normal', 'feliz', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], 5.2, 0, -8);
FND.sombra(scene, { x: 5.2, z: -8, r: 1.9, op: 0.4 });
const VISIBLES = [0, 2, 3, 5, 6, 7];
// ---- cámara
const PLANOS = [
  { p0: [18, 13, 18], p1: [14, 11, 12], l0: [0, 7, -18], l1: [0, 7, -18] },
  { p0: [6, 5.5, 1], p1: [4.5, 4.8, -2], l0: [-2, 2.5, -11], l1: [-2, 2.5, -11] },
  { p0: [11, 9, 6], p1: [9, 8, 2], l0: [3, 6, -24], l1: [3, 6, -24] },
  { p0: [7, 7, 3], p1: [5.5, 6.2, -1], l0: [0, 4, -14], l1: [0, 4, -14] },
  { p0: [4, 4.2, -2], p1: [3, 3.8, -4], l0: [0, 2.5, -13], l1: [0, 2.5, -13] },
  { p0: [8, 6.5, 2], p1: [6.5, 5.8, -1], l0: [-1, 3.5, -12], l1: [-1, 3.5, -12] },
  { p0: [15, 11, 12], p1: [12, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
  { p0: [14, 11, 12], p1: [18, 13, 18], l0: [0, 7, -18], l1: [0, 7, -18] },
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
    if (g.visible) { g.scale.setScalar(1.15 + 0.4 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });

  hero.userData.corredor.position.x = -1 + Math.sin(t * 2.2) * 0.55;
  hero.userData.corredor.position.y = Math.abs(Math.sin(t * 4.4)) * 0.22;
  hero.userData.piernaD.rotation.z = -0.85 + Math.sin(t * 4.4) * 0.45;
  hero.userData.piernaI.rotation.z = 0.75 - Math.sin(t * 4.4) * 0.45;
  hero.userData.cinta.rotation.x = Math.sin(t * 3) * 0.07;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
