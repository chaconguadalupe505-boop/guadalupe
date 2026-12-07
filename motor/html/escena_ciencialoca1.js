// ================= CIENCIALOCA1 =================
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0xe8e0c8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a7a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8ab86a', medio: '#d8eab8', abajo: '#fff2c8', nubes: 9, semilla: 75 });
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
  FND.capaLejana(scene, { tema: 'bosque', color: 0x7aa85a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 77 });
  for (const [nx, ny, nz, nt] of [[-52, 40, -130, 4.6], [38, 46, -140, 5.6], [86, 36, -120, 3.6]]) {
    const nb = FND.prop('nube', { t: nt, x: nx, semilla: Math.abs(nx) }); nb.position.set(nx, ny, nz); scene.add(nb);
  }
  FND.suelo(scene, { color: 0x8ab86a, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 5 });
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

const hormiga = new THREE.Group(); hormiga.position.set(4,0.9,-13); scene.add(hormiga);
bola(hormiga,0.9,0x8a2a1a,0,0,0); bola(hormiga,1.1,0xa83a22,1.3,0.1,0); bola(hormiga,0.7,0x6a1e12,-1.1,0.2,0); for(let i=0;i<3;i++){ cil(hormiga,0.07,0.07,1.4,0x3a140c,-0.4+i*0.7,-0.9,0.5,6); cil(hormiga,0.07,0.07,1.4,0x3a140c,-0.4+i*0.7,-0.9,-0.5,6); }
FND.sombra(scene,{x:4,z:-13,r:2.4,op:0.4});
const avispa = new THREE.Group(); avispa.position.set(-8,3.4,-12); scene.add(avispa);
bola(avispa,1,0xf2c53d,0,0,0); caja(avispa,0.5,1.7,1.7,0x2a2a2a,0.2,0,0); const ala=bola(avispa,0.8,0xd8ecff,0,0.9,0.7); ala.scale.set(1.2,0.2,0.7);
const lupa = new THREE.Group(); lupa.position.set(-3,2,-9); scene.add(lupa);
const anillo=bola(lupa,1.2,0xbfe6f2,0,0,0); anillo.scale.set(1,1,0.15); cil(lupa,0.14,0.14,1.8,0x8a5a2a,0.9,-1.2,0,8);
const termometro = new THREE.Group(); termometro.position.set(11,0,-20); scene.add(termometro);
caja(termometro,1.2,7,0.5,0xf7f1de,0,3.5,0); caja(termometro,0.7,2,0.6,0xd2483d,0,1.2,0); caja(termometro,0.7,1.4,0.6,0xf2a03d,0,3.6,0); caja(termometro,0.7,1.2,0.6,0xf2c53d,0,5.6,0);
const gTema=[hormiga,avispa,lupa,hormiga,avispa,hormiga,termometro,hormiga];
const CFG_N = { piel: '#e8b088', iris: '#3a5a2a', pelo: '#6a4a20', estiloPelo: 'mono', ropa: '#f7f1de', vestido: '#7ab84a', acento: '#d2483d', camisa: '#ffffff' };
const CARAS_N = ['sorpresa','normal','normal','sorpresa','sorpresa','normal','feliz','feliz'];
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
  avispa.position.y = 3.4 + Math.sin(t*3)*0.3; avispa.position.x = -8 + Math.sin(t*1.1)*1.4; hormiga.position.x = 4 + Math.sin(t*1.8)*0.8; lupa.rotation.z = Math.sin(t*1.3)*0.2; termometro.scale.y = 0.9 + Math.sin(t*1.5)*0.05;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
