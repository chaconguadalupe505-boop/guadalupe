// ================= sabor3 · EL FUGU, EL PEZ GLOBO QUE SOLO UN CHEF CON LICENCIA PUEDE SERVIR =================
// Sabor Imposible: escena del motor v2 (9:16, 3 capas, ambiente vivo, 8 planos
// distintos y el 8 como eco del 1 para el bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xcfe8e0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#3d9ab5', medio: '#a8dfe8', abajo: '#ffe8c8', nubes: 8, semilla: 15 });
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
  FND.capaLejana(scene, { tema: 'mar', color: 0x3d8aa5, ancho: 360, alto: 56, y: 15, z: -125, semilla: 15 });
  FND.suelo(scene, { color: 0xb5854d, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 15 });
  const mesa1 = FND.prop('mesa', {}); mesa1.position.set(0, 0, -18); entorno.add(mesa1);
  const silla1 = FND.prop('silla', {}); silla1.position.set(-4, 0, -14); entorno.add(silla1);
  const silla2 = FND.prop('silla', {}); silla2.position.set(5, 0, -14); entorno.add(silla2);
  const vent1 = FND.prop('ventana', {}); vent1.position.set(-13, 0, -26); entorno.add(vent1);
  const cartel1 = FND.prop('cartel', { texto: 'FUGU', semilla: 9 }); cartel1.position.set(13, 0, -22); cartel1.rotation.y = -0.3; entorno.add(cartel1);
  const farol1 = FND.prop('farol', { h: 4.0 }); farol1.position.set(-17, 0, -12); entorno.add(farol1);
  const libros1 = FND.prop('libros', { semilla: 7 }); libros1.position.set(16, 0, -16); entorno.add(libros1);
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
  FND.particulas(scene, { n: 40, color: 0xd8f4ff, size: 0.45, centro: [0, 7, -14], dims: [36, 12, 22], vel: 0.35, opacidad: 0.5, semilla: 26 });
}
// pez globo del tema: cuerpo redondo con pinchos, ojos y cola, sobre su plato
const tema = new THREE.Group(); scene.add(tema);
cil(tema, 3.4, 3.4, 0.35, 0xf7f1de, 1, 3.1, -13, 24);
const pez = new THREE.Group(); pez.position.set(1, 4.6, -13); tema.add(pez);
bola(pez, 1.9, 0xf2d06b, 0, 0, 0);
bola(pez, 0.32, 0x20202a, -0.8, 0.6, 1.65);
bola(pez, 0.32, 0x20202a, 0.8, 0.6, 1.65);
for (let i = 0; i < 10; i++) { const a = i / 10 * Math.PI * 2; cil(pez, 0.05, 0.12, 0.7, 0xd8a83d, Math.cos(a) * 1.8, Math.sin(a) * 1.8, -0.4, 6); }
const colaP = caja(pez, 1.4, 1.6, 0.25, 0xe8b64c, 0, 0, -2.1); colaP.rotation.x = 0.4;
FND.sombra(tema, { x: 1, z: -13, r: 3.6, op: 0.4 });
const laminas = [];
for (let i = 0; i < 5; i++) { const lm = cil(tema, 0.65, 0.65, 0.12, 0xfff3f8, -4.5 + i * 1.5, 3.35, -9, 14); laminas.push(lm); }
// personaje chibi de cabeza grande
const CFG_N = { piel: '#f6c89f', iris: '#6e4525', pelo: '#20202a', estiloPelo: 'gorroPanadero', ropa: '#efe9dc', acento: '#b5502f', camisa: '#f7f1de' };
const CARAS_N = ['sorpresa','normal','sorpresa','feliz','normal','feliz','normal','sorpresa'];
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
  pez.scale.setScalar(b >= 4 ? 1 + Math.sin(t * 2) * 0.08 : 1);
  pez.rotation.y = Math.sin(t * 0.7) * 0.25;
  for (let i = 0; i < laminas.length; i++) laminas[i].visible = b >= 5;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
