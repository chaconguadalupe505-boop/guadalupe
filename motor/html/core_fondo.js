// ============ FONDO, PROPS Y AMBIENTE v1 — DETALLE SISTEMÁTICO ===============
// Orden del usuario (2026-12-06): «videos más detallados en todo momento, que
// no se vean feos nunca». Esta biblioteca es la respuesta reutilizable: ninguna
// escena nueva debería pintar un fondo plano a mano teniendo esto.
//
// Regla de oro que impone: TODO plano se compone en 3 capas —
//   LEJANA  (cielo con nubes / silueta de colinas, ciudad, bosque o mar)
//   MEDIA   (suelo con textura + props del tema: árboles, rocas, muebles…)
//   FRENTE  (elementos cercanos que enmarcan: hojas, cerca, sombra suave)
// más AMBIENTE vivo: partículas a la deriva, copas que se mecen, luz que
// respira, y una viñeta suave que unifica el plano.
//
// Uso mínimo en una escena:
//   FND.vineta();
//   FND.cielo(scene, {arriba:'#5fb2e8', medio:'#bfe6f2', abajo:'#ffedb8'});
//   FND.capaLejana(scene, {tema:'colinas', color:0x9cc184, z:-120, y:14});
//   FND.suelo(scene, {color:0x77b255, z:-25});
//   const a = FND.prop('arbol', {semilla:3, frutos:0xd2483d}); a.position.set(-14,0,-24); scene.add(a);
//   FND.particulas(scene, {});
//   // y dentro de posar(t):  FND.tick(t);
//
// Todo es determinista (rngSemilla): el mismo video se renderiza igual siempre.
const FND = (() => {
  // ---------- material toon propio (no depende de los helpers de la escena)
  const gradMap = (() => {
    const c = lienzo(4, 1), x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 4, 0);
    g.addColorStop(0, '#7d7d88'); g.addColorStop(0.55, '#c6c6cf'); g.addColorStop(1, '#ffffff');
    x.fillStyle = g; x.fillRect(0, 0, 4, 1);
    const t = new THREE.CanvasTexture(c); t.minFilter = t.magFilter = THREE.NearestFilter;
    return t;
  })();
  const toon = (color, extra = {}) => new THREE.MeshToonMaterial({ color, gradientMap: gradMap, ...extra });
  const basico = (color, extra = {}) => new THREE.MeshBasicMaterial({ color, ...extra });

  // ---------- constructores básicos compartidos
  function caja(padre, w, h, d, color, x, y, z, ry = 0) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), toon(color));
    m.position.set(x, y, z); m.rotation.y = ry; if (padre) padre.add(m); return m;
  }
  function cil(padre, rt, rb, h, color, x, y, z, seg = 12) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), toon(color));
    m.position.set(x, y, z); if (padre) padre.add(m); return m;
  }
  function bola(padre, r, color, x, y, z) {
    const m = new THREE.Mesh(new THREE.SphereGeometry(r, 18, 14), toon(color));
    m.position.set(x, y, z); if (padre) padre.add(m); return m;
  }

  // ---------- texturas en lienzo (con caché)
  const _texCache = {};
  function texRadial(clave, paradas, tam = 128) {
    if (_texCache[clave]) return _texCache[clave];
    const c = lienzo(tam, tam), x = c.getContext('2d');
    const g = x.createRadialGradient(tam / 2, tam / 2, 2, tam / 2, tam / 2, tam / 2);
    for (const [p, col] of paradas) g.addColorStop(p, col);
    x.fillStyle = g; x.fillRect(0, 0, tam, tam);
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    _texCache[clave] = t; return t;
  }
  const texSombra = () => texRadial('sombra', [[0, 'rgba(20,26,14,0.85)'], [0.6, 'rgba(20,26,14,0.38)'], [1, 'rgba(20,26,14,0)']]);
  const texPunto = () => texRadial('punto', [[0, 'rgba(255,255,255,1)'], [0.4, 'rgba(255,255,255,0.55)'], [1, 'rgba(255,255,255,0)']], 64);
  const texBrillo = () => texRadial('brillo', [[0, 'rgba(255,255,255,0.9)'], [0.35, 'rgba(255,255,255,0.32)'], [1, 'rgba(255,255,255,0)']]);

  // ---------- sombra suave de contacto (sustituye a los círculos planos)
  function sombra(padre, { x = 0, z = 0, r = 2, op = 0.4, y = 0.04 } = {}) {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1),
      new THREE.MeshBasicMaterial({ map: texSombra(), transparent: true, opacity: op, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.scale.set(r * 2.3, r * 2.3, 1);
    m.renderOrder = 1; if (padre) padre.add(m); return m;
  }

  // ---------- CIELO: degradado con nubes suaves dibujadas (+ estrellas)
  function cielo(scene, { arriba = '#5fb2e8', medio = '#bfe6f2', abajo = '#ffedb8', radio = 280,
                          nubes = 7, noche = false, niebla = null, nieblaMin = 70, nieblaMax = 260, semilla = 11 } = {}) {
    const rng = rngSemilla(semilla);
    const c = lienzo(256, 512), x = c.getContext('2d');
    const g = x.createLinearGradient(0, 0, 0, 512);
    g.addColorStop(0, arriba); g.addColorStop(0.55, medio); g.addColorStop(1, abajo);
    x.fillStyle = g; x.fillRect(0, 0, 256, 512);
    if (noche) { // estrellitas en la mitad alta
      x.fillStyle = 'rgba(255,255,255,0.85)';
      for (let i = 0; i < 90; i++) { const sx = rng() * 256, sy = rng() * 240; x.fillRect(sx, sy, rng() < 0.2 ? 2 : 1, 1); }
    }
    // nubes: manchas elípticas muy suaves, en dos pasadas (sombra y luz)
    for (let i = 0; i < nubes; i++) {
      const nx = rng() * 256, ny = 30 + rng() * 190, nw = 34 + rng() * 62, nh = nw * 0.30;
      for (const [dx, dy, col] of [[0, nh * 0.35, 'rgba(120,150,180,0.10)'], [0, 0, 'rgba(255,255,255,0.20)'], [-nw * 0.3, -nh * 0.3, 'rgba(255,255,255,0.16)']]) {
        x.fillStyle = col;
        x.beginPath(); x.ellipse(nx + dx, ny + dy, nw / 2, nh / 2, 0, 0, Math.PI * 2); x.fill();
      }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.CylinderGeometry(radio, radio, radio * 1.5, 24, 1, true),
      new THREE.MeshBasicMaterial({ map: t, fog: false, side: THREE.BackSide }));
    m.position.set(0, radio * 0.25, 0); scene.add(m);
    if (niebla !== null) scene.fog = new THREE.Fog(niebla, nieblaMin, nieblaMax);
    return m;
  }

  // ---------- SUELO con textura (manchas, motas, briznas): nunca un color plano
  function texturaSuelo({ base = '#77b255', manchas = ['#6aa348', '#86c05e', '#5d9a41'], n = 26, motas = 700, semilla = 5 } = {}) {
    const rng = rngSemilla(semilla);
    const c = lienzo(256, 256), x = c.getContext('2d');
    x.fillStyle = base; x.fillRect(0, 0, 256, 256);
    for (let i = 0; i < n; i++) { // manchas grandes y suaves
      const mx = rng() * 256, my = rng() * 256, mr = 18 + rng() * 46;
      const g = x.createRadialGradient(mx, my, 2, mx, my, mr);
      const col = manchas[i % manchas.length];
      g.addColorStop(0, col + '55'); g.addColorStop(1, col + '00');
      x.fillStyle = g; x.beginPath(); x.arc(mx, my, mr, 0, Math.PI * 2); x.fill();
    }
    for (let i = 0; i < motas; i++) { // motas finas de dos tonos
      x.fillStyle = rng() < 0.5 ? 'rgba(0,60,0,0.10)' : 'rgba(255,255,220,0.08)';
      x.fillRect(rng() * 256, rng() * 256, 1.6, 1.6);
    }
    x.strokeStyle = 'rgba(30,80,25,0.20)'; x.lineWidth = 1.1; // briznas
    for (let i = 0; i < 130; i++) {
      const bx = rng() * 256, by = rng() * 256;
      x.beginPath(); x.moveTo(bx, by); x.lineTo(bx + (rng() - 0.5) * 3, by - 3 - rng() * 3); x.stroke();
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  }
  function suelo(scene, { color = 0x77b255, manchas = null, radio = 72, x = 0, z = -25, y = 0, rep = 6, semilla = 5 } = {}) {
    const baseCss = '#' + color.toString(16).padStart(6, '0');
    const tex = texturaSuelo({ base: baseCss, manchas: manchas || ['#6aa348', '#86c05e', '#5d9a41'], semilla });
    tex.repeat.set(rep, rep);
    const m = new THREE.Mesh(new THREE.CircleGeometry(radio, 44),
      new THREE.MeshToonMaterial({ map: tex, gradientMap: gradMap }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); scene.add(m); return m;
  }

  // ---------- CAPA LEJANA: siluetas dibujadas según el tema
  function texSilueta(tema, colorCss, semilla = 9) {
    const rng = rngSemilla(semilla);
    const c = lienzo(1024, 256), x = c.getContext('2d');
    x.fillStyle = colorCss; x.strokeStyle = colorCss;
    const base = 246;
    if (tema === 'montanas') {
      for (const [amp, desp, alfa] of [[150, 0, 0.45], [105, 130, 0.7], [70, 40, 1]]) {
        x.globalAlpha = alfa; x.beginPath(); x.moveTo(0, base);
        let px = 0;
        while (px < 1024) { const w = 90 + rng() * 150; x.lineTo(px + w / 2, base - amp * (0.45 + rng() * 0.55)); x.lineTo(px + w, base); px += w; }
        x.lineTo(1024, 256); x.lineTo(0, 256); x.closePath(); x.fill();
        // nieve en las cumbres de la primera fila
        if (alfa === 0.45) { x.globalAlpha = 0.5; x.fillStyle = '#ffffff';
          for (let sx = 60; sx < 1024; sx += 170 + rng() * 120) { x.beginPath(); x.moveTo(sx, base - amp + 6); x.lineTo(sx + 14, base - amp + 22); x.lineTo(sx - 14, base - amp + 22); x.closePath(); x.fill(); }
          x.fillStyle = colorCss; }
      }
      x.globalAlpha = 1;
    } else if (tema === 'ciudad') {
      let px = 0;
      while (px < 1024) {
        const w = 46 + rng() * 74, h = 60 + rng() * 130;
        x.fillRect(px, base - h, w, h);
        if (rng() < 0.6) x.fillRect(px + w * 0.3, base - h - 10, w * 0.4, 10); // azotea
        x.fillStyle = 'rgba(255,240,180,0.75)'; // ventanitas encendidas
        for (let wy = base - h + 12; wy < base - 12; wy += 16)
          for (let wx = px + 7; wx < px + w - 8; wx += 13)
            if (rng() < 0.4) x.fillRect(wx, wy, 5, 7);
        x.fillStyle = colorCss;
        px += w + 4 + rng() * 16;
      }
    } else if (tema === 'bosque') {
      for (let px = -10; px < 1034; px += 16 + rng() * 22) {
        const h = 56 + rng() * 74, w = 22 + rng() * 16;
        if (rng() < 0.55) { // pino
          for (let k = 0; k < 3; k++) {
            const ww = w * (1 - k * 0.24), yy = base - h + k * h * 0.3;
            x.beginPath(); x.moveTo(px - ww / 2, yy + h * 0.42); x.lineTo(px, yy); x.lineTo(px + ww / 2, yy + h * 0.42); x.closePath(); x.fill();
          }
          x.fillRect(px - 2.5, base - 12, 5, 12);
        } else { // árbol redondo
          x.fillRect(px - 2.5, base - h * 0.45, 5, h * 0.45);
          x.beginPath(); x.arc(px, base - h * 0.62, w * 0.85, 0, Math.PI * 2); x.fill();
        }
      }
    } else if (tema === 'mar') {
      x.lineWidth = 5; x.globalAlpha = 0.8;
      for (let f = 0; f < 4; f++) {
        x.beginPath();
        for (let px = 0; px <= 1024; px += 16) {
          const yy = 120 + f * 32 + Math.sin(px * 0.02 + f * 1.7) * 7;
          px === 0 ? x.moveTo(px, yy) : x.lineTo(px, yy);
        }
        x.stroke();
      }
      x.globalAlpha = 1;
      x.beginPath(); x.arc(830, 62, 30, 0, Math.PI * 2); x.fill(); // sol/luna lejana
    } else { // 'colinas' (por defecto): lomas suaves con arbolitos
      x.beginPath(); x.moveTo(0, base);
      for (let px = 0; px <= 1024; px += 32) x.lineTo(px, base - 44 - Math.sin(px * 0.006 + 1) * 26 - rng() * 8);
      x.lineTo(1024, 256); x.lineTo(0, 256); x.closePath(); x.fill();
      x.globalAlpha = 0.85; x.beginPath(); x.moveTo(0, base);
      for (let px = 0; px <= 1024; px += 32) x.lineTo(px, base - 16 - Math.sin(px * 0.009) * 14 - rng() * 5);
      x.lineTo(1024, 256); x.lineTo(0, 256); x.closePath(); x.fill(); x.globalAlpha = 1;
      for (let i = 0; i < 9; i++) { const tx = 40 + rng() * 940, ty = base - 52 - rng() * 26, tr = 9 + rng() * 8;
        x.beginPath(); x.arc(tx, ty, tr, 0, Math.PI * 2); x.fill(); x.fillRect(tx - 2, ty, 4, 12); }
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    return t;
  }
  function capaLejana(scene, { tema = 'colinas', color = 0x9cc184, ancho = 340, alto = 54, x = 0, y = 15, z = -120, semilla = 9 } = {}) {
    const colorCss = '#' + color.toString(16).padStart(6, '0');
    const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto),
      new THREE.MeshBasicMaterial({ map: texSilueta(tema, colorCss, semilla), transparent: true }));
    m.position.set(x, y, z); scene.add(m); return m;
  }

  // ---------- CAPA FRENTE: marco de hojas/ramas que encuadra el plano
  function marcoFrente(scene, { tema = 'hojas', color = '#2e5a24', x = 0, y = 8, z = 6, ancho = 34, alto = 30, semilla = 4 } = {}) {
    const rng = rngSemilla(semilla);
    const c = lienzo(512, 512), xx = c.getContext('2d');
    xx.fillStyle = color;
    const hoja = (hx, hy, r, rot) => {
      xx.save(); xx.translate(hx, hy); xx.rotate(rot);
      xx.beginPath(); xx.ellipse(0, 0, r, r * 0.45, 0, 0, Math.PI * 2); xx.fill();
      xx.restore();
    };
    if (tema === 'hojas') {
      for (let i = 0; i < 26; i++) { // racimos en las dos esquinas superiores y bordes
        const lado = i % 2 ? 1 : -1;
        hoja(256 + lado * (196 + rng() * 52), 20 + rng() * 90, 22 + rng() * 26, rng() * 3);
        if (i < 12) hoja(256 + lado * (226 + rng() * 26), 130 + rng() * 200, 18 + rng() * 20, rng() * 3);
      }
    } else if (tema === 'ramas') {
      xx.strokeStyle = color; xx.lineWidth = 15; xx.lineCap = 'round';
      xx.beginPath(); xx.moveTo(-10, 26); xx.quadraticCurveTo(180, 66, 360, 20); xx.stroke();
      xx.beginPath(); xx.moveTo(522, 40); xx.quadraticCurveTo(380, 84, 250, 40); xx.stroke();
      for (let i = 0; i < 18; i++) hoja(30 + rng() * 460, 16 + rng() * 70, 15 + rng() * 18, rng() * 3);
    }
    const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
    const m = new THREE.Mesh(new THREE.PlaneGeometry(ancho, alto),
      new THREE.MeshBasicMaterial({ map: t, transparent: true, depthWrite: false, fog: false }));
    m.position.set(x, y, z); m.renderOrder = 5; scene.add(m); return m;
  }

  // ---------- registro de animación ambiental (la escena llama FND.tick(t))
  const _ticks = [];
  function registrar(fn) { _ticks.push(fn); return fn; }
  function tick(t) { for (const f of _ticks) f(t); }

  // ---------- PROPS parametrizables: poblar cada plano con objetos del tema
  function prop(nombre, o = {}) {
    const g = new THREE.Group();
    const rng = rngSemilla(o.semilla || 7);
    const conSombra = (r, op = 0.35) => { if (o.sombra !== false) sombra(g, { r, op }); };
    switch (nombre) {
      case 'arbol': {
        const h = o.h || 7, hojas = o.hojas || ['#3f8f35', '#4da344', '#57b84a'];
        cil(g, h * 0.075, h * 0.13, h * 0.62, o.tronco || 0x7a5230, 0, h * 0.31, 0, 10);
        const r1 = cil(g, 0.16, 0.24, h * 0.3, o.tronco || 0x7a5230, h * 0.1, h * 0.68, 0, 8); r1.rotation.z = -0.6;
        const r2 = cil(g, 0.13, 0.2, h * 0.24, o.tronco || 0x7a5230, -h * 0.1, h * 0.72, 0, 8); r2.rotation.z = 0.7;
        const copas = new THREE.Group(); g.add(copas);
        const cr = o.copa || h * 0.34;
        const centros = [[0, h * 0.92, 0, 1], [-cr * 0.62, h * 0.78, 0.2, 0.78], [cr * 0.62, h * 0.8, -0.2, 0.74], [cr * 0.2, h * 1.08, 0.3, 0.66], [-cr * 0.25, h * 1.02, -0.3, 0.6]];
        for (const [cx, cy, cz, s] of centros) bola(copas, cr * s, elegir(rng, hojas), cx, cy, cz);
        if (o.frutos) for (let i = 0; i < 6; i++) {
          const a = rng() * Math.PI * 2, rr2 = cr * (0.55 + rng() * 0.4);
          bola(copas, 0.30, o.frutos, Math.cos(a) * rr2, h * 0.9 + Math.sin(a) * cr * 0.5, cr * 0.72);
        }
        if (o.balanceo !== false) { const f = rng() * 6.28; registrar(t => { copas.rotation.z = Math.sin(t * 0.7 + f) * 0.022; copas.rotation.x = Math.cos(t * 0.53 + f) * 0.012; }); }
        conSombra(cr * 1.15, 0.32);
        break;
      }
      case 'arbusto': {
        const r = o.r || 1.6, hojas = o.hojas || ['#4e8f3a', '#57a047'];
        bola(g, r, hojas[0], 0, r * 0.62, 0);
        bola(g, r * 0.72, hojas[1 % hojas.length], r * 0.62, r * 0.5, 0.2);
        bola(g, r * 0.66, hojas[0], -r * 0.6, r * 0.48, -0.15);
        if (o.flores) for (let i = 0; i < 6; i++) bola(g, 0.16, o.flores, entre(rng, -r, r), r * (0.5 + rng() * 0.55), r * 0.62);
        conSombra(r * 1.1, 0.3);
        break;
      }
      case 'roca': {
        const r = o.r || 1.1;
        const m = new THREE.Mesh(new THREE.DodecahedronGeometry(r, 0), toon(o.color || 0x8d9299));
        m.scale.y = 0.68; m.position.y = r * 0.4; m.rotation.y = rng() * 3; g.add(m);
        const m2 = new THREE.Mesh(new THREE.DodecahedronGeometry(r * 0.55, 0), toon(o.color || 0x9aa0a6));
        m2.scale.y = 0.6; m2.position.set(r * 0.95, r * 0.2, r * 0.3); g.add(m2);
        conSombra(r * 1.25, 0.3);
        break;
      }
      case 'planta': { // maceta con hojas: interior, balcón, jardín
        const h = o.h || 1.5;
        cil(g, 0.52, 0.38, 0.8, o.maceta || 0xc96f4a, 0, 0.4, 0, 12);
        cil(g, 0.56, 0.56, 0.16, o.maceta ? sombraCss(o.maceta, 0.8) : 0xa5573a, 0, 0.84, 0, 12);
        const tierra = new THREE.Mesh(new THREE.CircleGeometry(0.48, 14), basico(0x4a3220));
        tierra.rotation.x = -Math.PI / 2; tierra.position.y = 0.9; g.add(tierra);
        for (let i = 0; i < 7; i++) {
          const a = (i / 7) * Math.PI * 2 + rng() * 0.4;
          const hojaM = bola(g, 0.34, o.hojas || 0x3f9e4d, Math.cos(a) * 0.3, 0.95 + h * 0.3, Math.sin(a) * 0.3);
          hojaM.scale.set(0.55, 1.5, 0.55); hojaM.rotation.set(Math.sin(a) * 0.6, 0, Math.cos(a) * 0.6);
        }
        bola(g, 0.3, o.hojas || 0x57b84a, 0, 1 + h * 0.52, 0).scale.set(0.6, 1.4, 0.6);
        conSombra(0.75, 0.32);
        break;
      }
      case 'flor': {
        const h = o.h || 1.1;
        cil(g, 0.05, 0.07, h, 0x3f9e4d, 0, h / 2, 0, 6);
        const hojaM = bola(g, 0.22, 0x57b84a, 0.16, h * 0.4, 0); hojaM.scale.set(1.3, 0.45, 0.7); hojaM.rotation.z = -0.5;
        for (let i = 0; i < 5; i++) {
          const a = (i / 5) * Math.PI * 2;
          bola(g, 0.17, o.color || 0xd2483d, Math.cos(a) * 0.2, h + Math.sin(a) * 0.05, Math.sin(a) * 0.2);
        }
        bola(g, 0.15, 0xf2c53d, 0, h + 0.02, 0.05);
        break;
      }
      case 'farol': {
        const h = o.h || 4.6;
        cil(g, 0.09, 0.13, h, 0x37424e, 0, h / 2, 0, 8);
        cil(g, 0.3, 0.36, 0.18, 0x37424e, 0, 0.09, 0, 8);
        // cabezal ABIERTO (4 montantes + tapa): la bombilla se ve, no es una caja
        caja(g, 1.0, 0.16, 1.0, 0x2c343c, 0, h + 1.02, 0);
        caja(g, 0.9, 0.12, 0.9, 0x2c343c, 0, h + 0.06, 0);
        for (const [px, pz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
          caja(g, 0.11, 0.95, 0.11, 0x2c343c, px * 0.42, h + 0.54, pz * 0.42);
        const bombilla = new THREE.Mesh(new THREE.SphereGeometry(0.3, 12, 10), basico(o.luz || 0xffd98a, { fog: false }));
        bombilla.position.set(0, h + 0.48, 0); g.add(bombilla);
        const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo(), color: o.luz || 0xffd98a, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
        spr.scale.setScalar(3.4); spr.position.set(0, h + 0.48, 0); g.add(spr);
        const f = rng() * 6.28;
        registrar(t => { spr.material.opacity = 0.5 + Math.sin(t * 6.3 + f) * 0.05 + Math.sin(t * 17 + f * 2) * 0.02; });
        conSombra(0.8, 0.3);
        break;
      }
      case 'cartel': { // letrero de madera con texto (canvas)
        const ancho = o.ancho || 4.2, alto = o.alto || 1.5, h = o.h || 2.4;
        caja(g, 0.22, h, 0.22, 0x7a5230, -ancho / 2 + 0.4, h / 2, 0);
        caja(g, 0.22, h, 0.22, 0x7a5230, ancho / 2 - 0.4, h / 2, 0);
        caja(g, ancho, alto, 0.18, o.madera || 0xa06a38, 0, h + alto / 2 - 0.2, 0);
        if (o.texto) {
          const c = lienzo(512, Math.round(512 * alto / ancho)), x = c.getContext('2d');
          x.fillStyle = o.maderaCss || '#a06a38'; x.fillRect(0, 0, c.width, c.height);
          x.strokeStyle = 'rgba(60,35,15,0.55)'; x.lineWidth = 10; x.strokeRect(8, 8, c.width - 16, c.height - 16);
          x.strokeStyle = 'rgba(60,35,15,0.25)'; x.lineWidth = 3;
          for (let ly = 30; ly < c.height; ly += 26) { x.beginPath(); x.moveTo(14, ly); x.lineTo(c.width - 14, ly + 4); x.stroke(); }
          x.fillStyle = '#fff6dd'; x.font = 'bold ' + Math.round(c.height * 0.52) + 'px sans-serif';
          x.textAlign = 'center'; x.textBaseline = 'middle';
          x.shadowColor = 'rgba(60,35,15,0.6)'; x.shadowBlur = 4; x.shadowOffsetY = 3;
          x.fillText(o.texto, c.width / 2, c.height / 2 + 2);
          const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
          const cara = new THREE.Mesh(new THREE.PlaneGeometry(ancho - 0.15, alto - 0.15), basico(0xffffff, { map: t }));
          cara.position.set(0, h + alto / 2 - 0.2, 0.1); g.add(cara);
        }
        conSombra(ancho * 0.4, 0.26);
        break;
      }
      case 'cerca': {
        const n = o.n || 6, sep = o.sep || 2.2, col = o.color || 0xb5854d;
        for (let i = 0; i < n; i++) {
          const poste = caja(g, 0.34, 2.3, 0.2, col, (i - (n - 1) / 2) * sep, 1.15, 0);
          poste.rotation.z = (rng() - 0.5) * 0.03;
        }
        caja(g, (n - 1) * sep + 0.6, 0.26, 0.14, o.color2 || 0xa06a38, 0, 1.75, 0.06);
        caja(g, (n - 1) * sep + 0.6, 0.26, 0.14, o.color2 || 0xa06a38, 0, 0.85, 0.06);
        break;
      }
      case 'mesa': {
        const a = o.ancho || 3.2;
        caja(g, a, 0.18, a * 0.55, o.color || 0x9a6a3a, 0, 1.55, 0);
        for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
          caja(g, 0.16, 1.5, 0.16, o.color2 || 0x7a5230, lx * (a / 2 - 0.25), 0.75, lz * (a * 0.27 - 0.2));
        caja(g, a * 0.8, 0.1, a * 0.4, o.color2 || 0x7a5230, 0, 0.45, 0);
        conSombra(a * 0.55, 0.28);
        break;
      }
      case 'silla': {
        caja(g, 1.15, 0.14, 1.1, o.color || 0x9a6a3a, 0, 1.05, 0);
        caja(g, 1.15, 1.5, 0.14, o.color || 0x9a6a3a, 0, 1.95, -0.48);
        caja(g, 1.0, 0.3, 0.1, o.color2 || 0x7a5230, 0, 2.25, -0.48);
        for (const [lx, lz] of [[-1, -1], [1, -1], [-1, 1], [1, 1]])
          caja(g, 0.12, 1.0, 0.12, o.color2 || 0x7a5230, lx * 0.46, 0.5, lz * 0.44);
        conSombra(0.85, 0.28);
        break;
      }
      case 'caja': {
        const t = o.t || 1.3;
        caja(g, t, t, t, o.color || 0xb5854d, 0, t / 2, 0, o.ry || 0);
        caja(g, t * 1.02, t * 0.2, t * 0.24, o.color2 || 0x8a5f30, 0, t / 2, 0, o.ry || 0);
        caja(g, t * 0.24, t * 0.2, t * 1.02, o.color2 || 0x8a5f30, 0, t / 2, 0, o.ry || 0);
        caja(g, t * 1.02, 0.12, t * 1.02, o.color2 || 0x8a5f30, 0, t * 0.94, 0, o.ry || 0);
        conSombra(t * 0.8, 0.3);
        break;
      }
      case 'libros': {
        const cols = o.colores || [0xc9452f, 0x3d7bd9, 0x3f9e4d, 0xf2a03d];
        let lx = 0;
        for (let i = 0; i < (o.n || 3); i++) {
          const w = 0.32 + rng() * 0.14, h = 1.15 + rng() * 0.3;
          const lib = caja(g, w, h, 0.85, cols[i % cols.length], lx + w / 2, h / 2, 0);
          if (i === (o.n || 3) - 1 && (o.n || 3) > 1) lib.rotation.z = -0.16;
          caja(g, w * 0.9, 0.1, 0.87, 0xf7f1de, lx + w / 2, h - 0.12, 0);
          lx += w + 0.05;
        }
        break;
      }
      case 'pala': {
        const mango = cil(g, 0.07, 0.07, 2.6, 0x9a6a3a, 0, 1.5, 0, 8); mango.rotation.z = 0.5;
        const hojaM = caja(g, 0.62, 0.85, 0.1, 0x9aa0a6, -0.62, 0.42, 0); hojaM.rotation.z = 0.5;
        const asa = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.055, 8, 14), toon(0x7a5230));
        asa.position.set(0.62, 2.72, 0); asa.rotation.z = 0.5; g.add(asa);
        break;
      }
      case 'cubo': {
        cil(g, 0.62, 0.48, 1.05, o.color || 0x7f9bb3, 0, 0.53, 0, 14);
        const asa = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.05, 8, 18, Math.PI), toon(0x5a707e));
        asa.position.y = 1.05; g.add(asa);
        const agua = new THREE.Mesh(new THREE.CircleGeometry(0.55, 14), basico(0x7ec3ee));
        agua.rotation.x = -Math.PI / 2; agua.position.y = 0.92; g.add(agua);
        conSombra(0.8, 0.32);
        break;
      }
      case 'ventana': {
        const a = o.ancho || 3, al = o.alto || 4, col = o.color || 0x6e4525;
        const luzM = new THREE.Mesh(new THREE.PlaneGeometry(a - 0.3, al - 0.3), basico(o.luz || 0xffdf9e, { fog: false }));
        luzM.position.z = 0.02; g.add(luzM);
        caja(g, a, 0.28, 0.3, col, 0, al / 2, 0); caja(g, a, 0.28, 0.3, col, 0, -al / 2, 0);
        caja(g, 0.28, al, 0.3, col, -a / 2, 0, 0); caja(g, 0.28, al, 0.3, col, a / 2, 0, 0);
        caja(g, 0.14, al, 0.2, col, 0, 0, 0.06); caja(g, a, 0.14, 0.2, col, 0, 0, 0.06);
        caja(g, a + 0.5, 0.22, 0.6, col, 0, -al / 2 - 0.16, 0.1);
        g.position.y = al / 2; // la ventana se ancla por su base
        const gg = new THREE.Group(); gg.add(g); return gg;
      }
      case 'puerta': {
        const a = o.ancho || 2.6, al = o.alto || 4.6, col = o.color || 0x8a5a2a;
        caja(g, a + 0.5, al + 0.3, 0.24, o.marco || 0x6e4525, 0, al / 2, -0.06);
        caja(g, a, al, 0.22, col, 0, al / 2, 0.02);
        caja(g, a * 0.72, al * 0.34, 0.06, o.marco || 0x6e4525, 0, al * 0.68, 0.15);
        caja(g, a * 0.72, al * 0.3, 0.06, o.marco || 0x6e4525, 0, al * 0.26, 0.15);
        bola(g, 0.13, 0xe8b64c, a * 0.36, al * 0.48, 0.22);
        caja(g, a + 0.9, 0.24, 1.0, 0x9aa0a6, 0, 0.12, 0.5);
        conSombra(a * 0.6, 0.26);
        break;
      }
      case 'banderines': {
        const a = o.ancho || 11, al = o.alto || 4.4, cols = o.colores || [0xd2483d, 0xf2c53d, 0x3d7bd9, 0x3f9e4d, 0xe77fb1];
        cil(g, 0.09, 0.12, al, 0x7a5230, -a / 2, al / 2, 0, 8);
        cil(g, 0.09, 0.12, al, 0x7a5230, a / 2, al / 2, 0, 8);
        const curva = new THREE.QuadraticBezierCurve3(
          new THREE.Vector3(-a / 2, al, 0), new THREE.Vector3(0, al - 1.1, 0), new THREE.Vector3(a / 2, al, 0));
        const tubo = new THREE.Mesh(new THREE.TubeGeometry(curva, 20, 0.035, 5), basico(0x4a3826));
        g.add(tubo);
        const banderas = new THREE.Group(); g.add(banderas);
        const forma = new THREE.Shape(); forma.moveTo(-0.42, 0); forma.lineTo(0.42, 0); forma.lineTo(0, -0.78); forma.closePath();
        const geoF = new THREE.ShapeGeometry(forma);
        for (let i = 0; i < 7; i++) {
          const p = curva.getPoint(0.08 + i * 0.14);
          const f = new THREE.Mesh(geoF, basico(cols[i % cols.length], { side: THREE.DoubleSide }));
          f.position.copy(p); banderas.add(f);
        }
        const f0 = rng() * 6.28;
        registrar(t => { banderas.rotation.x = Math.sin(t * 1.3 + f0) * 0.03; });
        break;
      }
      case 'nube': {
        const t0 = o.t || 3.4;
        const mat = basico(0xffffff, { fog: false, transparent: true, opacity: 0.96 });
        for (const [nx, ny, ns] of [[0, 0, 1], [-t0 * 0.5, -t0 * 0.1, 0.7], [t0 * 0.52, -t0 * 0.08, 0.78], [t0 * 0.1, t0 * 0.22, 0.72]]) {
          const m = new THREE.Mesh(new THREE.SphereGeometry(t0 * 0.42 * ns, 14, 10), mat);
          m.scale.y = 0.55; m.position.set(nx, ny, 0); g.add(m);
        }
        const bx = o.x || 0, f = rng() * 6.28;
        registrar(t => { g.position.x = bx + Math.sin(t * 0.045 + f) * 2.2; });
        break;
      }
      case 'luna': {
        const r = o.r || 3;
        const m = new THREE.Mesh(new THREE.CircleGeometry(r, 26), basico(0xfdf6d8, { fog: false }));
        g.add(m);
        const spr = new THREE.Sprite(new THREE.SpriteMaterial({ map: texBrillo(), color: 0xfdf6d8, transparent: true, opacity: 0.4, blending: THREE.AdditiveBlending, depthWrite: false, fog: false }));
        spr.scale.setScalar(r * 4.4); g.add(spr);
        for (const [cx, cy, cr] of [[-r * 0.3, r * 0.2, r * 0.16], [r * 0.25, -r * 0.3, r * 0.12], [r * 0.1, r * 0.45, r * 0.09]]) {
          const crater = new THREE.Mesh(new THREE.CircleGeometry(cr, 12), basico(0xe8dfc2, { fog: false }));
          crater.position.set(cx, cy, 0.01); g.add(crater);
        }
        break;
      }
      case 'hongo': {
        const r = o.r || 0.7;
        cil(g, r * 0.32, r * 0.45, r * 0.9, 0xf3e3c2, 0, r * 0.45, 0, 10);
        const cap = new THREE.Mesh(new THREE.SphereGeometry(r, 14, 10, 0, Math.PI * 2, 0, Math.PI / 2), toon(o.color || 0xc9452f));
        cap.scale.y = 0.62; cap.position.y = r * 0.85; g.add(cap);
        for (let i = 0; i < 4; i++) bola(g, r * 0.1, 0xffffff, entre(rng, -r * 0.5, r * 0.5), r * (0.95 + rng() * 0.25), r * 0.42);
        conSombra(r * 0.9, 0.3);
        break;
      }
      case 'tronco': {
        const l = o.largo || 3.4;
        const m = cil(g, 0.55, 0.55, l, o.color || 0x8a5f30, 0, 0.55, 0, 12); m.rotation.z = Math.PI / 2;
        const c = lienzo(64, 64), x = c.getContext('2d');
        x.fillStyle = '#d9b98a'; x.fillRect(0, 0, 64, 64);
        x.strokeStyle = 'rgba(122,82,48,0.7)';
        for (const rr2 of [8, 15, 22, 28]) { x.lineWidth = 2; x.beginPath(); x.arc(32, 32, rr2, 0, Math.PI * 2); x.stroke(); }
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
        const tapa = new THREE.Mesh(new THREE.CircleGeometry(0.55, 14), basico(0xffffff, { map: t }));
        tapa.rotation.y = Math.PI / 2; tapa.position.set(l / 2 + 0.01, 0.55, 0); g.add(tapa);
        conSombra(l * 0.4, 0.28);
        break;
      }
      default:
        console.warn('FND.prop desconocido:', nombre);
    }
    return g;
  }
  function sombraCss(hexNum, f) { // oscurece un color numérico 0xRRGGBB
    const r = Math.round(((hexNum >> 16) & 255) * f), gg = Math.round(((hexNum >> 8) & 255) * f), b = Math.round((hexNum & 255) * f);
    return (r << 16) | (gg << 8) | b;
  }

  // ---------- PASTO y FLORES de campo (instanciados: cientos sin costo)
  function pasto(scene, { n = 140, cx = 0, cz = -16, rx = 30, rz = 15, colores = [0x5da244, 0x77b255, 0x4e8f3a], evitar = null, semilla = 21 } = {}) {
    const rng = rngSemilla(semilla);
    const geo = new THREE.ConeGeometry(0.11, 0.62, 5);
    const mat = new THREE.MeshToonMaterial({ gradientMap: gradMap });
    const inst = new THREE.InstancedMesh(geo, mat, n);
    const d = new THREE.Object3D(); const col = new THREE.Color();
    let i = 0, guardia = 0;
    while (i < n && guardia++ < n * 30) {
      const px = cx + (rng() * 2 - 1) * rx, pz = cz + (rng() * 2 - 1) * rz;
      if (evitar && Math.hypot(px - evitar.x, pz - evitar.z) < evitar.r) continue;
      d.position.set(px, 0.28, pz);
      d.rotation.set((rng() - 0.5) * 0.35, rng() * 3, (rng() - 0.5) * 0.35);
      d.scale.setScalar(0.75 + rng() * 0.9);
      d.updateMatrix();
      inst.setMatrixAt(i, d.matrix);
      inst.setColorAt(i, col.setHex(elegir(rng, colores)));
      i++;
    }
    inst.count = i; scene.add(inst); return inst;
  }
  function floresCampo(scene, { n = 42, cx = 0, cz = -16, rx = 28, rz = 14, colores = [0xd2483d, 0xf2c53d, 0xe77fb1, 0xffffff], evitar = null, semilla = 33 } = {}) {
    const rng = rngSemilla(semilla);
    const inst = new THREE.InstancedMesh(new THREE.SphereGeometry(0.17, 8, 6),
      new THREE.MeshToonMaterial({ gradientMap: gradMap }), n);
    const d = new THREE.Object3D(); const col = new THREE.Color();
    let i = 0, guardia = 0;
    while (i < n && guardia++ < n * 30) {
      const px = cx + (rng() * 2 - 1) * rx, pz = cz + (rng() * 2 - 1) * rz;
      if (evitar && Math.hypot(px - evitar.x, pz - evitar.z) < evitar.r) continue;
      d.position.set(px, 0.34 + rng() * 0.2, pz);
      d.scale.setScalar(0.8 + rng() * 0.7); d.updateMatrix();
      inst.setMatrixAt(i, d.matrix);
      inst.setColorAt(i, col.setHex(elegir(rng, colores)));
      i++;
    }
    inst.count = i; scene.add(inst); return inst;
  }

  // ---------- PARTÍCULAS ambientales: polvo dorado, luciérnagas, nieve, burbujas
  function particulas(scene, { n = 44, color = 0xfff2b0, size = 0.5, centro = [0, 7, -14], dims = [36, 13, 22],
                               vel = 0.35, opacidad = 0.5, brillo = true, semilla = 17 } = {}) {
    const rng = rngSemilla(semilla);
    const pos = new Float32Array(n * 3), base = [], fase = [];
    for (let i = 0; i < n; i++) {
      const bx = centro[0] + (rng() * 2 - 1) * dims[0] / 2;
      const by = centro[1] + (rng() * 2 - 1) * dims[1] / 2;
      const bz = centro[2] + (rng() * 2 - 1) * dims[2] / 2;
      base.push([bx, by, bz]); fase.push(rng() * 6.28);
      pos.set([bx, by, bz], i * 3);
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    const mat = new THREE.PointsMaterial({ size, map: texPunto(), color, transparent: true, opacity: opacidad,
      depthWrite: false, blending: brillo ? THREE.AdditiveBlending : THREE.NormalBlending, sizeAttenuation: true });
    const pts = new THREE.Points(geo, mat); scene.add(pts);
    registrar(t => {
      const arr = geo.attributes.position.array;
      for (let i = 0; i < n; i++) {
        const [bx, by, bz] = base[i], f = fase[i];
        arr[i * 3] = bx + Math.sin(t * 0.24 + f) * 1.1;
        arr[i * 3 + 1] = by + Math.sin(t * vel + f * 1.7) * 0.85 + Math.sin(t * 0.11 + f) * 0.4;
        arr[i * 3 + 2] = bz + Math.cos(t * 0.19 + f * 2.3) * 0.7;
      }
      geo.attributes.position.needsUpdate = true;
    });
    return pts;
  }

  // ---------- VIÑETA + luz cenital suave (DOM: sale en la captura de pantalla)
  function vineta({ fuerza = 0.17, luz = 0.10 } = {}) {
    if (document.getElementById('vinetaFND')) return;
    const d = document.createElement('div');
    d.id = 'vinetaFND';
    d.style.cssText = 'position:fixed;inset:0;pointer-events:none;z-index:5;' +
      'background:radial-gradient(ellipse at 50% 42%, rgba(0,0,0,0) 52%, rgba(24,10,28,' + fuerza + ') 100%),' +
      'linear-gradient(rgba(255,244,200,' + luz + '), rgba(255,244,200,0) 30%);';
    document.body.appendChild(d);
  }

  return { toon, basico, caja, cil, bola, sombra, cielo, texturaSuelo, suelo,
           capaLejana, marcoFrente, prop, pasto, floresCampo, particulas,
           registrar, tick, vineta };
})();
