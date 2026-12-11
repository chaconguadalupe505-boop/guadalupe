// Mundo Prohibido · ESCENARIO: Chernóbil (medidor de radiación)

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

// ---- helpers del lote (sobre los del ejemplo) ----
const MOV=[];
function mover(obj,fn){obj.userData.y0=obj.position.y;obj.userData.x0=obj.position.x;MOV.push([obj,fn]);return obj;}
reg((t,b,k)=>{MOV.forEach(([o,fn])=>{if(beatGrupos.includes(o.parent)&&o.parent!==beatGrupos[b])return;fn(t,b,k,o);});});
function flotar(o,amp=0.22,vel=1.7,rot=0.12){const f=o.position.x*1.3+o.position.y;return mover(o,(t,b,k,oo)=>{oo.position.y=oo.userData.y0+Math.sin(t*vel+f)*amp;oo.rotation.z=Math.sin(t*vel*0.8+f)*rot;});}
function T(g,txt,y=12.2,color='#ffffff',w=9.4,size=250,x=0.6){return textoAt(g,txt,x,y,1.5,w,color,size);}
function cruz(g,x,y,z,s=1,color=0xd2483d){const a=caja(g,2.6*s,0.36*s,0.2,color,x,y,z);a.rotation.z=0.72;const b2=caja(g,2.6*s,0.36*s,0.2,color,x,y,z);b2.rotation.z=-0.72;return a;}
function check(g,x,y,z,s=1,color=0x57b84a){guia(g,x-0.7*s,y,z,x-0.15*s,y-0.65*s,z,color);guia(g,x-0.15*s,y-0.65*s,z,x+0.85*s,y+0.75*s,z,color);}
function muneco(g,x,y,z,s,col,piel=0xf2c9a0){const m=new THREE.Group();m.position.set(x,y,z);m.scale.setScalar(s);g.add(m);
 bola(m,0.36,piel,0,1.3,0);caja(m,0.66,0.95,0.42,col,0,0.58,0);caja(m,0.2,0.62,0.24,0x37424e,-0.2,-0.25,0);caja(m,0.2,0.62,0.24,0x37424e,0.2,-0.25,0);
 bola(m,0.07,0x14181c,-0.13,1.38,0.33);bola(m,0.07,0x14181c,0.13,1.38,0.33);flotar(m,0.06,2.6,0.05);return m;}
function arbolito(g,x,y,z,s,col=0x3f9e4d){const a=new THREE.Group();a.position.set(x,y,z);a.scale.setScalar(s);g.add(a);
 cil(a,0.15,0.24,1.5,0x7a5230,0,0.75,0,8);bola(a,1.0,col,0,2.15,0);bola(a,0.68,col,-0.68,1.7,0.15);bola(a,0.68,col,0.68,1.78,-0.1);
 bola(a,0.13,0xd2483d,0.4,2.35,0.85);bola(a,0.13,0xf2a03d,-0.55,1.95,0.8);flotar(a,0.03,1.1,0.035);return a;}
function corazon(g,x,y,z,s=1){const c=new THREE.Group();c.position.set(x,y,z);c.scale.setScalar(s);g.add(c);
 bola(c,0.72,0xd2483d,-0.36,0.3,0);bola(c,0.72,0xd2483d,0.36,0.3,0);const p=cono(c,0.92,1.5,0xb03024,0,-0.55,0);p.rotation.z=Math.PI;p.scale.z=0.62;
 bola(c,0.26,0xff8a9a,-0.4,0.58,0.55).scale.set(1,0.7,0.4);
 mover(c,(t,b,k,o)=>{const sc=s*(1+Math.max(0,Math.sin(t*4.6))*0.13);o.scale.setScalar(sc);});return c;}
function llave(g,x,y,z,s=1,col=0xf2c53d){const l=new THREE.Group();l.position.set(x,y,z);l.scale.setScalar(s);g.add(l);
 const aro=new THREE.Mesh(new THREE.TorusGeometry(0.52,0.14,8,24),TOON(col));aro.position.x=-0.85;l.add(aro);
 const v=cil(l,0.13,0.13,1.7,col,0.25,0,0,8);v.rotation.z=Math.PI/2;caja(l,0.22,0.55,0.18,col,0.82,-0.32,0);caja(l,0.22,0.4,0.18,col,0.42,-0.25,0);
 flotar(l,0.18,1.9,0.16);return l;}
