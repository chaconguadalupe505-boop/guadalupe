// Año 2050 · TÉCNICO: gemelo digital (holograma por piezas)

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

fondoMotion({base:'#0c2233',patron:'#173a52',acento:'#2ec4b6',semilla:161});
presentador({piel:'#e8a878',iris:'#3a2a20',pelo:'#20202a',estiloPelo:'corto',ropa:'#f4f7fa',acento:'#2ec4b6',camisa:'#bfe3f2',chaleco:'#dfe9f2',esteto:true,brazos:'senala'},
 ['sorpresa','normal','normal','feliz','normal','preocupada','preocupada','feliz']);
// holograma del gemelo: plataforma + anillos + cuerpo translúcido + corazón
const holo=new THREE.Group();holo.position.set(1.1,0.6,-13.5);scene.add(holo);
cil(holo,2.5,2.9,0.5,0x37424e,0,0.25,0,28);anillo(holo,2.55,0.11,0x2ec4b6,0,0.55,0);
const anillosH=[];
for(let i=0;i<3;i++){const an=new THREE.Mesh(new THREE.TorusGeometry(2.05-i*0.28,0.07,8,40),new THREE.MeshBasicMaterial({color:0x7fe7ff,transparent:true,opacity:0.75}));
 an.rotation.x=Math.PI/2;an.position.y=2.1+i*2.15;holo.add(an);anillosH.push(an);}
const cuerpoH=new THREE.Group();cuerpoH.position.y=0.7;holo.add(cuerpoH);
{
 const matH=new THREE.MeshBasicMaterial({color:0x5fd4e8,transparent:true,opacity:0.42});
 const cabeza=new THREE.Mesh(new THREE.SphereGeometry(1.28,20,16),matH);cabeza.position.y=6.55;cuerpoH.add(cabeza);
 const torso=new THREE.Mesh(new THREE.CylinderGeometry(0.92,1.18,2.7,18),matH);torso.position.y=4.15;cuerpoH.add(torso);
 for(const sx of[-1,1]){const brazo=new THREE.Mesh(new THREE.CylinderGeometry(0.34,0.3,2.5,12),matH);
   brazo.position.set(sx*1.42,4.25,0);brazo.rotation.z=sx*0.32;cuerpoH.add(brazo);
   const pierna=new THREE.Mesh(new THREE.CylinderGeometry(0.42,0.36,2.6,12),matH);
   pierna.position.set(sx*0.58,1.5,0);cuerpoH.add(pierna);}
 bolaBasica(cuerpoH,0.16,0xffffff,-0.42,6.75,1.18);bolaBasica(cuerpoH,0.16,0xffffff,0.42,6.75,1.18);
}
corazon(cuerpoH,0,4.55,0.85,0.95);
const datosOrb=[];
for(let i=0;i<14;i++){const d=bolaBasica(holo,0.15,i%3?0x7fe7ff:0xffd23f,0,4,0.6,0.95);d.userData.fase=i/14*6.28;datosOrb.push(d);}
reg(t=>{anillosH.forEach((an,i)=>{an.rotation.z=t*(0.5+i*0.22);an.position.y=2.1+i*2.15+Math.sin(t*1.6+i*1.4)*0.14;});
 cuerpoH.rotation.y=Math.sin(t*0.55)*0.32;cuerpoH.position.y=0.7+Math.sin(t*1.5)*0.1;
 datosOrb.forEach(d=>{const a=t*0.85+d.userData.fase;d.position.set(Math.cos(a)*2.65,4.3+Math.sin(a*2)*1.5,Math.sin(a)*1.1+0.5);});});
