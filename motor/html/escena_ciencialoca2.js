// ================= CIENCIA LOCA 60 · LA GOTA DE BREA, EL EXPERIMENTO MÁS LENTO DEL MUNDO =================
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
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#8a7ab8', medio: '#d8cfe8', abajo: '#fff2c8', nubes: 8, semilla: 501 });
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
  FND.capaLejana(scene, { tema: 'ciudad', color: 0x8a86a8, ancho: 360, alto: 56, y: 15, z: -125, semilla: 502 });
  FND.suelo(scene, { color: 0x9a8a72, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 503 });
  const p1 = FND.prop('mesa', { ancho: 4.2 }); p1.position.set(-8, 0, -14);  entorno.add(p1);
  const p2 = FND.prop('silla', {  }); p2.position.set(-11, 0, -12);  entorno.add(p2);
  const p3 = FND.prop('libros', { n: 4 }); p3.position.set(8, 0, -13);  entorno.add(p3);
  const p4 = FND.prop('ventana', { ancho: 3.4, alto: 4.4 }); p4.position.set(11, 0, -22);  entorno.add(p4);
  const p5 = FND.prop('puerta', { ancho: 2.4 }); p5.position.set(-13, 0, -22);  entorno.add(p5);
  const p6 = FND.prop('cartel', { texto: 'BREA', semilla: 51 }); p6.position.set(13, 0, -20); p6.rotation.y = -0.3; entorno.add(p6);
  const p7 = FND.prop('caja', {  }); p7.position.set(-16, 0, -10);  entorno.add(p7);
  const p8 = FND.prop('planta', { semilla: 52 }); p8.position.set(6, 0, -7);  entorno.add(p8);
  FND.particulas(scene, { n: 40, color: 0xfff2b0, size: 0.5, centro: [0, 7, -14], dims: [38, 13, 24], vel: 0.35, opacidad: 0.5, semilla: 504 });
}
// ---------- prop del tema ----------

const hero = new THREE.Group(); hero.position.set(0, 0, -17); scene.add(hero);
FND.sombra(hero, { x: 0, z: 0, r: 6, op: 0.35 });
// soporte de laboratorio
caja(hero, 0.4, 7.6, 0.4, 0x37424e, -2.8, 3.8, 0);
caja(hero, 3.4, 0.35, 0.35, 0x37424e, -1.2, 7.4, 0);
caja(hero, 2.6, 0.35, 1.6, 0x37424e, -2.8, 0.18, 0);
caja(hero, 7.5, 0.4, 3.4, 0x8a6a44, 0.6, 0.2, 0.6);
// embudo de cristal hero con brea negra
const embudo = new THREE.Group(); embudo.position.set(0.6, 4.4, 0); hero.add(embudo);
cil(embudo, 2.3, 0.35, 2.6, 0xbfe6f2, 0, 1.3, 0, 18);
cil(embudo, 0.32, 0.32, 1.9, 0xbfe6f2, 0, -0.9, 0, 12);
const brea = cil(embudo, 2.05, 0.5, 1.1, 0x1e1a22, 0, 1.85, 0, 18);
// la gota a punto de caer
const gota = bola(embudo, 0.55, 0x1e1a22, 0, -2.15, 0); gota.scale.set(0.75, 1.45, 0.75);
// vaso que espera debajo
cil(hero, 0.95, 0.75, 1.5, 0xbfe6f2, 0.6, 1.15, 0, 16);
bola(hero, 0.55, 0x1e1a22, 0.6, 0.55, 0);
// reloj gigante y calendario
const reloj = new THREE.Group(); reloj.position.set(5.6, 5.2, -1.5); hero.add(reloj);
const esfera = bola(reloj, 1.7, 0xf7f1de, 0, 0, 0); esfera.scale.z = 0.35;
cil(reloj, 0.09, 0.09, 1.15, 0x2a2628, 0, 0.5, 0.65, 6);
const aguja = cil(reloj, 0.09, 0.09, 1.4, 0xd2483d, 0.55, -0.2, 0.65, 6); aguja.rotation.z = 1.1;
const calendario = new THREE.Group(); calendario.position.set(-5.6, 3.4, -1); hero.add(calendario);
caja(calendario, 2.6, 3.0, 0.25, 0xffffff, 0, 0, 0);
caja(calendario, 2.6, 0.7, 0.25, 0xd2483d, 0, 1.5, 0.05);
for (let f = 0; f < 3; f++) for (let cc = 0; cc < 4; cc++) caja(calendario, 0.38, 0.38, 0.1, 0x9adbe8, -0.85 + cc * 0.57, 0.75 - f * 0.6, 0.16);
hero.userData.gota = gota; hero.userData.aguja = aguja; hero.userData.embudo = embudo;

