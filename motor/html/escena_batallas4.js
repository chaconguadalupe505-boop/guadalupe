// Batallas en 60 · El ejército que se disparó a sí mismo (tanda 60 n.º 4, lote 4)

const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 700);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(13, 30, 15); scene.add(luz);
function caja(padre, w, h, d, color, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color)); m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m; }
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bola(padre, r, color, x, y, z) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bolaBasica(padre, r, color, x, y, z, op = 1) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10), new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, fog: false })); m.position.set(x, y, z); padre.add(m); return m; }
function cono(padre, r, h, color, x, y, z, seg = 12) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function anillo(padre, r, tube, color, x, y, z) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 8, 36), TOON(color)); m.rotation.x = Math.PI / 2; m.position.set(x, y, z); padre.add(m); return m; }
function plano(padre, w, h, color, x, y, z, op = 1) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, side: THREE.DoubleSide })); m.position.set(x, y, z); padre.add(m); return m; }
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) { const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })); m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m; }
function etiqueta(padre, texto, x, y, z, ancho = 6.2, alto = 1.45) { const c = FND.prop('cartel', { texto, ancho, alto, h: 0.7, semilla: 40 + texto.length * 3 }); c.position.set(x, y, z); padre.add(c); return c; }
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) { const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1; const L = Math.hypot(dx, dy, dz) || 0.001; const m = cil(padre, 0.055, 0.055, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L)); bolaBasica(padre, 0.16, color, x2, y2, z2); return m; }
function planoTexto(txt, w, { size = 210, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n'); const cw = 1024; let fs = size;
  const mc = lienzo(8, 8).getContext('2d'); mc.font = '900 ' + fs + 'px Arial, sans-serif';
  let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
  if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max);
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 30); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => { const y = 18 + lh * (i + 0.5); if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.92)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); } x.fillStyle = color; x.fillText(ln, cw / 2, y); });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw), new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
function textoAt(padre, txt, x, y, z, w, color = '#ffffff', size = 210) { const m = planoTexto(txt, w, { color, size }); m.position.set(x, y, z); padre.add(m); return m; }
const popK = (k, d = 0, dur = 0.4) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.4) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.15 * Math.sin(p * Math.PI))); };
function apar(b, idx, k) { return b > idx ? 1 : (b === idx ? k : 0); }
const ANIM = []; function reg(fn) { ANIM.push(fn); return fn; }
const beatGrupos = [];
function crearBeats(builders, posiciones) {
  for (let i = 0; i < 8; i++) { const g = new THREE.Group(); const p = posiciones[i] || [0, 0, -14]; g.position.set(p[0], p[1], p[2]); g.userData.y0 = p[1]; scene.add(g); builders[i](g); beatGrupos.push(g); }
}
// flechas de flujo acumulativas (SISTEMA): arco + punta + esfera viajera
const flechas = [];
function flechaArco(x, y, z, R, a0, a1, idx, off = 0, color = 0xf2762e) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.16, 8, 34, Math.abs(a1 - a0)), TOON(color));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.44, 1.1, color, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 < a0 ? a1 - Math.PI : a1; // cono +y alineado con la tangente
  const esfera = bolaBasica(g, 0.32, 0xffd23f, 0, 0, 0.2);
  g.userData = { esfera, R, a0, a1, idx, off }; flechas.push(g); return g;
}
reg((t, b, k) => { flechas.forEach(g => { const u = g.userData; g.visible = b >= u.idx; if (!g.visible) return; const fr = (t * 0.42 + u.off) % 1; const th = u.a0 + fr * (u.a1 - u.a0); u.esfera.position.set(u.R * Math.cos(th), u.R * Math.sin(th), 0.2); const sc = apar(b, u.idx, k); g.scale.setScalar(0.65 + 0.35 * sc); }); });
// medidor vertical con etiquetas (ESCENARIO)
function medidor(x, z, etiquetas, colorBarra = 0xd2483d) {
  const g = new THREE.Group(); g.position.set(x, 0, z); scene.add(g);
  caja(g, 1.35, 5.4, 0.14, 0xf7f1de, 0, 2.7, -0.2);
  caja(g, 0.2, 5.6, 0.2, 0x37424e, -0.78, 2.8, 0); caja(g, 0.2, 5.6, 0.2, 0x37424e, 0.78, 2.8, 0);
  const barra = caja(g, 0.78, 1, 0.3, colorBarra, 0, 0.5, 0);
  caja(g, 1.8, 0.5, 0.32, 0xf2a03d, 0, 5.62, 0);
  etiquetas.forEach((txt, i) => { const hy = 0.75 + i * (4.3 / Math.max(1, etiquetas.length - 1)); const c = FND.prop('cartel', { texto: txt, semilla: 40 + i, ancho: 3.6, alto: 1.05, h: 0.8 }); c.scale.setScalar(0.52); c.position.set(x > 0 ? -1.8 : 1.8, hy - 0.5, 0); g.add(c); caja(g, 1.35, 0.09, 0.09, 0x37424e, 0, hy, 0.06); });
  return { g, barra };
}
function setMedidor(m, nivel01) { const n = 0.3 + clamp01(nivel01) * 4.75; m.barra.scale.y = n; m.barra.position.y = 0.22 + n / 2; }
// nubes que derivan sin parar
const nubesMov = [];
function racimoNube(padre, x, y, z, s, vel, gris = false) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.scale.setScalar(s);
  const c1 = gris ? 0x9fb2c4 : 0xffffff, c2 = gris ? 0x8498ae : 0xf2f7fb;
  bola(g, 1.6, c1, 0, 0, 0).scale.y = 0.55; bola(g, 1.15, c2, -1.5, -0.15, 0.2).scale.y = 0.55;
  bola(g, 1.25, c1, 1.55, -0.1, -0.2).scale.y = 0.55; bola(g, 0.95, c2, 0.4, 0.45, 0.3).scale.y = 0.6;
  g.userData = { bx: x, vel }; padre.add(g); nubesMov.push(g); return g;
}
const wrapX = (x, r) => ((x + r) % (2 * r) + 2 * r) % (2 * r) - r;
reg(t => { nubesMov.forEach(n => { n.position.x = wrapX(n.userData.bx + t * n.userData.vel, 56); }); });
// pez cartoon (mira a +x) + nado orbital
function pez(color, s = 1, franja = 0x5a6a72, panza = null) {
  const g = new THREE.Group();
  const cuerpo = bola(g, 1, color, 0, 0, 0); cuerpo.scale.set(1.3, 0.66, 0.44);
  if (panza) { const p = bola(g, 0.92, panza, 0.08, -0.28, 0); p.scale.set(1.15, 0.5, 0.4); }
  const cola = cono(g, 0.55, 1.0, color, -1.55, 0, 0); cola.rotation.z = Math.PI / 2; cola.scale.z = 0.35;
  const aleta = caja(g, 0.55, 0.45, 0.09, franja, -0.1, 0.62, 0); aleta.rotation.z = -0.4;
  const dorso = caja(g, 1.55, 0.17, 0.32, franja, -0.1, 0.52, 0);
  bola(g, 0.13, 0x14181c, 0.95, 0.2, 0.42); bola(g, 0.13, 0x14181c, 0.95, 0.2, -0.42);
  bolaBasica(g, 0.045, 0xffffff, 1.0, 0.27, 0.5);
  g.scale.setScalar(s); return g;
}
function nadar(p, prm, t) {
  const a = t * prm.vel + prm.fase;
  const x = prm.cx + Math.cos(a) * prm.rx, z = prm.cz + Math.sin(a) * prm.rz;
  const dx = -Math.sin(a) * prm.rx * Math.sign(prm.vel), dz = Math.cos(a) * prm.rz * Math.sign(prm.vel);
  p.position.set(x, prm.cy + Math.sin(t * 1.7 + prm.fase * 2) * 0.14, z);
  p.rotation.y = Math.atan2(-dz, dx); p.rotation.z = Math.sin(t * 3.2 + prm.fase) * 0.07;
}
// burbujas / gotas que suben o caen en bucle dentro de una caja
function flujo(n, { x = 0, y0 = 0, y1 = 8, z = -14, rx = 7, rz = 3, color = 0xbfe3f2, r = 0.14, vel = 0.25, op = 0.75, semilla = 5, cae = false } = {}) {
  const rng = rngSemilla(semilla); const items = [];
  for (let i = 0; i < n; i++) {
    const m = bolaBasica(scene, r * (0.6 + rng() * 0.9), color, x + entre(rng, -rx, rx), y0, z + entre(rng, -rz, rz), op);
    m.userData = { off: rng(), bx: m.position.x, bz: m.position.z, fase: rng() * 6.28 };
    items.push(m);
  }
  reg(t => { items.forEach(m => { const fr = (t * vel + m.userData.off) % 1; m.position.y = cae ? y1 - fr * (y1 - y0) : y0 + fr * (y1 - y0); m.position.x = m.userData.bx + Math.sin(t * 1.8 + m.userData.fase) * 0.22; }); });
  return items;
}
// fondo MOTION: pared + suelo con patrón canvas, tiras de luz, partículas
function fondoMotion({ base = '#141c2a', patron = '#26344c', acento = '#2ec4b6', semilla = 91 } = {}) {
  scene.background = new THREE.Color(base); scene.fog = new THREE.Fog(base, 60, 240);
  const c = lienzo(256, 256), x = c.getContext('2d'); const rng = rngSemilla(semilla);
  x.fillStyle = base; x.fillRect(0, 0, 256, 256);
  x.strokeStyle = patron; x.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); }
  x.strokeStyle = acento + '55'; x.lineWidth = 1.4;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64 + 32, 0); x.lineTo(i * 64 + 32, 256); x.stroke(); }
  for (let i = 0; i < 420; i++) { x.fillStyle = rng() < 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.18)'; x.fillRect(rng() * 256, rng() * 256, 2.4, 2.4); }
  for (let i = 0; i < 26; i++) { x.fillStyle = acento + '88'; x.beginPath(); x.arc(rng() * 256, rng() * 256, 2 + rng() * 3, 0, 6.29); x.fill(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(6, 5);
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(42, 32), new THREE.MeshToonMaterial({ map: tex, gradientMap: gradMap }));
  pared.position.set(0, 13, -17); scene.add(pared);
  const tex2 = tex.clone(); tex2.repeat.set(7, 7); tex2.needsUpdate = true;
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(42, 36), new THREE.MeshToonMaterial({ map: tex2, gradientMap: gradMap }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, -2); scene.add(suelo);
  const tiras = [];
  for (const [tx, col] of [[-11.5, 0xf2a03d], [-7.8, 0x2ec4b6], [7.8, 0xffd23f], [11.5, 0xf2a03d]]) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.28, 26, 0.14), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.55 }));
    m.position.set(tx, 13, -16.8); scene.add(m); tiras.push(m);
  }
  reg(t => { tiras.forEach((m, i) => { m.material.opacity = 0.42 + 0.22 * (0.5 + 0.5 * Math.sin(t * 1.6 + i * 1.7)); }); });
  FND.particulas(scene, { n: 60, color: 0x7fe7ff, size: 0.42, centro: [0, 7, -8], dims: [28, 14, 12], vel: 0.3, opacidad: 0.5, semilla: semilla + 3 });
  FND.particulas(scene, { n: 32, color: 0xffb35c, size: 0.34, centro: [0, 5, -6], dims: [24, 10, 9], vel: 0.22, opacidad: 0.45, semilla: semilla + 7 });
}
// barras de contador MOTION (se llenan según nivel por beat)
function barrasContador(padre, x, y, z, n, color, ancho = 0.62, altoMax = 4.6) {
  const g = new THREE.Group(); g.position.set(x, y, z); padre.add(g); const barras = [];
  for (let i = 0; i < n; i++) { const b = caja(g, ancho, 1, 0.4, i === n - 1 ? 0xd2483d : color, (i - (n - 1) / 2) * (ancho + 0.32), 0.5, 0); barras.push(b); }
  caja(g, n * (ancho + 0.32) + 0.4, 0.18, 0.5, 0xf7f1de, 0, -0.05, 0);
  return { g, barras, altoMax };
}