function puertaMarco(g,x,y,z,s=1,col=0x8a5a34,abierta=0.5){const p=new THREE.Group();p.position.set(x,y,z);p.scale.setScalar(s);g.add(p);
 caja(p,0.42,5.6,0.5,col,-1.55,2.8,0);caja(p,0.42,5.6,0.5,col,1.55,2.8,0);caja(p,3.55,0.45,0.55,col,0,5.75,0);
 const hoja=new THREE.Group();hoja.position.set(-1.32,0,0.1);p.add(hoja);
 caja(hoja,2.65,5.35,0.22,0xb07a44,1.32,2.68,0);caja(hoja,1.9,1.7,0.1,0x9a6838,1.32,4.15,0.14);caja(hoja,1.9,1.7,0.1,0x9a6838,1.32,1.35,0.14);
 bola(hoja,0.17,0xf2c53d,2.3,2.65,0.28);hoja.rotation.y=abierta;
 mover(hoja,(t,b,k,o)=>{o.rotation.y=abierta+Math.sin(t*1.15)*0.14;});return p;}
function tarjeta(g,x,y,z,s=1,rot=0){const c=new THREE.Group();c.position.set(x,y,z);c.scale.setScalar(s);c.rotation.z=rot;g.add(c);
 caja(c,3.1,4.4,0.14,0xf7ead0,0,0,0);caja(c,2.72,3.0,0.08,0xd9e6ee,0,0.45,0.1);
 bola(c,0.62,0xf2c9a0,0,1.05,0.22);bola(c,0.09,0x2a1c12,-0.22,1.12,0.8);bola(c,0.09,0x2a1c12,0.22,1.12,0.8);bola(c,0.16,0xb0503a,0,0.82,0.82).scale.set(1.4,0.45,0.4);const gor=cil(c,0.66,0.66,0.3,0x37424e,0,1.52,0.22,16);gor.scale.z=0.72;
 caja(c,1.35,1.15,0.3,0x2e4a6e,0,-0.15,0.2);caja(c,1.4,0.28,0.32,0xf4f7fa,0,0.28,0.2);
 const bate=cil(c,0.09,0.15,2.0,0xc9a86a,0.95,0.55,0.3,8);bate.rotation.z=-0.65;
 textoAt(c,'WAGNER',0,-1.72,0.22,2.5,'#7a3a2e',190);
 flotar(c,0.16,1.5,0.05);return c;}
function mano(g,x,y,z,s=1,arrugada=true){const m=new THREE.Group();m.position.set(x,y,z);m.scale.setScalar(s);g.add(m);
 const palma=bola(m,1.25,0xf2c9a0,0,0,0);palma.scale.set(1.05,1.25,0.5);
 for(let i=0;i<4;i++){const fx=-0.95+i*0.63,len=1.9-(i===0||i===3?0.35:0);
  const d=cil(m,0.27,0.3,len,0xf2c9a0,fx,1.25+len/2,0,12);bola(m,0.28,0xf6d2ac,fx,1.3+len,0);
  if(arrugada)for(let j=0;j<4;j++){const an=new THREE.Mesh(new THREE.TorusGeometry(0.29,0.045,6,18),TOON(0xd99a7a));an.rotation.x=Math.PI/2;an.position.set(fx,1.65+j*len/4.2,0);m.add(an);}}
 const pul=cil(m,0.3,0.34,1.45,0xf2c9a0,1.35,0.45,0.1,12);pul.rotation.z=-0.75;bola(m,0.31,0xf6d2ac,1.85,1.0,0.1);
 flotar(m,0.12,1.6,0.045);return m;}
