// ================= EL DATO PROHIBIDO · LA HABITACIÓN DONDE EL SILENCIO ENLOQUECE =================
// Muestra MOTION GRAPHICS por código (estilo Antigravity/viral): cámara anecoica de cuñas
// de espuma, tipografía cinética gigante, gráficos que se arman solos (medidor de dB, onda
// que se aplana, corazón + ECG, oreja y pulmones, fantasmas, equilibrio, reloj récord).
// El visitante está en el centro en TODOS los beats; los elementos ENTRAN con pop.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f16);
scene.fog = new THREE.Fog(0x0b0f16, 55, 220);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xdfeaff, 0x1c2432, 1.15); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.35); luz.position.set(10, 26, 16); scene.add(luz);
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
function bolaBasica(padre, r, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10),
    new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op }));
  m.position.set(x, y, z); padre.add(m); return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
// ---------- texto gigante motion-graphics (canvas vía lienzo) ----------
function planoTexto(txt, w, { size = 200, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n');
  const cw = 1024;
  let fs = size;
  { // auto-ajuste: ninguna línea se sale del lienzo
    const mc = lienzo(8, 8).getContext('2d');
    mc.font = '900 ' + fs + 'px Arial, sans-serif';
    let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
    if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max);
  }
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 30); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    const y = 18 + lh * (i + 0.5);
    if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.9)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); }
    x.fillStyle = color; x.fillText(ln, cw / 2, y);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  return m;
}
const popK = (k, d = 0, dur = 0.35) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.35) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.16 * Math.sin(p * Math.PI))); };