// marcadores por beat: un elemento distinto por frase que ilustra la narración
const beatGrupos = [];
const COLORES_BEAT = [0x1e1a22, 0xbfe6f2, 0xd2483d, 0x8a6a44, 0x1e1a22, 0x2a2628, 0xfdf6d8, 0xf2c53d];
for (let i = 0; i < 8; i++) {
  const g = new THREE.Group(); g.position.set(-14 + i * 4.0, 0, -23 - (i % 2) * 3); scene.add(g);
  FND.sombra(g, { x: 0, z: 0, r: 1.4, op: 0.3 });

  if (i === 0) { const go = bola(g, 0.7, 0x1e1a22, 0, 1.8, 0); go.scale.set(0.75, 1.45, 0.75); cil(g, 0.3, 0.3, 1.2, 0xbfe6f2, 0, 3.1, 0, 10); }
  if (i === 1) { cil(g, 2.0, 0.4, 2.2, 0xbfe6f2, 0, 2.0, 0, 16); cil(g, 1.8, 0.55, 0.9, 0x1e1a22, 0, 2.6, 0, 16); }
  if (i === 2) { caja(g, 2.4, 2.8, 0.25, 0xffffff, 0, 1.6, 0); caja(g, 2.4, 0.65, 0.25, 0xd2483d, 0, 3.0, 0.05); caja(g, 1.4, 0.9, 0.3, 0xf7f1de, 0, 1.5, 0.1); }
  if (i === 3) { for (let k = 0; k < 4; k++) { const go2 = bola(g, 0.42, 0x1e1a22, -1.1 + k * 0.72, 1.6 + (k % 2) * 0.5, 0); go2.scale.set(0.75, 1.4, 0.75); } caja(g, 3.4, 0.3, 1.0, 0x8a6a44, 0, 0.4, 0); }
  if (i === 4) { cil(g, 1.5, 0.3, 1.9, 0xbfe6f2, 0, 2.6, 0, 14); const go3 = bola(g, 0.6, 0x1e1a22, 0, 1.15, 0); go3.scale.set(0.75, 1.6, 0.75); }
  if (i === 5) { caja(g, 1.9, 1.4, 0.9, 0x2a2628, 0, 1.9, 0); const ojo = bola(g, 0.5, 0xbfe6f2, 0, 1.95, 0.5); ojo.scale.z = 0.5; bola(g, 0.22, 0xd2483d, 0.75, 2.45, 0.45); }
  if (i === 6) { bola(g, 0.85, 0xfdf6d8, 0, 2.6, 0); const go4 = bola(g, 0.5, 0x1e1a22, -0.9, 1.1, 0.3); go4.scale.set(0.75, 1.4, 0.75); caja(g, 1.2, 1.6, 0.3, 0x37424e, 1.0, 0.8, 0); }
  if (i === 7) { const go5 = bola(g, 0.65, 0x1e1a22, 0, 2.0, 0); go5.scale.set(0.75, 1.45, 0.75); bola(g, 0.55, 0xf2c53d, 0, 3.3, 0); }

  beatGrupos.push(g);
}
// personaje chibi cabeza grande
const CFG_P = { piel: '#e8c8a8', iris: '#4a2a6a', pelo: '#e8e4da', estiloPelo: 'calvo', ropa: '#f7f1de', vestido: '#8a86a8', acento: '#5a4a8a', camisa: '#ffffff' };
const CARAS_P = ['sorpresa', 'normal', 'normal', 'sorpresa', 'preocupada', 'cansado', 'dormido', 'feliz'];
const TEX_P = CARAS_P.map(c => texCfg({ ...CFG_P, cara: c }));
const pers = persona(scene, TEX_P[0], -5.6, 0, -9);
FND.sombra(scene, { x: -5.6, z: -9, r: 1.9, op: 0.4 });
const VISIBLES = [0, 1, 2, 4, 5, 6, 7];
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

  hero.userData.gota.scale.y = 1.45 + Math.sin(t * 1.3) * 0.18 + kBeat * 0.25;
  hero.userData.gota.position.y = -2.15 - kBeat * 0.18;
  hero.userData.aguja.rotation.z = 1.1 + t * 0.25;
  hero.userData.embudo.rotation.y = Math.sin(t * 0.6) * 0.05;

  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
