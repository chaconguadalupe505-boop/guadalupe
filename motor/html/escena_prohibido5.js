
// ================= LA ISLA SENTINEL, DONDE NADIE PUEDE ENTRAR · MUNDO PROHIBIDO · estilo ESCENARIO (tanda 60 n.º 3) =================
// ADN de la muestra aprobada de su estilo + movimiento continuo en todo beat (sin lageeos).
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a3a52);
scene.fog = new THREE.Fog(0x1a3a52, 60, 240);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x445566, 1.25); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(12, 30, 16); scene.add(luz);
const CFG_V = {"bg": 1718866, "patron": "ondas", "semilla": 561, "escTexto": 10.4, "escPers": 1.05, "pal": {"cielo1": "#2c6aa8", "cielo2": "#7fb2d9", "cielo3": "#ffe3ae", "patron": "#ffffff", "suelo": "#2e7fc2", "suelo2": "#3d9bd9", "suelo3": "#256aa8", "pilar": 5916210, "acento": 14829629, "acento2": 16765503, "acento3": 4169293}, "colinas": [[-12, -14, 8, 2906692], [12, -14, 8, 3502162], [0, -16, 10, 2510908]], "props": [["arbol", {"h": 6}, -6.0, -5, 1], ["arbol", {"h": 5}, 6.0, -5, 1], ["roca", {"r": 1.1}, -5.0, -1.6, 1], ["roca", {"r": 0.9}, 5.0, -1.6, 1], ["cartel", {"texto": "¡ALTO!"}, 4.6, -2.6, 0.85], ["cubo", {}, -4.4, -0.9, 1]], "pasto": [4037593, 5944040, 3047362], "char": {"piel": "#e8a878", "iris": "#3a2a20", "pelo": "#4a2c1a", "estiloPelo": "gorra", "gorra": "#e2483d", "ropa": "#f2a03d", "acento": "#2c4a73", "camisa": "#f7f1de"}, "caras": ["normal", "sorpresa", "normal", "preocupada", "preocupada", "cansado", "normal", "normal"], "charPos": [[0.7, -1.5], [0.7, -1.5], [-2.2, -1.4], [2.9, -1.4], [0.7, -1.5], [-2.2, -1.4], [0.7, -1.5], [0.7, -1.4]], "medidor": {"x": -4.35, "etiqueta": "DISTANCIA", "bg": "#e2483d", "niveles": [0.85, 0.7, 0.55, 0.42, 0.3, 0.18, 0.35, 0.6], "valores": ["LEJOS", "SENTINEL", "SIN CONTACTO", "¡ARCOS!", "2006", "2018", "EXCLUSIÓN", "PROHIBIDO"]}, "beats": [{"grande": "NO TE\nACERQUES", "diag": null, "dtxt": "", "hx": 0.7, "hy": 8.8, "hs": 0.95, "dx": 0, "dy": 8.6, "etiqueta": "PUEDES NO VOLVER", "etx": 0.7, "ety": 5.1, "guiaA": [-1.8, 7.4], "c1": 14829629, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "ISLA SENTINEL", "diag": "ruta", "dtxt": "OCÉANO ÍNDICO", "hx": 0.7, "hy": 10.7, "hs": 0.6, "dx": 0.7, "dy": 8.1, "etiqueta": "RECHAZAN CONTACTO", "etx": 0.7, "ety": 5.0, "guiaA": null, "c1": 4169293, "c2": 14829629, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "COMO HACE\nMILES DE AÑOS", "diag": null, "dtxt": "", "hx": 0.7, "hy": 8.8, "hs": 0.95, "dx": 0, "dy": 8.6, "etiqueta": "IDIOMA DESCONOCIDO", "etx": 0.7, "ety": 5.1, "guiaA": [1.8, 8.2], "c1": 4169293, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "ARCOS Y\nFLECHAS", "diag": "medidorG", "dtxt": "¡NO BIENVENIDO!", "hx": 0.7, "hy": 10.7, "hs": 0.58, "dx": 0.7, "dy": 8.2, "etiqueta": "DESDE LA PLAYA", "etx": 0.7, "ety": 5.0, "guiaA": null, "c1": 14829629, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "2006", "diag": "numero", "dtxt": "2006", "hx": -2.4, "hy": 10.7, "hs": 0.52, "dx": 1.2, "dy": 8.5, "etiqueta": "DOS PESCADORES", "etx": 0.9, "ety": 5.0, "guiaA": null, "c1": 14829629, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "2018", "diag": "numero", "dtxt": "2018", "hx": 3.2, "hy": 10.7, "hs": 0.52, "dx": -0.4, "dy": 8.5, "etiqueta": "VISITANTE DE NOCHE", "etx": 0.2, "ety": 5.0, "guiaA": null, "c1": 14829629, "c2": 8382463, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "ZONA DE\nEXCLUSIÓN", "diag": "rejilla", "dtxt": "PROHIBIDO ACERCARSE", "hx": 0.7, "hy": 10.8, "hs": 0.58, "dx": 0.7, "dy": 8.2, "etiqueta": "LEY DE LA INDIA", "etx": 0.7, "ety": 5.0, "guiaA": null, "c1": 14829629, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}, {"grande": "EL LUGAR MÁS\nPROHIBIDO", "diag": null, "dtxt": "", "hx": 0.7, "hy": 8.8, "hs": 0.98, "dx": 0, "dy": 8.6, "etiqueta": "¿Y LA CIUDAD CERRADA?", "etx": 0.7, "ety": 5.1, "guiaA": [1.8, 8.6], "c1": 14829629, "c2": 16765503, "colorTexto": "#ffffff", "etbg": "#ffd23f"}], "planos": [{"p0": [0, 7.2, 13.5], "p1": [0, 6.7, 12.2], "l0": [0, 5.95, -6], "l1": [0, 5.95, -6]}, {"p0": [2.6, 7.4, 13], "p1": [1.8, 6.9, 11.8], "l0": [-0.3, 5.95, -6], "l1": [-0.3, 5.95, -6]}, {"p0": [-2.6, 7.0, 13], "p1": [-1.8, 6.6, 11.8], "l0": [0.3, 5.95, -6], "l1": [0.3, 5.95, -6]}, {"p0": [0, 8.6, 14.5], "p1": [0, 8.0, 13], "l0": [0, 5.8, -6], "l1": [0, 5.8, -6]}, {"p0": [3.4, 6.2, 12], "p1": [2.6, 5.9, 10.8], "l0": [-0.4, 5.7, -6], "l1": [-0.4, 5.7, -6]}, {"p0": [-3.4, 6.2, 12], "p1": [-2.6, 5.9, 10.8], "l0": [0.4, 5.7, -6], "l1": [0.4, 5.7, -6]}, {"p0": [0, 7.4, 13.8], "p1": [0, 6.9, 12.4], "l0": [0, 5.95, -6], "l1": [0, 5.95, -6]}, {"p0": [0, 9.6, 16], "p1": [0, 8.8, 14.6], "l0": [0, 5.7, -6], "l1": [0, 5.7, -6]}]};
function caja(padre, w, h, d, color, x, y, z, ry = 0) {
  const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color));
  m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m;
}
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) {
  const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bola(padre, r, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function bolaB(padre, r, color, x, y, z, op = 1) {
  const m = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10),
    new THREE.MeshBasicMaterial({ color, transparent: op < 1, opacity: op, fog: false, depthWrite: op >= 1 }));
  m.position.set(x, y, z); padre.add(m); return m;
}
function cono(padre, r, h, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 14), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function anilloM(padre, r, tube, color, x, y, z) {
  const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 36), TOON(color));
  m.position.set(x, y, z); padre.add(m); return m;
}
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xffd23f) {
  const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1;
  const L = Math.hypot(dx, dy, dz) || 0.001;
  const m = cil(padre, 0.05, 0.05, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6);
  m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L));
  bolaB(padre, 0.16, color, x2, y2, z2);
  return m;
}
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) {
  const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
  m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m;
}
function planoTexto(txt, w, { size = 200, color = '#ffffff', bg = null, trazo = true } = {}) {
  const lines = txt.split('\n');
  const cw = 1024;
  let fs = size;
  { const mc = lienzo(8, 8).getContext('2d');
    mc.font = '900 ' + fs + 'px Arial, sans-serif';
    let max = 0; for (const ln of lines) max = Math.max(max, mc.measureText(ln).width);
    if (max > cw - 56) fs = Math.floor(fs * (cw - 56) / max); }
  const lh = fs * 1.16, ch = Math.ceil(lh * lines.length + 36);
  const c = lienzo(cw, ch), x = c.getContext('2d');
  if (bg) { x.fillStyle = bg; rr(x, 8, 8, cw - 16, ch - 16, 34); x.fill(); }
  x.font = '900 ' + fs + 'px Arial, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'middle';
  lines.forEach((ln, i) => {
    const y = 18 + lh * (i + 0.5);
    if (trazo && !bg) { x.lineWidth = Math.max(6, fs * 0.13); x.strokeStyle = 'rgba(8,12,18,0.9)'; x.lineJoin = 'round'; x.strokeText(ln, cw / 2, y); }
    x.fillStyle = color; x.fillText(ln, cw / 2, y);
  });
  const tex = new THREE.CanvasTexture(c); tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 4;
  return new THREE.Mesh(new THREE.PlaneGeometry(w, w * ch / cw),
    new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide }));
}
const popK = (k, d = 0, dur = 0.35) => suave(clamp01((k - d) / dur));
const popS = (k, d = 0, dur = 0.35) => { const p = popK(k, d, dur); return Math.max(0.001, p * (1 + 0.16 * Math.sin(p * Math.PI))); };
const UPD = [];
function enBeat(b, fn) { (UPD[b] = UPD[b] || []).push(fn); }

