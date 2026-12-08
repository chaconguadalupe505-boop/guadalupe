// ================= HISTORIA EN 60 SEGUNDOS · LA GRAN MURALLA CHINA SE PEGÓ CON ARROZ =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xdfe8d8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6fa8c8', medio: '#cfe8d8', abajo: '#ffe9c4', nubes: 14, semilla: 101 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x7aa85e, ancho: 360, alto: 56, y: 15, z: -125, semilla: 102 });
  FND.suelo(scene, { color: 0x77a84e, radio: 72, x: 0, z: -25, y: -0.02, rep: 10, semilla: 103, manchas: ['#5d9a41', '#8ec468', '#4e8f3a', '#a8b060'] });
  const p1 = FND.prop('arbol', { h: 6.8, semilla: 15 }); p1.position.set(-19, 0, -26);  entorno.add(p1);
  const p2 = FND.prop('arbusto', { semilla: 9 }); p2.position.set(17, 0, -22);  entorno.add(p2);
  const p3 = FND.prop('roca', { r: 1.0, semilla: 5 }); p3.position.set(-14, 0, -8);  entorno.add(p3);
  const p4 = FND.prop('cartel', { texto: 'MURALLA', semilla: 7 }); p4.position.set(12, 0, -21); p4.rotation.y = -0.3; entorno.add(p4);
  const p5 = FND.prop('cerca', {  }); p5.position.set(-20, 0, -24);  entorno.add(p5);
  const p6 = FND.prop('planta', { semilla: 13 }); p6.position.set(7, 0, -7);  entorno.add(p6);
  const p7 = FND.prop('flor', { color: 0xe87fa5 }); p7.position.set(9, 0, -10);  entorno.add(p7);
  const p8 = FND.prop('hongo', { semilla: 3 }); p8.position.set(-8, 0, -6);  entorno.add(p8);
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 104 });
  FND.marcoFrente(scene, { semilla: 41 });
  // densificación suelo (QA stills: uni_suelo 0.72-0.82, textura 0.17-0.19 en planos 2, 3 y 5)
  FND.pasto(scene, { n: 320, cx: 0, cz: -12, rx: 34, rz: 19, semilla: 201, evitar: { x: 0, z: -18, r: 8 } });
  FND.floresCampo(scene, { n: 72, cx: 0, cz: -12, rx: 32, rz: 18, semilla: 202, evitar: { x: 0, z: -18, r: 8 } });
  const p9 = FND.prop('farol', { h: 4.2, semilla: 31 }); p9.position.set(14, 0, -6);  entorno.add(p9);
  const p10 = FND.prop('farol', { h: 3.6, semilla: 32 }); p10.position.set(-16, 0, -10);  entorno.add(p10);
  const p11 = FND.prop('farol', { h: 3.8, semilla: 33 }); p11.position.set(4, 0, -6);  entorno.add(p11);
  const p12 = FND.prop('roca', { r: 1.4, semilla: 34 }); p12.position.set(12, 0, -2);  entorno.add(p12);
  const p13 = FND.prop('roca', { r: 1.1, semilla: 35 }); p13.position.set(-11, 0, -4);  entorno.add(p13);
  const p14 = FND.prop('roca', { r: 1.2, semilla: 36 }); p14.position.set(1, 0, -8);  entorno.add(p14);
  const p15 = FND.prop('arbusto', { r: 1.9, flores: 0xe87fa5, semilla: 37 }); p15.position.set(-9, 0, -14);  entorno.add(p15);
  const p16 = FND.prop('arbusto', { r: 1.7, semilla: 38 }); p16.position.set(8, 0, -4);  entorno.add(p16);
  const p17 = FND.prop('arbol', { h: 8.5, semilla: 39 }); p17.position.set(-22, 0, -14);  entorno.add(p17);
  const p18 = FND.prop('arbol', { h: 7.5, semilla: 40 }); p18.position.set(22, 0, -18);  entorno.add(p18);
  const p19 = FND.prop('cerca', { n: 5, semilla: 41 }); p19.position.set(8, 0, -18); p19.rotation.y = 0.5;  entorno.add(p19);
  // arrozales en terrazas a ambos lados de la muralla (tema: arroz)
  const VERDES_ARROZ = [0x6fae4e, 0x86c05e, 0x9ed06a];
  for (const lado of [-1, 1]) {
    for (let k = 0; k < 3; k++) {
      caja(entorno, 11 - k * 1.5, 0.7, 4.5, VERDES_ARROZ[k % 3], lado * (23 + k * 0.6), 0.35 + k * 0.55, -30 - k * 2.2, lado * 0.12);
    }
  }
  // refuerzo primer plano (plano 5/beat 4: suelo 0.776, textura 0.214, casi REHACER)
  FND.pasto(scene, { n: 150, cx: 2, cz: -8, rx: 12, rz: 8, semilla: 203 });
  FND.floresCampo(scene, { n: 32, cx: 2, cz: -8, rx: 11, rz: 7, semilla: 204 });
  const p20 = FND.prop('farol', { h: 3.8, semilla: 42 }); p20.position.set(5.5, 0, -9);  entorno.add(p20);
  const p21 = FND.prop('roca', { r: 1.0, semilla: 43 }); p21.position.set(2.5, 0, -11);  entorno.add(p21);
}
// ---------- cielo roto: nubes 3D grandes, sol y pájaros ----------
{
  const nubes3d = [[-38, 30, -95, 7.5], [-8, 27, -105, 9], [24, 32, -90, 7], [44, 26, -100, 6.5], [2, 34, -80, 6], [-2, 30, -85, 10], [-14, 33, -95, 8]];
  for (let i = 0; i < nubes3d.length; i++) {
    const nb = FND.prop('nube', { t: nubes3d[i][3], x: nubes3d[i][0], semilla: 210 + i });
    nb.position.set(nubes3d[i][0], nubes3d[i][1], nubes3d[i][2]);
    scene.add(nb);
  }
  const sol = FND.prop('luna', { r: 4.2 }); sol.position.set(36, 30, -108); scene.add(sol);
  const pajaros = [[-28, 24, -70], [-18, 27, -78], [8, 22, -66], [18, 26, -84], [-2, 29, -92]];
  for (const [bx, by, bz] of pajaros) {
    const paj = new THREE.Group();
    const alaI = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.09, 0.22), TOON(0x2e2a26));
    alaI.position.x = -0.42; alaI.rotation.z = 0.5; paj.add(alaI);
    const alaD = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.09, 0.22), TOON(0x2e2a26));
    alaD.position.x = 0.42; alaD.rotation.z = -0.5; paj.add(alaD);
    paj.position.set(bx, by, bz); scene.add(paj);
  }
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(0, 0, -18); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 8, op: 0.35 });
// muralla serpenteante: tramos escalonados sobre las colinas
const tramos = [];
tramos.push(caja(hero, 6, 2.2, 2.2, 0xb8a888, -7.5, 1.1, 1.5, 0.35));
tramos.push(caja(hero, 6, 2.6, 2.2, 0xc2b294, -2.5, 2.0, 0, 0.1));
tramos.push(caja(hero, 6, 3.0, 2.2, 0xb8a888, 2.5, 2.8, -0.8, -0.15));
tramos.push(caja(hero, 5, 2.4, 2.2, 0xc2b294, 7.2, 2.2, -2.2, -0.4));
// torres de vigilancia con tejado
for (const [tx, ty, tz] of [[-5, 2.2, 0.8], [0.2, 3.6, -0.4], [5.4, 3.4, -1.6]]) {
  caja(hero, 2.4, 3.2, 2.6, 0xa89878, tx, ty + 1.2, tz);
  caja(hero, 3.0, 0.5, 3.2, 0x8a4a3a, tx, ty + 3.0, tz);
  caja(hero, 0.7, 0.9, 0.2, 0x5a4632, tx, ty + 0.9, tz + 1.35);
}
// almenas sobre los tramos
for (let i = 0; i < 9; i++) caja(hero, 0.7, 0.6, 0.5, 0xd8cfc0, -8.5 + i * 2.1, 3.6 + Math.sin(i * 0.9) * 0.55, 0.6 - i * 0.28);
// cuenco de arroz humeante junto a las piedras
const cuenco = new THREE.Group(); cuenco.position.set(-3.4, 0, 3.6); hero.add(cuenco);
cil(cuenco, 1.15, 0.7, 0.9, 0x3d7bd9, 0, 0.45, 0, 16);
const arroz = bola(cuenco, 0.95, 0xffffff, 0, 0.95, 0); arroz.scale.y = 0.45;
bola(cuenco, 0.3, 0xffffff, -0.4, 1.25, 0.2); bola(cuenco, 0.26, 0xffffff, 0.35, 1.3, -0.15);
caja(hero, 2.6, 1.4, 1.8, 0x9aa0a6, 4.6, 0.7, 3.4, 0.3);
hero.userData.cuenco = cuenco; hero.userData.tramos = tramos;

