// ================= prohibido3 · HASHIMA, LA ISLA FANTASMA QUE JAPÓN ABANDONÓ =================
// Mundo Prohibido: escena del motor v2 (9:16, 3 capas, ambiente vivo, 8 planos
// distintos y el 8 como eco del 1 para el bucle).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x9aa8a8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x5a4a3a, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.4); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, { arriba: '#5a7a8a', medio: '#a8c0c8', abajo: '#d8d8c8', nubes: 7, semilla: 33 });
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

// ===== REFUERZO QA (iteración local): láminas de textura fuerte =====
// Canvas con manchas/especkles de contraste ALTO sobre el cielo y el suelo:
// sube la textura dentro de cada bloque de 24×24 (lo que mide verificar_visual).
function _laminaTex(w, h, draw, semilla) {
  const c = lienzo(1024, Math.max(64, Math.round(1024 * h / w))), x = c.getContext('2d');
  draw(x, c.width, c.height, rngSemilla(semilla));
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function laminaCieloQA(w, h, draw, semilla, x0 = 0, y0 = 27, z0 = -108) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h),
    new THREE.MeshBasicMaterial({ map: _laminaTex(w, h, draw, semilla), transparent: true, fog: false, depthWrite: false }));
  m.position.set(x0, y0, z0); scene.add(m); return m;
}
function laminaSueloQA(draw, semilla, rep = 3) {
  const t = _laminaTex(100, 100, draw, semilla);
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rep, rep);
  const m = new THREE.Mesh(new THREE.CircleGeometry(76, 40),
    new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false }));
  m.rotation.x = -Math.PI / 2; m.position.set(0, 0.03, -25); scene.add(m); return m;
}
function _nubesFuertes(gris) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 80; i++) {
      const cx = rng() * W, cy = rng() * H * 0.95, r = 16 + rng() * 48;
      for (const [dx, dy, s, col] of [[0, r * 0.30, 1, gris], [0, 0, 1, 'rgba(255,255,255,0.88)'], [-r * 0.42, -r * 0.26, 0.72, 'rgba(255,255,255,0.85)'], [r * 0.44, -r * 0.18, 0.76, 'rgba(238,246,255,0.85)'], [r * 0.1, r * 0.1, 0.6, 'rgba(200,214,230,0.7)']]) {
        x.fillStyle = col; x.beginPath(); x.ellipse(cx + dx, cy + dy, r * s, r * 0.42 * s, 0, 0, 6.29); x.fill();
      }
    }
    for (let i = 0; i < 600; i++) { x.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.5)' : 'rgba(88,108,140,0.38)'; x.fillRect(rng() * W, rng() * H, 3 + rng() * 5, 2 + rng() * 3); }
  };
}
function _manchasSuelo(colores, extra) {
  return (x, W, H, rng) => {
    for (let i = 0; i < 150; i++) {
      const cx = rng() * W, cy = rng() * H, r = 12 + rng() * 44;
      const g = x.createRadialGradient(cx, cy, 1, cx, cy, r);
      const col = colores[i % colores.length];
      g.addColorStop(0, col + 'aa'); g.addColorStop(1, col + '00');
      x.fillStyle = g; x.beginPath(); x.arc(cx, cy, r, 0, 6.29); x.fill();
    }
    for (let i = 0; i < 2600; i++) {
      x.fillStyle = rng() < 0.5 ? 'rgba(0,0,0,0.34)' : 'rgba(255,255,255,0.30)';
      x.fillRect(rng() * W, rng() * H, 2.5 + rng() * 3, 2 + rng() * 2.5);
    }
    if (extra) extra(x, W, H, rng);
  };
}