// pantallas laterales del laboratorio
for(const [px,py,col] of [[-6.8,8.6,0x2ec4b6],[7.6,9.4,0xf2a03d],[-7.2,4.6,0xe77fb1]]){
 const pan=new THREE.Group();pan.position.set(px,py,-15.5);pan.rotation.y=px<0?0.4:-0.4;scene.add(pan);
 caja(pan,3.4,2.5,0.22,0x1c2e3e,0,0,0);plano(pan,3.0,2.1,col,0,0,0.14,0.32);
 for(let i=0;i<4;i++)caja(pan,0.42,0.5+i*0.34,0.12,col,-1.05+i*0.7,-0.75+(0.5+i*0.34)/2,0.2);
 flotar(pan,0.14,1.2,0.02);
}
crearBeats([
 g=>{textoAt(g,'PRUEBA\nVIRTUAL',0.6,12.6,1.5,9.2,'#7fe7ff',270);
   const cap=new THREE.Group();cap.position.set(-2.9,6.0,1.9);cap.rotation.z=0.7;g.add(cap);
   const mitad1=cil(cap,0.72,0.72,1.55,0xd2483d,0,0.78,0,18);bola(cap,0.72,0xd2483d,0,1.55,0);
   cil(cap,0.72,0.72,1.55,0xf4f7fa,0,-0.78,0,18);bola(cap,0.72,0xf4f7fa,0,-1.55,0);
   flotar(cap,0.2,1.9,0.14);etiqueta(g,'ANTES QUE TÚ',4.1,3.0,2.0,5.8,1.22);},
 g=>{etiqueta(g,'TUS DATOS',0.2,11.9,1.5,5.6);guia(g,0.6,11.6,1.5,1.0,8.8,1.5);
   const reloj=new THREE.Group();reloj.position.set(4.2,6.2,1.8);g.add(reloj);
   caja(reloj,1.7,2.1,0.55,0x37424e,0,0,0);plano(reloj,1.35,1.7,0x2ec4b6,0,0,0.32,0.85);
   textoAt(reloj,'♥',0,0.15,0.45,1.0,'#ffffff',280);
   caja(reloj,0.85,1.5,0.3,0xd2483d,0,1.75,-0.1);caja(reloj,0.85,1.5,0.3,0xd2483d,0,-1.75,-0.1);flotar(reloj,0.18,1.8,0.07);
   const hist=new THREE.Group();hist.position.set(-3.1,5.4,1.6);hist.rotation.z=-0.08;g.add(hist);
   caja(hist,2.6,3.5,0.3,0xf7f1de,0,0,0);caja(hist,2.6,0.7,0.34,0x2ec4b6,0,1.4,0);
   for(let i=0;i<3;i++)caja(hist,1.9,0.2,0.12,0x9fc6e8,0,0.65-i*0.72,0.22);flotar(hist,0.15,1.5,0.05);},
 g=>{etiqueta(g,'CORAZÓN SIMULADO',0.2,11.9,1.5,8.0);guia(g,0.8,11.6,1.5,1.1,8.4,1.5);
   let px=-4.9,py=4.6;const pts=[[-3.7,4.6],[-3.25,6.1],[-2.8,3.4],[-2.4,4.6],[-1.0,4.6],[-0.55,5.9],[-0.1,4.6],[1.1,4.6]];
   for(const [nx,ny] of pts){guia(g,px,py,2.0,nx,ny,2.0,0x57b84a);px=nx;py=ny;}
   const frasco=new THREE.Group();frasco.position.set(4.3,4.9,1.8);g.add(frasco);
   cil(frasco,0.85,0.95,2.0,0xf2762e,0,0,0,16);cil(frasco,0.6,0.6,0.45,0xf4f7fa,0,1.22,0,14);
   caja(frasco,1.45,0.95,0.2,0xf7f1de,0,-0.1,0.88);textoAt(frasco,'+',0,-0.1,1.05,0.8,'#d2483d',280);flotar(frasco,0.16,1.7,0.06);},
 g=>{textoAt(g,'CIRUGÍA EN\nPANTALLA',0.6,12.6,1.5,9.6,'#ffffff',250);
   const pant=new THREE.Group();pant.position.set(-2.8,5.6,1.5);pant.rotation.y=0.22;g.add(pant);
   caja(pant,4.3,3.3,0.28,0x1c2e3e,0,0,0);plano(pant,3.85,2.85,0x173a52,0,0,0.17);
   corazon(pant,0,0.1,0.55,1.05);caja(pant,0.35,1.1,0.35,0x37424e,0,-2.15,0);flotar(pant,0.13,1.4,0.02);
   const bist=new THREE.Group();bist.position.set(4.0,6.4,1.9);bist.rotation.z=-0.7;g.add(bist);
   cil(bist,0.14,0.17,2.0,0x8a939c,0,0.8,0,10);const hoja=cono(bist,0.3,1.25,0xdfe9f2,0,-0.85,0,10);hoja.rotation.z=Math.PI;hoja.scale.z=0.35;
   flotar(bist,0.18,2.0,0.1);check(g,4.5,3.4,2.0,1.15);},
 g=>{etiqueta(g,'VIGILANCIA DIARIA',0.2,11.9,1.5,8.0,1.19);guia(g,0.8,11.6,1.5,1.1,8.9,1.5);
   const reloj2=new THREE.Group();reloj2.position.set(4.6,6.0,1.8);g.add(reloj2);
   cil(reloj2,1.75,1.75,0.4,0xf4f7fa,0,0,0,28).rotation.x=Math.PI/2;
   const aroR=new THREE.Mesh(new THREE.TorusGeometry(1.75,0.2,10,36),TOON(0xf2a03d));reloj2.add(aroR);
   const man1=caja(reloj2,0.16,1.25,0.14,0x37424e,0,0.5,0.3);const man2=caja(reloj2,0.14,1.5,0.14,0xd2483d,0.45,0.35,0.32);man2.rotation.z=-0.9;
   mover(man1,(t,b,k,o)=>{o.rotation.z=-t*0.8;});
   for(let i=0;i<7;i++){const d=caja(g,0.85,1.05,0.3,i<5?0x2ec4b6:0xf2a03d,-4.4+i*1.25,2.2,1.9);
     textoAt(g,['L','M','X','J','V','S','D'][i],-4.4+i*1.25,2.2,2.15,0.7,'#ffffff',210);}},
 g=>{textoAt(g,'DATOS\nÍNTIMOS',0.6,12.6,1.5,8.8,'#ff8a5c',280);
   const cand=new THREE.Group();cand.position.set(-2.9,5.2,1.8);g.add(cand);
   caja(cand,2.7,2.5,0.85,0xf2c53d,0,-0.5,0);
   const arco=new THREE.Mesh(new THREE.TorusGeometry(0.95,0.24,10,28,3.14),TOON(0x8a939c));arco.position.y=0.75;cand.add(arco);
   bola(cand,0.36,0x37424e,0,-0.35,0.5);caja(cand,0.3,0.75,0.2,0x37424e,0,-0.95,0.5);flotar(cand,0.16,1.6,0.05);
   const escudo=new THREE.Group();escudo.position.set(4.1,5.4,1.7);g.add(escudo);
   const esc=cono(escudo,1.65,3.3,0x2e7a4d,0,-0.4,0,6);esc.rotation.z=Math.PI;esc.scale.z=0.42;
   caja(escudo,2.9,1.5,0.55,0x3f9e4d,0,1.15,0);check(escudo,0,0.35,0.75,1.15,0xffffff);flotar(escudo,0.18,1.7,0.05);},
 g=>{textoAt(g,'PUEDE\nFALLAR',0.6,12.6,1.5,8.8,'#ffd23f',280);
   const tri=new THREE.Group();tri.position.set(-2.9,5.5,1.8);g.add(tri);
   const t1=cono(tri,2.0,3.3,0xf2a03d,0,0,0,3);t1.scale.z=0.35;
   textoAt(tri,'!',0,-0.35,0.65,1.1,'#37424e',320);flotar(tri,0.17,2.1,0.07);
   for(let i=0;i<5;i++){const gl=caja(g,2.6-(i%3)*0.55,0.3,0.18,i%2?0xe77fb1:0x7fe7ff,3.9+(i%2)*0.7,7.6-i*1.05,1.9);
     mover(gl,(t,b,k,o)=>{o.position.x=o.userData.x0+Math.sin(t*7+i*2.1)*0.28;});}
   cruz(g,4.4,2.4,2.0,1.05);},
 g=>{
   textoAt(g,'¿CONFIARÍAS\nEN TU DOBLE?',0.6,12.5,1.5,9.8,'#7fe7a0',240);
   muneco(g,-2.9,2.0,1.9,1.55,0x2ec4b6,0xe8a878);
   const fle=new THREE.Group();fle.position.set(-0.7,5.6,2.0);g.add(fle);
   const arco=new THREE.Mesh(new THREE.TorusGeometry(1.65,0.16,8,30,4.4),TOON(0xffd23f));arco.rotation.z=2.4;fle.add(arco);
   const punta=cono(fle,0.44,1.05,0xffd23f,1.5,0.75,0);punta.rotation.z=-1.15;
   mover(fle,(t,b,k,o)=>{o.rotation.z=Math.sin(t*1.9)*0.1;});
   textoAt(g,'?',5.0,8.4,2.0,1.9,'#ffd23f',330);},
],Array(8).fill([0,0,-13]));
const PLANOS=PLANOS_MOTION;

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