const PLANOS_MOTION=[
 {p0:[0,7.7,9],p1:[0,7.4,6.5],l0:[0.4,7.2,-12],l1:[0.4,7.2,-12]},
 {p0:[1.8,7.3,8],p1:[1.5,7.1,5.5],l0:[0.4,7.0,-12],l1:[0.4,7.0,-12]},
 {p0:[-1.8,7.5,8],p1:[-1.5,7.2,5.5],l0:[0.4,7.2,-12],l1:[0.4,7.2,-12]},
 {p0:[0,7.9,9.5],p1:[0,7.6,7],l0:[0.4,7.4,-12],l1:[0.4,7.4,-12]},
 {p0:[1.5,7.5,9],p1:[1.2,7.2,6.5],l0:[0.4,7.0,-12],l1:[0.4,7.0,-12]},
 {p0:[-1.5,7.3,8.5],p1:[-1.2,7.1,6],l0:[0.4,7.0,-12],l1:[0.4,7.0,-12]},
 {p0:[0,7.7,9],p1:[0,7.4,6.5],l0:[0.4,7.2,-12],l1:[0.4,7.2,-12]},
 {p0:[0,7.9,11],p1:[0,7.6,8.5],l0:[0.4,7.2,-12],l1:[0.4,7.2,-12]}];
const PLANOS_ESC=[
 {p0:[0,6.9,8.5],p1:[0,6.5,6],l0:[0.2,4.3,-14],l1:[0.2,4.3,-14]},
 {p0:[1.8,6.4,7.5],p1:[1.5,6.1,5],l0:[0.1,4.2,-14],l1:[0.1,4.2,-14]},
 {p0:[-1.8,6.2,7.5],p1:[-1.5,5.9,5],l0:[0.1,4.1,-14],l1:[0.1,4.1,-14]},
 {p0:[0,7.1,9],p1:[0,6.7,6.5],l0:[0.2,4.4,-14],l1:[0.2,4.4,-14]},
 {p0:[-1.6,6.4,8],p1:[-1.3,6.1,5.5],l0:[0.1,4.2,-14],l1:[0.1,4.2,-14]},
 {p0:[1.6,6.4,8],p1:[1.3,6.1,5.5],l0:[0.1,4.2,-14],l1:[0.1,4.2,-14]},
 {p0:[0,7.3,10],p1:[0,6.9,7.5],l0:[0.2,4.5,-14],l1:[0.2,4.5,-14]},
 {p0:[0,6.9,9],p1:[0,6.5,6.5],l0:[0.2,4.3,-14],l1:[0.2,4.3,-14]}];
function charEscena(cfg,caras,x=-0.9,z=-14,esc=1.18){
 const TEX=caras.map(c=>texAnim({...cfg,cara:c}));
 const grupo=new THREE.Group();grupo.position.set(x,0,z);scene.add(grupo);
 const pers=persona(grupo,TEX[0][0],0,0,0,esc);
 FND.sombra(scene,{x:x,z:z+1,r:2.0,op:0.35});
 reg((t,b)=>{grupo.rotation.z=Math.sin(t*1.6)*0.03;const salto=(b===0)?Math.abs(Math.sin(t*5))*0.16:0;
  animarChar(pers,TEX,t,b,PIE*esc+salto);});
 return grupo;
}

