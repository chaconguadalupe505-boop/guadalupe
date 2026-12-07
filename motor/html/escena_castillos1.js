// ================= CASTILLOS EN 60 · NEUSCHWANSTEIN, EL CASTILLO DE DISNEY =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xd8e4f0, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xf0f6ff, 0x5a7a4a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff2d8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#6aa8dc', medio: '#c4e0f2', abajo: '#f7ead0', nubes: 11, semilla: 13 });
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
const mundo = new THREE.Group(); scene.add(mundo);
{

  FND.capaLejana(scene, { tema: 'montanas', color: 0x7a94b8, ancho: 370, alto: 60, y: 17, z: -128, semilla: 21 });
  FND.suelo(scene, { color: 0x6aa348, radio: 74, x: 0, z: -25, y: -0.02, rep: 6, semilla: 7 });
  const arbolC1 = FND.prop('arbol', { h: 6.8, semilla: 14 }); arbolC1.position.set(-22, 0, -28); mundo.add(arbolC1);
  const arbolC2 = FND.prop('arbol', { h: 5.6, semilla: 29 }); arbolC2.position.set(23, 0, -30); mundo.add(arbolC2);
  const farolC = FND.prop('farol', { h: 4.4 }); farolC.position.set(-10, 0, -16); mundo.add(farolC);
  const cercaC = FND.prop('cerca', { n: 6, semilla: 5 }); cercaC.position.set(13, 0, -19); cercaC.rotation.y = -0.3; mundo.add(cercaC);
  const bandC = FND.prop('banderines', { ancho: 12, alto: 5, semilla: 8 }); bandC.position.set(0, 0, -6); mundo.add(bandC);
  FND.pasto(mundo, { n: 130, cx: 0, cz: -16, rx: 29, rz: 14, evitar: { x: 0, z: -14, r: 7 }, semilla: 43 });
  FND.floresCampo(mundo, { n: 30, cx: 0, cz: -15, rx: 25, rz: 12, evitar: { x: 0, z: -14, r: 6 }, semilla: 53 });
  FND.particulas(scene, { n: 36, color: 0xfff2b0, size: 0.45, centro: [0, 8, -15], dims: [36, 13, 22], vel: 0.3, opacidad: 0.45, semilla: 63 });
 
}
// ---------- props DEL TEMA ----------

const tema = new THREE.Group(); tema.position.set(0, 0, -17); scene.add(tema);
FND.sombra(tema, { x: 0, z: 0, r: 8.5, op: 0.35 });
{
  caja(tema, 13, 6.5, 5.5, 0xe8e2d4, 0, 3.25, 0);
  caja(tema, 13.6, 0.9, 6.1, 0xb8b0a0, 0, 6.9, 0);
  const tejado = cil(tema, 0.05, 5.2, 3.4, 0x3d5a8a, 0, 9, 0, 4); tejado.rotation.y = Math.PI / 4; tejado.scale.z = 0.55;
  for (const tx of [-5.4, 5.4, 0]) {
    const alt = tx === 0 ? 12.5 : 10;
    cil(tema, 1.5, 1.7, alt, 0xded8ca, tx, alt / 2, tx === 0 ? -1 : 1.6, 14);
    const cono = cil(tema, 0.06, 2.1, 3.6, 0x2e4a7a, tx, alt + 1.8, tx === 0 ? -1 : 1.6, 14); cono.userData.bandera = tx;
    const asta = cil(tema, 0.05, 0.05, 1.6, 0x8a5a2a, tx, alt + 4.4, tx === 0 ? -1 : 1.6, 6);
    const flag = caja(tema, 1.25, 0.7, 0.06, tx === 0 ? 0xd2483d : 0xf2c53d, tx + 0.65, alt + 4.9, tx === 0 ? -1 : 1.6);
    flag.userData.esBandera = true; tema.userData['flag' + tx] = flag;
  }
  for (const wx of [-3.6, 0, 3.6]) {
    const win = FND.prop('ventana', { ancho: 1.5, alto: 2.3, luz: 0xffdf9e }); win.position.set(wx, 3.1, 2.85); tema.add(win);
  }
  const puertaC = FND.prop('puerta', { ancho: 2.2, alto: 3.9, color: 0x6e4525 }); puertaC.position.set(0, 0, 3); tema.add(puertaC);
}
 
// personaje chibi cabeza grande
const CFG_P = { piel: '#f6c89f', iris: '#4a7a3a', pelo: '#b85a2a', estiloPelo: 'mono', ropa: '#7a4a9e', vestido: '#e77fb1', acento: '#f2c53d', camisa: '#f7f1de' };
const CARAS_P = ['sorpresa', 'feliz', 'normal', 'sorpresa', 'normal', 'feliz', 'feliz', 'sorpresa'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -6.4, 0, -7);
FND.sombra(scene, { x: -6.4, z: -7, r: 1.9, op: 0.4 });
// ---- cámara: 8 planos distintos, el 8 eco del 1 (bucle)
const PLANOS = [
  { p0: [20.0, 13.8, 18], p1: [16.0, 11.8, 12], l0: [0.0, 7.4, -20], l1: [0.0, 7.4, -20] },
  { p0: [8.0, 6.3, 1], p1: [6.5, 5.6, -2], l0: [-1.6, 2.8, -10.6], l1: [-1.6, 2.8, -10.6] },
  { p0: [13.0, 9.8, 6], p1: [11.0, 8.8, 2], l0: [4.0, 6.4, -30], l1: [4.0, 6.4, -30] },
  { p0: [9.0, 7.8, 3], p1: [7.5, 7.0, -1], l0: [0.0, 4.4, -13], l1: [0.0, 4.4, -13] },
  { p0: [6.0, 5.0, -2], p1: [5.0, 4.6, -4], l0: [0.0, 2.6, -12], l1: [0.0, 2.6, -12] },
  { p0: [10.0, 7.3, 2], p1: [8.5, 6.6, -1], l0: [-1.0, 3.8, -11], l1: [-1.0, 3.8, -11] },
  { p0: [17.0, 11.8, 12], p1: [14.0, 10.3, 7], l0: [0.0, 7.4, -14], l1: [0.0, 7.4, -14] },
  { p0: [16.0, 11.8, 12], p1: [20.0, 13.8, 18], l0: [0.0, 7.4, -20], l1: [0.0, 7.4, -20] },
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
  pers.visible = [true, true, false, true, true, true, true, true][b];

  tema.scale.setScalar(b === 0 ? 0.55 + suave(clamp01((t - STARTS[0]) / 3.2)) * 0.45 : 1);
  for (const k of ['flag-5.4', 'flag5.4', 'flag0']) {
    const f = tema.userData[k]; if (f) f.rotation.y = Math.sin(t * 3 + k.length) * 0.35;
  }
  tema.rotation.y = (b === 6) ? Math.sin(t * 0.4) * 0.05 : 0;
 
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
