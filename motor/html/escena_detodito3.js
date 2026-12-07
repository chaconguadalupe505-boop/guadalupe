// ================= detodito3 · POR QUÉ LOS GATOS CASI SIEMPRE CAEN DE PIE =================
// Detodito 60: escena del motor v2 (9:16, 3 capas, ambiente vivo, 8 planos
// distintos y el 8 como eco del 1 para el bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8ecc8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5fb2e8', medio: '#bfe6f2', abajo: '#ffedb8', nubes: 10, semilla: 29 });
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
  FND.capaLejana(scene, { tema: 'colinas', color: 0x9cc184, ancho: 360, alto: 56, y: 15, z: -125, semilla: 29 });
  FND.suelo(scene, { color: 0x77b255, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 29 });
  const arbolL = FND.prop('arbol', { h: 6.2, semilla: 14 }); arbolL.position.set(-20, 0, -26); entorno.add(arbolL);
  const arbolR = FND.prop('arbol', { h: 5.2, semilla: 27 }); arbolR.position.set(21, 0, -28); entorno.add(arbolR);
  const roca1 = FND.prop('roca', { r: 1.0, semilla: 3 }); roca1.position.set(-13, 0, -5); entorno.add(roca1);
  const cerca1 = FND.prop('cerca', {}); cerca1.position.set(13, 0, -20); entorno.add(cerca1);
  const planta1 = FND.prop('planta', { semilla: 12 }); planta1.position.set(4, 0, -8); entorno.add(planta1);
  FND.pasto(entorno, { n: 150, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 21 });
  FND.floresCampo(entorno, { n: 36, cx: 0, cz: -16, rx: 27, rz: 13, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 33 });
  FND.particulas(scene, { n: 46, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 51 });
}
// el gato del tema: cuerpo flexible que cae girando y aterriza sobre sus patas
const tema = new THREE.Group(); scene.add(tema);
caja(tema, 12, 0.5, 5, 0xb5502f, -8, 6.4, -20);
for (let i = 0; i < 6; i++) caja(tema, 1.7, 0.28, 5.2, 0x8a3d22, -13 + i * 2, 6.75, -20);
const gato = new THREE.Group(); gato.position.set(2, 7.5, -13); tema.add(gato);
{
  const cuerpo = bola(gato, 1.05, 0xf2a03d, 0, 0, 0); cuerpo.scale.set(1.35, 0.9, 0.9);
  bola(gato, 0.72, 0xf2a03d, 1.35, 0.45, 0);
  cil(gato, 0.14, 0.28, 0.55, 0xf2a03d, 1.05, 1.15, 0.35, 6); cil(gato, 0.14, 0.28, 0.55, 0xf2a03d, 1.6, 1.15, -0.35, 6);
  bola(gato, 0.16, 0x20202a, 1.55, 0.55, 0.3); bola(gato, 0.16, 0x20202a, 1.55, 0.55, -0.3);
  const colaG = cil(gato, 0.13, 0.18, 1.7, 0xe8912d, -1.6, 0.5, 0, 6); colaG.rotation.z = 1.1;
  for (const [px, pz] of [[0.7, 0.55], [0.7, -0.55], [-0.7, 0.55], [-0.7, -0.55]]) cil(gato, 0.16, 0.16, 0.9, 0xf2a03d, px, -0.85, pz, 6);
}
FND.sombra(tema, { x: 2, z: -13, r: 2.2, op: 0.4 });
// personaje chibi de cabeza grande
const CFG_N = { piel: '#e8a878', iris: '#3f7a3a', pelo: '#b5502f', estiloPelo: 'trenzas', ropa: '#3f9e4d', acento: '#ffd83d', vestido: '#57b84a', camisa: '#f7f1de' };
const CARAS_N = ['sorpresa','feliz','normal','feliz','sorpresa','normal','feliz','sorpresa'];
const TEX_N = CARAS_N.map(c => texCfg({ ...CFG_N, cara: c }));
const nina = persona(scene, TEX_N[0], -4.6, 0, -9);
FND.sombra(scene, { x: -4.6, z: -9, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [13, 9, 6], p1: [11, 8, 2], l0: [3, 6, -28], l1: [3, 6, -28] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [5, 3.6, -3], p1: [4.2, 3.2, -5], l0: [0.5, 3, -12.5], l1: [0.5, 3, -12.5] },
  { p0: [11, 6.8, 3], p1: [9, 6, 0], l0: [-1, 3.6, -12], l1: [-1, 3.6, -12] },
  { p0: [17, 11, 12], p1: [14, 9.5, 7], l0: [0, 7, -15], l1: [0, 7, -15] },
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
  nina.material.map = TEX_N[b];
  nina.position.y = PIE + Math.sin(t * 1.5) * 0.04;
  nina.visible = (b === 0 || b === 1 || b === 4 || b === 5 || b === 7);
  {
    const cae = (b >= 2 && b <= 5) ? suave(clamp01((t - STARTS[b]) / 4)) : 0;
    gato.position.y = b < 2 ? 7.5 : (b >= 6 ? 1.35 : 7.5 - cae * 6.15);
    gato.rotation.z = (b >= 2 && b <= 5) ? cae * Math.PI * 2 : 0;
    gato.rotation.y = Math.sin(t * 0.8) * 0.2;
  }
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
