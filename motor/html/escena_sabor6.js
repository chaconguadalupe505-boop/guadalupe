// Sabor Imposible · SISTEMA: surströmming (flechas acumulativas)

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

scene.fog=new THREE.Fog(0xd8ecf6,80,320);
FND.cielo(scene,{arriba:'#3f8ad9',medio:'#a8d8ee',abajo:'#ffe9b0',nubes:18,semilla:171});
FND.capaLejana(scene,{tema:'mar',color:0x2e7a96,ancho:380,alto:54,y:13,z:-100,semilla:172});
FND.suelo(scene,{color:0x2e96b0,manchas:['#3fa8c4','#247a94','#7fd0d8'],radio:95,x:0,z:-30,y:-0.3,rep:13,semilla:173});
const entorno=new THREE.Group();scene.add(entorno);const rngE=rngSemilla(174);
bola(entorno,3.2,0xffd23f,-25,21,-58);const haloS2=bola(entorno,5.2,0xffe98a,-25,21,-59);
haloS2.material.transparent=true;haloS2.material.opacity=0.3;
for(let i=0;i<11;i++)racimoNube(entorno,entre(rngE,-46,46),entre(rngE,14,25),entre(rngE,-64,-38),entre(rngE,1.2,2.5),entre(rngE,0.6,1.5));
// muelle de madera + casitas suecas rojas
const muelle=new THREE.Group();muelle.position.set(0,0,-16);scene.add(muelle);
for(let i=0;i<9;i++)caja(muelle,2.15,0.32,13,i%2?0xa8794a:0x96683c,-8.6+i*2.15,0.55,0);
for(const [px,pz] of [[-8,4.5],[8,4.5],[-8,-4.5],[8,-4.5],[0,5.2]])cil(muelle,0.34,0.4,2.2,0x6e4a2e,px,-0.5,pz,9);
for(const [hx,hz,s,col] of [[-10.5,-7,1,0xb0402e],[10.8,-8,1.15,0xa83828],[-14,-12,0.85,0xc24838],[14.5,-13,0.9,0xb0402e]]){
 const casa=new THREE.Group();casa.position.set(hx,0.7,hz);casa.scale.setScalar(s);muelle.add(casa);
 caja(casa,4.4,3.2,3.4,col,0,1.6,0);const techo=cono(casa,3.7,2.0,0x5a3a2e,0,4.2,0,4);techo.rotation.y=Math.PI/4;techo.scale.z=0.8;
 caja(casa,1.05,1.95,0.25,0xf4f7fa,-0.9,0.98,1.75);caja(casa,1.15,1.15,0.22,0xffe9a8,1.15,2.0,1.75);
 caja(casa,1.3,0.18,0.3,0xf4f7fa,1.15,2.68,1.78);
}
for(let i=0;i<7;i++){const p=FND.prop(i%2?'arbusto':'flor',i%2?{r:entre(rngE,0.7,1.2),hojas:['#3f7a34','#57a047']}:{color:0xe88bb0});
 p.position.set(entre(rngE,-13,13),0.72,-16+entre(rngE,-5,5));scene.add(p);}
const gaviotas=[];
for(let i=0;i<5;i++){const av=new THREE.Group();const col=0xf4f7fa;
 const cu=bola(av,0.34,col,0,0,0);cu.scale.set(1.4,0.72,0.68);bola(av,0.24,col,0.5,0.2,0);
 cono(av,0.1,0.42,0xf2a03d,0.88,0.16,0).rotation.z=-Math.PI/2;
 const a1=caja(av,0.55,0.07,1.25,0xdfe9f2,-0.05,0.18,0.8);const a2=caja(av,0.55,0.07,1.25,0xdfe9f2,-0.05,0.18,-0.8);
 av.userData={a1,a2,fase:i*1.4,r:10+i*2.4,h:12+i*1.2,vel:0.15+i*0.02};scene.add(av);gaviotas.push(av);}