scene.fog=new THREE.Fog(0x9aa89a,55,250);
FND.cielo(scene,{arriba:'#5a6a72',medio:'#93a294',abajo:'#d8c9a0',nubes:30,semilla:191});
FND.capaLejana(scene,{tema:'ciudad',color:0x5d6b5d,ancho:360,alto:62,y:16,z:-95,semilla:192});
FND.suelo(scene,{color:0x6a7a52,manchas:['#5a6a44','#7a8a5e','#4e5e3c'],radio:82,x:0,z:-25,y:-0.02,rep:11,semilla:193});
const entorno=new THREE.Group();scene.add(entorno);const rngE=rngSemilla(194);
for(let i=0;i<12;i++)racimoNube(entorno,entre(rngE,-46,46),entre(rngE,14,24),entre(rngE,-60,-32),entre(rngE,1.6,3.0),entre(rngE,0.8,1.9),true);
// edificios abandonados de Pripiat con ventanas oscuras y alguna rota
for(const [bx,bz,bw,bh,col] of [[-12,-30,7,13,0xb8b0a0],[-5.5,-33,6,10,0xa89e8c],[11,-31,7.5,14,0xb2a894],[16.5,-26,5.5,9,0x9e9482],[-17,-24,5,8,0xa29886]]){
 const ed=new THREE.Group();ed.position.set(bx,0,bz);entorno.add(ed);
 caja(ed,bw,bh,4.5,col,0,bh/2,0);caja(ed,bw+0.4,0.5,4.9,0x6e6a5e,0,bh+0.25,0);
 for(let f=0;f<Math.floor(bh/2.4);f++)for(let v=0;v<Math.floor(bw/1.7);v++){
   const enc=(f*3+v)%7===0;
   plano(ed,0.95,1.35,enc?0xffe9a8:0x2e3638,-bw/2+1.1+v*1.7,1.7+f*2.4,2.28,enc?0.9:1);}
 for(let i=0;i<5;i++){const h=bola(ed,entre(rngE,0.5,1.0),0x4e6a3c,entre(rngE,-bw/2,bw/2),entre(rngE,0.4,2.2),2.6);h.scale.y=0.6;}
}
// reactor + arco de acero (New Safe Confinement)
const reactor=new THREE.Group();reactor.position.set(6.8,0,-21);scene.add(reactor);
caja(reactor,7.5,5.2,5.5,0x9aa0a4,0,2.6,0);
cil(reactor,1.15,1.35,8.6,0xb8bcbe,2.4,7.2,-0.6,16);
caja(reactor,2.6,0.8,2.6,0xd2483d,2.4,11.7,-0.6);
const arco=new THREE.Mesh(new THREE.TorusGeometry(4.9,0.55,10,36,3.14),TOON(0xc8d2d8));
arco.position.set(-0.6,0.4,0.9);reactor.add(arco);
for(let i=0;i<6;i++){const a=i/5*3.14;const nerv=caja(reactor,0.3,1.5,0.3,0x8a969e,-0.6+Math.cos(a)*4.9,0.4+Math.sin(a)*4.9,1.55);nerv.rotation.z=a;}
const luzReactor=bolaBasica(reactor,0.34,0xff5a4d,2.4,12.35,-0.6);
reg(t=>{luzReactor.material.transparent=true;luzReactor.material.opacity=Math.sin(t*4)>0?1:0.25;});
// noria de Pripiat girando muy despacio
const noria=new THREE.Group();noria.position.set(-8.6,5.6,-19);scene.add(noria);
{
 const aroN=new THREE.Mesh(new THREE.TorusGeometry(4.3,0.17,8,42),TOON(0xd8b84a));noria.add(aroN);
 for(let i=0;i<8;i++){const a=i/8*6.28;guia(noria,0,0,0,Math.cos(a)*4.3,Math.sin(a)*4.3,0,0xc8a83a);
   const cab=caja(noria,1.05,1.0,0.9,[0xd2483d,0x3d7bd9,0xf2a03d,0x57b84a][i%4],Math.cos(a)*4.3,Math.sin(a)*4.3-0.62,0);
   cab.userData.a=a;}
 bola(noria,0.5,0x8a6a34,0,0,0.2);
}
cil(scene,0.3,0.42,6.4,0x6e5a3a,-10.3,2.6,-19,9).rotation.z=0.32;
cil(scene,0.3,0.42,6.4,0x6e5a3a,-6.9,2.6,-19,9).rotation.z=-0.32;
reg(t=>{noria.rotation.z=t*0.07;});
const propsP=[['arbol',{h:8,semilla:5,hojas:['#3d5a34','#4e6e40','#334e2c']},-13,-15],['arbol',{h:6.5,semilla:9,hojas:['#3d5a34','#4e6e40']},13.5,-16],
 ['arbol',{h:7.5,semilla:17,hojas:['#38522f','#456338']},-4,-26],['arbol',{h:5.5,semilla:23},4.5,-12],
 ['arbusto',{r:1.6,hojas:['#3d5a34','#4e6e40']},-6.5,-11],['arbusto',{r:1.3},8,-10.5],['arbusto',{r:1.8},-2,-20],
 ['roca',{r:1.0,semilla:4},-11,-13],['roca',{r:0.8,semilla:13},10.5,-12],['cerca',{n:8},-9,-28],
 ['cartel',{texto:'¡PROHIBIDO!',semilla:8},-5.6,-17],['tronco',{},7.6,-8.5],['hongo',{},-4.8,-8.5]];
