// ================= ESPIAS1 · CHER AMI, LA PALOMA MENSAJERA QUE SALVÓ A DOSCIENTOS SOLDADOS =================
// Ronda 60 canales, motor v2: escenario propio en 3 capas, personaje chibi
// cabeza grande, props del tema animados y 8 planos distintos (el 8 eco del 1).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfd4c2, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a5a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6a8aa8', medio: '#c8d4c2', abajo: '#e8dcc0', nubes: 8, semilla: 64 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x5a7a4a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 64 });
  FND.suelo(scene, { color: 0x7a8a55, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 64 });
  const pr0 = FND.prop('arbol', { h: 6.2, semilla: 14 }); pr0.position.set(-20, 0, -26); entorno.add(pr0);
  const pr1 = FND.prop('arbol', { h: 5.2, semilla: 22 }); pr1.position.set(21, 0, -27); entorno.add(pr1);
  const pr2 = FND.prop('cerca', { semilla: 8 }); pr2.position.set(14, 0, -20); entorno.add(pr2);
  const pr3 = FND.prop('caja', { semilla: 5 }); pr3.position.set(-13, 0, -9); entorno.add(pr3);
  const pr4 = FND.prop('roca', { r: 1.0, semilla: 4 }); pr4.position.set(13, 0, -6); entorno.add(pr4);
  const pr5 = FND.prop('cartel', { texto: 'BOSQUE', semilla: 9 }); pr5.position.set(-16, 0, -19); entorno.add(pr5);
  FND.pasto(entorno, { n: 150, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 68 });
  FND.floresCampo(entorno, { n: 34, cx: 0, cz: -15, rx: 26, rz: 12, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 73 });
  FND.particulas(scene, { n: 34, color: 0xf2ead0, size: 0.4, centro: [0, 7, -14], dims: [36, 12, 22], vel: 0.35, opacidad: 0.45, semilla: 64 });
}
// ---------- props del tema ----------

const tema = new THREE.Group(); tema.position.set(-7, 6.5, -12); scene.add(tema);
{
  const cuerpo = bola(tema, 1.05, 0xb9c2cc, 0, 0, 0); cuerpo.scale.set(1.35, 1, 0.95);
  bola(tema, 0.52, 0x8fa3b8, 1.35, 0.55, 0);
  bola(tema, 0.13, 0xf2a03d, 1.85, 0.5, 0);
  const ala1 = caja(tema, 1.9, 0.14, 1.15, 0x9fb2c4, -0.2, 0.55, 0.95); ala1.rotation.x = 0.5; tema.userData.ala1 = ala1;
  const ala2 = caja(tema, 1.9, 0.14, 1.15, 0x9fb2c4, -0.2, 0.55, -0.95); ala2.rotation.x = -0.5; tema.userData.ala2 = ala2;
  const cola = caja(tema, 1.2, 0.1, 0.8, 0x7e93a8, -1.7, 0.05, 0); cola.rotation.z = -0.25;
  cil(tema, 0.16, 0.16, 0.55, 0xd2483d, 0.4, -0.75, 0.3, 8);
}

// ---------- personaje chibi ----------
const CFG_P = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'corto', ropa: '#5a6248', acento: '#e8b64c', camisa: '#d9d2b8' };
const CARAS_P = ['sorpresa', 'normal', 'preocupada', 'sorpresa', 'normal', 'preocupada', 'feliz', 'feliz'];
const TEX_P = CARAS_P.map(cara => texCfg({ ...CFG_P, cara }));
const pers = persona(scene, TEX_P[0], -5.4, 0, -8.2);
FND.sombra(scene, { x: -5.4, z: -8.2, r: 1.9, op: 0.4 });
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

  const vuelo = suave(clamp01((t - STARTS[0]) / Math.max(1, DUR)));
  tema.position.x = -7 + vuelo * 13 + Math.sin(t * 0.7) * 0.8;
  tema.position.y = 6.5 + Math.sin(t * 2.4) * 0.7 + ((b === 5) ? -1.2 : 0);
  tema.userData.ala1.rotation.x = 0.5 + Math.sin(t * 9) * 0.55;
  tema.userData.ala2.rotation.x = -0.5 - Math.sin(t * 9) * 0.55;
  tema.rotation.y = Math.sin(t * 0.7) * 0.15;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
