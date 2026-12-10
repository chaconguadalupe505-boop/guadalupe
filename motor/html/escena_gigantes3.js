// Encontrarte con el calamar gigante · tanda 60 n.º 3, lote 6 (estilos aprobados 2026-12-10)
// Movimiento continuo en todo beat: partículas, balanceo, tweens suaves.
const Q = new URLSearchParams(location.search);
const renderer = new THREE.WebGLRenderer({ antialias: true });
const W = +(Q.get('w') || 1080);
renderer.setSize(W, W * 16 / 9);
renderer.outputColorSpace = THREE.SRGBColorSpace;
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();
scene.fog = new THREE.Fog(0x8fb8d8, 70, 260);
FND.vineta();
const camera = new THREE.PerspectiveCamera(58, 9 / 16, 0.1, 600);
const gradMap = (() => { const c = lienzo(4, 1), x = c.getContext('2d'); const g = x.createLinearGradient(0, 0, 4, 0); g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff'); x.fillStyle = g; x.fillRect(0, 0, 4, 1); const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter; return t; })();
const TOON = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
const BAS = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });
const hemi = new THREE.HemisphereLight(0xeaf6ff, 0x4a5a6a, 1.3); scene.add(hemi);
const luz = new THREE.DirectionalLight(0xfff0b8, 1.45); luz.position.set(12, 30, 14); scene.add(luz);
FND.cielo(scene, {arriba:'#16365e',medio:'#2e5e8a',abajo:'#7fb2d9',nubes:18,noche:true,semilla:101});
function caja(padre, w, h, d, color, x, y, z, ry = 0) { const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), TOON(color)); m.position.set(x, y, z); m.rotation.y = ry; padre.add(m); return m; }
function cil(padre, rt, rb, h, color, x, y, z, seg = 14) { const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function bola(padre, r, color, x, y, z) { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function cono(padre, r, h, color, x, y, z) { const m = new THREE.Mesh(new THREE.ConeGeometry(r, h, 12), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
function anilloM(padre, r, tube, color, x, y, z) { const m = new THREE.Mesh(new THREE.TorusGeometry(r, tube, 10, 36), TOON(color)); m.position.set(x, y, z); padre.add(m); return m; }
const geoChar = new THREE.PlaneGeometry(2.63, 4.6);
const PIE = 2.14;
function persona(padre, tex, x, y, z, s = 1) { const m = new THREE.Mesh(geoChar, new THREE.MeshBasicMaterial({ map: tex, transparent: true, side: THREE.DoubleSide })); m.position.set(x, y + PIE * s, z); m.scale.setScalar(s); padre.add(m); return m; }
const ANIM = []; // fn(t,b,k): animaciones propias, siempre suaves
const popK=(k,d=0,dur=0.35)=>suave(clamp01((k-d)/dur));
const popS=(k,d=0,dur=0.35)=>{const q=popK(k,d,dur);return Math.max(0.001,q*(1+0.16*Math.sin(q*Math.PI)));};
function cartel(padre, texto, x, z, s = 0.72, ry = 0, y = 0) { const c = FND.prop('cartel', { texto, semilla: 40 + texto.length * 7, ancho: Math.max(4.2, texto.length * 0.62), alto: 1.5, h: 2.2 }); c.scale.setScalar(s); c.position.set(x, y, z); c.rotation.y = ry; padre.add(c); ANIM.push((t,b,k)=>{c.scale.setScalar(s*popS(k,0.08,0.4)*(1+0.02*Math.sin(t*2.6)));}); return c; }
function etiqueta(padre, texto, x, y, z, gx, gy, gz) { const c = FND.prop('cartel', { texto, semilla: 90 + texto.length * 5, ancho: Math.max(4.6, texto.length * 0.58), alto: 1.4, h: 0.7 }); c.position.set(x, y, z); c.scale.setScalar(1.08); padre.add(c); ANIM.push((t,b,k)=>{c.scale.setScalar(1.08*popS(k,0.05,0.4));}); guia(padre, x, y + 0.9, z + 0.3, gx, gy, gz); const p = bola(padre, 0.17, 0xf2c53d, gx, gy, gz); ANIM.push(t => { const s = 1 + Math.sin(t * 3.2) * 0.35; p.scale.setScalar(s); }); return c; }
function guia(padre, x1, y1, z1, x2, y2, z2, color = 0xf2c53d) { const dx = x2 - x1, dy = y2 - y1, dz = z2 - z1; const L = Math.hypot(dx, dy, dz) || 0.001; const m = cil(padre, 0.055, 0.055, L, color, (x1 + x2) / 2, (y1 + y2) / 2, (z1 + z2) / 2, 6); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(dx / L, dy / L, dz / L)); return m; }
function propAt(tipo, opts, x, z, s = 1, ry = 0, padre = scene) { const p = FND.prop(tipo, opts); p.position.set(x, 0, z); p.scale.setScalar(s); p.rotation.y = ry; padre.add(p); return p; }
// flecha de sistema: aparece en su beat y SE QUEDA; esfera la recorre sin parar
const SIS = [];
function flechaSis(x, y, z, R, a0, a1, idx, color = 0xf2762e) {
  const g = new THREE.Group(); g.position.set(x, y, z); scene.add(g);
  const arco = new THREE.Mesh(new THREE.TorusGeometry(R, 0.16, 8, 32, Math.abs(a1 - a0)), TOON(color));
  arco.rotation.z = Math.min(a0, a1); g.add(arco);
  const punta = cono(g, 0.44, 1.1, color, R * Math.cos(a1), R * Math.sin(a1), 0);
  punta.rotation.z = a1 - Math.PI / 2 + (a1 < a0 ? Math.PI : 0);
  const esfera = bola(g, 0.3, 0xffd23f, 0, 0, 0.2);
  g.userData = { esfera, R, a0, a1, idx };
  SIS.push(g); return g;
}
function flechaRecta(padre, x1, y1, x2, y2, z, color = 0xf2762e) {
  const g = new THREE.Group(); padre.add(g);
  guia(g, x1, y1, z, x2, y2, z, color);
  const ang = Math.atan2(y2 - y1, x2 - x1);
  const punta = cono(g, 0.4, 1.0, color, x2, y2, z); punta.rotation.z = ang - Math.PI / 2;
  const esfera = bola(g, 0.26, 0xffd23f, x1, y1, z + 0.15);
  ANIM.push(t => { const k = (t * 0.45) % 1; esfera.position.set(x1 + (x2 - x1) * k, y1 + (y2 - y1) * k, z + 0.15); });
  return g;
}
function anillosPulso(padre, x, y, z, color, n = 3) {
  const arr = [];
  for (let i = 0; i < n; i++) { const a = anilloM(padre, 1.0 + i * 0.75, 0.1, color, x, y, z); a.rotation.x = Math.PI / 2; arr.push(a); }
  ANIM.push(t => arr.forEach((a, j) => { const s = 1 + Math.sin(t * 2.4 - j * 0.9) * 0.12; a.scale.set(s, s, 1); }));
  return arr;
}
function gotas(padre, cx, cy, cz, color, n = 14, radio = 2.2) {
  const rng = rngSemilla(123 + n); const arr = [];
  for (let i = 0; i < n; i++) { const a = rng() * 6.28, r = 0.5 + rng() * radio; const d = bola(padre, 0.07 + rng() * 0.09, color, cx + Math.cos(a) * r, cy + rng() * 0.8, cz + Math.sin(a) * r * 0.6); d.scale.y = 1.6; d.userData = { y0: d.position.y, f: rng() * 6.28 }; arr.push(d); }
  ANIM.push(t => arr.forEach(d => { d.position.y = d.userData.y0 + Math.abs(Math.sin(t * 2.6 + d.userData.f)) * 0.6; }));
  return arr;
}
function barras(padre, x, y, z, vals, color = 0x3d8bd9) {
  caja(padre, vals.length * 0.85 + 0.5, 3.4, 0.18, 0xf7f1de, x, y + 1.5, z - 0.15);
  const bs = vals.map((v, i) => caja(padre, 0.58, 1, 0.3, i === vals.length - 1 ? 0xd2483d : color, x - (vals.length - 1) * 0.42 + i * 0.85, y, z));
  ANIM.push((t, b, k) => bs.forEach((m, i) => { const h = 0.3 + vals[i] * (0.82 + Math.sin(t * 1.8 + i) * 0.1); m.scale.y = h; m.position.y = y + h / 2; }));
  return bs;
}
function onda(padre, x, y, z, color, amp = 0.5, largo = 6) {
  const pts = []; for (let i = 0; i <= 24; i++) pts.push(bola(padre, 0.13, color, x - largo / 2 + largo * i / 24, y, z));
  ANIM.push(t => pts.forEach((p, i) => { p.position.y = y + Math.sin(t * 3 + i * 0.55) * amp; }));
  return pts;
}
function balanceo(obj, amp = 0.06, vel = 1.6, eje = 'z') { const y0 = obj.position.y; ANIM.push(t => { obj.rotation[eje] = Math.sin(t * vel) * amp; obj.position.y = y0 + Math.sin(t * vel * 1.3) * 0.09; }); }
function giro(obj, vel = 0.8, eje = 'y') { ANIM.push(t => { obj.rotation[eje] = t * vel; }); }
function pulso(obj, base = 1) { ANIM.push(t => { obj.scale.setScalar(base * (1 + Math.sin(t * 2.2) * 0.05)); }); }
// ---- constructores de tema (reconocibles, con detalle) ----
function pez(g, x, y, z, s, color, espinas = false) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.scale.setScalar(s); g.add(p);
  const cuerpo = bola(p, 1.15, color, 0, 0, 0); cuerpo.scale.set(1.45, 0.78, 0.62);
  const cola = cono(p, 0.62, 1.15, color, -1.95, 0, 0); cola.rotation.z = Math.PI / 2; cola.scale.z = 0.35;
  const aleta = caja(p, 0.65, 0.55, 0.1, color, -0.15, 0.82, 0); aleta.rotation.z = -0.4;
  for (let i = 0; i < 5; i++) { const f = caja(p, 0.14, 1.15 - Math.abs(i - 2) * 0.14, 1.05, 0x000000, -0.8 + i * 0.45, 0, 0); f.material = TOON(color); f.scale.set(1, 1, 0.9); f.material.transparent = true; f.material.opacity = 0.55; }
  bola(p, 0.17, 0x14181c, 1.25, 0.28, 0.55); bola(p, 0.17, 0x14181c, 1.25, 0.28, -0.55);
  bola(p, 0.06, 0xffffff, 1.34, 0.36, 0.68);
  const boca = anilloM(p, 0.24, 0.07, 0x8a3b2e, 1.62, -0.18, 0); boca.rotation.y = Math.PI / 2;
  if (espinas) for (let i = 0; i < 7; i++) { const e = cono(p, 0.11, 0.85, 0xf7f1de, -0.9 + i * 0.32, 1.05, 0); e.rotation.z = -0.25; }
  balanceo(p, 0.05, 1.8); ANIM.push(t => { cola.rotation.y = Math.sin(t * 4.2) * 0.5; p.position.x = x + Math.sin(t * 0.7) * 0.35; });
  return p;
}
function moai(g, x, z, s = 1, ojos = false, sombrero = false) {
  const m = new THREE.Group(); m.position.set(x, 0, z); m.scale.setScalar(s); g.add(m);
  caja(m, 1.7, 2.6, 1.3, 0x8d9299, 0, 1.3, 0);                       // torso
  caja(m, 1.45, 2.3, 1.25, 0x9aa0a6, 0, 3.7, 0);                    // cabeza larga
  caja(m, 1.55, 0.42, 1.3, 0x7d848c, 0, 4.75, 0);                   // ceja
  caja(m, 0.42, 1.25, 0.4, 0x868e96, 0, 3.75, 0.72);                // nariz
  caja(m, 0.85, 0.22, 0.25, 0x6e767e, 0, 2.85, 0.66);               // boca
  caja(m, 0.3, 1.5, 0.5, 0x868e96, -0.92, 3.6, 0); caja(m, 0.3, 1.5, 0.5, 0x868e96, 0.92, 3.6, 0); // orejas
  for (let i = 0; i < 4; i++) caja(m, 1.74, 0.09, 1.34, 0x767e86, 0, 0.6 + i * 0.62, 0);
  if (ojos) { bola(m, 0.21, 0xffffff, -0.38, 4.35, 0.66); bola(m, 0.21, 0xffffff, 0.38, 4.35, 0.66); bola(m, 0.1, 0x2e2a26, -0.38, 4.35, 0.84); bola(m, 0.1, 0x2e2a26, 0.38, 4.35, 0.84); }
  if (sombrero) { const sm = cil(m, 0.95, 1.05, 0.85, 0xb5502f, 0, 5.35, 0, 14); }
  balanceo(m, 0.018, 1.1);
  return m;
}
function torre(g, x, z, h, color = 0xb8b0a0, techo = 0xd2483d) {
  const t = new THREE.Group(); t.position.set(x, 0, z); g.add(t);
  cil(t, 1.25, 1.45, h, color, 0, h / 2, 0, 14);
  cil(t, 1.5, 1.5, 0.5, 0x9a9284, 0, h + 0.2, 0, 14);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.28; caja(t, 0.42, 0.62, 0.42, color, Math.cos(a) * 1.32, h + 0.72, Math.sin(a) * 1.32); }
  cono(t, 1.55, 1.9, techo, 0, h + 1.85, 0);
  caja(t, 0.42, 0.85, 0.16, 0x37424e, 0, h * 0.62, 1.36);
  caja(t, 0.42, 0.7, 0.16, 0xffd98a, 0, h * 0.34, 1.42);
  const band = caja(t, 1.15, 0.62, 0.08, techo, 0.62, h + 2.55, 0);
  cil(t, 0.05, 0.05, 1.5, 0x7a5230, 0, h + 2.9, 0, 6);
  ANIM.push(tt => { band.rotation.y = Math.sin(tt * 2.6 + x) * 0.35; band.scale.x = 1 + Math.sin(tt * 3.4 + x) * 0.08; });
  return t;
}
function muralla(g, x, z, largo, h = 3.6, color = 0xb8b0a0) {
  const m = new THREE.Group(); m.position.set(x, 0, z); g.add(m);
  caja(m, largo, h, 1.5, color, 0, h / 2, 0);
  for (let i = 0; i < Math.floor(largo / 1.15); i++) caja(m, 0.62, 0.75, 1.55, color, -largo / 2 + 0.7 + i * 1.15, h + 0.35, 0);
  for (let f = 0; f < 3; f++) caja(m, largo, 0.14, 1.56, 0x9a9284, 0, 0.8 + f * (h / 3), 0);
  for (let i = 0; i < Math.floor(largo / 2.2); i++) caja(m, 0.34, 0.95, 0.16, 0x37424e, -largo / 2 + 1.4 + i * 2.2, h * 0.62, 0.8);
  return m;
}
function perro(g, x, y, z, s = 1, dormido = true) {
  const p = new THREE.Group(); p.position.set(x, y, z); p.scale.setScalar(s); g.add(p);
  const cuerpo = bola(p, 1.15, 0xc98a4b, 0, 0.72, 0); cuerpo.scale.set(1.5, 0.72, 0.8);
  const cabeza = bola(p, 0.82, 0xd99a5b, 1.55, 1.0, 0.25); cabeza.scale.set(1, 0.9, 0.9);
  const hocico = bola(p, 0.42, 0xf3e3c2, 2.2, 0.82, 0.35); hocico.scale.set(1.15, 0.7, 0.8);
  bola(p, 0.16, 0x2e2a26, 2.62, 0.92, 0.4);
  const oreja = bola(p, 0.42, 0x8a5a2a, 1.25, 1.45, 0.55); oreja.scale.set(0.65, 1.25, 0.4); oreja.rotation.z = 0.35;
  const oreja2 = bola(p, 0.42, 0x8a5a2a, 1.3, 1.4, -0.25); oreja2.scale.set(0.65, 1.25, 0.4); oreja2.rotation.z = 0.3;
  if (dormido) { caja(p, 0.34, 0.07, 0.1, 0x2e2a26, 1.95, 1.18, 0.95); }
  else { bola(p, 0.13, 0x14181c, 1.95, 1.2, 0.92); bola(p, 0.05, 0xffffff, 2.0, 1.27, 1.02); }
  const patas = [];
  for (const [px, pz] of [[0.95, 0.72], [0.75, -0.55], [-1.05, 0.72], [-1.2, -0.55]]) {
    const pata = cil(p, 0.2, 0.24, 1.15, 0xc98a4b, px, 0.42, pz, 10); pata.rotation.z = Math.PI / 2 - 0.25; patas.push(pata);
    bola(p, 0.27, 0xf3e3c2, px + 0.62, 0.3, pz);
  }
  const cola = cil(p, 0.13, 0.19, 1.25, 0xc98a4b, -1.85, 0.85, 0, 8); cola.rotation.z = 1.0;
  bola(p, 0.5, 0xa86a32, -0.5, 1.05, 0.55).scale.set(1.2, 0.55, 0.7); // mancha
  const collar = anilloM(p, 0.62, 0.11, 0xd2483d, 1.15, 1.0, 0.2); collar.rotation.y = Math.PI / 2.4;
  ANIM.push(t => { patas.forEach((pt, i) => { pt.rotation.x = Math.sin(t * 3.4 + i * 1.7) * 0.4; }); cola.rotation.x = Math.sin(t * 2.8) * 0.45; cuerpo.scale.y = 0.72 + Math.sin(t * 1.5) * 0.035; cabeza.position.y = 1.0 + Math.sin(t * 1.5) * 0.05; });
  return p;
}
function abeja(g, x, y, z, s = 1) {
  const a = new THREE.Group(); a.position.set(x, y, z); a.scale.setScalar(s); g.add(a);
  const cuerpo = bola(a, 0.72, 0xf2c53d, 0, 0, 0); cuerpo.scale.set(1.35, 0.95, 0.9);
  for (const bx of [-0.42, 0.05, 0.5]) { const f = anilloM(a, 0.66, 0.15, 0x2e2a26, bx, 0, 0); f.rotation.y = Math.PI / 2; f.scale.y = 0.95; }
  bola(a, 0.48, 0x3a3226, 0.95, 0.12, 0);
  bola(a, 0.15, 0xffffff, 1.22, 0.3, 0.3); bola(a, 0.15, 0xffffff, 1.22, 0.3, -0.3);
  bola(a, 0.08, 0x14181c, 1.33, 0.3, 0.36); bola(a, 0.08, 0x14181c, 1.33, 0.3, -0.36);
  const aguijon = cono(a, 0.18, 0.55, 0x2e2a26, -1.1, 0, 0); aguijon.rotation.z = Math.PI / 2;
  const alas = [];
  for (const lado of [1, -1]) { const ala = bola(a, 0.55, 0xdff2ff, -0.1, 0.72, lado * 0.42); ala.scale.set(1.25, 0.14, 0.62); ala.material.transparent = true; ala.material.opacity = 0.75; alas.push(ala); }
  for (let i = 0; i < 3; i++) for (const lado of [1, -1]) { const pata = cil(a, 0.05, 0.05, 0.62, 0x2e2a26, 0.45 - i * 0.42, -0.72, lado * 0.42, 6); pata.rotation.x = lado * 0.6; }
  ANIM.push(t => { alas.forEach((ala, i) => { ala.rotation.x = Math.sin(t * 26 + i * 3.14) * 0.55; }); a.position.y = y + Math.sin(t * 3.1 + x) * 0.16; a.rotation.z = Math.sin(t * 2.2 + x) * 0.1; });
  return a;
}
function florG(g, x, z, s = 1, color = 0xe77fb1) {
  const f = new THREE.Group(); f.position.set(x, 0, z); f.scale.setScalar(s); g.add(f);
  cil(f, 0.09, 0.13, 2.4, 0x3f9e4d, 0, 1.2, 0, 8);
  const hoja = bola(f, 0.5, 0x57b84a, 0.42, 0.85, 0); hoja.scale.set(1.3, 0.4, 0.7); hoja.rotation.z = -0.45;
  const copa = new THREE.Group(); copa.position.y = 2.55; f.add(copa);
  for (let i = 0; i < 7; i++) { const a = i / 7 * 6.28; const p = bola(copa, 0.52, color, Math.cos(a) * 0.72, Math.sin(a) * 0.18, Math.sin(a) * 0.72); p.scale.set(1, 0.45, 1); }
  bola(copa, 0.46, 0xf2a03d, 0, 0.18, 0).scale.y = 0.6;
  for (let i = 0; i < 8; i++) bola(copa, 0.09, 0xffe98a, Math.cos(i * 2.4) * 0.3, 0.42, Math.sin(i * 2.4) * 0.3);
  ANIM.push(t => { f.rotation.z = Math.sin(t * 1.4 + x * 1.7) * 0.055; copa.rotation.y = Math.sin(t * 0.9 + x) * 0.3; });
  return f;
}
function ovni(g, x, y, z, s = 1) {
  const o = new THREE.Group(); o.position.set(x, y, z); o.scale.setScalar(s); g.add(o);
  const plato = bola(o, 1.9, 0x9aa8b8, 0, 0, 0); plato.scale.set(1.5, 0.34, 1);
  const cupula = bola(o, 1.0, 0x7ec3ee, 0, 0.55, 0); cupula.scale.set(1.15, 0.72, 1); cupula.material.transparent = true; cupula.material.opacity = 0.85;
  bola(o, 0.42, 0x57b84a, 0, 0.62, 0.25); bola(o, 0.11, 0x14181c, -0.18, 0.75, 0.62); bola(o, 0.11, 0x14181c, 0.18, 0.75, 0.62);
  const luces = [];
  for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28; const l = bola(o, 0.17, i % 2 ? 0xffd23f : 0xd2483d, Math.cos(a) * 2.55, -0.22, Math.sin(a) * 1.7); luces.push(l); }
  const haz = cono(o, 1.7, 4.6, 0xffe98a, 0, -2.7, 0); haz.material.transparent = true; haz.material.opacity = 0.28; haz.rotation.x = Math.PI;
  ANIM.push(t => { o.position.y = y + Math.sin(t * 1.5) * 0.28; o.rotation.z = Math.sin(t * 1.1) * 0.06; o.rotation.y = Math.sin(t * 0.5) * 0.22; luces.forEach((l, i) => { const s2 = 0.75 + Math.abs(Math.sin(t * 3.4 + i * 0.7)) * 0.6; l.scale.setScalar(s2); }); haz.material.opacity = 0.2 + Math.sin(t * 2.2) * 0.08; });
  return o;
}
function barco(g, x, y, z, s = 1, color = 0x8a5a2a) {
  const b = new THREE.Group(); b.position.set(x, y, z); b.scale.setScalar(s); g.add(b);
  caja(b, 5.6, 1.15, 2.2, color, 0, 0.55, 0);
  const proa = cono(b, 1.1, 2.0, color, 3.5, 0.55, 0); proa.rotation.z = -Math.PI / 2; proa.scale.z = 1.0;
  caja(b, 5.8, 0.32, 2.45, 0x6e4525, 0, 1.25, 0);
  caja(b, 1.9, 1.35, 1.8, 0xf7f1de, -1.4, 2.05, 0);
  caja(b, 2.1, 0.28, 2.0, 0xd2483d, -1.4, 2.85, 0);
  for (const wx of [-1.95, -1.4, -0.85]) caja(b, 0.42, 0.55, 0.12, 0x7ec3ee, wx, 2.15, 0.96);
  cil(b, 0.09, 0.11, 3.6, 0x7a5230, 0.9, 3.0, 0, 8);
  const vela = caja(b, 1.7, 2.3, 0.08, 0xffffff, 0.9, 3.35, 0.12);
  const farol = bola(b, 0.2, 0xffd98a, 2.5, 1.95, 0.8); cil(b, 0.06, 0.06, 0.9, 0x37424e, 2.5, 1.45, 0.8, 6);
  ANIM.push(t => { b.rotation.z = Math.sin(t * 1.25 + x) * 0.045; b.position.y = y + Math.sin(t * 1.6 + x) * 0.14; vela.scale.x = 1 + Math.sin(t * 2.3) * 0.09; farol.scale.setScalar(1 + Math.sin(t * 5) * 0.18); });
  return b;
}
function olaG(g, x, y, z, s = 1, color = 0x2e7fc9) {
  const o = new THREE.Group(); o.position.set(x, y, z); o.scale.setScalar(s); g.add(o);
  const cuerpo = bola(o, 2.2, color, 0, 0, 0); cuerpo.scale.set(1.7, 0.72, 0.85);
  const cresta = bola(o, 1.15, 0x7ec3ee, 1.9, 1.15, 0); cresta.scale.set(1.25, 0.62, 0.8);
  for (let i = 0; i < 9; i++) bola(o, 0.24 + (i % 3) * 0.09, 0xffffff, 0.6 + i * 0.42, 1.55 + Math.sin(i * 1.4) * 0.24, (i % 2 ? 0.7 : -0.7));
  ANIM.push(t => { o.position.x = x + Math.sin(t * 0.85) * 0.55; o.position.y = y + Math.sin(t * 1.7) * 0.16; o.rotation.z = Math.sin(t * 1.2) * 0.04; });
  return o;
}
function tentaculo(g, x, y, z, alto = 5, color = 0xc95a6a, fase = 0) {
  const tnt = new THREE.Group(); tnt.position.set(x, y, z); g.add(tnt);
  const segs = [];
  for (let i = 0; i < 11; i++) { const r = 0.52 - i * 0.036; const sgm = bola(tnt, r, color, 0, i * alto / 11, 0); segs.push(sgm); bola(tnt, r * 0.5, 0xf3c6ce, r * 0.75, i * alto / 11, r * 0.55); }
  ANIM.push(t => { segs.forEach((sgm, i) => { sgm.position.x = Math.sin(t * 1.7 + fase + i * 0.55) * (0.14 + i * 0.11); }); tnt.rotation.z = Math.sin(t * 1.1 + fase) * 0.09; });
  return tnt;
}
// ---------- entorno base 3 capas ----------
const entorno = new THREE.Group(); scene.add(entorno);
{
  FND.capaLejana(scene, {tema:'mar',color:0x1c4a72,ancho:360,alto:64,y:17,z:-95,semilla:102});
  FND.suelo(scene, {color:0x1e5e8a,manchas:['#174a72','#2e7cae','#123e62'],radio:84,x:0,z:-25,y:-0.02,rep:11,semilla:103});
  
  const luna=propAt('luna',{r:3.2},-24,0,1,0,entorno); luna.position.y=19; luna.position.z=-52;
  for(let i=0;i<7;i++) onda(entorno,-8+i*3,0.35,-9-i*3.2,i%2?0x7ec3ee:0xbfe9ff,0.16,26);
  const rngE=rngSemilla(105);
  for(let i=0;i<20;i++){ const x=entre(rngE,-26,26),z=entre(rngE,-30,-7); if(Math.abs(x)<8&&z>-19) continue; olaG(entorno,x,0.25,z,entre(rngE,0.55,1.05),i%2?0x2e7cae:0x1e6a9e); }
  for(let i=0;i<10;i++){ const p=pez(entorno,entre(rngE,-22,22),0.55,entre(rngE,-28,-18),0.55,0x7ec3ee,false); }
  propAt('roca',{r:1.8,semilla:4,color:0x4a5a6a},-18,-16,1.2,0,entorno); propAt('roca',{r:1.4,semilla:9,color:0x4a5a6a},19,-18,1.1,0,entorno);
 
  FND.particulas(scene, {n:90,color:0xbfe9ff,size:0.42,centro:[0,6,-15],dims:[44,12,24],vel:0.35,opacidad:0.6,semilla:104});
  FND.marcoFrente(scene, {tema:'ramas',color:'#16324a',x:0,y:8,z:6,ancho:34,alto:30,semilla:6});
}
// ---------- medidor (escenario) ----------
let barraMedidor = null; const BLOQUES_MED=[]; const NIVELES = [0.2,0.4,0.65,0.95,0.8,0.7,0.85,0.5];
{
 const medidor=new THREE.Group(); medidor.position.set(3.9,0,-14.8); scene.add(medidor);
 caja(medidor,1.6,5.6,0.14,0xf7f1de,0,2.8,-0.2);
 caja(medidor,0.22,5.8,0.22,0x7a5230,-0.9,2.9,0); caja(medidor,0.22,5.8,0.22,0x7a5230,0.9,2.9,0);
 barraMedidor=caja(medidor,0.85,1,0.32,0xd2483d,0,0.5,0);
 caja(medidor,1.8,0.55,0.32,0xf2a03d,0,5.75,0); for(let i=0;i<8;i++){const bl=caja(medidor,0.5,0.42,0.36,i<5?0xf2a03d:0xd2483d,-1.35,0.55+i*0.62,0); BLOQUES_MED.push(bl);}
 const etiquetas=[['TU BARCO',0.7],['EL OJO',1.95],['TENTÁCULOS',3.2],['¡UN AUTOBÚS!',4.45]];
 etiquetas.forEach(([txt,hy],i)=>{ const c=FND.prop('cartel',{texto:txt,semilla:40+i,ancho:3.6,alto:1.1,h:0.9}); c.scale.setScalar(0.44); c.position.set(1.78,hy-0.55,0); medidor.add(c); caja(medidor,1.6,0.09,0.09,0x37424e,0,hy,0.06); });
}
// ---------- personaje cabeza grande según contexto ----------
const CFG = {piel:'#f6c89f',iris:'#3f7a3a',pelo:'#c96a2c',estiloPelo:'marinero',ropa:'#f2c53d',acento:'#2e5e8a',camisa:'#ffffff'};
const CARAS = ['preocupada','sorpresa','preocupada','sorpresa','mareado','preocupada','sorpresa','feliz'];
const TEX_P = CARAS.map(c => texAnim({ ...CFG, cara: c }));
const CHARPOS = [[-1.5,-12.4,1],[-1.5,-12.4,1],[-1.9,-12.6,1],[-1.5,-12.4,1],[-1.9,-12.6,1],[-1.5,-12.4,1],[-1.9,-12.6,1],[-2.3,-12.2,1]];
const persGrupo = new THREE.Group(); scene.add(persGrupo);
const pers = persona(persGrupo, TEX_P[0], 0, 0, 0);
FND.sombra(scene, { x: 0, z: -13, r: 2.0, op: 0.32 });
// ---------- beats ----------
const beatGrupos = [];
{
  const builders = [
  g=>{ barco(g,-1.2,0.55,0.4,1.05); tentaculo(g,3.6,0.1,-0.6,4.6,0xc95a6a,0); gotas(g,2.6,0.8,0.8,0xbfe9ff,16,2.4); cartel(g,'¿QUÉ ES ESO?',-3.1,3.0,0.7,0.2); },
  g=>{ const ojo=bola(g,1.55,0xf7f1de,1.5,3.1,-1.6); ojo.scale.set(1,1,0.55); const iris=bola(g,0.88,0x3a2a4a,1.5,3.1,-0.85); iris.scale.z=0.4; bola(g,0.28,0xffffff,1.12,3.6,-0.45); const parp=bola(g,1.65,0xc95a6a,1.5,4.35,-1.5); parp.scale.set(1.05,0.42,0.6); ANIM.push(t=>{parp.position.y=4.35-Math.max(0,Math.sin(t*0.9))*0.75; iris.position.x=1.5+Math.sin(t*0.8)*0.26;}); tentaculo(g,4.6,0.1,-0.8,3.6,0xc95a6a,2); cartel(g,'EL OJO',-3.1,2.6,0.66,0.2); },
  g=>{ tentaculo(g,0.2,0.1,0.2,6.2,0xc95a6a,0); tentaculo(g,2.8,0.1,-1.2,5.2,0xb84a5c,2.2); tentaculo(g,5.0,0.1,0.6,4.4,0xd96a7a,4.1); barco(g,-3.2,0.5,1.8,0.72); gotas(g,2.4,1.0,1.2,0xbfe9ff,18,3); cartel(g,'¡VENTOSAS!',-3.1,3.4,0.72,0.2); },
  g=>{ const cuerpo=bola(g,2.0,0xc95a6a,1.6,3.6,-2.0); cuerpo.scale.set(1.15,1.35,0.85); const aleta1=bola(g,1.0,0xb84a5c,0.2,5.9,-2.0); aleta1.scale.set(1.3,0.55,0.4); aleta1.rotation.z=0.6; const aleta2=bola(g,1.0,0xb84a5c,3.0,5.9,-2.0); aleta2.scale.set(1.3,0.55,0.4); aleta2.rotation.z=-0.6; bola(g,0.5,0xf7f1de,0.7,3.9,-0.55); bola(g,0.24,0x14181c,0.7,3.9,-0.15); const pico=cono(g,0.62,1.25,0x3a3226,1.6,1.55,-0.9); pico.rotation.x=Math.PI; tentaculo(g,-0.4,0.1,-0.4,3.4,0xc95a6a,1); tentaculo(g,3.6,0.1,-0.4,3.4,0xc95a6a,3.4); cartel(g,'¡AUTOBÚS!',-3.1,2.8,0.64,0.2); },
  g=>{ caja(g,12,0.5,5.5,0xe8d29a,1.0,0.25,-0.6); const cuerpo=bola(g,1.35,0xd98a94,2.0,1.0,-0.8); cuerpo.scale.set(1.75,0.58,0.82); tentaculo(g,4.4,0.35,-0.2,2.2,0xc95a6a,0.5).rotation.z=1.25; propAt('cartel',{texto:'PLAYA',semilla:8},-3.8,1.8,0.8,0.25,g); gotas(g,1,2.2,0.8,0xffffff,10,3); },
  g=>{ const ballena=new THREE.Group(); ballena.position.set(1.2,3.8,-2.0); g.add(ballena); const cb=bola(ballena,2.0,0x5a7a9a,0,0,0); cb.scale.set(2.0,0.85,0.85); const colaB=cono(ballena,1.15,2.0,0x5a7a9a,-4.6,0.5,0); colaB.rotation.z=Math.PI/2.4; colaB.scale.z=0.35; bola(ballena,0.22,0x14181c,3.1,0.35,1.15); caja(ballena,2.2,0.5,1.2,0xf7f1de,2.9,-0.75,0); for(let i=0;i<6;i++) cono(ballena,0.14,0.55,0xffffff,2.1+i*0.34,-1.2,0.35).rotation.x=Math.PI; balanceo(ballena,0.04,1.3); tentaculo(g,3.8,0.1,0.4,3.8,0xc95a6a,1.4); cartel(g,'EL CACHALOTE',-3.1,2.8,0.68,0.2); },
  g=>{ caja(g,12.5,8.5,0.8,0x1e4a6e,1.0,4.0,-3.6); for(let i=0;i<6;i++) pez(g,-3.5+i*1.9,5.6+((i%2)*1.1),-2.6,0.5,0x7ec3ee,false);; const sub=new THREE.Group(); sub.position.set(-2.6,2.2,-0.6); g.add(sub); const cs=bola(sub,1.05,0xf2c53d,0,0,0); cs.scale.set(1.6,0.85,0.85); bola(sub,0.42,0x7ec3ee,0.9,0.15,0.72); const foco=cono(sub,1.15,4.4,0xffe98a,3.6,0.1,0.4); foco.material.transparent=true; foco.material.opacity=0.32; foco.rotation.z=Math.PI/2; balanceo(sub,0.05,1.2); tentaculo(g,3.9,0.4,-1.0,5.0,0xc95a6a,0.8); gotas(g,1,3.4,0.4,0xbfe9ff,16,3.4); cartel(g,'2004: ¡VIVO!',-3.1,3.2,0.7,0.2); },
  g=>{ barco(g,-1.6,0.55,0.6,1.0); tentaculo(g,3.4,0.1,-0.8,3.8,0xc95a6a,2.6); cartel(g,'¿EL COLOSAL?',0.8,3.4,0.72,0); gotas(g,2,0.9,1.2,0xbfe9ff,14,2.6); }
 ];
  for (let i = 0; i < 8; i++) { const g = new THREE.Group(); g.position.set(0, 0, -14); scene.add(g); builders[i](g); beatGrupos.push(g); }
}
const PLANOS = [
 {p0:[0,6.5,5],p1:[0,6,2],l0:[0.5,2.6,-14],l1:[0.5,2.6,-14]},
 {p0:[3.2,2.5,-1],p1:[2.7,2.2,-3],l0:[-0.4,1.9,-14],l1:[-0.4,1.9,-14]},
 {p0:[-11,5.2,-2],p1:[-10,4.7,-4],l0:[0,2.4,-15],l1:[0,2.4,-15]},
 {p0:[0.5,5.4,3],p1:[0.5,4.9,0],l0:[0.4,2.5,-14],l1:[0.4,2.5,-14]},
 {p0:[1.4,4.3,-3.5],p1:[1.1,4.0,-5],l0:[-0.2,2.2,-14],l1:[-0.2,2.2,-14]},
 {p0:[10.5,5.0,-2],p1:[9.5,4.6,-4],l0:[0,2.4,-14],l1:[0,2.4,-14]},
 {p0:[0,11.5,-1.5],p1:[0,10.5,-3.5],l0:[0,0.8,-13.5],l1:[0,0.8,-13.5]},
 {p0:[-3,7.2,6],p1:[-2,6.6,3],l0:[0.4,2.8,-14],l1:[0.4,2.8,-14]}];