// ================= LA CÁMARA ANECOICA (fondo en TODOS los beats) =================
const sala = new THREE.Group(); scene.add(sala);
{ // suelo oscuro con rejilla sutil + motas (textura canvas)
  const c = lienzo(256, 256), x = c.getContext('2d');
  x.fillStyle = '#171e29'; x.fillRect(0, 0, 256, 256);
  const rngS = rngSemilla(77);
  for (let i = 0; i < 500; i++) { x.fillStyle = rngS() < 0.5 ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.16)'; x.fillRect(rngS() * 256, rngS() * 256, 2, 2); }
  x.strokeStyle = '#33445e'; x.lineWidth = 3;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 256); x.stroke(); x.beginPath(); x.moveTo(0, i * 64); x.lineTo(256, i * 64); x.stroke(); }
  x.strokeStyle = 'rgba(46,196,182,0.35)'; x.lineWidth = 1.4;
  for (let i = 0; i <= 4; i++) { x.beginPath(); x.moveTo(i * 64 + 32, 0); x.lineTo(i * 64 + 32, 256); x.stroke(); }
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping; tex.repeat.set(7, 7);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(38, 34), new THREE.MeshToonMaterial({ map: tex, gradientMap: gradMap }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, 1); sala.add(suelo);
  // respaldos tras las cuñas y techo oscuro
  const resp = new THREE.Mesh(new THREE.PlaneGeometry(36, 28), TOON(0x232e40));
  resp.position.set(0, 13, -14.7); sala.add(resp);
  for (const sx of [-1, 1]) {
    const lat = new THREE.Mesh(new THREE.PlaneGeometry(34, 28), TOON(0x1e2838));
    lat.position.set(sx * 15.4, 13, -1); lat.rotation.y = sx > 0 ? -Math.PI / 2 : Math.PI / 2; sala.add(lat);
  }
  const techo = new THREE.Mesh(new THREE.PlaneGeometry(36, 34), TOON(0x1a2331));
  techo.rotation.x = Math.PI / 2; techo.position.set(0, 26.6, 0); sala.add(techo);
}
// cuñas de espuma: cono de 4 lados rotado 45°, 3 tonos azul grisáceo + acentos de color
const TONOS_CUNA = [0x3a4658, 0x46536a, 0x2f3a4c, 0xf2a03d, 0x2ec4b6, 0xffd23f];
{
  const geoB = new THREE.ConeGeometry(0.95, 1.15, 4); geoB.rotateX(Math.PI / 2); geoB.rotateZ(Math.PI / 4);
  const geoL = new THREE.ConeGeometry(0.95, 1.15, 4); geoL.rotateZ(-Math.PI / 2); geoL.rotateX(Math.PI / 4);
  const geoR = new THREE.ConeGeometry(0.95, 1.15, 4); geoR.rotateZ(Math.PI / 2); geoR.rotateX(Math.PI / 4);
  const rng = rngSemilla(1234);
  const cubos = { b: [[], [], [], [], [], []], l: [[], [], [], [], [], []], r: [[], [], [], [], [], []] };
  const tono = (i, j) => (rng() < 0.055 ? 3 + Math.floor(rng() * 3) : (i + j + (rng() < 0.22 ? 1 : 0)) % 3);
  for (let i = 0, gx = -14.7; gx <= 14.8; gx += 1.55, i++)
    for (let j = 0, gy = 0.85; gy <= 25.2; gy += 1.55, j++)
      cubos.b[tono(i, j)].push([gx, gy, -14]);
  for (let i = 0, gz = -13.2; gz <= 3.4; gz += 1.55, i++)
    for (let j = 0, gy = 0.85; gy <= 25.2; gy += 1.55, j++) {
      cubos.l[tono(i, j)].push([-14.8, gy, gz]);
      cubos.r[tono(i + 3, j)].push([14.8, gy, gz]);
    }
  const dummy = new THREE.Object3D();
  for (const [clave, geo] of [['b', geoB], ['l', geoL], ['r', geoR]])
    cubos[clave].forEach((lista, ti) => {
      if (!lista.length) return;
      const inst = new THREE.InstancedMesh(geo, TOON(TONOS_CUNA[ti]), lista.length);
      lista.forEach((p, n) => { dummy.position.set(p[0], p[1], p[2]); dummy.updateMatrix(); inst.setMatrixAt(n, dummy.matrix); });
      sala.add(inst);
    });
}
// tiras de luz de acento en la pared (pulso suave) + partículas luminosas
const tiras = [];
for (const [tx, col] of [[-11.6, 0xf2a03d], [-7.6, 0x2ec4b6], [7.6, 0xffd23f], [11.6, 0xf2a03d]]) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(0.26, 23, 0.12),
    new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.6 }));
  m.position.set(tx, 12.6, -13.85); sala.add(m); tiras.push(m);
}
FND.particulas(scene, { n: 55, color: 0x7fe7ff, size: 0.42, centro: [0, 7, -6], dims: [26, 13, 11], vel: 0.3, opacidad: 0.5, semilla: 91 });
FND.particulas(scene, { n: 30, color: 0xffb35c, size: 0.34, centro: [0, 5, -4], dims: [22, 10, 8], vel: 0.22, opacidad: 0.45, semilla: 97 });

// ================= PERSONAJE VISITANTE (centro en todos los beats) =================
const CFG = { piel: '#f6c89f', iris: '#6e4525', pelo: '#14100e', estiloPelo: 'corto', ropa: '#e2483d', acento: '#f6ead2', camisa: '#f7f1de' };
const CARAS = ['normal', 'sorpresa', 'preocupada', 'cansado', 'mareado', 'mareado', 'cansado', 'normal'];
const TEXS = CARAS.map((c, i) => texAnim({ ...CFG, cara: c, brazos: i === 7 ? 'palmas' : 'gesto' }));
const ESC_P = 1.15, YBASE = PIE * ESC_P;
const persPadre = new THREE.Group(); persPadre.position.set(0, 0, -2); scene.add(persPadre);
const pers = persona(persPadre, TEXS[0], 0, 0, 0, ESC_P);
FND.sombra(scene, { x: 0, z: -2, r: 2.0, op: 0.42 });