for(const [tipo,opts,px,pz] of propsP){const p=FND.prop(tipo,opts);p.position.set(px,0,pz);entorno.add(p);}
// grietas en el asfalto + charcos
for(let i=0;i<9;i++){const gr=caja(entorno,entre(rngE,1.6,3.6),0.05,0.16,0x3e4a38,entre(rngE,-13,13),0.06,-14+entre(rngE,-6,5));gr.rotation.y=rngE()*3;}
for(const [cx,cz,cr] of [[-3,-10.5,1.6],[3.2,-11.5,1.3],[0,-17,1.9]]){const d=cil(entorno,cr,cr,0.07,0x7a9a8e,cx,0.04,cz,20);d.scale.z=0.62;}
FND.pasto(scene,{n:230,cx:0,cz:-16,rx:30,rz:17,colores:[0x4e6e40,0x5d7d4a,0x3d5a34],semilla:196});
FND.particulas(scene,{n:55,color:0xd8e8c8,size:0.36,centro:[0,6,-15],dims:[36,11,20],vel:0.4,opacidad:0.42,semilla:197});
FND.marcoFrente(scene,{tema:'ramas',color:'#2c3626',x:0,y:8,z:6,ancho:34,alto:30,semilla:6});
charEscena({piel:'#e8a878',iris:'#3a2a20',pelo:'#4a2c1a',estiloPelo:'capucha',capucha:'#f2c53d',ropa:'#f2c53d',acento:'#37424e',camisa:'#f7f1de',chaleco:'#e88b2e'},
 ['sorpresa','sorpresa','preocupada','normal','normal','sorpresa','preocupada','feliz']);
const med=medidor(4.35,-14.5,['BAJA','MEDIA','ALTA','PELIGRO'],0xd2483d);
const NIVEL=[0.45,1,0.85,0.6,0.5,0.38,0.55,0.3];
reg((t,b,k)=>{const prev=NIVEL[Math.max(0,b-1)];setMedidor(med,prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*8)*0.014);});
function lobo(g,x,y,z,s,col=0x8a939c){const l=new THREE.Group();l.position.set(x,y,z);l.scale.setScalar(s);g.add(l);
 const cu=bola(l,0.85,col,0,0.95,0);cu.scale.set(1.45,0.78,0.72);
 bola(l,0.46,col,1.35,1.35,0);const hoc=cono(l,0.26,0.75,0x6e7a84,1.95,1.22,0);hoc.rotation.z=-Math.PI/2;
 bola(l,0.09,0x14181c,1.58,1.52,0.3);bola(l,0.09,0x14181c,1.58,1.52,-0.3);
 for(const sz of[-1,1]){const or=cono(l,0.17,0.5,col,1.12,1.92,sz*0.28);or.rotation.x=sz*0.25;}
 const cola=cono(l,0.24,1.25,col,-1.55,1.15,0);cola.rotation.z=1.95;
 for(const [lx,lz] of [[0.75,0.38],[0.75,-0.38],[-0.75,0.38],[-0.75,-0.38]])cil(l,0.13,0.15,0.95,col,lx,0.48,lz,7);
 mover(l,(t,b,k,o)=>{o.position.x=o.userData.x0+Math.sin(t*0.9+x)*0.5;o.rotation.y=Math.cos(t*0.9+x)*0.35;o.position.y=o.userData.y0+Math.abs(Math.sin(t*5+x))*0.05;});
 return l;}