// ---------- fondo en 3 capas: pared texturizada / suelo / pilares y flotantes ----------
const flotantes = [];
{
  const P = CFG_V.pal;
  const c = lienzo(1024, 768), x = c.getContext('2d');
  const gr = x.createLinearGradient(0, 0, 0, 768);
  gr.addColorStop(0, P.cielo1); gr.addColorStop(0.55, P.cielo2); gr.addColorStop(1, P.cielo3);
  x.fillStyle = gr; x.fillRect(0, 0, 1024, 768);
  const rngP = rngSemilla(CFG_V.semilla);
  x.globalAlpha = 0.20; x.fillStyle = P.patron; x.strokeStyle = P.patron;
  if (CFG_V.patron === 'rejilla') { x.lineWidth = 3;
    for (let i = 0; i <= 16; i++) { x.beginPath(); x.moveTo(i * 64, 0); x.lineTo(i * 64, 768); x.stroke(); }
    for (let i = 0; i <= 12; i++) { x.beginPath(); x.moveTo(0, i * 64); x.lineTo(1024, i * 64); x.stroke(); }
  } else if (CFG_V.patron === 'ondas') { x.lineWidth = 7;
    for (let r = 0; r < 9; r++) { x.beginPath();
      for (let i = 0; i <= 64; i++) { const px = i * 16, py = 60 + r * 84 + Math.sin(i * 0.55 + r) * 22;
        i ? x.lineTo(px, py) : x.moveTo(px, py); } x.stroke(); }
  } else if (CFG_V.patron === 'estrellas') {
    for (let i = 0; i < 260; i++) { const r = 1.5 + rngP() * 4;
      x.beginPath(); x.arc(rngP() * 1024, rngP() * 768, r, 0, 7); x.fill(); }
    for (let i = 0; i < 26; i++) { const px = rngP() * 1024, py = rngP() * 768;
      x.fillRect(px - 14, py - 2, 28, 4); x.fillRect(px - 2, py - 14, 4, 28); }
  } else if (CFG_V.patron === 'ladrillo') { x.lineWidth = 5;
    for (let r = 0; r < 13; r++) { x.beginPath(); x.moveTo(0, r * 64); x.lineTo(1024, r * 64); x.stroke();
      for (let i = 0; i < 8; i++) { const px = i * 128 + (r % 2) * 64;
        x.beginPath(); x.moveTo(px, r * 64); x.lineTo(px, r * 64 + 64); x.stroke(); } }
  } else { // puntos / burbujas
    for (let i = 0; i < 150; i++) { const r = 6 + rngP() * 30;
      x.beginPath(); x.arc(rngP() * 1024, rngP() * 768, r, 0, 7); x.fill(); }
  }
  x.globalAlpha = 0.10; x.fillStyle = '#ffffff';
  for (let i = 0; i < 900; i++) x.fillRect(rngP() * 1024, rngP() * 768, 3, 3);
  x.globalAlpha = 1;
  const texPared = new THREE.CanvasTexture(c); texPared.colorSpace = THREE.SRGBColorSpace;
  const pared = new THREE.Mesh(new THREE.PlaneGeometry(46, 34),
    new THREE.MeshToonMaterial({ map: texPared, gradientMap: gradMap }));
  pared.position.set(0, 12, -16); scene.add(pared);
  // suelo texturizado
  const cs = lienzo(512, 512), xs = cs.getContext('2d');
  xs.fillStyle = P.suelo; xs.fillRect(0, 0, 512, 512);
  const rngS = rngSemilla(CFG_V.semilla + 3);
  for (let i = 0; i < 90; i++) { xs.fillStyle = rngS() < 0.5 ? P.suelo2 : P.suelo3;
    xs.globalAlpha = 0.5; xs.beginPath();
    xs.ellipse(rngS() * 512, rngS() * 512, 20 + rngS() * 70, 10 + rngS() * 30, rngS() * 3, 0, 7); xs.fill(); }
  xs.globalAlpha = 0.16; xs.fillStyle = '#ffffff';
  for (let i = 0; i < 700; i++) xs.fillRect(rngS() * 512, rngS() * 512, 3, 3);
  xs.globalAlpha = 1;
  const texSuelo = new THREE.CanvasTexture(cs); texSuelo.colorSpace = THREE.SRGBColorSpace;
  texSuelo.wrapS = texSuelo.wrapT = THREE.RepeatWrapping; texSuelo.repeat.set(6, 6);
  const suelo = new THREE.Mesh(new THREE.PlaneGeometry(60, 44),
    new THREE.MeshToonMaterial({ map: texSuelo, gradientMap: gradMap }));
  suelo.rotation.x = -Math.PI / 2; suelo.position.set(0, 0, -6); scene.add(suelo);
  // colinas / montículos del medio
  for (const [hx, hz, hr, col] of CFG_V.colinas) {
    const h = bola(scene, hr, col, hx, -hr * 0.55, hz); h.scale.y = 0.62;
  }
  // pilares laterales con franjas + viga superior + lámparas colgantes
  for (const sx of [-1, 1]) {
    caja(scene, 1.1, 17, 1.1, P.pilar, sx * 6.4, 8.5, -7);
    for (let i = 0; i < 6; i++) caja(scene, 1.25, 0.5, 1.25, i % 2 ? P.acento : P.acento2, sx * 6.4, 2 + i * 2.7, -7);
    bolaB(scene, 0.34, P.acento, sx * 6.4, 17.2, -7);
  }
  caja(scene, 14, 0.9, 1.0, P.pilar, 0, 16.4, -7);
  for (let i = 0; i < 5; i++) {
    const g = new THREE.Group(); g.position.set(-4.8 + i * 2.4, 16, -6.4); scene.add(g);
    cil(g, 0.035, 0.035, 1.3, 0x37424e, 0, -0.65, 0, 6);
    bolaB(g, 0.30, i % 2 ? P.acento : P.acento2, 0, -1.5, 0);
    bolaB(g, 0.52, i % 2 ? P.acento : P.acento2, 0, -1.5, -0.1, 0.25);
    flotantes.push({ g, y0: 16, f: i * 1.3, amp: 0.10, giro: 0.05 });
  }
  // formas flotantes de fondo (capa lejana viva)
  const rngF = rngSemilla(CFG_V.semilla + 7);
  for (let i = 0; i < 26; i++) {
    const fx = entre(rngF, -11, 11), fy = entre(rngF, 3, 15), fz = entre(rngF, -14, -10);
    const col = [P.acento, P.acento2, P.acento3][i % 3];
    const m = i % 3 === 0 ? bolaB(scene, entre(rngF, 0.16, 0.4), col, fx, fy, fz, 0.8)
      : caja(scene, 0.5, 0.5, 0.5, col, fx, fy, fz, rngF() * 3);
    flotantes.push({ g: m, y0: fy, f: rngF() * 6.28, amp: entre(rngF, 0.15, 0.4), giro: entre(rngF, 0.2, 0.7) });
  }
  FND.particulas(scene, { n: 60, color: P.acento, size: 0.4, centro: [0, 7, -7], dims: [24, 13, 10], vel: 0.3, opacidad: 0.55, semilla: CFG_V.semilla + 11 });
  FND.particulas(scene, { n: 34, color: P.acento2, size: 0.32, centro: [0, 5, -4], dims: [20, 10, 8], vel: 0.24, opacidad: 0.5, semilla: CFG_V.semilla + 13 });
  // props de escenario en los lados (árboles/arbustos/roca/flores según tema)
  for (const [tipo, opts, px, pz, esc] of CFG_V.props) {
    const p = FND.prop(tipo, opts); p.position.set(px, 0, pz); p.scale.setScalar(esc || 1); scene.add(p);
  }
  FND.pasto(scene, { n: 130, cx: 0, cz: -4, rx: 15, rz: 6, colores: CFG_V.pasto, semilla: CFG_V.semilla + 17 });
  FND.floresCampo(scene, { n: 20, cx: 0, cz: -3, rx: 14, rz: 5, semilla: CFG_V.semilla + 19 });
}
// ---------- MEDIDOR visible (avanza por fases en cada beat) ----------
const medidor = new THREE.Group(); medidor.position.set(CFG_V.medidor.x, 0, -5.2); scene.add(medidor);
let barraMed;
{
  const P = CFG_V.pal;
  caja(medidor, 1.35, 7.6, 0.25, 0xf7f1de, 0, 4.4, -0.22);
  caja(medidor, 0.2, 7.9, 0.3, P.pilar, -0.78, 4.4, 0);
  caja(medidor, 0.2, 7.9, 0.3, P.pilar, 0.78, 4.4, 0);
  barraMed = caja(medidor, 0.85, 1, 0.4, P.acento, 0, 1, 0);
  caja(medidor, 1.7, 0.55, 0.45, P.acento2, 0, 8.45, 0);
  for (let i = 0; i <= 5; i++) caja(medidor, 1.35, 0.09, 0.1, 0x37424e, 0, 0.9 + i * 1.34, 0.12);
  const et = planoTexto(CFG_V.medidor.etiqueta, 2.5, { size: 150, color: '#101820', bg: CFG_V.medidor.bg, trazo: false });
  et.position.set(CFG_V.medidor.x > 0 ? -0.55 : 0.55, 9.6, 0); medidor.add(et);
  FND.sombra(scene, { x: CFG_V.medidor.x, z: -5.2, r: 1.4, op: 0.35 });
}
// ---------- personaje cabeza grande según contexto (se mueve en cada beat) ----------
const TEX_P = CFG_V.caras.map(c => texAnim({ ...CFG_V.char, cara: c }));
const persGrupo = new THREE.Group(); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0][0], 0, 0, 0, CFG_V.escPers);
FND.sombra(persGrupo, { x: 0, z: 0.4, r: 1.9, op: 0.4, y: 0.05 });

