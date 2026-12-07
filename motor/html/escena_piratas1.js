// ================= PIRATAS1 · CHING SHIH, LA PIRATA MÁS TEMIDA DE LA HISTORIA =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xbfe0ea, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#2e7ab8', medio: '#9fd4e8', abajo: '#ffe0b0', nubes: 9, semilla: 53 });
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
// ---------- entorno en 3 capas + ambiente vivo (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x3d7bd9, ancho: 360, alto: 56, y: 15, z: -125, semilla: 53 });
  FND.suelo(scene, { color: 0x2e8ab0, radio: 72, x: 0, z: -25, y: -0.02, rep: 8, semilla: 53 });
  const pr0 = FND.prop('banderines', { semilla: 6 }); pr0.position.set(0, 0, -24); entorno.add(pr0);
  const pr1 = FND.prop('caja', { semilla: 4 }); pr1.position.set(13, 0, -8); entorno.add(pr1);
  const pr2 = FND.prop('caja', { semilla: 9 }); pr2.position.set(-14, 0, -10); entorno.add(pr2);
  const pr3 = FND.prop('farol', { h: 4.2 }); pr3.position.set(-10, 0, -17); entorno.add(pr3);
  const pr4 = FND.prop('roca', { r: 0.9, semilla: 6 }); pr4.position.set(17, 0, -15); entorno.add(pr4);
  const pr5 = FND.prop('cartel', { texto: 'PUERTO', semilla: 3 }); pr5.position.set(-17, 0, -20); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 38, color: 0xffffff, size: 0.4, centro: [0, 6, -14], dims: [38, 10, 22], vel: 0.5, opacidad: 0.5, semilla: 53 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2, 0, -13); scene.add(tema);
{
  caja(tema, 8.5, 2.2, 3.0, 0x7a4a26, 0, 1.2, 0);
  caja(tema, 7.2, 1.0, 2.6, 0x8a5a30, 0, 2.7, 0);
  const proa = caja(tema, 2.0, 1.8, 2.6, 0x7a4a26, 5.0, 1.5, 0); proa.rotation.z = 0.35;
  cil(tema, 0.22, 0.28, 8.6, 0x6e4525, 0, 6.4, 0, 10);
  const vela = caja(tema, 4.6, 3.8, 0.12, 0xf7f1de, 0.4, 6.6, 0.35); tema.userData.vela = vela;
  caja(tema, 3.4, 2.6, 0.12, 0xe8dcc4, 0.3, 3.9, 0.35);
  const bandera = caja(tema, 1.7, 1.1, 0.08, 0x2a2f38, 1.0, 10.6, 0); tema.userData.bandera = bandera;
  for (const bx of [-3, -1, 1.6, 3.2]) cil(tema, 0.55, 0.55, 1.1, 0xa5763a, bx, 3.6, -0.9, 10);
}
FND.sombra(scene, { x: 2, z: -13, r: 4.6, op: 0.35 });
// ---------- EXTRA plano 6 (índice 5): la flota imperial viene a detenerla ----------
// Grupo visible SOLO en ese beat: juncos de guerra lejanos, cañón, barriles,
// espuma y gaviotas llenan el tiro sin tocar los demás planos.
const extra5 = new THREE.Group(); scene.add(extra5);
const flota = new THREE.Group(); extra5.add(flota);
function junco(padre, x, z, s) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); padre.add(g);
  caja(g, 7.5, 1.7, 2.4, 0x54423a, 0, 0.9, 0);
  caja(g, 6.2, 1.1, 2.1, 0x63503f, 0, 2.2, 0);
  cil(g, 0.16, 0.2, 9.5, 0x4a3826, 0, 6.5, 0, 8);
  caja(g, 4.6, 3.9, 0.14, 0xd9cfb4, 0.3, 7.0, 0.3);
  for (let i = 0; i < 4; i++) caja(g, 4.7, 0.2, 0.2, 0x8a6a4a, 0.3, 5.5 + i * 1.0, 0.42);
  caja(g, 1.5, 1.0, 0.08, 0xb03030, 0.95, 11.6, 0);
  return g;
}
junco(flota, 10, -40, 1.15);
junco(flota, 19.5, -52, 1.5);
junco(flota, 3.5, -33, 0.8);
junco(flota, 14, -38, 1.0);
junco(flota, 6, -45, 1.3);
{ // cañón, balas y barriles de pólvora en cubierta (capa media)
  caja(extra5, 1.9, 0.7, 1.3, 0x6e4525, -1.5, 0.4, -8.5);
  const tuboC = cil(extra5, 0.26, 0.36, 2.7, 0x2e343c, -1.2, 1.25, -8.5, 10); tuboC.rotation.z = 1.05;
  const ru1 = cil(extra5, 0.48, 0.48, 0.18, 0x8a5a30, -2.2, 0.48, -7.8, 12); ru1.rotation.x = Math.PI / 2;
  const ru2 = cil(extra5, 0.48, 0.48, 0.18, 0x8a5a30, -2.2, 0.48, -9.2, 12); ru2.rotation.x = Math.PI / 2;
  bola(extra5, 0.36, 0x23282e, 0.7, 0.36, -7.4); bola(extra5, 0.36, 0x23282e, 1.45, 0.36, -7.7);
  bola(extra5, 0.36, 0x23282e, 1.05, 0.36, -6.9); bola(extra5, 0.36, 0x23282e, 1.05, 0.95, -7.35);
  cil(extra5, 0.55, 0.55, 1.1, 0xa5763a, -3.4, 0.55, -6.2, 10);
  cil(extra5, 0.55, 0.55, 1.1, 0x9a6a34, -2.3, 0.55, -5.5, 10);
  cil(extra5, 0.55, 0.55, 1.1, 0xa5763a, -2.9, 1.65, -5.9, 10);
  const prCaja5 = FND.prop('caja', { semilla: 12 }); prCaja5.position.set(5.2, 0, -8.2); extra5.add(prCaja5);
  const aro5 = new THREE.Mesh(new THREE.TorusGeometry(0.72, 0.17, 8, 20), TOON(0xc9a86a));
  aro5.rotation.x = Math.PI / 2; aro5.position.set(-7.8, 0.2, -4.6); extra5.add(aro5);
  const farol5 = FND.prop('farol', { h: 3.2 }); farol5.position.set(-8.8, 0, -4.2); extra5.add(farol5);
}
{ // espuma sobre el mar (capa media/baja) y gaviotas + nubes (capa alta)
  const espumas = [[-4, -11], [1, -18], [6, -9], [10, -16], [-1, -24], [13, -24], [4, -27], [-7, -17], [8, -21], [0, -13], [15, -30], [-5, -28]];
  for (const [ex, ez] of espumas) { const e = bola(extra5, 0.85, 0xeaf7ff, ex, 0.1, ez); e.scale.set(1.7, 0.26, 0.8); }
  for (const [gx, gy, gz] of [[5, 13, -30], [7.5, 14.5, -35], [2.5, 15, -38]]) {
    const ala1 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx - 0.42, gy, gz); ala1.rotation.z = 0.45;
    const ala2 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx + 0.42, gy, gz); ala2.rotation.z = -0.45;
  }
  const nub1 = FND.prop('nube', { t: 3.4, x: 9 }); nub1.position.set(9, 17.5, -46); extra5.add(nub1);
  const nub2 = FND.prop('nube', { t: 2.6, x: 21 }); nub2.position.set(21, 20, -60); extra5.add(nub2);
  FND.particulas(extra5, { n: 42, color: 0xffffff, size: 0.45, centro: [1, 3.5, -13], dims: [30, 6, 20], vel: 0.7, opacidad: 0.6, semilla: 91 });
  // refuerzo del NUEVO encuadre del índice 5: la cámara mira desde (-7,6,1)
  // hacia (8,5,-30), así que la espuma, las nubes y las gaviotas extra van
  // sobre ese corredor (personaje -> su barco -> flota centrada al fondo)
  const espumas2 = [[-2, -14], [3, -20], [8, -24], [12, -28], [0, -26], [6, -15], [11, -19], [-5, -20], [14, -33], [4, -31], [9, -36], [-3, -29]];
  for (const [ex, ez] of espumas2) { const e = bola(extra5, 0.8, 0xdff2ff, ex, 0.1, ez); e.scale.set(1.8, 0.26, 0.85); }
  const nub3 = FND.prop('nube', { t: 3.0, x: 16 }); nub3.position.set(16, 15, -38); extra5.add(nub3);
  const nub4 = FND.prop('nube', { t: 3.8, x: 12 }); nub4.position.set(12, 18.5, -52); extra5.add(nub4);
  for (const [gx, gy, gz] of [[12, 14, -36], [15, 16, -42], [9, 12.5, -31]]) {
    const ala1 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx - 0.42, gy, gz); ala1.rotation.z = 0.45;
    const ala2 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx + 0.42, gy, gz); ala2.rotation.z = -0.45;
  }
  FND.particulas(extra5, { n: 36, color: 0xffffff, size: 0.5, centro: [7, 5, -22], dims: [26, 9, 20], vel: 0.7, opacidad: 0.6, semilla: 93 });
}

