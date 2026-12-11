// Todo en 60 · ESCENARIO: ilusión lunar (medidor de fases)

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

scene.fog=new THREE.Fog(0x1a2a4a,60,260);
FND.cielo(scene,{arriba:'#0d1c3e',medio:'#3a4a7a',abajo:'#f2a35c',nubes:16,noche:true,semilla:201});
FND.capaLejana(scene,{tema:'colinas',color:0x2c3e34,ancho:360,alto:60,y:15,z:-95,semilla:202});
FND.suelo(scene,{color:0x33503a,manchas:['#2a4430','#3e5e44','#243a2a'],radio:82,x:0,z:-25,y:-0.02,rep:11,semilla:203});
const entorno=new THREE.Group();scene.add(entorno);const rngE=rngSemilla(204);
for(let i=0;i<110;i++)bolaBasica(entorno,entre(rngE,0.06,0.18),i%4?0xffffff:0xffd9a0,entre(rngE,-44,44),entre(rngE,9,30),entre(rngE,-72,-36),0.95);
for(let i=0;i<9;i++)racimoNube(entorno,entre(rngE,-42,42),entre(rngE,15,24),entre(rngE,-58,-34),entre(rngE,1.3,2.4),entre(rngE,0.5,1.2),true);
// LA LUNA protagonista (se mueve según el beat)
const luna=new THREE.Group();scene.add(luna);
bola(luna,3.1,0xf6ead0,0,0,0);bola(luna,2.75,0xfdf4dc,0.25,0.3,0.85);
for(const [cx,cy,cr] of [[-0.9,0.7,0.55],[0.8,-0.5,0.7],[0.2,1.25,0.4],[-0.4,-1.2,0.48],[1.35,0.85,0.36]]){
 const crater=bola(luna,cr,0xe2d2ae,cx,cy,2.55);crater.scale.z=0.35;}
const haloLuna=bola(luna,4.3,0xffe9b0,0,0,-1.4);haloLuna.material.transparent=true;haloLuna.material.opacity=0.25;
const LUNA_POS=[[6.5,5.2,-30,1.25],[6.5,5.4,-30,1.25],[7.5,9.5,-32,0.95],[-8,6.0,-30,1.15],[8.5,5.0,-34,1.3],[0,16.5,-36,0.8],[7,4.6,-30,1.3],[5.5,6.4,-31,1.2]];
reg((t,b,k)=>{const p0=LUNA_POS[b],p1=LUNA_POS[Math.min(7,b+1)];const f=k*0.6;
 luna.position.set(p0[0]+(p1[0]-p0[0])*f,p0[1]+(p1[1]-p0[1])*f+Math.sin(t*0.8)*0.12,p0[2]+(p1[2]-p0[2])*f);
 const s=p0[3]+(p1[3]-p0[3])*f;luna.scale.setScalar(s);
 haloLuna.material.opacity=0.2+0.08*Math.sin(t*1.6);});
// colina con casitas, pinos y faroles (referencias del horizonte)
for(const [hx,hz,s,col] of [[-11,-24,1,0xf2e3c2],[12,-25,1.1,0xe8d8b8],[-15,-19,0.85,0xdcc8a8],[15.5,-18,0.9,0xf2e3c2]]){
 const casa=new THREE.Group();casa.position.set(hx,0,hz);casa.scale.setScalar(s);entorno.add(casa);
 caja(casa,4.2,3.0,3.2,col,0,1.5,0);const techo=cono(casa,3.5,1.9,0x8a4a3a,0,3.95,0,4);techo.rotation.y=Math.PI/4;techo.scale.z=0.8;
 caja(casa,1.0,1.85,0.24,0x6e4a2e,-0.85,0.93,1.65);
 caja(casa,1.1,1.1,0.2,0xffe9a8,1.1,1.9,1.65);caja(casa,1.25,0.16,0.26,0x6e4a2e,1.1,2.55,1.68);
}
function pino(g,x,z,s){const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(s);g.add(p);
 cil(p,0.22,0.34,1.6,0x5a3e28,0,0.8,0,8);
 cono(p,1.7,3.0,0x2c5238,0,2.9,0,10);cono(p,1.3,2.5,0x356040,0,4.4,0,10);cono(p,0.85,1.9,0x3e6e48,0,5.8,0,10);
 flotar(p,0.02,1.0,0.02);return p;}