// ================= GRÁFICOS POR BEAT =================
const beatGrupos = [];
const UPD = [];
// ---- b1 · la puerta del laboratorio + 45:00 ----
{
  const g = new THREE.Group(); scene.add(g);
  const puerta = new THREE.Group(); puerta.position.set(0, 0, -8.5); g.add(puerta);
  caja(puerta, 8.2, 12.2, 0.5, 0x2ec4b6, 0, 6.1, -0.35);
  caja(puerta, 7.0, 11.0, 0.6, 0x2a3444, 0, 5.5, 0);
  caja(puerta, 0.55, 11.0, 0.7, 0xf2a03d, -2.6, 5.5, 0.05);
  caja(puerta, 0.55, 11.0, 0.7, 0xf2a03d, 2.6, 5.5, 0.05);
  const ojo = cil(puerta, 1.05, 1.05, 0.75, 0xffd23f, 0, 7.6, 0.1, 20); ojo.rotation.x = Math.PI / 2;
  const ojoIn = cil(puerta, 0.62, 0.62, 0.8, 0x8fd8ff, 0, 7.6, 0.12, 20); ojoIn.rotation.x = Math.PI / 2;
  bola(puerta, 0.3, 0xffd23f, 3.1, 5.2, 0.5);
  caja(puerta, 7.6, 0.5, 0.9, 0x46536a, 0, 0.25, 0.3);
  const t45 = planoTexto('45:00', 10.5, { size: 330, color: '#ffd23f' }); t45.position.set(0, 13.9, -8); g.add(t45);
  const cart = planoTexto('EL LABORATORIO', 8.6, { size: 150, color: '#101820', bg: '#f2a03d', trazo: false }); cart.position.set(0, 10.6, -8); g.add(cart);
  const tShh = planoTexto('SHHH…', 2.4, { size: 190, color: '#7fe7ff' }); tShh.position.set(2.9, 3.1, -3); tShh.rotation.z = -0.12; g.add(tShh);
  UPD.push((t, k) => {
    puerta.scale.setScalar(popS(k, 0, 0.4));
    t45.scale.setScalar(popS(k, 0.18, 0.35));
    cart.scale.setScalar(popS(k, 0.34, 0.35));
    tShh.scale.setScalar(popS(k, 0.5, 0.3));
    tShh.position.y = 3.1 + Math.sin(t * 1.8) * 0.18;
  });
  beatGrupos.push(g);
}
// ---- b2 · medidor de dB que se apaga + onda que se aplana + -20 dB / 99% ----
{
  const g = new THREE.Group(); scene.add(g);
  caja(g, 1.8, 8.2, 0.3, 0x11161f, -4.3, 4.6, -6.35);
  const litCols = [0x39d353, 0x39d353, 0x8be04e, 0xc4e04a, 0xf2e13d, 0xffd23f, 0xf2a03d, 0xf27d2e, 0xe85d3d, 0xe2483d];
  const bloques = [];
  for (let i = 0; i < 10; i++) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.6, 0.5),
      new THREE.MeshBasicMaterial({ color: litCols[i] }));
    m.position.set(-4.3, 1.25 + i * 0.74, -6); g.add(m); bloques.push(m);
  }
  const matOff = TOON(0x2a3342);
  const t99 = planoTexto('99%', 3.6, { size: 300, color: '#2ec4b6' }); t99.position.set(-4.3, 11.6, -6); g.add(t99);
  const tDb = planoTexto('-20 dB', 5.8, { size: 300, color: '#f2a03d' }); tDb.position.set(2.5, 11.6, -6); g.add(tDb);
  caja(g, 4.8, 0.14, 0.3, 0x8a97a8, 3.3, 4.55, -6);
  const onda = [];
  for (let i = 0; i < 11; i++) {
    const m = caja(g, 0.3, 1, 0.34, 0x2ec4b6, 1.25 + i * 0.42, 5, -6);
    onda.push(m);
  }
  const tOnda = planoTexto('LA ONDA MUERE', 5.4, { size: 150, color: '#ffffff' }); tOnda.position.set(3.3, 8.9, -6); g.add(tOnda);
  UPD.push((t, k) => {
    const encendidos = Math.max(1, Math.round(10 * (1 - k)));
    bloques.forEach((m, i) => { m.material = i < encendidos ? m.userData.lit || (m.userData.lit = new THREE.MeshBasicMaterial({ color: litCols[i] })) : matOff; });
    onda.forEach((m, i) => {
      const perfil = (Math.sin(i * 0.85) + 1) / 2;
      const h = lerp(0.3 + perfil * 2.6, 0.16, k) + Math.sin(t * 4 + i * 1.3) * 0.05 * (1 - k);
      m.scale.y = Math.max(0.05, h); m.position.y = 4.62 + h / 2;
    });
    t99.scale.setScalar(popS(k, 0.05, 0.3));
    tDb.scale.setScalar(popS(k, 0.3, 0.35) * (1 + 0.03 * Math.sin(t * 3)));
    tOnda.scale.setScalar(popS(k, 0.45, 0.3));
  });
  beatGrupos.push(g);
}
// ---- b3 · corazón gigante latiendo + línea ECG recorrida ----
const ecgY = u => Math.exp(-Math.pow((u - 0.52) * 13, 2)) * 2.0 - Math.exp(-Math.pow((u - 0.64) * 22, 2)) * 0.55 + Math.exp(-Math.pow((u - 0.30) * 16, 2)) * 0.45;
{
  const g = new THREE.Group(); scene.add(g);
  const cor = new THREE.Group(); cor.position.set(-3.6, 6.9, -5.5); g.add(cor);
  bola(cor, 1.02, 0xe63946, -0.72, 0.42, 0);
  bola(cor, 1.02, 0xe63946, 0.72, 0.42, 0);
  const punta = new THREE.Mesh(new THREE.ConeGeometry(1.42, 2.1, 20), TOON(0xe63946));
  punta.rotation.x = Math.PI; punta.position.set(0, -0.62, 0); cor.add(punta);
  bola(cor, 0.34, 0xff8fa3, -0.75, 0.85, 0.75);
  const tCor = planoTexto('TU CORAZÓN', 3.9, { size: 170, color: '#ff8fa3' }); tCor.position.set(-3.2, 10.9, -5.5); g.add(tCor);
  const ecg = new THREE.Group(); ecg.position.set(1.2, 5.4, -5.5); g.add(ecg);
  caja(ecg, 4.3, 0.1, 0.24, 0x46536a, 1.95, 0, 0);
  for (let i = 0; i < 28; i++) {
    const u = i / 27;
    caja(ecg, 0.17, 0.3, 0.2, 0x2ec4b6, u * 3.9, ecgY(u) * 1.5 + 0.15, 0);
  }
  const punto = bolaBasica(ecg, 0.24, 0xffd23f, 0, 0, 0.3);
  const haloP = bolaBasica(ecg, 0.5, 0xffd23f, 0, 0, 0.25, 0.35);
  const tEcg = planoTexto('Y TU SANGRE', 4.0, { size: 170, color: '#2ec4b6' }); tEcg.position.set(3.0, 10.9, -5.5); g.add(tEcg);
  UPD.push((t, k) => {
    const lat = 1 + 0.16 * Math.abs(Math.sin(t * 6));
    cor.scale.setScalar(popS(k, 0, 0.35) * lat);
    const u = (t * 0.55) % 1;
    punto.position.set(u * 3.9, ecgY(u) * 1.5 + 0.15, 0.3);
    haloP.position.copy(punto.position); haloP.position.z = 0.25;
    tCor.scale.setScalar(popS(k, 0.15, 0.3));
    tEcg.scale.setScalar(popS(k, 0.35, 0.3));
  });
  beatGrupos.push(g);
}
// ---- b4 · oreja grande + corrientes a los oídos + pulmones que respiran ----
{
  const g = new THREE.Group(); scene.add(g);
  const oreja = new THREE.Group(); oreja.position.set(-3.7, 6.9, -5); g.add(oreja);
  const tor = new THREE.Mesh(new THREE.TorusGeometry(1.3, 0.44, 12, 26, Math.PI * 1.5), TOON(0xf6c89f));
  tor.rotation.z = Math.PI * 0.72; oreja.add(tor);
  bola(oreja, 0.62, 0xe8a878, 0.1, -0.1, 0.1);
  bola(oreja, 0.3, 0xc97e4e, 0.1, -0.1, 0.45);
  const tOido = planoTexto('TU OÍDO', 3.6, { size: 190, color: '#ffd23f' }); tOido.position.set(-3.7, 11.2, -5); g.add(tOido);
  const tubos = [];
  for (const ty of [7.35, 6.45]) {
    const tubo = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 2.6, 12),
      new THREE.MeshBasicMaterial({ color: 0xff6b81, transparent: true, opacity: 0.28 }));
    tubo.rotation.z = Math.PI / 2; tubo.position.set(-5.9, ty, -5); g.add(tubo); tubos.push(ty);
  }
  const flujo = [];
  for (let i = 0; i < 6; i++) {
    const b = bolaBasica(g, 0.17, i % 2 ? 0xffd166 : 0xff6b81, -9, tubos[i % 2], -5);
    flujo.push(b);
  }
  const pul = new THREE.Group(); pul.position.set(3.05, 6.6, -5); g.add(pul);
  const traq = cil(pul, 0.2, 0.2, 1.7, 0xe8a878, 0, 1.85, 0, 10);
  const bronL = cil(pul, 0.13, 0.13, 1.1, 0xe8a878, -0.4, 1.15, 0, 8); bronL.rotation.z = 0.6;
  const bronR = cil(pul, 0.13, 0.13, 1.1, 0xe8a878, 0.4, 1.15, 0, 8); bronR.rotation.z = -0.6;
  const pulL = bola(pul, 1.12, 0xf28ba8, -0.95, 0, 0);
  const pulR = bola(pul, 1.12, 0xf28ba8, 0.95, 0, 0);
  bola(pul, 0.3, 0xffc2d4, -1.2, 0.45, 0.85);
  bola(pul, 0.3, 0xffc2d4, 1.2, 0.45, 0.85);
  const tPul = planoTexto('TUS PULMONES', 3.9, { size: 170, color: '#f28ba8' }); tPul.position.set(3.1, 11.2, -5); g.add(tPul);
  UPD.push((t, k) => {
    oreja.scale.setScalar(popS(k, 0, 0.35));
    oreja.rotation.z = Math.sin(t * 1.4) * 0.06;
    flujo.forEach((b, i) => {
      const f = (t * 0.5 + i * 0.37) % 1;
      b.position.x = -6.9 + f * 2.6;
      b.position.y = tubos[i % 2] + Math.sin(f * 9 + i) * 0.1;
      b.material.opacity = 0.35 + 0.65 * Math.sin(f * Math.PI);
      b.material.transparent = true;
    });
    const resp = 1 + 0.17 * Math.sin(t * 1.5);
    pulL.scale.setScalar(popS(k, 0.15, 0.35) * resp * 0.92);
    pulR.scale.setScalar(popS(k, 0.22, 0.35) * (1 + 0.17 * Math.sin(t * 1.5 + 0.35)) * 0.92);
    tOido.scale.setScalar(popS(k, 0.1, 0.3));
    tPul.scale.setScalar(popS(k, 0.3, 0.3));
  });
  beatGrupos.push(g);
}
// ---- b5 · alucinaciones: fantasmas translúcidos + textos que parpadean ----
{
  const g = new THREE.Group(); scene.add(g);
  const tBig = planoTexto('¿SONIDOS?', 6.8, { size: 240, color: '#ffd23f' }); tBig.position.set(0, 11.6, -9); g.add(tBig);
  const colsF = [0x9fd4e8, 0xb8a9e8, 0x8fe3d0, 0xa9c6e8, 0xd0a9e8];
  const fantasmas = [];
  const posF = [[-2.45, 7.8, -4.5], [2.7, 8.4, -5], [-1.9, 10.2, -5.5], [2.2, 6.2, -4], [0.3, 10.4, -6]];
  posF.forEach(([fx, fy, fz], i) => {
    const fg = new THREE.Group(); fg.position.set(fx, fy, fz);
    const mat = new THREE.MeshBasicMaterial({ color: colsF[i], transparent: true, opacity: 0.3 });
    const cabeza = new THREE.Mesh(new THREE.SphereGeometry(0.62, 14, 10), mat); cabeza.position.y = 0.55; fg.add(cabeza);
    const cuerpo = new THREE.Mesh(new THREE.CylinderGeometry(0.62, 0.42, 1.15, 12), mat); cuerpo.position.y = -0.35; fg.add(cuerpo);
    bolaBasica(fg, 0.11, 0x101820, -0.22, 0.62, 0.55);
    bolaBasica(fg, 0.11, 0x101820, 0.22, 0.62, 0.55);
    fg.userData = { by: fy, mat };
    g.add(fg); fantasmas.push(fg);
  });
  const textosF = [];
  [['¿...?', -2.4, 9.8, '#7fe7ff'], ['psss', 2.4, 10.6, '#b8a9e8'], ['toc toc', 2.4, 6.4, '#8fe3d0'], ['¿eh?', -2.4, 6.0, '#ffd23f']]
    .forEach(([tx, px, py, col]) => {
      const m = planoTexto(tx, 2.0, { size: 200, color: col });
      m.position.set(px, py, -4); g.add(m); textosF.push(m);
    });
  UPD.push((t, k) => {
    tBig.scale.setScalar(popS(k, 0.05, 0.35));
    fantasmas.forEach((fg, i) => {
      fg.scale.setScalar(popS(k, 0.06 + i * 0.08, 0.25));
      fg.position.y = fg.userData.by + Math.sin(t * 1.3 + i * 1.9) * 0.38;
      fg.userData.mat.opacity = 0.22 + 0.14 * (0.5 + 0.5 * Math.sin(t * 2 + i * 2.4));
    });
    textosF.forEach((m, i) => {
      m.visible = Math.floor(t * 1.6 + i * 0.9) % 2 === 0;
      m.scale.setScalar(popS(k, 0.15 + i * 0.07, 0.25));
    });
  });
  beatGrupos.push(g);
}
// ---- b6 · equilibrio: balanceo, líneas onduladas, silla y sentado ----
{
  const g = new THREE.Group(); scene.add(g);
  const tEq = planoTexto('SIN EQUILIBRIO', 7.6, { size: 210, color: '#2ec4b6' }); tEq.position.set(0, 11.3, -5); g.add(tEq);
  const silla = FND.prop('silla', { color: 0xf2a03d, color2: 0xb5854d });
  silla.position.set(2.3, 0, -3.6); silla.rotation.y = -0.5; silla.scale.setScalar(0.001); g.add(silla);
  caja(g, 3.6, 1.05, 1.3, 0x2a4a5e, 0, 0.52, -0.9);
  caja(g, 3.6, 0.18, 1.5, 0x2ec4b6, 0, 1.12, -0.9);
  const lineas = [];
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 15; i++) {
      const m = caja(g, 0.42, 0.09, 0.2, r % 2 ? 0xffd23f : 0x2ec4b6, -3.9 + i * 0.56, 0.07, 0.6 + r * 1.05);
      lineas.push(m);
    }
  const anillo = new THREE.Mesh(new THREE.TorusGeometry(2.6, 0.09, 8, 40),
    new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0.7 }));
  anillo.rotation.x = Math.PI / 2; anillo.position.set(0, 0.12, -2); g.add(anillo);
  UPD.push((t, k) => {
    tEq.scale.setScalar(popS(k, 0.05, 0.3));
    const sillaK = popS(k, 0.45, 0.3);
    silla.scale.setScalar(Math.max(0.001, sillaK * 1.35));
    lineas.forEach((m, i) => {
      m.position.y = 0.07 + Math.abs(Math.sin(i * 0.56 * 1.25 + t * 3.2)) * 0.16;
    });
    anillo.scale.setScalar(1 + 0.1 * Math.sin(t * 2.4));
    anillo.material.opacity = 0.5 + 0.25 * Math.sin(t * 2.4);
  });
  beatGrupos.push(g);
}
// ---- b7 · récord: reloj gigante a 45, puerta que se abre, cuña de luz ----
{
  const g = new THREE.Group(); scene.add(g);
  const reloj = new THREE.Group(); reloj.position.set(-3.6, 7.4, -5.5); g.add(reloj);
  const caraR = cil(reloj, 2.05, 2.05, 0.35, 0xf7f1de, 0, 0, 0, 28); caraR.rotation.x = Math.PI / 2;
  const borde = new THREE.Mesh(new THREE.TorusGeometry(2.05, 0.18, 10, 32), TOON(0xf2a03d));
  reloj.add(borde);
  for (let i = 0; i < 12; i++) {
    const a = i / 12 * Math.PI * 2;
    const tick = caja(reloj, 0.14, i % 3 === 0 ? 0.5 : 0.3, 0.1, 0x2a3444, Math.sin(a) * 1.68, Math.cos(a) * 1.68, 0.24);
    tick.rotation.z = -a;
  }
  caja(reloj, 0.2, 1.15, 0.12, 0x2a3444, 0, 0.5, 0.26);
  const manecilla = new THREE.Group(); manecilla.position.z = 0.3; reloj.add(manecilla);
  caja(manecilla, 0.17, 1.85, 0.1, 0xe2483d, 0, 0.85, 0);
  bola(reloj, 0.24, 0xe2483d, 0, 0, 0.32);
  const tRec = planoTexto('¡RÉCORD 45!', 5.6, { size: 210, color: '#ffd23f' }); tRec.position.set(-3.6, 11.8, -5.5); g.add(tRec);
  // puerta con bisagra a la derecha: se abre y entra la luz
  caja(g, 4.3, 9.6, 0.5, 0x2ec4b6, 3.9, 4.8, -8.35);
  caja(g, 3.5, 8.8, 0.4, 0x11161f, 3.9, 4.4, -8.2);
  const pivote = new THREE.Group(); pivote.position.set(2.2, 0, -8); g.add(pivote);
  caja(pivote, 3.4, 8.8, 0.32, 0x2a3444, 1.7, 4.4, 0);
  caja(pivote, 0.4, 8.8, 0.4, 0xf2a03d, 3.1, 4.4, 0.05);
  bola(pivote, 0.26, 0xffd23f, 0.45, 4.4, 0.35);
  const cuñaLuz = new THREE.Mesh(new THREE.PlaneGeometry(5.2, 9.2),
    new THREE.MeshBasicMaterial({ color: 0xffd23f, transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false }));
  cuñaLuz.position.set(4.1, 4.5, -5.6); cuñaLuz.rotation.y = 0.5; g.add(cuñaLuz);
  const tSalir = planoTexto('¡A SALIR!', 3.9, { size: 200, color: '#ffffff' }); tSalir.position.set(3.7, 11.6, -6); g.add(tSalir);
  UPD.push((t, k) => {
    reloj.scale.setScalar(popS(k, 0, 0.35));
    manecilla.rotation.z = -k * Math.PI * 1.5;
    const abre = suave(clamp01((k - 0.3) / 0.55));
    pivote.rotation.y = -1.85 * abre;
    cuñaLuz.material.opacity = 0.34 * abre;
    cuñaLuz.scale.x = 0.4 + 0.6 * abre;
    tRec.scale.setScalar(popS(k, 0.2, 0.3) * (1 + 0.03 * Math.sin(t * 3)));
    tSalir.scale.setScalar(popS(k, 0.55, 0.3));
  });
  beatGrupos.push(g);
}
// ---- b8 · general: EL SILENCIO DA MIEDO + gancho ----
{
  const g = new THREE.Group(); scene.add(g);
  const tMiedo = planoTexto('EL SILENCIO\nDA MIEDO', 11.5, { size: 215, color: '#ffffff' }); tMiedo.position.set(0, 12.9, -9); g.add(tMiedo);
  const gancho = planoTexto('¿Y EL LUGAR MÁS RUIDOSO?', 11, { size: 150, color: '#101820', bg: '#ffd23f', trazo: false }); gancho.position.set(0, 9.8, -8); g.add(gancho);
  const miniCor = new THREE.Group(); miniCor.position.set(-4.9, 6.8, -6); g.add(miniCor);
  bola(miniCor, 0.55, 0xe63946, -0.38, 0.22, 0);
  bola(miniCor, 0.55, 0xe63946, 0.38, 0.22, 0);
  const pc = new THREE.Mesh(new THREE.ConeGeometry(0.76, 1.1, 16), TOON(0xe63946)); pc.rotation.x = Math.PI; pc.position.y = -0.32; miniCor.add(pc);
  const miniReloj = new THREE.Group(); miniReloj.position.set(4.9, 6.8, -6); g.add(miniReloj);
  const cr = cil(miniReloj, 1.05, 1.05, 0.25, 0xf7f1de, 0, 0, 0, 24); cr.rotation.x = Math.PI / 2;
  const br = new THREE.Mesh(new THREE.TorusGeometry(1.05, 0.12, 8, 26), TOON(0xf2a03d)); miniReloj.add(br);
  caja(miniReloj, 0.12, 0.85, 0.08, 0xe2483d, 0.3, 0.3, 0.2).rotation.z = -0.8;
  caja(miniReloj, 0.12, 0.6, 0.08, 0x2a3444, 0, 0.28, 0.2);
  const anillos = [];
  for (const [ax, ay, col] of [[-5.5, 12.2, 0x2ec4b6], [5.5, 12.8, 0xf2a03d], [-5.5, 8.3, 0x7fe7ff]]) {
    const an = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.1, 8, 22),
      new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.85 }));
    an.position.set(ax, ay, -5); g.add(an); anillos.push(an);
  }
  UPD.push((t, k) => {
    tMiedo.scale.setScalar(popS(k, 0.02, 0.4));
    gancho.scale.setScalar(popS(k, 0.35, 0.35));
    miniCor.scale.setScalar(popS(k, 0.2, 0.3) * (1 + 0.14 * Math.abs(Math.sin(t * 6))));
    miniReloj.scale.setScalar(popS(k, 0.28, 0.3));
    miniReloj.rotation.z = Math.sin(t * 1.7) * 0.08;
    anillos.forEach((an, i) => {
      an.scale.setScalar(popS(k, 0.45 + i * 0.1, 0.3));
      an.position.y += Math.sin(t * 2 + i * 2.1) * 0.0012;
      an.rotation.y = t * 0.7 + i;
    });
  });
  beatGrupos.push(g);
}

