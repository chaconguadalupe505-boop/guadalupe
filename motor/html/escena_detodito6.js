// Detodito 60 · ESCENARIO: dedos arrugados (medidor de minutos)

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

scene.fog=new THREE.Fog(0xc8ecf6,70,300);
FND.cielo(scene,{arriba:'#3f9ad9',medio:'#9fd8ee',abajo:'#fff0c0',nubes:14,semilla:231});
FND.capaLejana(scene,{tema:'colinas',color:0x6ea86a,ancho:360,alto:54,y:14,z:-98,semilla:232});
FND.suelo(scene,{color:0xe8dcc2,manchas:['#dcccae','#f2e8d2','#cdbb98'],radio:85,x:0,z:-26,y:-0.02,rep:12,semilla:233});
const entorno=new THREE.Group();scene.add(entorno);const rngE=rngSemilla(234);
bola(entorno,3.3,0xffd23f,-26,22,-60);const haloD=bola(entorno,5.4,0xffe98a,-26,22,-61);
haloD.material.transparent=true;haloD.material.opacity=0.3;
for(let i=0;i<10;i++)racimoNube(entorno,entre(rngE,-44,44),entre(rngE,15,25),entre(rngE,-60,-36),entre(rngE,1.2,2.4),entre(rngE,0.6,1.3));
// la piscina: vaso, agua con carriles, bordes y escalera
const piscina=new THREE.Group();piscina.position.set(0,0,-17);scene.add(piscina);
caja(piscina,19,0.9,10.5,0xf4f7fa,0,0.45,0);
const agua=caja(piscina,17.8,0.55,9.3,0x2eb8d9,0,0.95,0);
for(let i=0;i<4;i++)caja(piscina,17.8,0.14,0.42,i%2?0xf4f7fa:0xd2483d,0,1.28,-3.4+i*2.25);
const ondasP=[];
for(let i=0;i<20;i++){const an=anillo(piscina,0.4,0.045,0xdff6fc,entre(rngE,-8,8),1.32,entre(rngE,-4,4));
 an.userData.off=rngE();ondasP.push(an);}
reg(t=>{ondasP.forEach(an=>{const fr=(t*0.55+an.userData.off)%1;const s=0.5+fr*2.6;an.scale.set(s,s,1);});});
for(const sx of[-1,1]){cil(piscina,0.11,0.11,2.3,0xb8c2ca,sx*8.2,1.9,3.6,9);
 const barra=cil(piscina,0.11,0.11,1.7,0xb8c2ca,sx*7.45,3.0,3.6,9);barra.rotation.z=Math.PI/2;}
for(let i=0;i<3;i++)caja(piscina,1.7,0.16,0.62,0xdfe9f2,7.45,0.75+i*0.72,3.6);
// sombrillas, tumbonas, salvavidas y palmeras
for(const [sx,sz,col] of [[-11.5,-12,0xd2483d],[11.8,-13,0xf2a03d],[-13,-20,0x2ec4b6]]){
 const som=new THREE.Group();som.position.set(sx,0,sz);entorno.add(som);
 cil(som,0.12,0.15,4.4,0xf4f7fa,0,2.2,0,9);
 const copa=cono(som,3.0,1.25,col,0,4.75,0,12);
 for(let i=0;i<6;i++){const a=i/6*6.28;bola(som,0.3,0xf7f1de,Math.cos(a)*2.75,4.25,Math.sin(a)*2.75);}
 flotar(som,0.02,1.1,0.02);
 const tumb=new THREE.Group();tumb.position.set(sx+2.2,0,sz+2.6);tumb.rotation.y=0.5;entorno.add(tumb);
 caja(tumb,1.25,0.22,3.0,0xf4f7fa,0,0.55,0);const respaldo=caja(tumb,1.25,1.5,0.2,col,0,1.15,-1.55);respaldo.rotation.x=-0.55;
 caja(tumb,1.05,0.16,2.2,col,0,0.72,0.25);
}
const salvavidas=new THREE.Group();salvavidas.position.set(-7.6,2.6,-11.5);scene.add(salvavidas);
{const aroS=new THREE.Mesh(new THREE.TorusGeometry(1.25,0.42,12,32),TOON(0xf4f7fa));salvavidas.add(aroS);
 for(let i=0;i<4;i++){const a=i/4*6.28+0.4;const seg=new THREE.Mesh(new THREE.TorusGeometry(1.25,0.45,10,14,0.85),TOON(0xd2483d));
   seg.rotation.z=a;salvavidas.add(seg);}}