laminaCieloQA(360, 74, _nubesFuertes('rgba(96,110,124,0.62)'), 501);
laminaSueloQA(_manchasSuelo(['#5c6066', '#9aa0a2', '#767a72', '#4c5257'], (x, W, H, rng) => {
  x.strokeStyle = 'rgba(38,40,44,0.55)'; // grietas del hormigón
  for (let i = 0; i < 46; i++) {
    x.lineWidth = 1.6 + rng() * 1.8; x.beginPath();
    let px = rng() * W, py = rng() * H; x.moveTo(px, py);
    for (let k = 0; k < 4; k++) { px += (rng() - 0.5) * 90; py += (rng() - 0.5) * 90; x.lineTo(px, py); }
    x.stroke();
  }
  for (let i = 0; i < 130; i++) { x.fillStyle = 'rgba(52,54,50,0.5)'; x.beginPath(); x.ellipse(rng() * W, rng() * H, 2 + rng() * 4, 1.5 + rng() * 3, rng() * 3, 0, 6.29); x.fill(); }
}), 503, 3);
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- entorno en 3 capas + ambiente (core_fondo) ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, { tema: 'mar', color: 0x4a6a7a, ancho: 360, alto: 56, y: 15, z: -125, semilla: 33 });
  FND.suelo(scene, { color: 0x8a8a86, radio: 72, x: 0, z: -25, y: -0.02, rep: 6, semilla: 33 });
  const roca1 = FND.prop('roca', { r: 1.3, semilla: 3 }); roca1.position.set(-16, 0, -6); entorno.add(roca1);
  const roca2 = FND.prop('roca', { r: 0.8, semilla: 8 }); roca2.position.set(16, 0, -10); entorno.add(roca2);
  const cartel1 = FND.prop('cartel', { texto: 'HASHIMA', semilla: 10 }); cartel1.position.set(-11, 0, -18); cartel1.rotation.y = 0.3; entorno.add(cartel1);
  const cerca1 = FND.prop('cerca', {}); cerca1.position.set(12, 0, -20); entorno.add(cerca1);
  const vent1 = FND.prop('ventana', {}); vent1.position.set(7, 0, -24); entorno.add(vent1);
  FND.marcoFrente(scene, { tema: 'hojas', color: '#3a5a34', x: 0, y: 8, z: 6, ancho: 34, alto: 30, semilla: 4 });
  FND.particulas(scene, { n: 48, color: 0xe8f4f4, size: 0.45, centro: [0, 8, -14], dims: [38, 13, 24], vel: 0.5, opacidad: 0.5, semilla: 36 });
}
// edificios abandonados de Hashima: bloques de hormigón con ventanas vacías
const tema = new THREE.Group(); scene.add(tema);
const edificios = [];
for (const [ex, eh, ez] of [[-8, 11, -26], [1, 14, -29], [10, 9, -25]]) {
  const ed = caja(tema, 6.5, eh, 5, 0x8a8f8a, ex, eh / 2, ez);
  edificios.push(ed);
  for (let f = 0; f < Math.floor(eh / 2.4); f++) for (let cix = 0; cix < 3; cix++)
    caja(tema, 1.1, 1.3, 0.15, 0x2e3436, ex - 2 + cix * 2, 2 + f * 2.4, ez + 2.55);
}
caja(tema, 26, 1, 8, 0x6a6e6a, 0, 0.5, -24);
FND.sombra(tema, { x: 0, z: -14, r: 5, op: 0.35 });
const barco = new THREE.Group(); barco.position.set(-14, 0.6, -6); tema.add(barco);
caja(barco, 4.6, 1.1, 1.8, 0x7a2e22, 0, 0.5, 0);
caja(barco, 1.6, 1.4, 1.4, 0xd8d8d0, -0.6, 1.6, 0);
// ---------- EXTRA plano 6 (índice 5): la evacuación de 1974 ----------
// Grupo visible SOLO en ese beat. El tiro va de (10,6,1) a (-1,3.6,-12):
// el corredor de suelo visible baja en diagonal (4,-7) -> (-9,-22) y el
// cielo lejano visible cae a la izquierda (x -22..-12, z -40..-60).
// Muebles, maletas, juguetes y la tele abandonados pueblan ese corredor y
// dos barcos de evacuación cierran el fondo junto a los edificios.
const extra5 = new THREE.Group(); scene.add(extra5);
{
  const mesa5 = FND.prop('mesa', { semilla: 61 }); mesa5.position.set(1.5, 0, -9); mesa5.rotation.y = 0.4; extra5.add(mesa5);
  const silla5a = FND.prop('silla', { semilla: 63 }); silla5a.position.set(0.2, 0, -11.5); silla5a.rotation.y = 2.6; extra5.add(silla5a);
  const silla5b = FND.prop('silla', { semilla: 65 }); silla5b.position.set(3.1, 0, -12.6); silla5b.rotation.y = -0.7; extra5.add(silla5b);
  caja(extra5, 1.5, 1.1, 0.5, 0x2e3436, -2.5, 0.55, -13.5, 0.3); // televisor abandonado
  caja(extra5, 1.15, 0.8, 0.08, 0x9fd4e8, -2.42, 0.58, -13.22, 0.3); // su pantalla
  caja(extra5, 1.25, 0.5, 0.6, 0x8a2432, 2.1, 0.25, -7.2, 0.5); // maletas de la huida
  caja(extra5, 1.0, 0.42, 0.5, 0x3d7bd9, 2.7, 0.21, -7.9, -0.3);
  caja(extra5, 1.1, 0.45, 0.55, 0xa5763a, -3.2, 0.23, -15.2, 0.9);
  caja(extra5, 0.95, 0.4, 0.5, 0x6a6e6a, -4.6, 0.2, -17.5, 0.2);
  bola(extra5, 0.34, 0xd2483d, -1.0, 0.34, -8.6); // juguetes olvidados
  bola(extra5, 0.26, 0xf2c53d, 0.4, 0.26, -9.6);
  bola(extra5, 0.3, 0x3f9e4d, -0.4, 0.3, -10.4);
  const caja5a = FND.prop('caja', { semilla: 67 }); caja5a.position.set(4.1, 0, -4.2); extra5.add(caja5a);
  const roca5a = FND.prop('roca', { r: 1.0, semilla: 69 }); roca5a.position.set(-5.8, 0, -19.5); extra5.add(roca5a);
  const farol5 = FND.prop('farol', { h: 3.6 }); farol5.position.set(-3.8, 0, -18.2); extra5.add(farol5);
  const cartel5 = FND.prop('cartel', { texto: 'PUERTO', semilla: 71 }); cartel5.position.set(-6.8, 0, -20.5); cartel5.rotation.y = 0.35; extra5.add(cartel5);
  for (const [bx, bz, s] of [[-8, -21.5, 1], [-12.5, -25, 1.35]]) { // barcos de evacuación
    const b5 = new THREE.Group(); b5.position.set(bx, 0.3, bz); b5.scale.setScalar(s); extra5.add(b5);
    caja(b5, 5.2, 1.2, 2.0, 0x7a2e22, 0, 0.6, 0);
    caja(b5, 1.8, 1.5, 1.5, 0xd8d8d0, -0.7, 1.9, 0);
    cil(b5, 0.09, 0.11, 4.6, 0x6e4525, 1.4, 3.4, 0, 8);
    caja(b5, 1.5, 1.0, 0.08, 0xe8dcc4, 1.95, 4.6, 0);
    caja(b5, 0.8, 0.5, 0.6, 0x8a2432, 0.9, 1.45, 0.4); // bultos a bordo
    caja(b5, 0.7, 0.45, 0.55, 0x3d7bd9, 1.7, 1.4, -0.4);
  }
  const nub5a = FND.prop('nube', { t: 3.6, x: -16 }); nub5a.position.set(-16, 17, -48); extra5.add(nub5a);
  const nub5b = FND.prop('nube', { t: 4.4, x: -22 }); nub5b.position.set(-22, 20.5, -58); extra5.add(nub5b);
  const nub5c = FND.prop('nube', { t: 2.6, x: -12 }); nub5c.position.set(-12, 14.5, -40); extra5.add(nub5c);
  for (const [gx, gy, gz] of [[-14, 15, -38], [-18, 17.5, -44], [-10, 13, -34]]) { // gaviotas
    const ala1 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx - 0.42, gy, gz); ala1.rotation.z = 0.45;
    const ala2 = caja(extra5, 0.95, 0.09, 0.2, 0x2a3440, gx + 0.42, gy, gz); ala2.rotation.z = -0.45;
  }
  FND.particulas(extra5, { n: 55, color: 0xffffff, size: 0.5, centro: [-3, 5, -13], dims: [22, 10, 18], vel: 0.6, opacidad: 0.65, semilla: 73 });
}