// presentador anclado a cámara (patrón AF1): siempre abajo a la izquierda, animado
let PRES = null;
function presentador(cfg, caras, escala = 0.92) {
  const texs = caras.map(c => texAnim({ ...cfg, cara: c }));
  const grupo = new THREE.Group(); scene.add(grupo);
  const disco = cil(grupo, 1.55, 1.75, 0.28, 0x37424e, 0, -0.12, 0.25, 22);
  const aro = anillo(grupo, 1.6, 0.09, 0xf2c53d, 0, 0.04, 0.25);
  const pers = persona(grupo, texs[0][0], 0, 0.02, 0.25, escala);
  PRES = { grupo, pers, texs, escala, disco, aro };
  return PRES;
}
function setBarras(bc, nivel01, t) { bc.barras.forEach((b, i) => { const f = clamp01(nivel01 * bc.barras.length - i); const h = 0.25 + f * bc.altoMax * (0.55 + 0.45 * (i + 1) / bc.barras.length) + Math.sin(t * 2.4 + i * 0.9) * 0.07; b.scale.y = h; b.position.y = h / 2; }); }


// BATALLAS EN 60 · ESCENARIO: Karansebes, el ejército que se disparó a sí mismo
scene.fog = new THREE.Fog(0x2a3448, 65, 290);
FND.cielo(scene, { arriba: '#101c38', medio: '#2e4470', abajo: '#8a7a8c', nubes: 14, noche: true, semilla: 171 });
FND.capaLejana(scene, { tema: 'montanas', color: 0x2e3e56, ancho: 380, alto: 62, y: 16, z: -98, semilla: 172 });
FND.suelo(scene, { color: 0x4a5a44, manchas: ['#3e4e3a', '#57684e', '#6e7a58'], radio: 95, x: 0, z: -27, y: -0.05, rep: 12, semilla: 173 });
const entorno = new THREE.Group(); scene.add(entorno);
const rngE = rngSemilla(174);
const luna = FND.prop('luna', {}); luna.scale.setScalar(1.6); luna.position.set(17, 17, -52); entorno.add(luna);
for (let i=0;i<36;i++) bolaBasica(entorno, 0.12+rngE()*0.1, 0xffffff, entre(rngE,-34,34), entre(rngE,13,27), entre(rngE,-58,-40), 0.95);
for (let i = 0; i < 9; i++) racimoNube(entorno, entre(rngE,-46,46), entre(rngE,15,24), entre(rngE,-60,-36), entre(rngE,1.2,2.2), entre(rngE,0.5,1.1), true);
function tienda(padre, x, z, s, col=0xd8cdb4) { const g=new THREE.Group(); g.position.set(x,0,z); g.scale.setScalar(s); padre.add(g);
  const conoT = cono(g, 2.5, 3.6, col, 0, 1.8, 0, 4); conoT.rotation.y = Math.PI/4; conoT.scale.z = 0.85;
  const puertaT = caja(g, 1.15, 1.9, 0.16, 0x4a3a2a, 0, 0.95, 1.62); puertaT.rotation.x = -0.18;
  cil(g, 0.07, 0.07, 1.5, 0x6e4a2e, 0, 4.1, 0, 7);
  const band = caja(g, 1.05, 0.55, 0.07, 0xc23a30, 0.55, 4.55, 0); band.userData.fase = x; g.userData.band = band;
  return g; }