reg(t=>{gaviotas.forEach(av=>{const u=av.userData,a=t*u.vel+u.fase;
 av.position.set(Math.cos(a)*u.r,u.h+Math.sin(t*1.3+u.fase)*0.5,-20+Math.sin(a)*u.r*0.42);av.rotation.y=-a;
 const f=Math.sin(t*9+u.fase*3)*0.6;u.a1.rotation.x=f;u.a2.rotation.x=-f;});});
FND.particulas(scene,{n:55,color:0xffffff,size:0.38,centro:[0,7,-16],dims:[38,12,20],vel:0.35,opacidad:0.45,semilla:175});
FND.marcoFrente(scene,{tema:'hojas',color:'#2e4a26',x:0,y:9,z:8,ancho:38,alto:32,semilla:6});
// mesa + LA LATA gigante protagonista
const mesa=new THREE.Group();mesa.position.set(0.4,0.72,-15.5);scene.add(mesa);
caja(mesa,6.4,0.35,3.4,0x8a5a34,0,2.15,0);
for(const [lx,lz] of [[-2.8,1.3],[2.8,1.3],[-2.8,-1.3],[2.8,-1.3]])caja(mesa,0.4,2.15,0.4,0x6e4a2e,lx,1.05,lz);
caja(mesa,6.7,0.22,3.7,0xf7f1de,0,2.42,0);
const lata=new THREE.Group();lata.position.set(0,2.55,0);mesa.add(lata);
const cuerpoLata=cil(lata,1.75,1.75,2.5,0xd8dee4,0,1.25,0,30);
cil(lata,1.78,1.78,1.35,0xd2483d,0,1.2,0,30);
cil(lata,1.6,1.6,0.22,0xb8c2ca,0,2.6,0,30);anillo(lata,1.62,0.09,0x8a939c,0,2.52,0);
const pezEtiqueta=pez(0xf4f7fa,0.85,0x2e7a96,0xbfe3f2);pezEtiqueta.position.set(0,1.25,1.72);lata.add(pezEtiqueta);
textoAt(lata,'SURSTRÖMMING',0,0.32,1.86,3.1,'#ffffff',120);
const LATA_ESC=[1,1,1.06,1.22,1.1,1,1.12,1.04];
reg((t,b,k)=>{const s0=LATA_ESC[b],s1=LATA_ESC[Math.min(7,b+1)];const s=s0+(s1-s0)*k*0.55;
 lata.scale.set(s,1+(s-1)*0.35,s);lata.rotation.z=Math.sin(t*2.1)*0.018*(b===3?2.4:1);
 pezEtiqueta.rotation.z=Math.sin(t*3.2)*0.08;});
presentador({piel:'#f6c89f',iris:'#2e5a8a',pelo:'#c96a2c',estiloPelo:'gorroPanadero',ropa:'#f4f7fa',acento:'#d2483d',camisa:'#f7f1de',delantal:'#f7f1de',brazos:'bandeja'},
 ['sorpresa','normal','sorpresa','preocupada','normal','feliz','preocupada','feliz']);