// ---------- personaje chibi ----------
const CFG_P = { piel: '#f6c89f', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'trenzas', ropa: '#8a2432', acento: '#ffd83d', vestido: '#39404d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'feliz', 'sorpresa', 'normal', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -7.6);
FND.sombra(scene, { x: -5.6, z: -7.6, r: 1.9, op: 0.4 });
// ---- camara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [14, 10, 8], p1: [11, 8.5, 3], l0: [3, 7, -28], l1: [3, 7, -28] },
  { p0: [-11, 7, 2], p1: [-8.5, 6, -2], l0: [1, 4, -13], l1: [1, 4, -13] },
  { p0: [5.5, 3.8, -3], p1: [4.6, 3.4, -5.5], l0: [1.5, 2.6, -12.5], l1: [1.5, 2.6, -12.5] },
  { p0: [-8, 6.2, 3], p1: [-6.8, 5.6, 0], l0: [8, 5, -30], l1: [8, 5, -30] },
  { p0: [18, 12, 13], p1: [14.5, 10, 8], l0: [0, 7.5, -15], l1: [0, 7.5, -15] },
  { p0: [16, 11, 12], p1: [20, 13, 18], l0: [0, 7, -20], l1: [0, 7, -20] },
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
  pers.material.map = TEX_P[b];
  pers.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  pers.visible = (b !== 3);

  extra5.visible = (b === 5);
  flota.position.y = Math.sin(t * 1.1 + 1) * 0.18;
  flota.rotation.z = Math.sin(t * 0.7) * 0.012;

  tema.position.y = Math.sin(t * 1.3) * 0.28;
  tema.rotation.z = Math.sin(t * 0.9) * 0.045;
  tema.rotation.y = Math.sin(t * 0.4) * 0.08;
  tema.userData.vela.scale.x = 1 + Math.sin(t * 2.0) * 0.05;
  tema.userData.bandera.rotation.y = Math.sin(t * 3.4) * 0.4;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
