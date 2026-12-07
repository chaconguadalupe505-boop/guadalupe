// ================= HISTORIA1 =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xf2d492, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#e8a33d', medio: '#f7d98a', abajo: '#fff0c0', nubes: 9, semilla: 31 });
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
  FND.capaLejana(scene, { tema: 'montanas', color: 0xd9a75a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 33 });
  for (const [nx, ny, nz, nt] of [[-52, 40, -130, 4.6], [38, 46, -140, 5.6], [86, 36, -120, 3.6]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); scene.add(nb);
  }
  FND.suelo(scene, { color: 0xd9b96a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 5 });
  const arbolL = FND.prop('arbol', { h: 6.4, semilla: 14 }); arbolL.position.set(-21, 0, -27); entorno.add(arbolL);
  const roca1 = FND.prop('roca', { r: 1.15, semilla: 3 }); roca1.position.set(-13.5, 0, -4); entorno.add(roca1);
  const farol = FND.prop('farol', { h: 4.4 }); farol.position.set(-9.5, 0, -18); entorno.add(farol);
  const cartel = FND.prop('cartel', { texto: 'TEMA', semilla: 6 }); cartel.position.set(11, 0, -21); cartel.rotation.y = -0.35; entorno.add(cartel);
  const arb = FND.prop('arbusto', { semilla: 8 }); arb.position.set(17, 0, -22); entorno.add(arb);
  const planta1 = FND.prop('planta', { semilla: 12 }); planta1.position.set(6.5, 0, -7); entorno.add(planta1);
  FND.pasto(entorno, { n: 120, cx: 0, cz: -17, rx: 30, rz: 15, evitar: { x: 0, z: -12, r: 3.6 }, semilla: 21 });
  FND.floresCampo(entorno, { n: 26, cx: 0, cz: -16, rx: 27, rz: 13, evitar: { x: 0, z: -12, r: 3.2 }, semilla: 33 });
  FND.particulas(scene, { n: 42, color: 0xffe98a, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 17 });
  FND.marcoFrente(scene, { semilla: 4 });
}

const piramide = new THREE.Group(); piramide.position.set(14,0,-34); scene.add(piramide);
caja(piramide,16,4,16,0xd9b96a,0,2,0); caja(piramide,12,4,12,0xe0c078,0,6,0); caja(piramide,8,4,8,0xe8cc88,0,10,0); caja(piramide,4,3,4,0xf2d492,0,13.5,0);
FND.sombra(scene,{x:14,z:-34,r:9,op:0.35});
const mascara = new THREE.Group(); mascara.position.set(3,2.6,-13); scene.add(mascara);
bola(mascara,1.7,0xf2c53d,0,0,0); caja(mascara,2.6,0.7,0.4,0x2e5a8a,0,1.1,0.9); caja(mascara,0.5,1.6,0.4,0x2e5a8a,-0.8,-0.6,1.2); caja(mascara,0.5,1.6,0.4,0x2e5a8a,0.8,-0.6,1.2);
FND.sombra(scene,{x:3,z:-13,r:2.4,op:0.4});
const sarcofago = new THREE.Group(); sarcofago.position.set(-9,0,-16); scene.add(sarcofago);
caja(sarcofago,3,6,1.6,0x8a6a2a,0,3,0); caja(sarcofago,3.4,1,1.8,0xf2c53d,0,6.2,0); bola(sarcofago,0.9,0x2e5a8a,0,4.6,1);
FND.sombra(scene,{x:-9,z:-16,r:2.6,op:0.4});
const gTema=[piramide,mascara,sarcofago,piramide,mascara,sarcofago,mascara,piramide];
const CFG_N = { piel: '#c68642', iris: '#3a2a18', pelo: '#1f1a14', estiloPelo: 'gorra', ropa: '#c9a227', vestido: '#f2d06b', acento: '#2e5a8a', camisa: '#f7ead0' };
const CARAS_N = ['sorpresa','normal','normal','sorpresa','sorpresa','feliz','normal','feliz'];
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
  mascara.rotation.y = Math.sin(t*1.2)*0.3; mascara.position.y = 2.6 + Math.sin(t*2)*0.15; sarcofago.rotation.y = suave(clamp01((t-STARTS[Math.max(0,b-1)])/4))*0.4;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