crearBeats([
 g=>{textoAt(g,'1986',0,10.1,0.4,8.2,'#ffd23f',330);
   const reloj=new THREE.Group();reloj.position.set(-4.1,5.6,0.8);g.add(reloj);
   cil(reloj,1.6,1.6,0.4,0xf4f7fa,0,0,0,26).rotation.x=Math.PI/2;
   const aroR=new THREE.Mesh(new THREE.TorusGeometry(1.6,0.2,10,36),TOON(0x6e5a3a));reloj.add(aroR);
   caja(reloj,0.15,1.1,0.14,0x37424e,0,0.42,0.32);const man=caja(reloj,0.13,1.35,0.14,0xd2483d,0.3,0.4,0.34);man.rotation.z=-0.55;
   etiqueta(g,'CONGELADA',-2.3,2.6,1.4,5.4);},
 g=>{textoAt(g,'REACTOR 4',0,10.1,0.4,8.4,'#ff8a5c',290);
   const resplandor=bolaBasica(g,2.3,0xffb35c,3.4,7.6,-2.5,0.5);
   mover(resplandor,(t,b,k,o)=>{const s=1+Math.sin(t*3.4)*0.16;o.scale.set(s,s,1);});
   for(let i=0;i<8;i++){const h=bolaBasica(g,0.42+(i%3)*0.16,0x9aa4a8,2.2+(i%4)*0.95,8.6+Math.floor(i/4)*1.5,-2.0,0.55);
     mover(h,(t,b,k,o)=>{o.position.y=o.userData.y0+Math.sin(t*1.5+i*1.3)*0.4;o.position.x=o.userData.x0+Math.cos(t*1.1+i)*0.3;});}
   etiqueta(g,'26 DE ABRIL',-2.3,2.2,1.4,6.0);},
 g=>{textoAt(g,'PRÍPIAT',0,10.1,0.4,8.4,'#ffffff',300);
   const bus=new THREE.Group();bus.position.set(2.6,0.15,-1.6);bus.rotation.y=-0.24;g.add(bus);
   caja(bus,5.6,2.2,2.1,0xd8b84a,0,1.75,0);caja(bus,5.65,0.5,2.15,0x8a6a34,0,0.78,0);
   for(let i=0;i<5;i++)plano(bus,0.82,0.85,0xbfe3f2,-2.15+i*1.08,2.15,1.07);
   for(const [wx,wz] of [[-1.9,1.0],[1.9,1.0],[-1.9,-1.0],[1.9,-1.0]]){const r=cil(bus,0.58,0.58,0.3,0x2e2a26,wx,0.58,wz,14);r.rotation.x=Math.PI/2;}
   mover(bus,(t,b,k,o)=>{o.position.x=o.userData.x0+Math.sin(t*0.85)*0.7;o.position.y=o.userData.y0+Math.abs(Math.sin(t*6))*0.03;});
   for(let i=0;i<4;i++)muneco(g,-4.4+i*1.35,0.65,1.6,1.05,[0x3d7bd9,0xd2483d,0x57b84a,0xe77fb1][i]);
   const maleta=caja(g,1.15,0.85,0.5,0x8a5a34,-3.2,0.45,2.6);caja(g,0.7,0.14,0.16,0x5a3a24,-3.2,0.98,2.6);},
 g=>{textoAt(g,'30 KM',0,10.1,0.4,8.2,'#ffd23f',330);
   const cerca=FND.prop('cerca',{n:9});cerca.position.set(-1.2,0,1.8);g.add(cerca);
   const cartel=FND.prop('cartel',{texto:'ZONA DE EXCLUSIÓN',semilla:61,ancho:7.6,alto:1.7,h:2.6});cartel.position.set(1.6,0,-1.4);g.add(cartel);
   const simbolo=new THREE.Group();simbolo.position.set(-4.3,6.4,0.9);g.add(simbolo);
   bola(simbolo,0.42,0xf2c53d,0,0,0);
   for(let i=0;i<3;i++){const a=i/3*6.28+0.5;const seg=new THREE.Mesh(new THREE.TorusGeometry(1.05,0.34,8,18,1.15),TOON(0xf2c53d));
     seg.rotation.z=a;simbolo.add(seg);}
   mover(simbolo,(t,b,k,o)=>{o.rotation.z=t*0.5;});},
 g=>{etiqueta(g,'ARCO DE ACERO',-2.3,8.6,1.2,7.2);guia(g,-2.4,8.5,1.2,1.6,6.2,1.2);
   const an=new THREE.Mesh(new THREE.TorusGeometry(3.1,0.14,8,40,3.14),TOON(0x7fe7ff));an.position.set(3.4,1.2,-1.2);g.add(an);
   mover(an,(t,b,k,o)=>{const s=1+Math.sin(t*2.2)*0.05;o.scale.set(s,s,1);});
   textoAt(g,'PARA\nGENERACIONES',-3.2,5.2,1.2,6.6,'#ffffff',190);},
 g=>{textoAt(g,'VOLVIÓ LA\nVIDA',0,10.0,0.4,8.4,'#7fe7a0',260);
   lobo(g,-3.6,0.1,1.8,1.15);lobo(g,1.4,0.1,2.6,0.85,0x9aa4ae);
   const caballo=new THREE.Group();caballo.position.set(4.3,0.1,-0.6);caballo.rotation.y=-0.5;g.add(caballo);
   const cu=bola(caballo,1.0,0x8a6a4a,0,1.55,0);cu.scale.set(1.5,0.85,0.75);
   const cuello=cil(caballo,0.42,0.55,1.5,0x8a6a4a,1.55,2.25,0,10);cuello.rotation.z=-0.7;
   bola(caballo,0.5,0x96754f,2.25,2.85,0);bola(caballo,0.09,0x14181c,2.5,3.0,0.38);
   for(const sz of[-1,1])cono(caballo,0.14,0.45,0x8a6a4a,2.0,3.4,sz*0.26);
   caja(caballo,1.15,0.55,0.22,0x4a3524,1.15,2.85,0).rotation.z=-0.7;
   for(const [lx,lz] of [[0.95,0.42],[0.95,-0.42],[-0.95,0.42],[-0.95,-0.42]])cil(caballo,0.15,0.17,1.5,0x8a6a4a,lx,0.75,lz,8);
   const colaC=cono(caballo,0.28,1.6,0x4a3524,-1.7,1.7,0);colaC.rotation.z=0.55;
   mover(caballo,(t,b,k,o)=>{o.position.y=o.userData.y0+Math.abs(Math.sin(t*2.2))*0.06;o.rotation.z=Math.sin(t*1.4)*0.02;});},
 g=>{etiqueta(g,'POR TURNOS',-2.3,8.8,1.2,6.0);
   const dosi=new THREE.Group();dosi.position.set(2.9,4.4,1.4);dosi.rotation.z=-0.12;g.add(dosi);
   caja(dosi,2.1,3.1,0.65,0xf2c53d,0,0,0);plano(dosi,1.6,1.05,0x173a2e,0,0.75,0.36);
   textoAt(dosi,'0,30',0,0.75,0.55,1.45,'#7fe7a0',200);
   for(let i=0;i<3;i++)bola(dosi,0.24,[0x57b84a,0xf2a03d,0xd2483d][i],-0.55+i*0.55,-0.55,0.4);
   caja(dosi,1.5,0.35,0.2,0x37424e,0,-1.2,0.36);flotar(dosi,0.15,1.8,0.05);
   textoAt(g,'NO SE VE\nNI SE HUELE',-3.3,5.0,1.2,6.8,'#ffffff',200);},
 g=>{textoAt(g,'¿ENTRARÍAS?',0,10.1,0.4,8.4,'#ffd23f',270);
   const puerta=FND.prop('puerta',{});puerta.scale.setScalar(1.5);puerta.position.set(-4.2,0,-0.6);g.add(puerta);
   const cartel=FND.prop('cartel',{texto:'MUSEO DEL ERROR',semilla:63,ancho:7.2,alto:1.6,h:2.2});cartel.position.set(2.2,0,1.6);g.add(cartel);
   arbolito(g,5.2,0,0.2,1.5,0x57b84a);},
],Array(8).fill([0,0,-14]));
const PLANOS=PLANOS_ESC;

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
