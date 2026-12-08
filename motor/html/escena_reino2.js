// ================= REINO ANIMAL 60 TV · EL KOALA TIENE HUELLAS DIGITALES COMO LAS TUYAS =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecd8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fa8d8', medio: '#c4e8e0', abajo: '#fff0c0', nubes: 14, semilla: 301 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x46763a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 302 });
  FND.suelo(scene, { color: 0x6aa84e, manchas: ['#4a8a35', '#8ac85e', '#3e7a2a'], radio: 72, x: 0, z: -25, y: -0.02, rep: 9, semilla: 303 });
  const p1 = FND.prop('arbol', { h: 7.6, semilla: 31 }); p1.position.set(-20, 0, -27);  entorno.add(p1);
  const p2 = FND.prop('arbol', { h: 5.8, semilla: 32 }); p2.position.set(20, 0, -25);  entorno.add(p2);
  const p3 = FND.prop('arbusto', { semilla: 21 }); p3.position.set(16, 0, -14);  entorno.add(p3);
  const p4 = FND.prop('planta', { semilla: 23 }); p4.position.set(-9, 0, -7);  entorno.add(p4);
  const p5 = FND.prop('flor', { color: 0xffffff }); p5.position.set(8, 0, -9);  entorno.add(p5);
  const p6 = FND.prop('roca', { r: 1.1, semilla: 24 }); p6.position.set(-15, 0, -10);  entorno.add(p6);
  const p7 = FND.prop('tronco', { largo: 3.8 }); p7.position.set(13, 0, -8);  entorno.add(p7);
  const p8 = FND.prop('hongo', { color: 0xe87fa5, semilla: 25 }); p8.position.set(-7, 0, -13);  entorno.add(p8);
  // rompedores de cielo: nubes 3D grandes + sol (el tercio superior era plano)
  const n1 = FND.prop('nube', { semilla: 41, x: -18 }); n1.position.set(-18, 13, -48); n1.scale.setScalar(2.4); entorno.add(n1);
  const n2 = FND.prop('nube', { semilla: 42, x: 8 }); n2.position.set(8, 16, -55); n2.scale.setScalar(2.7); entorno.add(n2);
  const n3 = FND.prop('nube', { semilla: 43, x: -2 }); n3.position.set(-2, 10, -64); n3.scale.setScalar(2.1); entorno.add(n3);
  const n4 = FND.prop('nube', { semilla: 44, x: 24 }); n4.position.set(24, 12, -40); n4.scale.setScalar(1.9); entorno.add(n4);
  const solR = new THREE.Mesh(new THREE.SphereGeometry(3, 18, 14), new THREE.MeshBasicMaterial({ color: 0xffd94a, fog: false })); solR.position.set(-16, 17, -58); solR.scale.z = 0.4; entorno.add(solR);
  // eucaliptos altos que rompen el horizonte
  const p9 = FND.prop('arbol', { h: 10, semilla: 61, hojas: ['#5a9a4e', '#6aa84e', '#7ab85e'] }); p9.position.set(-26, 0, -33); entorno.add(p9);
  const p10 = FND.prop('arbol', { h: 8.5, semilla: 62, hojas: ['#5a9a4e', '#6aa84e', '#7ab85e'] }); p10.position.set(25, 0, -31); entorno.add(p10);
  // textura viva del suelo: pasto + flores de campo por todo el claro
  FND.pasto(scene, { n: 200, cx: 0, cz: -16, rx: 30, rz: 16, semilla: 305 });
  FND.floresCampo(scene, { n: 50, cx: 0, cz: -16, rx: 28, rz: 15, semilla: 306 });
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 304 });
  FND.marcoFrente(scene, { semilla: 43 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(1.5, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6, op: 0.35 });
// eucalipto alto con ramas y hojas
cil(hero, 0.55, 0.8, 9, 0xb8a898, 0, 4.5, 0, 12);
const ramaK = cil(hero, 0.28, 0.4, 4.2, 0xa89878, 1.2, 7.6, 0, 10); ramaK.rotation.z = -0.8;
for (const [hx, hy, hz, hr] of [[-1.6, 9.4, 0, 1.7], [1.8, 9.8, 0.4, 1.9], [0.2, 10.6, -0.4, 1.6], [2.8, 8.6, -0.6, 1.3]]) bola(hero, hr, 0x6aa84e, hx, hy, hz);
// koala hero abrazado al tronco: cuerpo, cabeza enorme, orejas y nariz
const cuerpoK = bola(hero, 1.55, 0x9aa0a8, -0.4, 4.6, 1.1); cuerpoK.scale.set(0.95, 1.1, 0.9);
bola(hero, 1.5, 0xb0b6bc, -0.5, 6.6, 1.3);
bola(hero, 0.78, 0xd8dee8, -1.95, 7.3, 1.2); bola(hero, 0.78, 0xd8dee8, 0.95, 7.3, 1.2);
bola(hero, 0.5, 0x9aa0a8, -1.95, 7.3, 1.45); bola(hero, 0.5, 0x9aa0a8, 0.95, 7.3, 1.45);
const narizK = bola(hero, 0.42, 0x3a3438, -0.5, 6.55, 2.65); narizK.scale.set(0.8, 1.15, 0.6);
bola(hero, 0.16, 0x2a2628, -1.05, 6.95, 2.6); bola(hero, 0.16, 0x2a2628, 0.05, 6.95, 2.6);
const panzaK = bola(hero, 1.0, 0xe8ecf0, -0.4, 4.4, 1.9); panzaK.scale.set(0.85, 1.0, 0.55);
// patita gigante hacia el frente con su huella
const patita = new THREE.Group(); patita.position.set(1.6, 3.4, 2.2); hero.add(patita);
const palma = bola(patita, 0.95, 0x8a9098, 0, 0, 0); palma.scale.set(1, 1.15, 0.5);
for (let d = 0; d < 4; d++) { const dedo = bola(patita, 0.3, 0x8a9098, -0.66 + d * 0.44, 1.05, 0.1); dedo.scale.y = 1.35; }
for (const [hx2, hy2, hr2] of [[0, 0.25, 0.5], [0, 0.25, 0.32], [-0.35, -0.35, 0.2], [0.35, -0.35, 0.2]]) { const hu = bola(patita, hr2, 0xd8b8a8, hx2, hy2, 0.48); hu.scale.z = 0.18; }
hero.userData.patita = patita;

// marcadores por beat: un elemento distinto por frase que ilustra la narración
const beatGrupos = [];
const COLORES_BEAT = [0x8a9098, 0xbfe6f2, 0x37424e, 0xf2c53d, 0xb8a898, 0x57b84a, 0xa89878, 0xe8b088];
const BEAT_POS = [[5, -19], [2.5, -12], [7.5, -25], [4.5, -15], [4.5, -14], [3.5, -13], [5, -16], [5, -19]];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(BEAT_POS[i][0], 0, BEAT_POS[i][1]); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.4, op: 0.3 });

  if (i === 0) { const pa = bola(g, 1.0, 0x8a9098, 0, 1.6, 0); pa.scale.set(1, 1.15, 0.5); bola(g, 0.45, 0xd8b8a8, 0, 1.7, 0.45); }
  if (i === 1) { caja(g, 2.2, 2.6, 0.25, 0xbfe6f2, 0, 1.5, 0); bola(g, 0.5, 0xd8b8a8, 0, 1.5, 0.25); bola(g, 0.28, 0xd8b8a8, 0.55, 2.1, 0.25); }
  if (i === 2) { const an = bola(g, 1.15, 0xbfe6f2, 0, 2.0, 0); an.scale.set(1, 1, 0.16); cil(g, 0.13, 0.13, 1.7, 0x37424e, 0.85, 0.75, 0, 8); bola(g, 0.4, 0xd8b8a8, 0, 2.0, 0.2); }
  if (i === 3) { bola(g, 0.9, 0xf2c53d, 0, 2.2, 0); caja(g, 1.7, 1.2, 0.2, 0xf7f1de, 0, 1.0, 0); bola(g, 0.35, 0xd2483d, 0, 2.2, 0.3); }
  if (i === 4) { cil(g, 0.3, 0.42, 3.0, 0xb8a898, 0, 1.5, 0, 10); bola(g, 0.62, 0x9aa0a8, 0.45, 2.2, 0.5); bola(g, 1.0, 0x6aa84e, 0, 3.4, 0); }
  if (i === 5) { bola(g, 0.55, 0x57b84a, -0.6, 2.0, 0); bola(g, 0.55, 0x77c85e, 0.3, 2.4, 0.2); bola(g, 0.55, 0x4e9a44, 0.9, 1.8, -0.2); cil(g, 0.06, 0.06, 1.6, 0x3f7a2e, 0.1, 0.8, 0, 6); }
  if (i === 6) { cil(g, 0.32, 0.45, 3.2, 0xa89878, 0, 1.6, 0, 10); const ko = bola(g, 0.95, 0x9aa0a8, 0.3, 2.4, 0.5); ko.scale.y = 1.1; bola(g, 0.5, 0xd8dee8, 0.3, 3.3, 0.6); }
  if (i === 7) { bola(g, 0.8, 0xe8b088, 0, 1.7, 0); bola(g, 0.38, 0xd8b8a8, 0, 1.75, 0.4); bola(g, 0.7, 0x9aa0a8, 0, 3.0, -0.3); }

  beatGrupos.push(g);
}
// personaje chibi cabeza grande
// la naturalista de safari con su cámara: documenta al koala y su huella
const CFG_P = { piel: '#8a5a34', iris: '#2a4a2a', pelo: '#241a10', estiloPelo: 'coleta', ropa: '#7a8a4a', vestido: false, chaleco: '#5d6a3a', acento: '#f2c53d', camisa: '#f7f1de', prop: 'camara', brazos: 'camara' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'feliz', 'normal', 'feliz', 'dormido', 'feliz'];
const TEX_P = CARAS_P.map(c => texAnim({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.8, 0, -9);
FND.sombra(scene, { x: -5.8, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 3, 5, 7];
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

  hero.userData.patita.rotation.z = Math.sin(t * 1.6) * 0.14;
  hero.userData.patita.position.y = 3.4 + Math.sin(t * 1.6) * 0.12;
  hero.rotation.y = Math.sin(t * 0.5) * 0.04;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