const V3 = a => new THREE.Vector3(...a);
function camaraEn(t) {
  const b = BEAT(t); const pl = PLANOS[b];
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = suave(clamp01((t - t0) / Math.max(0.001, t1 - t0)));
  camera.position.lerpVectors(V3(pl.p0), V3(pl.p1), k);
  camera.lookAt(V3(pl.l0).lerp(V3(pl.l1), k));
  return k;
}
function posar(t) {
  FND.tick(t);
  const b = BEAT(t);
  const t0 = STARTS[b], t1 = (b + 1 < STARTS.length ? STARTS[b + 1] : DUR);
  const k = clamp01((t - t0) / Math.max(0.001, t1 - t0));
  const [cx, cz, cs] = CHARPOS[b];
  persGrupo.position.set(cx + Math.sin(t * 0.9 + b) * 0.14, Math.abs(Math.sin(t*2.4+b))*0.07, cz);
  persGrupo.scale.setScalar(cs);
  persGrupo.rotation.z = Math.sin(t * 1.2 + b * 2) * 0.02;
  animarChar(pers, TEX_P, t, b, PIE);
  if (barraMedidor) {
    const prev = b > 0 ? NIVELES[b - 1] : NIVELES[0];
    const nivel = 0.3 + (prev + (NIVELES[b] - prev) * suave(Math.min(1, k * 1.6))) * 4.35;
    barraMedidor.scale.y = nivel; barraMedidor.position.y = 0.25 + nivel / 2; BLOQUES_MED.forEach((bl,i)=>{const on=(nivel/4.65)*8>i; const sc=on?1+Math.sin(t*4+i)*0.12:0.45; bl.scale.set(sc,sc,1);});
  }
  SIS.forEach(g => {
    const u = g.userData;
    g.visible = b >= u.idx;
    if (!g.visible) return;
    const kk = (t * 0.22 + u.idx * 0.17) % 1;
    const a = u.a0 + (u.a1 - u.a0) * kk;
    u.esfera.position.set(u.R * Math.cos(a), u.R * Math.sin(a), 0.2);
    const s = b === u.idx ? 0.55 + suave(Math.min(1, k * 1.8)) * 0.45 : 1;
    g.scale.setScalar(s);
  });
  beatGrupos.forEach((g, i) => { g.visible = (i === b); });
  for (const fn of ANIM) fn(t, b, k);
  camaraEn(t);
}
window.__setT = t => { posar(t); renderer.render(scene, camera); };
if (Q.has('t')) window.__setT(+Q.get('t')); else window.__setT(0);
</script>
</body>
</html>