const tiendas = [tienda(entorno,-10.5,-20,1.25), tienda(entorno,-5.5,-23,1.45,0xcbb894), tienda(entorno,6,-23,1.4), tienda(entorno,11,-19.5,1.15,0xcbb894), tienda(entorno,0.5,-26,1.6)];
for (const [ax,az,ah] of [[-15,-16,7],[15,-15,7.5],[-13,-24,8.5],[13.5,-25,8]]) { const a=FND.prop('arbol',{h:ah,semilla:ax*2,hojas:['#24382a','#2e4a34']}); a.position.set(ax,0,az); entorno.add(a); }
// río al frente + fogatas
const rio = caja(entorno, 44, 0.12, 4.6, 0x2e6a96, 0, 0.05, -6.5);
const brillos = [];
for (let i=0;i<16;i++){ const b=bola(entorno, entre(rngE,0.4,0.9), 0x9fd8ee, entre(rngE,-18,18), 0.14, entre(rngE,-8.4,-4.8)); b.scale.set(1.9,0.14,0.6); b.userData.fase=rngE()*6.28; brillos.push(b); }
const fogatas = [];
for (const [fx,fz] of [[-7.5,-13.5],[8,-14],[-2,-18.5]]) { const f=new THREE.Group(); f.position.set(fx,0,fz); entorno.add(f);
  for (let i=0;i<6;i++){ const tronco=cil(f,0.13,0.16,1.7,0x6e4a2e,Math.cos(i*1.05)*0.55,0.3,Math.sin(i*1.05)*0.55,7); tronco.rotation.z=Math.cos(i*1.05)*1.1; tronco.rotation.x=-Math.sin(i*1.05)*1.1; }
  const llamas=[]; for (let i=0;i<4;i++){ const ll=cono(f,0.55-i*0.1,1.9-i*0.3,[0xd2483d,0xf2762e,0xf2a03d,0xffd23f][i],Math.sin(i*2.4)*0.3,1.15,Math.cos(i*1.9)*0.3,10); ll.userData.fase=i*1.4+fx; llamas.push(ll); }
  bolaBasica(f, 0.5, 0xffc98a, 0, 1.1, 0, 0.5);
  fogatas.push(llamas); }
