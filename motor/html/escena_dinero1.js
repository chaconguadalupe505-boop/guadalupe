// ================= DINERO1 =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8eac8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#7ab84a', medio: '#c8eab8', abajo: '#f7fad8', nubes: 9, semilla: 130 });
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
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x8ab86a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 132 });
  for (const [nx, ny, nz, nt] of [[-52, 40, -130, 4.6], [38, 46, -140, 5.6], [86, 36, -120, 3.6]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); scene.add(nb);
  }
  FND.suelo(scene, { color: 0xa8b89a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 5 });
  const arbolL = FND.prop('arbol', { h: 6.4, semilla: 14 }); arbolL.position.set(-21, 0, -27); entorno.add(arbolL);
  const roca1 = FND.prop('roca', { r: 1.15, semilla: 3 }); roca1.position.set(-13.5, 0, -4); entorno.add(roca1);
  const farol = FND.prop('farol', { h: 4.4 }); farol.position.set(-9.5, 0, -18); entorno.add(farol);
  const cartel = FND.prop('cartel', { texto: 'TEMA', semilla: 6 }); cartel.position.set(11, 0, -21); cartel.rotation.y = -0.35; entorno.add(cartel);
  const arb = FND.prop('arbusto', { semilla: 8 }); arb.position.set(17, 0, -22); entorno.add(arb);
  const planta1 = FND.prop('planta', { semilla: 12 }); planta1.position.set(6.5, 0, -7); entorno.add(planta1);
  FND.pasto(entorno, { n: 120, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 21 });
  FND.floresCampo(entorno, { n: 26, cx: 0, cz: -16, rx: 27, rz: 13, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 33 });
  FND.particulas(scene, { n: 42, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 17 });
  FND.marcoFrente(scene, { semilla: 4 });
}

const billete = new THREE.Group(); billete.position.set(2,3,-16); scene.add(billete);
caja(billete,11,5.6,0.3,0x7ab84a,0,0,0); caja(billete,10.2,4.8,0.35,0xa8d86a,0,0,0); bola(billete,1.3,0xf2e8c8,0,0,0.3); caja(billete,2.4,1.1,0.35,0xc9a227,-3.6,1.8,0); caja(billete,2.4,1.1,0.35,0xc9a227,3.6,-1.8,0);
FND.sombra(scene,{x:2,z:-16,r:6,op:0.3});
const cartera = new THREE.Group(); cartera.position.set(-8,0.8,-11); scene.add(cartera);
caja(cartera,2.8,1.7,0.8,0x8a5a2a,0,0,0,0.4); caja(cartera,1,0.6,0.9,0xc9a227,0.6,0.2,0,0.4);
const mochila = new THREE.Group(); mochila.position.set(9,0,-12); scene.add(mochila);
caja(mochila,2.6,3.4,1.6,0x3d7bd9,0,1.7,0); caja(mochila,1.8,1.4,0.5,0xf2a03d,0,1.2,1); caja(mochila,2,0.7,1.7,0x2e5a8a,0,3.6,0);
FND.sombra(scene,{x:9,z:-12,r:2.2,op:0.4});
const monedas = new THREE.Group(); monedas.position.set(-3,0.3,-19); scene.add(monedas);
for(let i=0;i<5;i++) cil(monedas,0.8,0.8,0.25,0xf2c53d,-2+i*1.1,0.15+(i%2)*0.3,0,14);
const gTema=[billete,billete,billete,mochila,billete,billete,cartera,billete];
const CFG_N = { piel: '#a87a4a', iris: '#2a1e0e', pelo: '#101010', estiloPelo: 'corto', ropa: '#2e7a4a', vestido: '#f2e8c8', acento: '#c9a227', camisa: '#f7f1de' };
const CARAS_N = ['sorpresa','normal','normal','sorpresa','normal','normal','feliz','feliz'];
const TEX_N = CARAS_N.map(c => texCfg({ ...CFG_N, cara: c }));
const nina = persona(scene, TEX_N[0], -4.6, 0, -9);
FND.sombra(scene, { x: -4.6, z: -9, r: 1.9, op: 0.4 });
const PLANOS = [
  { p0: [20, 13, 18], p1: [16, 11, 12], l0: [0, 7, -20], l1: [0, 7, -20] },
  { p0: [8, 5.5, 1], p1: [6.5, 4.8, -2], l0: [-1.6, 2.4, -10.6], l1: [-1.6, 2.4, -10.6] },
  { p0: [13, 9, 6], p1: [11, 8, 2], l0: [4, 6, -30], l1: [4, 6, -30] },
  { p0: [9, 7, 3], p1: [7.5, 6.2, -1], l0: [0, 4, -13], l1: [0, 4, -13] },
  { p0: [6, 4.2, -2], p1: [5, 3.8, -4], l0: [0, 2.2, -12], l1: [0, 2.2, -12] },
  { p0: [10, 6.5, 2], p1: [8.5, 5.8, -1], l0: [-1, 3.4, -11], l1: [-1, 3.4, -11] },
  { p0: [17, 11, 12], p1: [14, 9.5, 7], l0: [0, 7, -14], l1: [0, 7, -14] },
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
  for (let i = 0; i < gTema.length; i++) gTema[i].visible = true;
  const activo = gTema[b];
  if (activo) activo.scale.setScalar(0.92 + suave(clamp01((t - STARTS[b]) / 3)) * 0.08 + Math.sin(t * 2) * 0.01);
  billete.rotation.y = Math.sin(t*0.9)*0.22; billete.position.y = 3 + Math.sin(t*1.6)*0.2; mochila.rotation.y = Math.sin(t*1.1)*0.15; monedas.rotation.y = t*0.4;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