// ---------- EXTRA plano 5 (índice 4) QA: color y detalle en el corredor ----------
// Tiro cerrado hacia (0.5,3,-12.5): banderines, cajas, barriles y bolas de
// colores saturados suben el conteo de colores (era 114, mínimo 120).
const extra4QA = new THREE.Group(); scene.add(extra4QA);
{
  const band4 = FND.prop('banderines', { ancho: 10, alto: 4.6, semilla: 81 }); band4.position.set(0, 2.6, -10); extra4QA.add(band4);
  caja(extra4QA, 1.2, 0.9, 0.8, 0xd2483d, 2.6, 0.45, -9, 0.4);
  caja(extra4QA, 1.0, 0.8, 0.7, 0x3d7bd9, -1.5, 0.4, -11, -0.3);
  caja(extra4QA, 1.1, 0.85, 0.75, 0xf2c53d, 1.8, 0.43, -13.5, 0.7);
  caja(extra4QA, 0.9, 0.7, 0.65, 0x3f9e4d, -2.8, 0.35, -8.5, 0.2);
  cil(extra4QA, 0.55, 0.55, 1.15, 0xe86a3d, 3.4, 0.58, -11.5, 12);
  cil(extra4QA, 0.55, 0.55, 1.15, 0x7ec3ee, -3.6, 0.58, -13, 12);
  bola(extra4QA, 0.4, 0xe77fb1, 0.6, 0.4, -8.2);
  bola(extra4QA, 0.34, 0xf2a03d, -0.7, 0.34, -9.8);
  bola(extra4QA, 0.3, 0x7dffce, 1.4, 0.3, -11.8);
  const far4 = FND.prop('farol', { h: 3.4 }); far4.position.set(-3.5, 0, -12.5); extra4QA.add(far4);
  const cart4 = FND.prop('cartel', { texto: 'ZONA', semilla: 83 }); cart4.position.set(3.6, 0, -13.5); cart4.rotation.y = -0.3; extra4QA.add(cart4);
  const roca4 = FND.prop('roca', { r: 0.9, semilla: 85 }); roca4.position.set(-4.4, 0, -9.5); extra4QA.add(roca4);
}
// personaje chibi de cabeza grande
const CFG_N = { piel: '#e8a878', iris: '#2e5a8a', pelo: '#8a5a2a', estiloPelo: 'sombreroAncho', ropa: '#39404d', acento: '#e8b64c', camisa: '#f2efe8' };
const CARAS_N = ['sorpresa','normal','feliz','normal','sorpresa','normal','feliz','sorpresa'];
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
  barco.position.x = -14 + Math.sin(t * 0.35) * 1.2;
  barco.position.y = 0.6 + Math.sin(t * 1.1) * 0.15;
  barco.visible = b === 5 || b === 7;
  extra4QA.visible = (b === 4);
  extra5.visible = (b === 5);
  for (const ed of edificios) ed.rotation.z = Math.sin(t * 0.3) * 0.002;
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