// ---------- diagramas animados (gráficos que se arman solos, nada congelado) ----------
function diag(tipo, g, b, cx, cy, c1, c2, txt) {
  const P = CFG_V.pal;
  if (tipo === 'orb') { // esfera protagonista + anillos orbitales + satélites
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    bola(grp, 1.35, c1, 0, 0, 0);
    bola(grp, 0.42, 0xffffff, -0.5, 0.55, 1.05);
    const an1 = anilloM(grp, 2.1, 0.09, c2, 0, 0, 0); an1.rotation.x = 1.15;
    const an2 = anilloM(grp, 2.55, 0.07, P.acento3, 0, 0, 0); an2.rotation.x = 1.9; an2.rotation.y = 0.6;
    const sats = [];
    for (let i = 0; i < 5; i++) sats.push(bolaB(grp, 0.24, i % 2 ? c2 : P.acento3, 0, 0, 0.4));
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4) * (1 + 0.04 * Math.sin(t * 2.2)));
      grp.rotation.y = Math.sin(t * 0.6) * 0.22;
      sats.forEach((s, i) => { const a = t * (0.9 + i * 0.13) + i * 1.26;
        s.position.set(Math.cos(a) * 2.35, Math.sin(a * 1.3) * 0.95, Math.sin(a) * 0.8 + 0.4); }); });
  } else if (tipo === 'barras') { // barras que crecen con contador
    const grp = new THREE.Group(); grp.position.set(cx, cy - 2.2, -6.5); g.add(grp);
    caja(grp, 6.4, 0.18, 0.4, 0xf7f1de, 0, 0, 0);
    const cols = [c1, c2, P.acento3, c1, c2];
    const bs = [];
    for (let i = 0; i < 5; i++) bs.push(caja(grp, 0.85, 1, 0.6, cols[i], -2.4 + i * 1.2, 0.5, 0));
    const tt = planoTexto(txt, 4.6, { size: 230, color: '#ffffff' }); tt.position.set(cx, cy + 2.6, -6.5); g.add(tt);
    enBeat(b, (t, k) => { bs.forEach((m, i) => { const h = (0.7 + i * 0.85) * popK(k, i * 0.09, 0.45) + Math.sin(t * 2.4 + i) * 0.05;
        m.scale.y = Math.max(0.05, h); m.position.y = h / 2; });
      tt.scale.setScalar(popS(k, 0.18, 0.35) * (1 + 0.03 * Math.sin(t * 3))); });
  } else if (tipo === 'onda') { // onda de barras que respira
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    caja(grp, 7.4, 0.14, 0.3, 0xf7f1de, 0, -1.9, 0);
    const bs = [];
    for (let i = 0; i < 15; i++) bs.push(caja(grp, 0.34, 1, 0.4, i % 3 ? c1 : c2, -3.3 + i * 0.47, 0, 0));
    const tt = planoTexto(txt, 5.2, { size: 210, color: '#ffffff' }); tt.position.set(cx, cy + 2.7, -6.5); g.add(tt);
    enBeat(b, (t, k) => { bs.forEach((m, i) => { const h = (0.5 + Math.abs(Math.sin(i * 0.62 + t * 2.6)) * 3.1) * popK(k, 0, 0.5);
        m.scale.y = Math.max(0.06, h); m.position.y = -1.85 + h / 2; });
      tt.scale.setScalar(popS(k, 0.3, 0.35)); });
  } else if (tipo === 'capas') { // disección: capas que se separan (vista explotada)
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    const cols = [c1, c2, P.acento3, 0xf7f1de, c1];
    const capas = [];
    for (let i = 0; i < 5; i++) { const m = caja(grp, 4.6 - i * 0.35, 0.55, 1.5, cols[i], 0, 0, 0);
      capas.push(m); guia(grp, 2.4, 0, 0, 3.4, 0, 0, c2); }
    const tt = planoTexto(txt, 4.8, { size: 200, color: '#101820', bg: '#ffd23f', trazo: false });
    tt.position.set(cx + 0.4, cy + 3.1, -6.5); g.add(tt);
    enBeat(b, (t, k) => { const sep = 0.62 + popK(k, 0.1, 0.6) * 0.85;
      capas.forEach((m, i) => { m.position.y = (i - 2) * sep + Math.sin(t * 1.8 + i * 1.2) * 0.06;
        m.rotation.y = Math.sin(t * 0.7 + i) * 0.05; });
      tt.scale.setScalar(popS(k, 0.2, 0.35)); });
  } else if (tipo === 'engranes') { // mecanismo en movimiento
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    const ruedas = [];
    for (const [rx, ry, rr, col] of [[-1.5, 0.4, 1.5, c1], [1.35, -0.5, 1.15, c2], [0.2, 1.75, 0.85, P.acento3]]) {
      const r = new THREE.Group(); r.position.set(rx, ry, 0); grp.add(r);
      anilloM(r, rr, 0.34, col, 0, 0, 0);
      for (let i = 0; i < 8; i++) { const a = i / 8 * Math.PI * 2;
        const d = caja(r, 0.42, 0.62, 0.4, col, Math.cos(a) * (rr + 0.28), Math.sin(a) * (rr + 0.28), 0);
        d.rotation.z = a; }
      bola(r, 0.4, 0xf7f1de, 0, 0, 0.2);
      ruedas.push(r);
    }
    const tt = planoTexto(txt, 5.0, { size: 210, color: '#ffffff' }); tt.position.set(cx, cy - 3.0, -6.5); g.add(tt);
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4));
      ruedas[0].rotation.z = t * 0.9; ruedas[1].rotation.z = -t * 1.18 + 0.4; ruedas[2].rotation.z = t * 1.6;
      tt.scale.setScalar(popS(k, 0.18, 0.35)); });
  } else if (tipo === 'medidorG') { // reloj/medidor con aguja que barre
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    const cara = cil(grp, 2.15, 2.15, 0.35, 0xf7f1de, 0, 0, 0, 28); cara.rotation.x = Math.PI / 2;
    anilloM(grp, 2.15, 0.2, c1, 0, 0, 0.1);
    for (let i = 0; i < 11; i++) { const a = Math.PI * (0.85 - i * 0.17);
      const tk = caja(grp, 0.16, i % 5 === 0 ? 0.55 : 0.34, 0.12, i > 7 ? 0xe2483d : 0x2a3444,
        Math.cos(a) * 1.7, Math.sin(a) * 1.7, 0.28); tk.rotation.z = a - Math.PI / 2; }
    const aguja = new THREE.Group(); aguja.position.z = 0.35; grp.add(aguja);
    caja(aguja, 0.18, 1.8, 0.1, 0xe2483d, 0, 0.8, 0);
    bola(grp, 0.3, c2, 0, 0, 0.4);
    const tt = planoTexto(txt, 5.4, { size: 220, color: '#ffffff' }); tt.position.set(cx, cy - 3.2, -6.5); g.add(tt);
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4));
      aguja.rotation.z = lerp(1.25, -1.25, popK(k, 0.15, 0.7)) + Math.sin(t * 5) * 0.03;
      tt.scale.setScalar(popS(k, 0.2, 0.35) * (1 + 0.03 * Math.sin(t * 3))); });
  } else if (tipo === 'ruta') { // fases: camino de hitos con esfera viajera
    const grp = new THREE.Group(); grp.position.set(cx, cy - 1.6, -6.5); g.add(grp);
    const pts = [];
    for (let i = 0; i < 6; i++) { const px = -3.4 + i * 1.36, py = Math.sin(i * 1.05) * 1.15 + i * 0.32;
      pts.push([px, py]);
      bola(grp, 0.42, i % 2 ? c2 : c1, px, py, 0);
      bolaB(grp, 0.18, 0xffffff, px, py, 0.35);
      if (i) guia(grp, pts[i - 1][0], pts[i - 1][1], -0.1, px, py, -0.1, P.acento3); }
    const viajera = bolaB(grp, 0.34, 0xffd23f, -3.4, 0, 0.55);
    const tt = planoTexto(txt, 5.6, { size: 210, color: '#ffffff' }); tt.position.set(cx, cy + 2.9, -6.5); g.add(tt);
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4));
      const u = (t * 0.16) % 1, seg = Math.min(4, Math.floor(u * 5)), fu = u * 5 - seg;
      viajera.position.set(lerp(pts[seg][0], pts[seg + 1][0], fu),
        lerp(pts[seg][1], pts[seg + 1][1], fu) + Math.abs(Math.sin(t * 4)) * 0.22, 0.55);
      tt.scale.setScalar(popS(k, 0.18, 0.35)); });
  } else if (tipo === 'compara') { // dos columnas que se comparan
    const grp = new THREE.Group(); grp.position.set(cx, cy - 2.3, -6.5); g.add(grp);
    caja(grp, 7.2, 0.18, 0.4, 0xf7f1de, 0, 0, 0);
    const a1 = caja(grp, 1.7, 1, 0.8, c1, -1.9, 0.5, 0);
    const a2 = caja(grp, 1.7, 1, 0.8, c2, 1.9, 0.5, 0);
    bola(grp, 0.55, c1, -1.9, 5.6, 0); bola(grp, 0.55, c2, 1.9, 5.6, 0);
    const tt = planoTexto(txt, 6.2, { size: 220, color: '#ffffff' }); tt.position.set(cx, cy + 3.6, -6.5); g.add(tt);
    enBeat(b, (t, k) => { const h1 = 4.6 * popK(k, 0.05, 0.5), h2 = 1.5 * popK(k, 0.3, 0.5);
      a1.scale.y = Math.max(0.06, h1 + Math.sin(t * 2.2) * 0.06); a1.position.y = a1.scale.y / 2;
      a2.scale.y = Math.max(0.06, h2 + Math.cos(t * 2.2) * 0.06); a2.position.y = a2.scale.y / 2;
      tt.scale.setScalar(popS(k, 0.22, 0.35)); });
  } else if (tipo === 'rejilla') { // puntos que se encienden en cascada
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    const pts = [];
    for (let r = 0; r < 5; r++) for (let i = 0; i < 9; i++)
      pts.push(bolaB(grp, 0.27, (i + r) % 3 ? c1 : c2, -3.2 + i * 0.8, -1.7 + r * 0.85, 0, 0.25));
    const tt = planoTexto(txt, 5.6, { size: 220, color: '#ffffff' }); tt.position.set(cx, cy + 3.0, -6.5); g.add(tt);
    enBeat(b, (t, k) => { pts.forEach((p, i) => { const f = 0.5 + 0.5 * Math.sin(t * 3.4 - i * 0.55);
        p.material.opacity = 0.22 + 0.78 * f * popK(k, 0, 0.4);
        const s = 0.75 + f * 0.55; p.scale.setScalar(s); });
      tt.scale.setScalar(popS(k, 0.18, 0.35)); });
  } else if (tipo === 'lupa') { // lupa sobre el detalle protagonista
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    bola(grp, 1.15, c1, -0.5, 0.3, 0);
    bola(grp, 0.4, 0xffffff, -0.85, 0.75, 0.95);
    const an = anilloM(grp, 1.75, 0.17, c2, -0.5, 0.3, 0.7);
    const mango = cil(grp, 0.17, 0.2, 2.0, 0x7a5230, 1.05, -1.35, 0.7, 10); mango.rotation.z = 0.75;
    const tt = planoTexto(txt, 5.2, { size: 210, color: '#101820', bg: '#ffd23f', trazo: false });
    tt.position.set(cx, cy + 3.0, -6.5); g.add(tt);
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4));
      grp.position.x = cx + Math.sin(t * 1.1) * 0.35;
      grp.position.y = cy + Math.cos(t * 1.4) * 0.22;
      tt.scale.setScalar(popS(k, 0.2, 0.35)); });
  } else { // 'numero': cifra gigante con anillo de progreso
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.5); g.add(grp);
    const an = anilloM(grp, 2.5, 0.22, c2, 0, 0, -0.2);
    const an2 = anilloM(grp, 2.95, 0.1, c1, 0, 0, -0.3);
    const tt = planoTexto(txt, 5.6, { size: 300, color: '#ffffff' }); tt.position.set(0, 0.1, 0.3); grp.add(tt);
    enBeat(b, (t, k) => { grp.scale.setScalar(popS(k, 0.05, 0.4) * (1 + 0.03 * Math.sin(t * 2.6)));
      an.rotation.z = t * 0.5; an2.rotation.z = -t * 0.35; });
  }
}
// ---------- ciclo SISTEMA: nodos + flechas que se quedan eslabón a eslabón ----------
const ciclo = { nodos: [], flechas: [], esferas: [] };
if (CFG_V.ciclo) {
  const C = CFG_V.ciclo, cx = C.x, cy = C.y, R = C.r;
  C.nodos.forEach((nd, i) => {
    const a = Math.PI / 2 - i / C.nodos.length * Math.PI * 2;
    const nx = cx + Math.cos(a) * R, ny = cy + Math.sin(a) * R * 0.82;
    const grp = new THREE.Group(); grp.position.set(nx, ny, -6.2); scene.add(grp);
    bola(grp, 0.95, nd.color, 0, 0, 0);
    bola(grp, 0.3, 0xffffff, -0.32, 0.36, 0.8);
    const et = planoTexto(nd.txt, 2.5, { size: 165, color: '#101820', bg: nd.bg, trazo: false });
    et.position.set(0, -1.45, 0.3); grp.add(et);
    ciclo.nodos.push({ grp, x: nx, y: ny, a });
  });
  C.nodos.forEach((nd, i) => {
    const a0 = Math.PI / 2 - i / C.nodos.length * Math.PI * 2;
    const a1 = Math.PI / 2 - (i + 1) / C.nodos.length * Math.PI * 2;
    const grp = new THREE.Group(); grp.position.set(cx, cy, -6.6); scene.add(grp);
    const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.13, 8, 26, Math.abs(a1 - a0) * 0.82),
      TOON(0xf2762e));
    arco.rotation.z = a1 + Math.abs(a1 - a0) * 0.09; arco.scale.y = 0.82; grp.add(arco);
    const punta = cono(grp, 0.36, 0.9, 0xf2762e, Math.cos(a1) * R, Math.sin(a1) * R * 0.82, 0);
    punta.rotation.z = a1 - Math.PI / 2 + Math.PI;
    const esf = bolaB(grp, 0.27, 0xffd23f, 0, 0, 0.35);
    ciclo.flechas.push(grp);
    ciclo.esferas.push({ esf, a0, a1, cx, cy, R });
  });
}