reg(t => { brillos.forEach(b=>{ b.scale.x=1.9+Math.sin(t*1.8+b.userData.fase)*0.45; });
  fogatas.forEach(llamas=>llamas.forEach(ll=>{ ll.scale.y=1+Math.sin(t*7+ll.userData.fase)*0.3; ll.rotation.z=Math.sin(t*5.2+ll.userData.fase)*0.15; }));
  tiendas.forEach(td=>{ if (td.userData.band) td.userData.band.rotation.y=Math.sin(t*3.2+td.userData.band.userData.fase)*0.4; }); });
FND.pasto(scene, { n: 160, cx: 0, cz: -16, rx: 26, rz: 14, colores: [0x3e4e3a,0x4a5a44,0x57684e], semilla: 175 });
FND.particulas(scene, { n: 45, color: 0xffc98a, size: 0.36, centro: [0,5,-15], dims: [36,10,20], vel: 0.5, opacidad: 0.5, semilla: 176 });
FND.marcoFrente(scene, { tema: 'ramas', color: '#16222e', x: 0, y: 9, z: 7, ancho: 36, alto: 32, semilla: 6 });
// cañón protagonista
function canon(padre, x, y, z, s, ry=0) { const g=new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s); g.rotation.y=ry; padre.add(g);
  const tubo = cil(g, 0.42, 0.58, 4.4, 0x37424e, 0.7, 1.55, 0, 16); tubo.rotation.z = Math.PI/2-0.16;
  bola(g, 0.5, 0x2e3642, -1.55, 1.85, 0);
  caja(g, 2.6, 0.7, 1.5, 0x7a5230, -0.5, 0.95, 0);
  for (const sz of [-1,1]){ const rueda = cil(g, 1.05, 1.05, 0.26, 0x8a6238, -0.4, 1.05, sz*0.95, 18); rueda.rotation.x = Math.PI/2;
    bola(g, 0.3, 0x5d3e22, -0.4, 1.05, sz*1.12);
    for (let i=0;i<4;i++){ const rayo=caja(g,0.16,1.9,0.1,0x6e4a2e,-0.4,1.05,sz*1.1); rayo.rotation.z=i*Math.PI/4; } }
  for (let i=0;i<4;i++) bola(g, 0.46, 0x22262c, 1.9+(i%2)*0.85, 0.46+Math.floor(i/2)*0.78, 1.3);
  return g; }