for(const [px,pz,s] of [[-8,-16,1.15],[9,-15,1.3],[-13,-13,0.95],[13.5,-12,1.0],[-5,-22,1.4],[5.5,-23,1.25],[-17,-22,1.2],[18,-21,1.1]])pino(entorno,px,pz,s);
for(const [fx,fz] of [[-5.5,-11],[6,-11.5],[-9,-18],[10,-18]]){const f=FND.prop('farol',{h:3.0});f.position.set(fx,0,fz);entorno.add(f);}
const propsT=[['arbusto',{r:1.4,hojas:['#2c5238','#356040']},-6,-10],['arbusto',{r:1.2},7.5,-10],['roca',{r:0.95,semilla:7},-10.5,-12],
 ['cerca',{n:7},8,-19],['cartel',{texto:'MIRADOR',semilla:9},-5.8,-15],['tronco',{},6.8,-8.5],['hongo',{},-4.6,-8.5]];
for(const [tipo,opts,px,pz] of propsT){const p=FND.prop(tipo,opts);p.position.set(px,0,pz);entorno.add(p);}
// luciérnagas
const luciernagas=[];
for(let i=0;i<26;i++){const l=bolaBasica(entorno,0.11,0xffe98a,entre(rngE,-14,14),entre(rngE,0.7,3.6),-14+entre(rngE,-7,5),0.9);
 l.userData={bx:l.position.x,by:l.position.y,fase:rngE()*6.28};luciernagas.push(l);}
reg(t=>{luciernagas.forEach(l=>{const u=l.userData;l.position.x=u.bx+Math.sin(t*0.9+u.fase)*0.9;
 l.position.y=u.by+Math.sin(t*1.7+u.fase*2)*0.4;l.material.opacity=0.45+0.5*(0.5+0.5*Math.sin(t*2.6+u.fase*3));l.material.transparent=true;});});
FND.pasto(scene,{n:210,cx:0,cz:-16,rx:30,rz:17,colores:[0x2c5238,0x356040,0x243f2c],semilla:206});
FND.marcoFrente(scene,{tema:'ramas',color:'#16241c',x:0,y:8,z:6,ancho:34,alto:30,semilla:6});
charEscena({piel:'#d99a63',iris:'#3a2a20',pelo:'#14100e',estiloPelo:'gorra',gorra:'#3d7bd9',ropa:'#f2a03d',acento:'#37424e',camisa:'#f7f1de'},
 ['sorpresa','sorpresa','normal','normal','sorpresa','normal','feliz','feliz']);