cil(scene,0.14,0.18,2.7,0x8a6a44,-7.6,1.3,-11.7,9);
reg(t=>{salvavidas.rotation.z=Math.sin(t*1.3)*0.07;});
for(const [px,pz,s] of [[-16,-16,1.15],[16.5,-17,1.25],[-19,-23,1.0],[19,-24,1.05]]){
 const palmera=new THREE.Group();palmera.position.set(px,0,pz);palmera.scale.setScalar(s);entorno.add(palmera);
 const tronco=cil(palmera,0.32,0.48,7.2,0xa87a4e,0.7,3.6,0,10);tronco.rotation.z=-0.18;
 for(let i=0;i<7;i++){const a=i/7*6.28;const hoja=bola(palmera,1.55,0x3f9e4d,1.45+Math.cos(a)*1.75,7.55-Math.abs(Math.sin(a))*0.4,Math.sin(a)*1.75);
   hoja.scale.set(1.5,0.24,0.55);hoja.rotation.y=-a;hoja.rotation.z=Math.cos(a)*0.42;}
 bola(palmera,0.4,0x8a6a34,1.15,6.95,0.45);bola(palmera,0.4,0x8a6a34,1.8,6.9,-0.4);
 flotar(palmera,0.02,0.9,0.016);
}
// pato de goma flotando en la piscina
const pato=new THREE.Group();pato.position.set(5.6,1.35,-14.6);scene.add(pato);
{const cu=bola(pato,0.85,0xffd23f,0,0.35,0);cu.scale.set(1.25,0.85,0.9);
 bola(pato,0.55,0xffd83d,0.95,1.0,0);
 const pico=cono(pato,0.34,0.72,0xf2762e,1.62,0.92,0);pico.rotation.z=-Math.PI/2;pico.scale.z=0.65;
 bola(pato,0.1,0x14181c,1.28,1.22,0.42);bola(pato,0.1,0x14181c,1.28,1.22,-0.42);
 const colaP=cono(pato,0.42,0.85,0xf2c53d,-1.15,0.72,0);colaP.rotation.z=1.15;}
reg(t=>{pato.position.y=1.35+Math.sin(t*2.1)*0.1;pato.position.x=5.6+Math.sin(t*0.55)*1.1;pato.rotation.z=Math.sin(t*1.8)*0.07;pato.rotation.y=Math.cos(t*0.55)*0.4;});
flujo(60,{x:0,y0:1.4,y1:7.5,z:-15,rx:10,rz:4,color:0xbfeefc,r:0.1,vel:0.4,op:0.65,semilla:235});
FND.particulas(scene,{n:50,color:0xffffff,size:0.38,centro:[0,7,-15],dims:[36,11,20],vel:0.35,opacidad:0.45,semilla:236});
FND.marcoFrente(scene,{tema:'hojas',color:'#2e5a3e',x:0,y:9,z:7,ancho:37,alto:31,semilla:6});
charEscena({piel:'#c97e4e',iris:'#3a2a20',pelo:'#14100e',estiloPelo:'cofia',ropa:'#2e96c2',acento:'#ffd23f',camisa:'#bfe3f2',vestido:true},
 ['sorpresa','normal','sorpresa','normal','feliz','feliz','feliz','feliz'],-3.3,-11.3);