// flechas del ciclo que se quedan (SISTEMA)
flechaArco(0.4,5.9,-13.4,5.3,2.45,1.3,2,0.1,0x57b84a);
flechaArco(0.4,5.9,-13.4,5.3,1.05,0.05,3,0.4,0xf2762e);
flechaArco(0.4,5.9,-13.4,5.3,-0.2,-1.25,5,0.7,0x2ec4b6);
flechaArco(0.4,5.9,-13.4,5.3,-1.5,-2.55,6,0.25,0xe77fb1);
flechaArco(0.4,5.9,-13.4,5.3,2.7,3.65,7,0.55,0xf2c53d);
crearBeats([
 g=>{textoAt(g,'¡ÁBRELA\nFUERA!',0.2,12.3,1.2,8.8,'#d2483d',270);
   const casa=new THREE.Group();casa.position.set(-4.7,4.6,1.2);g.add(casa);
   caja(casa,3.4,2.7,0.6,0xf2e3c2,0,0,0);const techo=cono(casa,2.9,1.6,0xb0503a,0,2.1,0,4);techo.rotation.y=Math.PI/4;techo.scale.z=0.5;
   cruz(g,-4.7,5.4,2.1,1.5);
   for(let i=0;i<9;i++){const bur=bolaBasica(g,0.17+(i%3)*0.07,0xbfe3f2,4.2+(i%3)*0.85,3.4+Math.floor(i/3)*1.15,1.9,0.75);
     mover(bur,(t,b,k,o)=>{o.position.y=o.userData.y0+Math.sin(t*2.4+i*1.2)*0.3;});}
   etiqueta(g,'O BAJO EL AGUA',3.9,1.9,2.1,6.0,1.08);},
 g=>{etiqueta(g,'ARENQUE DEL BÁLTICO',0.2,11.9,1.2,8.2,1.09);
   g.userData.peces=[];
   for(let i=0;i<6;i++){const p=pez([0x7ec3ee,0x5aa8c9,0x9fd4ee][i%3],0.95,0x2e6a8a,0xdff2fa);
     p.userData={cx:-1+i*1.15,cy:8.4-(i%3)*1.5,cz:1.0,rx:3.6,rz:1.1,vel:0.5+i*0.05,fase:i*1.15};
     g.add(p);g.userData.peces.push(p);}
   textoAt(g,'SUECIA',4.6,3.2,1.8,5.6,'#ffd23f',250);
   const bandera=new THREE.Group();bandera.position.set(4.6,5.6,1.4);g.add(bandera);
   cil(bandera,0.07,0.07,3.6,0x37424e,-1.35,0,0,7);caja(bandera,2.7,1.75,0.1,0x2e6ab0,0.05,1.15,0);
   caja(bandera,0.5,1.75,0.14,0xffd23f,-0.55,1.15,0.03);caja(bandera,2.7,0.5,0.14,0xffd23f,0.05,1.15,0.03);
   flotar(bandera,0.1,1.6,0.04);},
 g=>{etiqueta(g,'FERMENTA Y PRODUCE GAS',0.2,11.9,1.2,8.8,1.01);
   g.userData.burbujas=[];
   const rngB=rngSemilla(181);
   for(let i=0;i<20;i++){const bur=bolaBasica(g,entre(rngB,0.13,0.3),i%3?0x9fe7a0:0x7fe7ff,entre(rngB,-1.7,2.5),6.4,entre(rngB,0.4,2.4),0.85);
     bur.userData={off:rngB(),bx:bur.position.x};g.add(bur);g.userData.burbujas.push(bur);}
   for(let i=0;i<6;i++){const bac=new THREE.Group();bac.position.set(-4.6+i*1.9,2.9+(i%2)*0.8,2.0);g.add(bac);
     const cu=cil(bac,0.34,0.34,1.25,0x57b84a,0,0,0,12);cu.rotation.z=1.1;bola(bac,0.34,0x7fd07a,0.55,0.28,0);bola(bac,0.34,0x7fd07a,-0.55,-0.28,0);
     bola(bac,0.09,0x14181c,0.62,0.42,0.3);flotar(bac,0.16,2.3+i*0.3,0.18);}
   etiqueta(g,'BACTERIAS TRABAJANDO',0.4,0.9,2.2,8.0,1.01);},
 g=>{textoAt(g,'¡SE INFLA!',0.2,12.5,1.2,8.6,'#ff8a5c',300);
   const med2=new THREE.Group();med2.position.set(4.8,6.4,1.7);g.add(med2);
   cil(med2,1.55,1.55,0.42,0xf4f7fa,0,0,0,26).rotation.x=Math.PI/2;
   const aroM=new THREE.Mesh(new THREE.TorusGeometry(1.55,0.2,10,36),TOON(0x37424e));med2.add(aroM);
   for(let i=0;i<7;i++){const a=2.4-i*0.8;caja(med2,0.14,0.42,0.14,i>4?0xd2483d:0x37424e,Math.cos(a)*1.2,Math.sin(a)*1.2,0.3).rotation.z=a+Math.PI/2;}
   const aguja=caja(med2,0.15,1.35,0.14,0xd2483d,0,0.55,0.36);
   mover(aguja,(t,b,k,o)=>{o.rotation.z=-2.1+popK(k,0,0.7)*3.6+Math.sin(t*9)*0.05;});
   etiqueta(g,'PRESIÓN',4.3,3.6,2.1,4.6);
   for(let i=0;i<6;i++){const gota=bolaBasica(g,0.16,0x9fd4ee,-3.6+i*0.9,9.6+(i%3)*0.7,2.0,0.9);
     mover(gota,(t,b,k,o)=>{o.position.y=o.userData.y0+Math.abs(Math.sin(t*3.4+i*1.5))*0.55;});}},
 g=>{textoAt(g,'NO ESTÁ\nPODRIDO',0.2,12.3,1.2,8.8,'#57b84a',270);check(g,-4.5,8.2,2.0,1.5);
   const queso=new THREE.Group();queso.position.set(4.4,5.6,1.6);g.add(queso);
   const q=cil(queso,1.65,1.65,0.95,0xf2c53d,0,0,0,20,);q.scale.z=0.9;
   [[-0.7,0.25],[0.45,-0.3],[0.8,0.45]].forEach(p=>bola(queso,0.3,0xd9a82e,p[0],p[1],0.82).scale.z=0.4);
   flotar(queso,0.16,1.7,0.06);
   for(let i=0;i<10;i++){const sal=bola(g,0.17,0xffffff,-4.6+(i%5)*1.05,3.1+Math.floor(i/5)*0.75,2.0);sal.scale.y=0.7;flotar(sal,0.08,2.4+i*0.2,0.15);}
   etiqueta(g,'FERMENTACIÓN CON SAL',0.4,1.2,2.2,8.2,1.04);},
 g=>{etiqueta(g,'FIESTA SUECA',0.2,11.9,1.2,6.2);
   const plato=new THREE.Group();plato.position.set(3.9,4.6,1.9);g.add(plato);
   cil(plato,2.15,1.7,0.32,0xf4f7fa,0,0,0,26);
   const pan=cil(plato,1.55,1.55,0.22,0xe0c890,0,0.32,0,24);
   for(let i=0;i<5;i++){const p=pez(0x8ab8cc,0.55,0x2e6a8a,0xdff2fa);p.position.set(-0.75+(i%3)*0.75,0.62,-0.5+Math.floor(i/3)*0.95);p.rotation.y=i*0.7;plato.add(p);}
   bola(plato,0.52,0xd8b878,1.15,0.55,0.75);bola(plato,0.4,0xe88bb0,-1.2,0.52,0.8);
   const an1=new THREE.Mesh(new THREE.TorusGeometry(0.34,0.09,7,20),TOON(0xf6d2e0));an1.rotation.x=Math.PI/2;an1.position.set(-0.4,0.58,1.05);plato.add(an1);
   flotar(plato,0.12,1.5,0.03);
   const solMini=bola(g,0.95,0xffd23f,-4.7,8.6,1.6);flotar(solMini,0.18,1.6,0.05);
   muneco(g,-4.3,2.2,2.0,1.3,0x2e6ab0);muneco(g,-1.9,2.2,2.1,1.2,0xffd23f,0xc97e4e);},
 g=>{textoAt(g,'EL OLOR\nSE QUEDA',0.2,12.3,1.2,8.6,'#a8d85a',270);
   g.userData.olor=[];
   for(let i=0;i<16;i++){const o=bolaBasica(g,0.24+(i%3)*0.1,i%2?0xa8d85a:0x7fb84a,-1.5+(i%4)*1.5,7.8-Math.floor(i/4)*0.4,2.0,0.7);
     o.userData={off:i/16,bx:o.position.x};g.add(o);g.userData.olor.push(o);}
   const camiseta=new THREE.Group();camiseta.position.set(4.7,4.3,1.8);g.add(camiseta);
   caja(camiseta,1.9,2.3,0.3,0x7ec3ee,0,0,0);caja(camiseta,1.0,0.75,0.3,0x7ec3ee,-1.35,0.85,0).rotation.z=0.5;
   caja(camiseta,1.0,0.75,0.3,0x7ec3ee,1.35,0.85,0).rotation.z=-0.5;flotar(camiseta,0.16,1.8,0.07);
   etiqueta(g,'EN LA ROPA…',4.1,1.9,2.1,5.6);},
 g=>{textoAt(g,'¿TE ATREVES?',0.2,12.5,1.2,9.0,'#ffd23f',280);
   const tapa=cil(g,1.55,1.55,0.2,0xb8c2ca,3.3,9.3,1.9,26);tapa.rotation.z=0.65;
   mover(tapa,(t,b,k,o)=>{o.position.y=o.userData.y0+Math.sin(t*2.6)*0.35;o.rotation.z=0.65+Math.sin(t*2.6)*0.3;});
   for(let i=0;i<12;i++){const o=bolaBasica(g,0.22+(i%3)*0.09,0xa8d85a,-2.6+(i%4)*1.6,8.2+Math.floor(i/4)*1.0,2.0,0.75);
     mover(o,(t,b,k,oo)=>{oo.position.y=oo.userData.y0+Math.sin(t*2.2+i*1.1)*0.32;oo.position.x=oo.userData.x0+Math.cos(t*1.7+i)*0.25;});}
   etiqueta(g,'¿O SALES CORRIENDO?',0.4,1.4,2.2,8.4,1.11);},
],Array(8).fill([0,0,-16]));
reg((t,b,k)=>{const g=beatGrupos[b];
 if(g.userData.peces)g.userData.peces.forEach(p=>nadar(p,p.userData,t));
 if(g.userData.burbujas)g.userData.burbujas.forEach(bur=>{const fr=(t*0.5+bur.userData.off)%1;bur.position.y=6.2+fr*4.6;bur.position.x=bur.userData.bx+Math.sin(t*2.6+bur.userData.off*9)*0.2;});
 if(g.userData.olor)g.userData.olor.forEach(o=>{const fr=(t*0.34+o.userData.off)%1;o.position.x=o.userData.bx+fr*5.2;o.position.y=7.9+Math.sin(fr*9)*0.55;o.material.opacity=0.75-fr*0.45;});});