const med=medidor(4.35,-14.5,['REAL','CEREBRO','¡GIGANTE!'],0xf2c53d);
const NIVEL=[0.9,0.35,0.3,0.75,1,0.3,0.55,0.8];
reg((t,b,k)=>{const prev=NIVEL[Math.max(0,b-1)];setMedidor(med,prev+(NIVEL[b]-prev)*popK(k,0,0.5)+Math.sin(t*3)*0.01);});
crearBeats([
 g=>{textoAt(g,'¿LUNA\nGIGANTE?',0,10.0,0.4,8.4,'#ffd23f',280);
   etiqueta(g,'EN EL HORIZONTE',-2.3,2.2,1.4,7.0,1.18);},
 g=>{textoAt(g,'TU PULGAR\nLA TAPA',0,10.0,0.4,8.4,'#7fe7ff',260);
   const pulgar=new THREE.Group();pulgar.position.set(3.1,4.6,1.2);pulgar.rotation.z=-0.16;g.add(pulgar);
   const dedo=cil(pulgar,0.95,1.1,4.6,0xd99a63,0,0,0,16);bola(pulgar,0.97,0xe8b088,0,2.3,0);
   const una=bola(pulgar,0.62,0xf6d8c8,0,1.95,0.82);una.scale.set(0.85,1.15,0.35);
   caja(pulgar,2.5,1.7,1.5,0xd99a63,0,-2.9,0);
   flotar(pulgar,0.14,1.7,0.04);
   etiqueta(g,'IGUAL ARRIBA',-2.3,2.4,1.4,6.2);},
 g=>{textoAt(g,'MISMO\nTAMAÑO',0,10.0,0.4,8.2,'#ffffff',280);
   const cam=new THREE.Group();cam.position.set(-3.7,4.9,1.2);g.add(cam);
   caja(cam,3.1,2.1,1.1,0x37424e,0,0,0);caja(cam,3.2,0.5,1.15,0xd2483d,0,1.25,0);
   const lente=cil(cam,0.78,0.88,0.9,0x1c2e3e,0.35,0,0.85,20);lente.rotation.x=Math.PI/2;
   bola(cam,0.5,0x7ec3ee,0.35,0,1.32).scale.z=0.4;bolaBasica(cam,0.16,0xffffff,-1.15,0.72,0.6);
   flotar(cam,0.15,1.7,0.05);
   for(let i=0;i<2;i++){const foto=new THREE.Group();foto.position.set(1.6+i*3.1,3.1,1.6);foto.rotation.z=(i? -1:1)*0.09;g.add(foto);
     caja(foto,2.5,3.1,0.14,0xf7f1de,0,0,0);caja(foto,2.05,2.25,0.1,i?0x2a3a6e:0x8a5a6e,0,0.28,0.12);
     bola(foto,0.62,0xf6ead0,i?0.3:-0.25,i?0.85:-0.35,0.26).scale.z=0.4;
     if(!i)for(let j=0;j<3;j++)cono(foto,0.34,0.95,0x2c5238,-0.75+j*0.75,-0.75,0.26,8);
     flotar(foto,0.13,1.9+i*0.4,0.06);}},
 g=>{textoAt(g,'ÁRBOLES Y\nCASAS',0,10.1,0.4,8.4,'#7fe7a0',260);
   pino(g,-4.6,-1.5,0.95);pino(g,3.9,-2.0,1.1);
   const casa=new THREE.Group();casa.position.set(0.4,0,0.6);casa.scale.setScalar(0.82);g.add(casa);
   caja(casa,3.9,2.8,2.6,0xf2e3c2,0,1.4,0);const techo=cono(casa,3.3,1.8,0x8a4a3a,0,3.7,0,4);techo.rotation.y=Math.PI/4;techo.scale.z=0.75;
   caja(casa,1.0,1.0,0.2,0xffe9a8,0.95,1.8,1.35);caja(casa,0.95,1.7,0.22,0x6e4a2e,-0.9,0.85,1.35);
   guia(g,-3.2,7.6,1.2,-5.6,5.4,1.2,0x7fe7a0);guia(g,2.4,7.8,1.2,4.6,6.0,1.2,0x7fe7a0);
   etiqueta(g,'COMPARACIÓN',0.2,1.15,2.2,6.4);},
 g=>{textoAt(g,'¡LEJÍSIMOS!',0,10.1,0.4,8.4,'#ff8a5c',290);
   for(let i=0;i<6;i++){const tramo=caja(g,1.5-i*0.16,0.1,1.15,0xd8d2c2,-3.4+i*1.45,0.32+i*0.34,2.4-i*0.85);tramo.rotation.y=-0.42;}
   for(let i=0;i<5;i++){const poste=caja(g,0.16,1.15-i*0.13,0.16,0x8a6a44,-4.3+i*1.9,0.85+i*0.3,1.6-i*0.8);
     bolaBasica(g,0.15,0xffe98a,-4.3+i*1.9,1.55+i*0.3,1.6-i*0.8);}
   etiqueta(g,'TU MENTE CALCULA',-2.3,6.6,1.4,7.4,1.16);},
 g=>{textoAt(g,'SIN\nREFERENCIAS',0,9.2,0.4,8.4,'#7fe7ff',260);
   for(let i=0;i<14;i++)bolaBasica(g,0.13,0xffffff,-5.5+(i%7)*1.75,5.6+Math.floor(i/7)*1.6,1.4,0.95);
   etiqueta(g,'SE ENCOGE',3.9,3.0,1.6,5.6);
   const mini=bola(g,0.85,0xf6ead0,3.9,5.3,1.2);flotar(mini,0.16,1.6,0.03);},
 g=>{textoAt(g,'EL NARANJA\nSÍ ES REAL',0,10.0,0.4,8.4,'#f2a03d',260);
   const bandas=[[0x3a4a7a,7.6],[0x7a5a8a,6.5],[0xd97a4a,5.4],[0xf2a35c,4.3]];
   bandas.forEach(([col,y],i)=>{const b=caja(g,11.5,0.85,0.25,col,0.4,y,-2.6);
     b.material.transparent=true;b.material.opacity=0.55;
     mover(b,(t,bb,k,o)=>{o.position.x=o.userData.x0+Math.sin(t*0.9+i*1.4)*0.35;});});
   etiqueta(g,'MÁS ATMÓSFERA',-2.3,2.4,1.4,7.2);},
 g=>{textoAt(g,'¿LA VISTE\nASÍ?',0,10.0,0.4,8.2,'#ffd23f',290);
   const mont=cono(g,5.2,6.4,0x3a4a5e,4.6,3.2,-3.4,7);cono(g,2.1,2.6,0xf4f7fa,4.6,6.9,-3.4,7);
   pino(g,-4.9,-1.0,1.05);pino(g,-2.9,-2.4,0.85);
   etiqueta(g,'CRECE TU MIRADA',-2.3,2.2,1.6,7.4);},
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