function construirHero(g, b) {
  const h = new THREE.Group(); g.add(h);
  // isla verde con palmeras
  const isla=new THREE.Group(); isla.position.set(1.1,-1.6,-0.6); h.add(isla);
  const base=cono(isla,3.1,2.6,0x3f8f35,0,1.0,0); base.scale.z=0.8;
  const playa=cil(isla,3.5,3.9,0.55,0xe8d29a,0,-0.25,0,24); playa.scale.z=0.8;
  bola(isla,1.15,0x57b84a,-1.2,2.2,-0.3); bola(isla,0.95,0x4da344,1.1,2.45,0.2); bola(isla,0.8,0x3f9e4d,0.1,2.9,-0.4);
  const palmas=[];
  for (const [px,pz,s] of [[-1.9,0.6,1],[1.9,0.8,0.85],[0.4,1.15,0.7]]) {
    const p=new THREE.Group(); p.position.set(px,0.1,pz); p.scale.setScalar(s); isla.add(p);
    const tronco=cil(p,0.13,0.2,2.9,0x8a6a44,0.35,1.45,0,8); tronco.rotation.z=-0.24;
    const copa=new THREE.Group(); copa.position.set(0.72,2.95,0); p.add(copa);
    for (let i=0;i<6;i++){ const a=i/6*Math.PI*2;
      const hoja=caja(copa,1.7,0.1,0.42,0x3f9e4d,Math.cos(a)*0.8,0.12,Math.sin(a)*0.8);
      hoja.rotation.y=-a; hoja.rotation.z=-0.42; }
    bola(copa,0.2,0x8a6a44,0.15,-0.18,0.15); bola(copa,0.2,0x8a6a44,-0.15,-0.18,-0.1);
    palmas.push(copa);
  }
  // siluetas con arcos en la playa (lejos, sin detalle)
  const guardianes=[];
  for (const gx of [-0.9,0.15,1.15]) { const gd=new THREE.Group(); gd.position.set(gx,0.05,2.15); isla.add(gd);
    cil(gd,0.17,0.24,0.95,0x4a3220,0,0.48,0,8);
    bola(gd,0.27,0x5a3a26,0,1.18,0);
    const arco=anilloM(gd,0.62,0.05,0x7a5230,0.42,0.72,0.15); arco.rotation.z=0.4;
    guardianes.push(gd); }
  // barco del visitante a la izquierda, sobre olas
  const barco=new THREE.Group(); barco.position.set(-3.3,-2.15,0.7); h.add(barco);
  caja(barco,2.7,0.65,1.15,0xb5503c,0,0.35,0);
  caja(barco,2.9,0.22,1.3,0x8a3b2e,0,0.72,0);
  caja(barco,1.1,0.95,0.95,0xf7f1de,-0.45,1.25,0);
  caja(barco,0.85,0.55,0.1,0x7ec3ee,-0.45,1.35,0.52);
  cil(barco,0.07,0.07,2.3,0x7a5230,0.75,1.7,0,8);
  const vela=cono(barco,0.75,1.9,0xffffff,1.25,1.85,0); vela.scale.z=0.16;
  bolaB(barco,0.17,0xffd23f,1.42,0.55,0.62);
  // olas animadas en primer plano
  const olas=[];
  for (let i=0;i<8;i++){ const o=bola(h,0.55,i%2?0x3d8bd9:0x7ec3ee,-4.2+i*1.2,-2.95,1.5);
    o.scale.set(1.35,0.42,0.8); olas.push({o,f:i*0.9}); }
  // línea de exclusión: boyas rojas
  const boyas=[];
  for (let i=0;i<5;i++){ const by=new THREE.Group(); by.position.set(-1.6+i*0.15,-2.6+i*0.55,1.1); h.add(by);
    bola(by,0.3,0xe2483d,0,0,0); caja(by,0.64,0.18,0.64,0xffffff,0,0.05,0);
    boyas.push({by,y0:-2.6+i*0.55,f:i}); }
  enBeat(b,(t,k)=>{ barco.position.y=-2.15+Math.sin(t*1.9)*0.16;
    barco.rotation.z=Math.sin(t*1.5)*0.055;
    barco.position.x=-3.3+popK(k,0.1,0.8)*0.55;
    palmas.forEach((p,i)=>{ p.rotation.z=Math.sin(t*1.4+i*2)*0.09; });
    guardianes.forEach((gd,i)=>{ gd.position.y=0.05+Math.abs(Math.sin(t*2.6+i*1.4))*0.1; });
    olas.forEach(o=>{ o.o.position.y=-2.95+Math.sin(t*2.4+o.f)*0.14; });
    boyas.forEach(o=>{ o.by.position.y=o.y0+Math.sin(t*2.8+o.f*1.3)*0.15; }); });
  return h;
}