const PLANOS=[
 {p0:[0,8.0,14],p1:[0,7.7,11.5],l0:[0.4,6.4,-16],l1:[0.4,6.4,-16]},
 {p0:[2.2,7.6,12],p1:[1.9,7.3,9.5],l0:[0.4,6.2,-16],l1:[0.4,6.2,-16]},
 {p0:[-2.2,7.8,12],p1:[-1.9,7.5,9.5],l0:[0.4,6.4,-16],l1:[0.4,6.4,-16]},
 {p0:[0,8.2,13.5],p1:[0,7.9,11],l0:[0.4,6.6,-16],l1:[0.4,6.6,-16]},
 {p0:[1.9,7.8,13],p1:[1.6,7.5,10.5],l0:[0.4,6.4,-16],l1:[0.4,6.4,-16]},
 {p0:[-1.9,7.6,12.5],p1:[-1.6,7.3,10],l0:[0.4,6.2,-16],l1:[0.4,6.2,-16]},
 {p0:[0,8.0,13.5],p1:[0,7.7,11],l0:[0.4,6.4,-16],l1:[0.4,6.4,-16]},
 {p0:[0,8.4,15.5],p1:[0,8.1,13],l0:[0.4,6.4,-16],l1:[0.4,6.4,-16]}];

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