// marcadores por beat: un elemento distinto por frase que ilustra la narración
const beatGrupos = [];
const COLORES_BEAT = [0xc2b294, 0xffffff, 0xb8a888, 0x8a4a3a, 0x57b84a, 0xf2c53d, 0x7aa85e, 0x3d7bd9];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 0, -23 - (i % 2) * 3); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.4, op: 0.3 });

  if (i === 0) { cil(g, 0.16, 0.22, 2.2, 0x8a6a44, 0, 1.1, 0, 8); bola(g, 0.9, COLORES_BEAT[i], 0, 2.7, 0); }
  if (i === 1) { cil(g, 1.1, 0.7, 0.9, 0xd2483d, 0, 0.45, 0, 14); const a1 = bola(g, 0.9, 0xffffff, 0, 0.95, 0); a1.scale.y = 0.45; bola(g, 0.28, 0xffffff, 0.3, 1.3, 0.1); }
  if (i === 2) { caja(g, 2.4, 1.6, 1.2, 0xb8a888, 0, 0.8, 0); caja(g, 2.6, 0.35, 1.4, 0xf7f1de, 0, 1.75, 0); caja(g, 0.8, 0.8, 0.3, 0x8a6a44, -0.6, 2.2, 0); }
  if (i === 3) { caja(g, 2.8, 2.6, 1.4, 0xa89878, 0, 1.3, 0); caja(g, 3.2, 0.45, 1.8, 0x8a4a3a, 0, 2.85, 0); bola(g, 0.45, 0xf2c53d, 0, 3.5, 0); }
  if (i === 4) { cil(g, 0.08, 0.12, 1.6, 0x3f9e4d, -0.7, 0.8, 0, 6); bola(g, 0.5, 0x57b84a, -0.7, 1.8, 0); caja(g, 2.2, 1.8, 0.8, 0x9aa0a6, 0.6, 0.9, 0); }
  if (i === 5) { bola(g, 1.0, 0xf2c53d, -0.8, 2.2, 0); caja(g, 0.35, 2.0, 0.35, 0x8a6a44, 0.8, 1.0, 0); caja(g, 1.6, 1.1, 0.3, 0xd8cfc0, 0.8, 2.3, 0); }
  if (i === 6) { caja(g, 3.2, 1.2, 1.0, 0xb8a888, 0, 1.6, 0, 0.25); bola(g, 1.1, 0x7aa85e, -1.4, 0.6, 0.6); bola(g, 0.9, 0x8ab86a, 1.5, 0.5, -0.4); }
  if (i === 7) { cil(g, 1.1, 0.7, 0.9, 0x3d7bd9, 0, 0.45, 0, 14); const a2 = bola(g, 0.9, 0xffffff, 0, 0.95, 0); a2.scale.y = 0.45; bola(g, 0.65, 0xf2c53d, 0, 2.4, 0); }

  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#e8b088', iris: '#2e2a26', pelo: '#1f1a14', estiloPelo: 'corto', ropa: '#b8452e', vestido: '#d98a3d', acento: '#f2c53d', camisa: '#f7ead0' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'preocupada', 'normal', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -9);
FND.sombra(scene, { x: -5.4, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 6, 7];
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
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = VISIBLES.includes(b);
  beatGrupos.forEach((g, i) => {
    g.visible = (i === b);
    if (g.visible) { g.scale.setScalar(0.7 + 0.3 * kBeat); g.position.y = Math.sin(t * 2 + i) * 0.08; }
  });

  hero.userData.cuenco.position.y = Math.sin(t * 2.2) * 0.08;
  hero.userData.cuenco.rotation.y = Math.sin(t * 0.9) * 0.25;
  hero.rotation.y = Math.sin(t * 0.4) * 0.03;
  hero.position.y = Math.sin(t * 1.1) * 0.05;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