// ---------- 8 beats: texto gigante + héroe temático + diagrama + etiqueta guía ----------
const beatGrupos = [];
CFG_V.beats.forEach((bt, b) => {
  const g = new THREE.Group(); scene.add(g); beatGrupos.push(g);
  const grande = planoTexto(bt.grande, CFG_V.escTexto, { size: 240, color: bt.colorTexto || '#ffffff' });
  grande.position.set(bt.tx || 0, 13.1, -8.5); g.add(grande);
  enBeat(b, (t, k) => { grande.scale.setScalar(popS(k, 0.02, 0.4) * (1 + 0.015 * Math.sin(t * 2.4))); });
  const hero = construirHero(g, b);
  hero.position.set(bt.hx, bt.hy, bt.hz || -6.8);
  enBeat(b, (t, k) => {
    hero.scale.setScalar(bt.hs * popS(k, 0.08, 0.45));
    hero.position.y = bt.hy + Math.sin(t * 1.6 + b) * 0.16;
    hero.rotation.y = (bt.hry || 0) + Math.sin(t * 0.7 + b * 1.3) * 0.10;
    hero.rotation.z = Math.sin(t * 1.15 + b) * 0.03;
  });
  if (bt.diag) diag(bt.diag, g, b, bt.dx, bt.dy, bt.c1, bt.c2, bt.dtxt || '');
  if (bt.etiqueta) {
    const et = planoTexto(bt.etiqueta, bt.etw || 5.4, { size: 175, color: '#101820', bg: bt.etbg || '#ffd23f', trazo: false });
    et.position.set(bt.etx, bt.ety, -5.6); g.add(et);
    if (bt.guiaA) guia(g, bt.etx, bt.ety + 0.5, -5.8, bt.guiaA[0], bt.guiaA[1], -6.4, bt.c2 || 0xffd23f);
    enBeat(b, (t, k) => { et.scale.setScalar(popS(k, 0.16, 0.35) * (1 + 0.02 * Math.sin(t * 3))); });
  }
  // valor del medidor en este beat
  const val = planoTexto(CFG_V.medidor.valores[b], 2.3, { size: 210, color: '#ffffff' });
  val.position.set(CFG_V.medidor.x + (CFG_V.medidor.x > 0 ? -0.8 : 0.8), 10.9, -5.2); g.add(val);
  enBeat(b, (t, k) => { val.scale.setScalar(popS(k, 0.14, 0.35) * (1 + 0.04 * Math.sin(t * 3.2))); });
});
const PLANOS = CFG_V.planos;
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t);
  const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.position.x += Math.sin(t * 0.45) * 0.12;
  camera.position.y += Math.cos(t * 0.55) * 0.08;
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const kBeat = suave(clamp01((t - STARTS[b]) / Math.max(0.001, t1 - STARTS[b])));
  beatGrupos.forEach((g, i) => { g.visible = (i === b); });
  (UPD[b] || []).forEach(fn => fn(t, kBeat));
  // personaje: desplazamiento suave + balanceo + gesto (animarChar) en todo beat
  const cp = CFG_V.charPos[b];
  persGrupo.position.set(cp[0] + Math.sin(t * 0.9 + b) * 0.22, Math.abs(Math.sin(t * 2.4)) * 0.07, cp[1]);
  persGrupo.rotation.z = Math.sin(t * 1.5 + b * 0.7) * 0.045;
  animarChar(pers, TEX_P, t, b, PIE * CFG_V.escPers);
  // medidor: la barra avanza de la fase anterior a la actual con easing
  const vPrev = b ? CFG_V.medidor.niveles[b - 1] : 0.04;
  const nivel = lerp(vPrev, CFG_V.medidor.niveles[b], popK(kBeat, 0.1, 0.65));
  const hBar = 0.5 + nivel * 6.2;
  barraMed.scale.y = hBar; barraMed.position.y = 0.75 + hBar / 2;
  // flotantes de fondo: deriva continua
  flotantes.forEach(f => { f.g.position.y = f.y0 + Math.sin(t * 0.8 + f.f) * f.amp;
    f.g.rotation.z = Math.sin(t * f.giro + f.f) * 0.18; });
  // ciclo sistema: flechas acumuladas + esferas recorriéndolas + nodo activo pulsante
  if (CFG_V.ciclo) {
    ciclo.flechas.forEach((f, i) => { f.visible = i <= Math.min(b, ciclo.flechas.length - 1) || b === 7; });
    ciclo.esferas.forEach((e, i) => { const u = (t * 0.28 + i * 0.37) % 1;
      const a = lerp(e.a0, e.a1, u);
      e.esf.position.set(Math.cos(a) * e.R, Math.sin(a) * e.R * 0.82, 0.35); });
    ciclo.nodos.forEach((nd, i) => { const activo = (i === Math.min(b, ciclo.nodos.length - 1));
      nd.grp.scale.setScalar((activo ? 1.22 : 0.92) * (1 + 0.05 * Math.sin(t * 2.6 + i))); });
  }
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