// ---- cámara: planos variados, frontales y gráficos (motion graphics)
const PLANOS = [
  { p0: [0, 6.8, 11.5], p1: [0, 6.3, 10], l0: [0, 6, -5], l1: [0, 6, -5] },
  { p0: [0.6, 6.8, 12.5], p1: [0.2, 6.3, 11], l0: [0.3, 6.4, -5], l1: [0.3, 6.4, -5] },
  { p0: [0, 7, 11], p1: [0, 6.6, 9.5], l0: [0, 6.6, -5.5], l1: [0, 6.6, -5.5] },
  { p0: [3.2, 6.8, 13.5], p1: [2.6, 6.3, 12], l0: [-0.2, 6.4, -5], l1: [-0.2, 6.4, -5] },
  { p0: [0, 5.8, 6.2], p1: [0, 5.4, 5.2], l0: [0, 5.2, -3], l1: [0, 5.2, -3] },
  { p0: [-7.5, 5.8, 6.5], p1: [-6.5, 5.3, 5], l0: [0.6, 4.6, -3], l1: [0.6, 4.6, -3] },
  { p0: [0.4, 6.8, 12.5], p1: [0, 6.3, 11.2], l0: [-0.3, 6.2, -5], l1: [-0.3, 6.2, -5] },
  { p0: [0, 10.5, 15], p1: [0, 9.5, 13.5], l0: [0, 5.8, -4], l1: [0, 5.8, -4] },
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
  beatGrupos.forEach((g, i) => { g.visible = (i === b); });
  if (UPD[b]) UPD[b](t, kBeat);
  // personaje: en el beat 6 se balancea y se sienta (baja + se encoge junto a la silla)
  const sitK = b === 5 ? suave(clamp01((kBeat - 0.45) / 0.4)) : 0;
  const sq = 1 - 0.15 * sitK;
  persPadre.rotation.z = b === 5 ? Math.sin(t * 1.6) * 0.14 * (0.35 + 0.65 * kBeat) : Math.sin(t * 0.9) * 0.012;
  persPadre.position.y = 0;
  animarChar(pers, TEXS, t, b, YBASE * sq - 0.38 * sitK);
  pers.scale.set(ESC_P, ESC_P * sq, ESC_P);
  tiras.forEach((m, i) => { m.material.opacity = 0.5 + 0.28 * Math.sin(t * 2 + i * 1.7); });
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
