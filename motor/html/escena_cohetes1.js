// ================= COHETES1 · EL SATURNO V, EL COHETE MÁS POTENTE DE LA HISTORIA =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x2e3a5c, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#1c2a52', medio: '#5a6aa8', abajo: '#f2a65a', nubes: 5, semilla: 130 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x4a5a7a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 130 });
  FND.suelo(scene, { color: 0x6a7076, radio: 72, x: 0, z: -25, y: -0.02, rep: 7, semilla: 130 });
  const pr0 = FND.prop('luna', { semilla: 3 }); pr0.position.set(-16, 0, -60); entorno.add(pr0);
  const pr1 = FND.prop('cartel', { texto: 'APOLO', semilla: 35 }); pr1.position.set(13, 0, -19); entorno.add(pr1);
  const pr2 = FND.prop('caja', { semilla: 38 }); pr2.position.set(-13, 0, -10); entorno.add(pr2);
  const pr3 = FND.prop('farol', { h: 5.0 }); pr3.position.set(11, 0, -16); entorno.add(pr3);
  const pr4 = FND.prop('cerca', { semilla: 36 }); pr4.position.set(-17, 0, -21); entorno.add(pr4);
  const pr5 = FND.prop('libros', { semilla: 40 }); pr5.position.set(15, 0, -8); entorno.add(pr5);
  // suelo urbano o especial: sin pasto; la textura del suelo y los props dan el detalle
  FND.particulas(scene, { n: 50, color: 0xffe98a, size: 0.42, centro: [0, 9, -14], dims: [38, 16, 22], vel: 0.3, opacidad: 0.6, semilla: 130 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(2.5, 0, -14); scene.add(tema);
{
  caja(tema, 7.5, 1.0, 5.5, 0x8a94a0, 0, 0.5, 0);
  const cuerpo = new THREE.Group(); tema.add(cuerpo); tema.userData.cuerpo = cuerpo;
  cil(cuerpo, 1.35, 1.5, 6.4, 0xf2f4f6, 0, 4.2, 0, 16);
  caja(cuerpo, 2.75, 1.1, 2.75, 0x2a2f38, 0, 2.2, 0);
  cil(cuerpo, 1.05, 1.3, 3.4, 0xf2f4f6, 0, 9.0, 0, 16);
  caja(cuerpo, 2.15, 0.9, 2.15, 0x2a2f38, 0, 8.2, 0);
  cil(cuerpo, 0.55, 0.95, 2.6, 0xeef2f5, 0, 11.9, 0, 14);
  cil(cuerpo, 0.06, 0.55, 1.3, 0xd9dee2, 0, 13.8, 0, 10);
  const llama = new THREE.Mesh(new THREE.ConeGeometry(1.25, 3.4, 14), TOON(0xf27b2e)); llama.rotation.x = Math.PI; llama.position.set(0, -0.6, 0); cuerpo.add(llama); tema.userData.llama = llama;
  const llama2 = new THREE.Mesh(new THREE.ConeGeometry(0.7, 2.2, 12), TOON(0xffd83d)); llama2.rotation.x = Math.PI; llama2.position.set(0, -0.2, 0); cuerpo.add(llama2); tema.userData.llama2 = llama2;
  caja(tema, 0.8, 11, 0.8, 0xb5502f, 3.4, 5.5, 0);
  caja(tema, 2.6, 0.35, 0.35, 0xb5502f, 2.2, 8.6, 0);
  caja(tema, 2.6, 0.35, 0.35, 0xb5502f, 2.2, 5.4, 0);
}
FND.sombra(scene, { x: 2.5, z: -14, r: 4.4, op: 0.4 });

// ---------- personaje chibi ----------
const CFG_P = { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'corto', ropa: '#eef2f5', acento: '#d2483d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'normal', 'sorpresa', 'sorpresa', 'normal', 'sorpresa', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -6.2, 0, -7.2);
FND.sombra(scene, { x: -6.2, z: -7.2, r: 1.9, op: 0.4 });
// ---- camara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [14, 10, 8], p1: [11, 8.5, 3], l0: [3, 7, -28], l1: [3, 7, -28] },
  { p0: [-11, 7, 2], p1: [-8.5, 6, -2], l0: [1, 4, -13], l1: [1, 4, -13] },
  { p0: [5.5, 3.8, -3], p1: [4.6, 3.4, -5.5], l0: [1.5, 2.6, -12.5], l1: [1.5, 2.6, -12.5] },
  { p0: [-14, 6, 6], p1: [-11, 5.2, 2], l0: [0, 4.5, -14], l1: [0, 4.5, -14] },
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

  const sube = (b >= 5) ? suave(clamp01((t - STARTS[5]) / Math.max(1, DUR - STARTS[5]))) * 7 : 0;
  tema.userData.cuerpo.position.y = sube;
  const fuego = (b >= 2) ? 1 : 0.35;
  tema.userData.llama.scale.set(1, fuego * (1 + Math.sin(t * 11) * 0.18), 1);
  tema.userData.llama2.scale.set(1, fuego * (1 + Math.cos(t * 13) * 0.2), 1);
  if (b >= 2 && b <= 4) tema.position.x = 2.5 + Math.sin(t * 9) * 0.05;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