const med=medidor(4.35,-14.5,['1 MIN','3 MIN','5 MIN','¡PASA!'],0x2e96c2);
const NIVEL=[0.85,0.6,0.5,0.7,0.9,1,0.25,0.65];
reg((t,b,k)=>{const prev=NIVEL[Math.max(0,b-1)];setMedidor(med,prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*3)*0.01);});
crearBeats([
 g=>{textoAt(g,'DEDOS\nDE PASA',0,10.0,0.4,8.4,'#ffd23f',290);
   mano(g,2.9,3.4,0.9,1.35,true);
   for(let i=0;i<8;i++){const gota=bolaBasica(g,0.14,0x7ec3ee,1.3+(i%4)*1.05,7.9-Math.floor(i/4)*0.8,1.9,0.9);
     mover(gota,(t,b,k,o)=>{o.position.y=o.userData.y0-Math.abs(Math.sin(t*3+i*1.3))*0.45;});}
   etiqueta(g,'NO ABSORBEN AGUA',-2.3,2.4,1.4,7.6,1.20);},
 g=>{textoAt(g,'ORDEN DEL\nCEREBRO',0,10.0,0.4,8.4,'#7fe7ff',260);
   const cer=new THREE.Group();cer.position.set(-4.1,5.9,1.0);g.add(cer);
   bola(cer,1.45,0xe88bb0,-0.7,0.3,0);bola(cer,1.45,0xf0a0bc,0.7,0.3,0);bola(cer,1.15,0xe77fb1,0,0.95,0);
   for(let i=0;i<6;i++){const a=i/6*6.28;bola(cer,0.4,0xf6c2d4,Math.cos(a)*1.25,0.5+Math.sin(a)*0.8,0.9);}
   flotar(cer,0.17,1.6,0.04);
   let px=-2.5,py=6.2;const pts=[[-1.5,6.2],[-0.9,7.3],[-0.2,5.3],[0.5,6.2],[1.7,6.2]];
   for(const [nx,ny] of pts){guia(g,px,py,1.7,nx,ny,1.7,0xffd23f);px=nx;py=ny;}
   mano(g,3.6,2.9,0.9,1.1,true);
   etiqueta(g,'VASOS QUE SE ESTRECHAN',0.1,1.35,1.9,9.6,1.10);},
 g=>{textoAt(g,'SIN NERVIO,\nSIN ARRUGA',0,10.0,0.4,8.4,'#ff8a5c',250);
   mano(g,-3.9,3.0,0.9,1.15,false);etiqueta(g,'LISO',-2.3,7.9,1.7,4.0);
   mano(g,3.4,3.0,0.9,1.15,true);etiqueta(g,'ARRUGADO',3.4,7.9,1.7,5.6);
   cruz(g,-3.9,5.1,2.2,1.15);check(g,3.4,5.1,2.2,1.15);},
 g=>{textoAt(g,'CANALES\nDE AGARRE',0,10.0,0.4,8.4,'#7fe7a0',260);
   mano(g,2.7,3.2,0.9,1.3,true);
   for(let i=0;i<7;i++){const gota=bolaBasica(g,0.16,0x7ec3ee,1.2+(i%4)*1.0,8.1-Math.floor(i/4)*1.1,2.0,0.92);
     gota.scale.y=1.55;
     mover(gota,(t,b,k,o)=>{const fr=(t*0.65+i*0.17)%1;o.position.y=8.3-fr*3.4;o.position.x=o.userData.x0+Math.sin(t*2.4+i)*0.14;});}
   const llanta=new THREE.Group();llanta.position.set(-4.2,3.6,1.1);g.add(llanta);
   const aroL=new THREE.Mesh(new THREE.TorusGeometry(1.55,0.62,12,32),TOON(0x2e2a26));llanta.add(aroL);
   cil(llanta,1.05,1.05,0.55,0xb8c2ca,0,0,0,20).rotation.x=Math.PI/2;
   for(let i=0;i<10;i++){const a=i/10*6.28;const surco=caja(llanta,0.3,0.85,1.15,0x4a4540,Math.cos(a)*2.05,Math.sin(a)*2.05,0);surco.rotation.z=a;}
   mover(llanta,(t,b,k,o)=>{o.rotation.z=t*0.7;});
   etiqueta(g,'COMO UNA LLANTA',-2.3,0.9,1.8,7.0,1.18);},
 g=>{textoAt(g,'AGARRAS\nMEJOR',0,10.0,0.4,8.4,'#ffd23f',280);
   mano(g,1.9,3.6,0.9,1.25,true);
   const colores=[0xd2483d,0x3d7bd9,0x57b84a,0xf2a03d,0xe77fb1,0x2ec4b6];
   for(let i=0;i<9;i++){const canica=bola(g,0.42,colores[i%6],-4.7+(i%5)*1.05,1.15+Math.floor(i/5)*0.95,2.0);
     bolaBasica(g,0.13,0xffffff,-4.85+(i%5)*1.05,1.38+Math.floor(i/5)*0.95,2.38);
     flotar(canica,0.1,2.5+i*0.3,0.1);}
   const canicaMano=bola(g,0.55,0xd2483d,3.4,6.9,1.9);flotar(canicaMano,0.15,2.2,0.08);
   etiqueta(g,'CANICAS MOJADAS',-2.3,3.9,1.8,7.4);check(g,4.9,4.6,2.0,1.1);},
 g=>{textoAt(g,'GUANTES\nAUTOMÁTICOS',0,10.0,0.4,8.4,'#7fe7ff',250);
   const roca=FND.prop('roca',{r:2.1,semilla:41});roca.position.set(3.3,0.1,0.2);g.add(roca);
   mano(g,3.1,4.1,1.1,1.15,true);
   for(let i=0;i<6;i++){const gota=bolaBasica(g,0.14,0x7ec3ee,1.8+(i%3)*1.15,7.9-Math.floor(i/3)*0.9,2.1,0.9);
     mover(gota,(t,b,k,o)=>{o.position.y=o.userData.y0-Math.abs(Math.sin(t*3.2+i*1.4))*0.5;});}
   const cuerda=new THREE.Group();cuerda.position.set(-4.3,4.6,1.2);g.add(cuerda);
   for(let i=0;i<7;i++){const nudo=bola(cuerda,0.34,i%2?0xc9a86a:0xb08a52,Math.sin(i*0.9)*0.4,2.2-i*0.72,0);nudo.scale.y=0.8;}
   flotar(cuerda,0.13,1.8,0.07);
   etiqueta(g,'RÍOS Y ROCAS',-2.3,0.9,1.8,6.4);},
 g=>{textoAt(g,'VUELVE A\nLA NORMALIDAD',0,10.0,0.4,8.4,'#7fe7a0',240);
   mano(g,2.9,3.3,0.9,1.3,false);
   const toalla=new THREE.Group();toalla.position.set(-4.2,4.4,1.1);toalla.rotation.z=0.1;g.add(toalla);
   caja(toalla,2.6,3.6,0.3,0xf2762e,0,0,0);
   for(let i=0;i<4;i++)caja(toalla,2.6,0.42,0.36,i%2?0xf7f1de:0xffd23f,0,-1.25+i*0.85,0.03);
   flotar(toalla,0.14,1.6,0.05);
   const solMini=bola(g,0.95,0xffd23f,5.0,8.3,1.4);flotar(solMini,0.17,1.7,0.04);
   etiqueta(g,'EN POCOS MINUTOS',-2.3,1.5,1.8,7.4,1.16);},
 g=>{textoAt(g,'¿CUÁNTO\nTARDAS TÚ?',0,10.0,0.4,8.4,'#ffd23f',270);
   const reloj=new THREE.Group();reloj.position.set(3.4,5.2,1.1);g.add(reloj);
   cil(reloj,1.85,1.85,0.42,0xf4f7fa,0,0,0,28).rotation.x=Math.PI/2;
   const aroR=new THREE.Mesh(new THREE.TorusGeometry(1.85,0.22,10,38),TOON(0x2e96c2));reloj.add(aroR);
   for(let i=0;i<12;i++){const a=i/12*6.28;caja(reloj,0.13,0.36,0.13,0x37424e,Math.cos(a)*1.45,Math.sin(a)*1.45,0.3).rotation.z=a+Math.PI/2;}
   const man1=caja(reloj,0.16,1.3,0.14,0x37424e,0,0.52,0.36);
   const man2=caja(reloj,0.13,1.55,0.14,0xd2483d,0.5,0.42,0.38);man2.rotation.z=-0.85;
   mover(man1,(t,b,k,o)=>{o.rotation.z=-t*0.9;});
   flotar(reloj,0.13,1.5,0.03);
   mano(g,-4.0,2.6,1.2,1.0,true);
   etiqueta(g,'DEDOS DE PASA',3.4,1.7,1.9,6.4);},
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