const canonG = canon(scene, 4.6, 0, -15.5, 1.1, -0.35);
reg((t,b) => { canonG.rotation.z = b===5 ? Math.sin(t*9)*0.02 : 0; canonG.position.x = 4.6 + (b>=6 ? 0.8 : 0); canonG.rotation.y = -0.35 + (b>=6 ? 0.9 : 0); });
// oficial en escena, reaccionando
const CFG = { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#4a2c1a', estiloPelo: 'oficial', sombrero: '#2e4470', ropa: '#2e5a9e', acento: '#f2c53d', camisa: '#f7f1de', brazos: 'senala' };
const CARAS = ['sorpresa','normal','feliz','preocupada','sorpresa','preocupada','normal','feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const persGrupo = new THREE.Group(); persGrupo.position.set(-2.6, 0, -13.2); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, 1.14);
FND.sombra(scene, { x: -2.6, z: -12.6, r: 1.9, op: 0.35 });
const CHARX = [-2.6,-2.6,-4.8,-2.6,-1.2,-3.8,-2.6,2.4];
reg((t,b) => { persGrupo.position.x = CHARX[b] + (b===5 ? Math.sin(t*5.5)*0.55 : Math.sin(t*1.6)*0.13);
  persGrupo.rotation.z = b===5 ? Math.sin(t*4.6)*0.1 : Math.sin(t*1.8)*0.035;
  animarChar(pers, TEX_P, t, b, PIE*1.14+Math.abs(Math.sin(t*(b===5?6:3.6)))*0.1); });
const med = medidor(5.3, -15.4, ['AGUARDIENTE','PELEA','PÁNICO','DISPAROS','AMANECER'], 0xd2483d);
const NIVEL = [0.55,0.4,0.5,0.72,0.95,1,0.3,0.15];
reg((t,b,k) => { const prev=NIVEL[Math.max(0,b-1)]; setMedidor(med, prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*6)*0.012); });
function caballo(padre, x, y, z, s, col=0x8a5a3a) { const g=new THREE.Group(); g.position.set(x,y,z); g.scale.setScalar(s); padre.add(g);
  const cu = bola(g, 1.25, col, 0, 2.1, 0); cu.scale.set(1.6,0.95,0.8);
  const cuello = cil(g, 0.42, 0.62, 1.9, col, 1.85, 3.0, 0, 12); cuello.rotation.z = -0.65;
  bola(g, 0.62, col, 2.75, 3.85, 0).scale.set(1.45,0.8,0.75);
  bola(g, 0.13, 0x14181c, 2.95, 4.05, 0.42); bola(g, 0.13, 0x14181c, 2.95, 4.05, -0.42);
  for (const sz of [-1,1]) cono(g, 0.16, 0.55, col, 2.35, 4.5, sz*0.3, 8);
  const crin = caja(g, 1.7, 0.85, 0.24, 0x3a2a1c, 1.55, 3.65, 0); crin.rotation.z = -0.65;
  const cola = cono(g, 0.42, 2.2, 0x3a2a1c, -2.25, 2.2, 0, 10); cola.rotation.z = 0.5;
  caja(g, 1.35, 0.32, 1.25, 0xc23a30, -0.15, 3.15, 0);
  g.userData.patas = [];
  for (const [lx,lz] of [[1.25,0.55],[1.25,-0.55],[-1.3,0.55],[-1.3,-0.55]]){ const p=cil(g,0.2,0.16,2.1,col,lx,1.05,lz,9); p.userData.fase=lx+lz; g.userData.patas.push(p); }
  return g; }
crearBeats([
  g => { textoAt(g, '¡SIN ENEMIGO!', 0.2, 12.6, 1, 9.8, '#ffd23f', 270);
    g.userData.caballo = caballo(g, -4.9, 0, 1.8, 0.95);
    etiqueta(g, 'SE DISPARARON SOLOS', 2.6, 8.8, 1.4, 8.2); },
  g => { textoAt(g, '1788', 0.2, 12.8, 1, 8.8, '#ffffff', 340); textoAt(g, 'KARANSEBES', 0.2, 10.3, 1, 9.2, '#ffd23f', 270);
    tienda(g, -5.2, 1.2, 1.1); tienda(g, 5.4, 0.8, 0.95, 0xcbb894); },
  g => { textoAt(g, '¡AGUARDIENTE!', 0.2, 12.6, 1, 9.8, '#f2c53d', 270);
    g.userData.barriles = []; for (const [bx,bz] of [[-4.6,2.6],[-3.1,3.3],[3.9,2.8]]){ const bar = cil(g, 0.85, 0.95, 1.65, 0x9a7244, bx, 0.85, bz, 14);
      anillo(g, 0.92, 0.09, 0x5d3e22, bx, 1.35, bz); anillo(g, 0.95, 0.09, 0x5d3e22, bx, 0.45, bz);
      bar.userData={y0:0.85,fase:bx}; g.userData.barriles.push(bar); }
    g.userData.caballo = caballo(g, 0.6, 0, 1.4, 0.9, 0x6e4a2e);
    const jarra = cil(g, 0.42, 0.5, 0.95, 0xd8d4c8, -1.9, 5.6, 2.0, 12); g.userData.jarra = jarra; },
  g => { textoAt(g, '¡UN DISPARO!', 0.2, 12.6, 1, 9.6, '#ff8a5c', 290);
    g.userData.fogonazo = new THREE.Group(); g.userData.fogonazo.position.set(2.9, 6.4, 1.8); g.add(g.userData.fogonazo);
    for (let i=0;i<8;i++){ const a=i/8*Math.PI*2; const rayo=caja(g.userData.fogonazo, 0.3, 2.1, 0.2, i%2?0xffd23f:0xf2762e, Math.cos(a)*1.35, Math.sin(a)*1.35, 0); rayo.rotation.z=a-Math.PI/2; }
    bolaBasica(g.userData.fogonazo, 0.62, 0xfff3a0, 0, 0, 0.2);
    const mosquete = new THREE.Group(); mosquete.position.set(-3.4, 3.4, 1.8); mosquete.rotation.z = 0.85; g.add(mosquete);
    cil(mosquete, 0.09, 0.11, 4.6, 0x5a6a72, 0, 1.4, 0, 9);
    caja(mosquete, 0.34, 2.3, 0.42, 0x7a5230, 0, -1.5, 0);
    etiqueta(g, 'AL AIRE', -4.0, 8.6, 1.4, 5.0); },
  g => { textoAt(g, '«¡LOS TURCOS!»', 0.2, 12.6, 1, 10.0, '#ff5a4d', 260);
    g.userData.sombras = []; for (let i=0;i<6;i++){ const f=new THREE.Group(); f.position.set(-5.6+i*2.25, 0, 2.4+(i%2)*1.1); f.scale.setScalar(1.1); g.add(f);
      bola(f, 0.52, 0x2e3a4e, 0, 2.05, 0); caja(f, 0.95, 1.3, 0.55, 0x2e3a4e, 0, 1.05, 0);
      caja(f, 0.34, 0.9, 0.4, 0x243040, -0.26, 0.05, 0); caja(f, 0.34, 0.9, 0.4, 0x243040, 0.26, 0.05, 0);
      const brazo = caja(f, 0.26, 1.15, 0.3, 0x2e3a4e, 0.7, 1.7, 0); brazo.rotation.z = -2.2;
      f.userData.fase=i*1.15; g.userData.sombras.push(f); }
    etiqueta(g, '¡PÁNICO!', 4.5, 9.2, 1.4, 5.2); },
  g => { textoAt(g, 'FUEGO AMIGO', 0.2, 12.6, 1, 9.8, '#ff5a4d', 290);
    g.userData.trazadoras = []; const rngT = rngSemilla(181);
    for (let i=0;i<16;i++){ const y0=entre(rngT,2.5,8.5); const tr = caja(g, 1.7, 0.13, 0.13, i%2?0xffd23f:0xff8a5c, entre(rngT,-6,6), y0, 1.9); tr.rotation.z = entre(rngT,-0.16,0.16);
      tr.userData={vel:entre(rngT,7,13)*(i%2?1:-1), y0}; g.userData.trazadoras.push(tr); }
    g.userData.caballo = caballo(g, 4.9, 0, 1.6, 0.9, 0x5a3e28);
    etiqueta(g, 'CONTRA SOMBRAS', -3.9, 9.4, 1.4, 7.0); },
  g => { textoAt(g, 'AMANECIÓ…', 0.2, 12.8, 1, 9.4, '#ffd98a', 300);
    const sol = bola(g, 2.5, 0xffc98a, -5.2, 7.6, 0.6); g.userData.sol = sol;
    const halo = bola(g, 3.9, 0xffe9b0, -5.2, 7.6, 0.4); halo.material.transparent = true; halo.material.opacity = 0.3;
    const canonCaido = canon(g, 3.6, 0.5, 2.6, 0.95, 0.7); canonCaido.rotation.z = 0.22; g.userData.canonCaido = canonCaido;
    etiqueta(g, 'CAMPAMENTO VACÍO', 0.2, 10.2, 1.4, 8.2); },
  g => { textoAt(g, '¿ESPEJOS?', 0.2, 12.8, 1, 9.2, '#bfe9f7', 310);
    const espejo = new THREE.Group(); espejo.position.set(-3.9, 4.9, 1.6); espejo.rotation.y = 0.35; g.add(espejo); g.userData.espejo = espejo;
    const marcoE = new THREE.Mesh(new THREE.TorusGeometry(2.15, 0.3, 10, 40), TOON(0xe8b64c)); espejo.add(marcoE);
    const cristal = cil(espejo, 2.1, 2.1, 0.14, 0xbfe9f7, 0, 0, -0.05, 32); cristal.rotation.x = Math.PI/2;
    const brillo = caja(espejo, 0.55, 3.4, 0.1, 0xffffff, -0.7, 0, 0.12); brillo.rotation.z = 0.5; brillo.material.transparent = true; brillo.material.opacity = 0.65;
    cil(espejo, 0.16, 0.2, 2.6, 0x8a6238, 0, -3.4, 0, 9);
    etiqueta(g, 'EL PÁNICO VENCE', 3.9, 8.8, 1.4, 7.2); },
], [[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14],[0,0,-14]]);
reg((t,b) => { const g = beatGrupos[b];
  if (g.userData.caballo) { const c=g.userData.caballo; c.position.y = Math.abs(Math.sin(t*3.4))*0.18; c.rotation.z = Math.sin(t*2.6)*0.04;
    c.userData.patas.forEach(p=>{ p.rotation.z = Math.sin(t*4.6+p.userData.fase*2)*0.3; }); }
  if (g.userData.barriles) g.userData.barriles.forEach(bar=>{ bar.position.y=bar.userData.y0+Math.abs(Math.sin(t*2.8+bar.userData.fase))*0.14; bar.rotation.z=Math.sin(t*2.2+bar.userData.fase)*0.06; });
  if (g.userData.jarra) { g.userData.jarra.position.y = 5.6+Math.sin(t*3.2)*0.3; g.userData.jarra.rotation.z = Math.sin(t*2.6)*0.3; }
  if (g.userData.fogonazo) { const s=0.75+Math.max(0,Math.sin(t*4.4))*0.55; g.userData.fogonazo.scale.setScalar(s); g.userData.fogonazo.rotation.z=t*0.8; }
  if (g.userData.sombras) g.userData.sombras.forEach(f=>{ f.position.y=Math.abs(Math.sin(t*4.2+f.userData.fase))*0.24; f.rotation.z=Math.sin(t*3.4+f.userData.fase)*0.09; });
  if (g.userData.trazadoras) g.userData.trazadoras.forEach(tr=>{ tr.position.x += tr.userData.vel*0.016; if (tr.position.x>8) tr.position.x=-8; if (tr.position.x<-8) tr.position.x=8; tr.position.y=tr.userData.y0+Math.sin(t*6+tr.userData.vel)*0.12; });
  if (g.userData.sol) g.userData.sol.position.y = 7.6+Math.sin(t*0.9)*0.35;
  if (g.userData.espejo) { g.userData.espejo.rotation.y = 0.35+Math.sin(t*1.6)*0.3; g.userData.espejo.position.y = 4.9+Math.sin(t*1.9)*0.22; }
});

const PLANOS = [
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.6, -14], l1: [0.4, 3.6, -14] },
  { p0: [2.6, 5.4, 0], p1: [2.2, 5, -2], l0: [-0.3, 4.2, -14], l1: [-0.3, 4.2, -14] },
  { p0: [-3.4, 3.8, -4], p1: [-3, 3.5, -6], l0: [-0.7, 2.8, -14], l1: [-0.7, 2.8, -14] },
  { p0: [0.4, 5.8, 4], p1: [0.4, 5.3, 1], l0: [0.2, 3.8, -14], l1: [0.2, 3.8, -14] },
  { p0: [-2.8, 4.8, -2], p1: [-2.4, 4.5, -4], l0: [-0.9, 3.4, -14], l1: [-0.9, 3.4, -14] },
  { p0: [2.8, 4.6, -3], p1: [2.4, 4.3, -5], l0: [-1.0, 3.4, -14], l1: [-1.0, 3.4, -14] },
  { p0: [0, 7.0, 6], p1: [0, 6.5, 3], l0: [0.2, 4.4, -14], l1: [0.2, 4.4, -14] },
  { p0: [0, 6.5, 5], p1: [0, 6, 2], l0: [0.4, 3.6, -14], l1: [0.4, 3.6, -14] },
];

const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t); const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = (i === b); if (g.visible && !g.userData.sinPop) { const s = 0.72 + 0.28 * popK(k, 0, 0.45); g.scale.setScalar(s); } });
  ANIM.forEach(fn => fn(t, b, k));
  camaraEn(t);
  if (PRES) {
    animarChar(PRES.pers, PRES.texs, t, b, 0.02 + PIE * PRES.escala);
    const fwd = new THREE.Vector3(); camera.getWorldDirection(fwd);
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const up2 = new THREE.Vector3().crossVectors(right, fwd).normalize();
    PRES.grupo.position.copy(camera.position).addScaledVector(fwd, 12).addScaledVector(right, -2.05).addScaledVector(up2, -3.75 + Math.sin(t * 1.4) * 0.08);
    PRES.grupo.rotation.y = Math.atan2(camera.position.x - PRES.grupo.position.x, camera.position.z - PRES.grupo.position.z);
    PRES.aro.rotation.z = t * 0.7;
  }
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body></html>
