// ============ PERSONAJES 2D v3 — CHIBI PULIDO (orden del usuario 2026-12-06) ====
// Lienzo 384×672. Cabeza GRANDE protagonista estilo Rule Story aprobado:
// círculo de Ø≈292 (≈44% del alto), ojos grandes con doble brillo, SIN nariz,
// mejillas rosas con degradado, boca pequeña expresiva, cuerpo cortito y
// redondeado, brazos cortos. Misma API de cfg que v2 (piel, iris, pelo,
// estiloPelo, ropa, vestido, chaleco, bata, corbata, esteto, colgante,
// delantal, brazos, prop, cara, barba, gafas…) para no tocar las escenas.
const INK = '#241726';
const CW = 384, CH = 672, SUELO = 648, CX = 192;

function lienzo(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function sombraColor(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.min(255, Math.round(((n >> 16) & 255) * f));
  const g = Math.min(255, Math.round(((n >> 8) & 255) * f));
  const b = Math.min(255, Math.round((n & 255) * f));
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}
function aclarar(hex, f) { // mezcla un color hex con blanco (f = proporción de blanco 0..1)
  const n = parseInt(hex.slice(1), 16);
  const r = Math.round(((n >> 16) & 255) + (255 - ((n >> 16) & 255)) * f);
  const g = Math.round(((n >> 8) & 255) + (255 - ((n >> 8) & 255)) * f);
  const b = Math.round((n & 255) + (255 - (n & 255)) * f);
  return 'rgb(' + r + ',' + g + ',' + b + ')';
}

function drawChar(ctx, o) {
  ctx.save();
  ctx.translate(0, -(o.bob || 0));
  if (o.incl) { ctx.translate(CX, 430); ctx.rotate(o.incl * Math.PI / 180); ctx.translate(-CX, -430); }
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const p = o.fase || 0;
  const HC = 198, HR = 146; // centro y radio de la cabeza

  // sombra de contacto suave: degradado radial en dos capas (se encoge al saltar)
  {
    const esc = 1 - Math.min(0.25, (o.bob || 0) * 0.012);
    ctx.save(); ctx.translate(CX, SUELO + 5); ctx.scale(esc, esc * 0.17);
    const gs = ctx.createRadialGradient(0, 0, 4, 0, 0, 108);
    gs.addColorStop(0, 'rgba(25,8,18,0.42)'); gs.addColorStop(0.55, 'rgba(25,8,18,0.20)'); gs.addColorStop(1, 'rgba(25,8,18,0)');
    ctx.fillStyle = gs;
    ctx.beginPath(); ctx.arc(0, 0, 108, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.fillStyle = 'rgba(25,8,18,0.20)';
    ctx.beginPath(); ctx.ellipse(CX, SUELO + 5, 52 * esc, 7, 0, 0, Math.PI * 2); ctx.fill();
  }

  // ---- pelo trasero largo (detrás de todo)
  if (o.estiloPelo === 'largo') {
    ctx.fillStyle = o.pelo; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath();
    ctx.moveTo(74, 190);
    ctx.bezierCurveTo(66, 90, 120, 44, 192, 44);
    ctx.bezierCurveTo(264, 44, 318, 90, 310, 190);
    ctx.lineTo(300, 520); ctx.quadraticCurveTo(262, 500, 258, 420);
    ctx.lineTo(126, 420); ctx.quadraticCurveTo(122, 500, 84, 520);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // mechones largos sobre el pelo trasero
    ctx.strokeStyle = 'rgba(0,0,0,0.16)'; ctx.lineWidth = 4.5;
    for (const sx of [112, 152, 234, 274]) {
      ctx.beginPath(); ctx.moveTo(sx, 205); ctx.quadraticCurveTo(sx - 6, 340, sx - 2, 468); ctx.stroke();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(124, 212); ctx.quadraticCurveTo(114, 340, 120, 458); ctx.stroke();
  }

  // ---- piernas cortas + zapatos redondos
  const pieI = o.pieI || [168, SUELO], pieD = o.pieD || [216, SUELO];
  const esVestido = !!o.vestido;
  const caderaI = [178, 500], caderaD = [206, 500];
  ctx.strokeStyle = esVestido ? (o.medias || '#f3e3c2') : (o.pantalon || sombraColor(o.ropa, 0.62));
  ctx.lineWidth = esVestido ? 16 : 25;
  for (const [c, pie] of [[caderaI, pieI], [caderaD, pieD]]) {
    ctx.beginPath(); ctx.moveTo(c[0], c[1]); ctx.lineTo(pie[0], pie[1] - 8); ctx.stroke();
  }
  for (const pie of [pieI, pieD]) {
    ctx.fillStyle = o.zapato || '#4a3220'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.ellipse(pie[0] + 5, pie[1] - 4, 21, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // suela sombreada + brillo superior del zapato
    ctx.strokeStyle = 'rgba(20,10,8,0.55)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.ellipse(pie[0] + 5, pie[1] - 1.5, 18, 7.5, 0, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.ellipse(pie[0] + 3, pie[1] - 7, 12, 6, -0.2, Math.PI * 1.15, Math.PI * 1.6); ctx.stroke();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(pie[0] + 2, pie[1] - 5, 3.4, 0, Math.PI * 2); ctx.fill();
  }

  // ---- cuello cortito
  ctx.fillStyle = sombraColor(o.piel, 0.88);
  ctx.fillRect(180, 322, 24, 34);
  ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
  ctx.beginPath(); ctx.moveTo(180, 328); ctx.lineTo(180, 350); ctx.moveTo(204, 328); ctx.lineTo(204, 350); ctx.stroke();

  // ---- cuerpo cortito y redondeado (352→508)
  const colorVestido = typeof o.vestido === 'string' ? o.vestido : o.ropa;
  ctx.strokeStyle = INK; ctx.lineWidth = 6;
  if (esVestido) {
    const vuelo = o.faldaVuelo ? 18 : 0;
    ctx.fillStyle = colorVestido;
    ctx.beginPath();
    ctx.moveTo(150, 360); ctx.quadraticCurveTo(192, 346, 234, 360);
    ctx.quadraticCurveTo(246, 420, 262 + vuelo, 506);
    ctx.quadraticCurveTo(192, 524, 122 - vuelo, 506);
    ctx.quadraticCurveTo(138, 420, 150, 360);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // pespunte del dobladillo del vestido
    ctx.strokeStyle = 'rgba(36,23,38,0.30)'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(128 - vuelo, 490); ctx.quadraticCurveTo(192, 508, 256 + vuelo, 490); ctx.stroke();
    ctx.setLineDash([]);
    ctx.strokeStyle = 'rgba(36,23,38,0.15)'; ctx.lineWidth = 4.5;
    for (const dx of [-46, 0, 46]) {
      ctx.beginPath(); ctx.moveTo(192 + dx * 0.4, 420);
      ctx.quadraticCurveTo(192 + dx * 0.75, 462, 192 + dx * (o.faldaVuelo ? 1.2 : 1.02), 500); ctx.stroke();
    }
    ctx.fillStyle = o.piel;
    ctx.beginPath(); ctx.ellipse(192, 358, 23, 11, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = o.acento; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.ellipse(192, 358, 23, 11, 0, 0.15, Math.PI - 0.15); ctx.stroke();
    if (o.faldaVuelo) {
      ctx.strokeStyle = 'rgba(36,23,38,0.30)'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.arc(96, 448, 22, -0.6, 0.9); ctx.stroke();
      ctx.beginPath(); ctx.arc(288, 448, 22, Math.PI - 0.9, Math.PI + 0.6); ctx.stroke();
    }
  } else {
    ctx.fillStyle = o.ropa;
    ctx.beginPath();
    ctx.moveTo(146, 360); ctx.quadraticCurveTo(192, 346, 238, 360);
    ctx.lineTo(244, 500); ctx.quadraticCurveTo(192, 514, 140, 500);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.camisa || '#f7f1de';
    ctx.beginPath(); ctx.moveTo(175, 354); ctx.lineTo(209, 354); ctx.lineTo(192, 388); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
    ctx.beginPath(); ctx.moveTo(175, 354); ctx.lineTo(192, 388); ctx.lineTo(209, 354); ctx.stroke();
    // costuras laterales y dobladillo con pespunte
    ctx.strokeStyle = 'rgba(36,23,38,0.32)'; ctx.lineWidth = 2.6; ctx.setLineDash([5, 4]);
    ctx.beginPath(); ctx.moveTo(155, 374); ctx.lineTo(151, 486); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(229, 374); ctx.lineTo(233, 486); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(147, 490); ctx.quadraticCurveTo(192, 503, 237, 490); ctx.stroke();
    ctx.setLineDash([]);
    if (o.chaleco) {
      ctx.fillStyle = o.chaleco;
      ctx.beginPath(); ctx.moveTo(148, 362); ctx.quadraticCurveTo(168, 352, 182, 358);
      ctx.lineTo(186, 502); ctx.quadraticCurveTo(162, 508, 142, 500); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(236, 362); ctx.quadraticCurveTo(216, 352, 202, 358);
      ctx.lineTo(198, 502); ctx.quadraticCurveTo(222, 508, 242, 500); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8b64c';
      for (const y of [404, 440, 476]) for (const x of [183, 201]) {
        ctx.beginPath(); ctx.arc(x, y, 3.6, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      ctx.fillStyle = 'rgba(36,23,38,0.75)';
      for (const y of [404, 442, 480]) { ctx.beginPath(); ctx.arc(192, y, 4.2, 0, Math.PI * 2); ctx.fill(); }
      ctx.fillStyle = 'rgba(255,255,255,0.65)';
      for (const y of [404, 442, 480]) { ctx.beginPath(); ctx.arc(190.6, y - 1.4, 1.4, 0, Math.PI * 2); ctx.fill(); }
    }
    if (o.bata) {
      ctx.fillStyle = '#f6f3ec'; ctx.strokeStyle = INK; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(142, 364); ctx.lineTo(188, 394); ctx.lineTo(186, 502); ctx.lineTo(140, 498); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(242, 364); ctx.lineTo(196, 394); ctx.lineTo(198, 502); ctx.lineTo(244, 498); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(36,23,38,0.5)'; ctx.lineWidth = 3; ctx.strokeRect(148, 452, 28, 22);
      ctx.fillStyle = '#c33d4e'; ctx.fillRect(156, 430, 13, 5);
    }
    if (o.corbata) {
      ctx.fillStyle = o.corbata; ctx.strokeStyle = INK; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(184, 372); ctx.lineTo(200, 372); ctx.lineTo(192, 390); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(187, 390); ctx.lineTo(197, 390); ctx.lineTo(199, 466); ctx.lineTo(192, 480); ctx.lineTo(185, 466); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    if (o.esteto) {
      ctx.strokeStyle = '#37424e'; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(174, 366); ctx.quadraticCurveTo(168, 420, 194, 434); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(210, 366); ctx.quadraticCurveTo(216, 414, 202, 432); ctx.stroke();
      ctx.fillStyle = '#b9c4cc'; ctx.strokeStyle = INK; ctx.lineWidth = 3.2;
      ctx.beginPath(); ctx.arc(199, 442, 9.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    if (!o.bata) {
      ctx.fillStyle = '#5a3a22'; ctx.fillRect(142, 452, 100, 24);
      ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(142, 452, 100, 24);
      ctx.strokeStyle = '#e8b64c'; ctx.lineWidth = 4.5; ctx.strokeRect(180, 455, 24, 18);
      // pespuntes del cinturón + ojales
      ctx.strokeStyle = 'rgba(232,182,76,0.55)'; ctx.lineWidth = 1.8; ctx.setLineDash([4, 3]);
      ctx.beginPath(); ctx.moveTo(146, 457.5); ctx.lineTo(238, 457.5); ctx.moveTo(146, 470.5); ctx.lineTo(238, 470.5); ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = 'rgba(20,10,5,0.85)';
      for (const hx of [216, 228]) { ctx.beginPath(); ctx.arc(hx, 464, 2.2, 0, Math.PI * 2); ctx.fill(); }
    }
  }
  if (esVestido && !o.delantal) {
    ctx.fillStyle = o.acento; ctx.fillRect(168, 428, 48, 20);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(168, 428, 48, 20);
    ctx.beginPath(); ctx.moveTo(192, 438); ctx.lineTo(174, 426); ctx.lineTo(176, 450); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(192, 438); ctx.lineTo(210, 426); ctx.lineTo(208, 450); ctx.closePath(); ctx.fill(); ctx.stroke();
  }
  if (o.delantal) {
    ctx.fillStyle = o.delantal === true ? '#f7f1de' : o.delantal;
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(170, 392); ctx.lineTo(214, 392); ctx.lineTo(220, 452);
    ctx.lineTo(236, 502); ctx.quadraticCurveTo(192, 514, 148, 502); ctx.lineTo(164, 452);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(36,23,38,0.4)'; ctx.lineWidth = 3;
    ctx.setLineDash([6, 5]); ctx.strokeRect(172, 462, 40, 32); ctx.setLineDash([]);
    ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.moveTo(170, 392); ctx.lineTo(162, 362); ctx.moveTo(214, 392); ctx.lineTo(222, 362); ctx.stroke();
  }
  if (o.colgante) {
    ctx.strokeStyle = 'rgba(36,23,38,0.6)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(177, 360); ctx.quadraticCurveTo(192, 392, 207, 360); ctx.stroke();
    ctx.fillStyle = '#d92b20'; ctx.fillRect(188, 388, 8, 21); ctx.fillRect(181, 395, 22, 8);
  }

  // ---- brazos cortos y redondos
  const homI = [142, 372], homD = [242, 372];
  let manoI, manoD;
  switch (o.brazos) {
    case 'baileA': manoI = [104, 306 + Math.sin(p) * 10]; manoD = [280, 300 - Math.sin(p) * 10]; break;
    case 'baileB': manoI = [100, 336]; manoD = [284, 436 + Math.sin(p * 2) * 12]; break;
    case 'giro': manoI = [84, 386]; manoD = [300, 386]; break;
    case 'palmas': { const c = Math.sin(p * 6) * 5; manoI = [170 + c, 452]; manoD = [214 + c, 452]; break; }
    case 'cintura': manoI = [116, 448]; manoD = [268, 448]; break;
    case 'encogido': manoI = [104, 424]; manoD = [280, 424]; break;
    case 'caminar': manoI = [108, 488 + Math.sin(p) * 22]; manoD = [276, 488 - Math.sin(p) * 22]; break;
    case 'bandeja': manoI = [128, 464]; manoD = [256, 464]; break;
    case 'tambor': manoI = [140, 442 + Math.sin(p * 2) * 11]; manoD = [244, 442 - Math.sin(p * 2) * 11]; break;
    case 'flauta': manoI = [224, 272]; manoD = [274, 256]; break;
    case 'violin': manoI = [136, 306]; manoD = [264, 274]; break;
    case 'laud': manoI = [230, 454]; manoD = [260, 396]; break;
    case 'maletin': manoI = [112, 472]; manoD = [272, 502]; break;
    case 'maleta': manoI = [112, 472]; manoD = [272, 502]; break;
    case 'pasaporte': manoI = [112, 472]; manoD = [276, 332]; break;
    case 'papel': manoI = [148, 454]; manoD = [236, 454]; break;
    case 'escribe': manoI = [142, 480]; manoD = [222, 444]; break;
    case 'bebe': manoI = [162, 450]; manoD = [222, 450]; break;
    case 'termo': manoI = [112, 472]; manoD = [258, 430]; break;
    case 'lupa': manoI = [112, 472]; manoD = [268, 320]; break;
    case 'camara': manoI = [140, 272]; manoD = [244, 272]; break;
    case 'senala': manoI = [112, 472]; manoD = [304, 332]; break;
    case 'gesto': manoI = [110 + Math.sin(p + 1.3) * 7, 462 - Math.max(0, Math.sin(p * 0.5 + 2)) * 26]; manoD = [276 + Math.sin(p) * 8, 408 - Math.max(0, Math.sin(p)) * 56]; break;
    default: manoI = [112 + Math.sin(p) * 3, 472 + Math.cos(p) * 3]; manoD = [272 - Math.sin(p) * 3, 472 + Math.sin(p) * 3];
  }
  const manga = o.chaleco ? (o.camisa || '#f7f1de') : (esVestido ? colorVestido : o.ropa);
  for (const [h, m] of [[homI, manoI], [homD, manoD]]) {
    const lado = m[0] < CX ? -1 : 1;
    const cod = [(h[0] + m[0]) / 2 + lado * 10, (h[1] + m[1]) / 2 + 12];
    ctx.strokeStyle = manga; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(h[0], h[1]); ctx.lineTo(cod[0], cod[1]); ctx.lineTo(m[0], m[1]); ctx.stroke();
    // puño de la manga: banda más oscura junto a la mano, con su borde
    const p1 = [cod[0] + (m[0] - cod[0]) * 0.52, cod[1] + (m[1] - cod[1]) * 0.52];
    const p2 = [cod[0] + (m[0] - cod[0]) * 0.85, cod[1] + (m[1] - cod[1]) * 0.85];
    ctx.strokeStyle = (typeof manga === 'string' && manga[0] === '#') ? sombraColor(manga, 0.76) : manga; ctx.lineWidth = 21;
    ctx.beginPath(); ctx.moveTo(p1[0], p1[1]); ctx.lineTo(p2[0], p2[1]); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.moveTo(p1[0], p1[1] - 10); ctx.lineTo(p2[0], p2[1] - 10); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(h[0], h[1] - 10); ctx.quadraticCurveTo(cod[0], cod[1] - 11, m[0], m[1] - 9); ctx.stroke();
    ctx.fillStyle = o.piel; ctx.strokeStyle = INK; ctx.lineWidth = 4.2;
    ctx.beginPath(); ctx.arc(m[0], m[1], 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // insinuación de dedos en la manita
    ctx.strokeStyle = 'rgba(36,23,38,0.45)'; ctx.lineWidth = 2.2;
    ctx.beginPath(); ctx.moveTo(m[0] - 4.5, m[1] + 4.5); ctx.quadraticCurveTo(m[0], m[1] + 7.5, m[0] + 4.5, m[1] + 4.5); ctx.stroke();
  }

  // ---- props delante del cuerpo (posiciones chibi)
  if (o.prop === 'bandeja') {
    for (const [bx, by] of [[150, 446], [192, 438], [234, 446]]) {
      ctx.fillStyle = '#d9963f'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
      ctx.beginPath(); ctx.ellipse(bx, by, 26, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = 'rgba(120,66,18,0.85)'; ctx.lineWidth = 3.2;
      for (const dx of [-9, 4]) { ctx.beginPath(); ctx.moveTo(bx + dx - 5, by - 5); ctx.lineTo(bx + dx + 5, by - 5); ctx.stroke(); }
    }
    ctx.fillStyle = '#9a6a3a'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.ellipse(192, 464, 84, 13, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  }
  if (o.prop === 'tambor') {
    ctx.fillStyle = '#c9452f'; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(132, 470); ctx.lineTo(252, 470); ctx.lineTo(252, 528);
    ctx.quadraticCurveTo(192, 540, 132, 528); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(247,241,222,0.85)'; ctx.lineWidth = 4;
    ctx.beginPath();
    for (let i = 0; i <= 6; i++) { const x = 138 + i * 18; const y = i % 2 ? 524 : 476; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }
    for (let i = 6; i >= 0; i--) { const x = 138 + i * 18; const y = i % 2 ? 476 : 524; ctx.lineTo(x, y); }
    ctx.stroke();
    ctx.fillStyle = '#f3e3c2'; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.ellipse(192, 470, 60, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 6;
    const g1 = Math.sin(p * 2) * 11;
    ctx.beginPath(); ctx.moveTo(140, 442 + g1); ctx.lineTo(166, 462); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(244, 442 - g1); ctx.lineTo(218, 462); ctx.stroke();
    ctx.fillStyle = '#7a4a21';
    ctx.beginPath(); ctx.arc(166, 462, 5, 0, Math.PI * 2); ctx.arc(218, 462, 5, 0, Math.PI * 2); ctx.fill();
  }
  if (o.prop === 'laud') {
    ctx.fillStyle = '#b57a36'; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.ellipse(232, 452, 34, 28, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7a4a21'; ctx.beginPath(); ctx.arc(226, 446, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = 'rgba(247,241,222,0.7)'; ctx.lineWidth = 2;
    for (const dx of [-5, 0, 5]) { ctx.beginPath(); ctx.moveTo(226 + dx, 430); ctx.lineTo(250 + dx, 384); ctx.stroke(); }
    ctx.strokeStyle = INK; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(248, 426); ctx.lineTo(264, 372); ctx.stroke();
    ctx.fillStyle = '#7a4a21'; ctx.fillRect(256, 358, 15, 18);
  }
  if (o.prop === 'maletin') {
    ctx.fillStyle = '#7a4a21'; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(244, 516); ctx.lineTo(312, 516); ctx.lineTo(312, 568);
    ctx.quadraticCurveTo(278, 578, 244, 568); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(278, 516, 14, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = '#e8b64c'; ctx.fillRect(268, 528, 20, 12);
    ctx.fillStyle = '#d92b20'; ctx.fillRect(274, 544, 9, 24); ctx.fillRect(265.5, 552.5, 26, 9);
  }
  if (o.prop === 'maleta') {
    ctx.fillStyle = o.maleta || '#6e4525'; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
    ctx.beginPath(); ctx.moveTo(240, 516); ctx.lineTo(316, 516); ctx.lineTo(316, 570);
    ctx.quadraticCurveTo(278, 580, 240, 570); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(278, 516, 14, Math.PI, 0); ctx.stroke();
    ctx.fillStyle = 'rgba(0,0,0,0.28)'; ctx.fillRect(254, 518, 9, 54); ctx.fillRect(293, 518, 9, 54);
    ctx.fillStyle = '#e8b64c'; ctx.fillRect(270, 532, 16, 11);
    ctx.fillStyle = '#e8e2d2'; ctx.fillRect(296, 532, 14, 10);
    ctx.fillStyle = '#c33d4e'; ctx.fillRect(296, 532, 14, 4);
  }
  if (o.prop === 'pasaporte') {
    ctx.save(); ctx.translate(278, 318); ctx.rotate(-0.12);
    ctx.fillStyle = '#27355e'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    rr(ctx, -17, -26, 34, 48, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8b64c'; ctx.beginPath(); ctx.arc(0, -6, 8, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.75)'; ctx.fillRect(-10, 8, 20, 3); ctx.fillRect(-10, 14, 20, 3);
    ctx.restore();
  }
  if (o.prop === 'papel') {
    ctx.save(); ctx.translate(192, 470); ctx.rotate(-0.03);
    ctx.fillStyle = '#f4efe2'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
    rr(ctx, -58, -62, 116, 124, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(36,23,38,0.55)';
    for (let i = 0; i < 7; i++) ctx.fillRect(-46, -46 + i * 15, 92 - (i % 3) * 14, 4);
    ctx.strokeStyle = '#c33d4e'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(8, -16, 30, 17, 0.1, 0, Math.PI * 2); ctx.stroke();
    ctx.restore();
  }
  if (o.prop === 'bebe') {
    ctx.fillStyle = '#f3e7cf'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.ellipse(192, 458, 44, 30, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(36,23,38,0.3)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(156, 446); ctx.quadraticCurveTo(192, 464, 228, 450); ctx.stroke();
    ctx.fillStyle = '#f2b98a'; ctx.beginPath(); ctx.arc(196, 424, 17, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3.5; ctx.stroke();
    ctx.fillStyle = INK;
    ctx.beginPath(); ctx.arc(190, 422, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(202, 422, 2.2, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.arc(196, 429, 4, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
  }
  if (o.prop === 'termo') {
    ctx.save(); ctx.translate(262, 424); ctx.rotate(0.1);
    ctx.fillStyle = '#9db3bd'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    rr(ctx, -11, -26, 22, 52, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c33d4e'; rr(ctx, -11, -26, 22, 12, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.5)'; ctx.fillRect(-6, -8, 4, 26);
    ctx.restore();
  }
  if (o.prop === 'lupa') {
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 9; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(272, 338); ctx.lineTo(290, 374); ctx.stroke();
    ctx.fillStyle = 'rgba(190,225,245,0.4)'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(256, 312, 27, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.arc(248, 304, 12, Math.PI * 0.9, Math.PI * 1.5); ctx.stroke();
  }
  if (o.prop === 'camara') {
    ctx.fillStyle = '#3a3230'; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
    rr(ctx, 148, 236, 88, 54, 7); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#191919'; ctx.beginPath(); ctx.arc(192, 263, 16, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7fc4de'; ctx.beginPath(); ctx.arc(192, 263, 7.5, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#e8e2d2'; ctx.beginPath(); ctx.arc(240, 224, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#c8c2b2'; rr(ctx, 160, 227, 18, 9, 3); ctx.fill(); ctx.stroke();
  }

  // ---- orejas redondas con oído interno
  ctx.fillStyle = o.piel; ctx.strokeStyle = INK; ctx.lineWidth = 5;
  for (const ex of [CX - HR + 2, CX + HR - 2]) { ctx.beginPath(); ctx.arc(ex, HC + 14, 13, 0, Math.PI * 2); ctx.fill(); ctx.stroke(); }
  ctx.strokeStyle = 'rgba(36,23,38,0.35)'; ctx.lineWidth = 2.6;
  for (const ex of [CX - HR + 2, CX + HR - 2]) { ctx.beginPath(); ctx.arc(ex, HC + 14, 6.5, Math.PI * 0.3, Math.PI * 1.4); ctx.stroke(); }

  // ---- CABEZA GRANDE (círculo suave)
  ctx.fillStyle = o.piel; ctx.strokeStyle = INK; ctx.lineWidth = 7;
  ctx.beginPath(); ctx.arc(CX, HC, HR, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  // luz de borde cálida: da volumen a la cabeza
  ctx.strokeStyle = 'rgba(255,238,196,0.38)'; ctx.lineWidth = 6;
  ctx.beginPath(); ctx.arc(CX, HC, HR - 5, -0.85, 0.55); ctx.stroke();

  dibujarCara(ctx, o);
  dibujarPelo(ctx, o);

  // ---- props junto a la cara
  if (o.prop === 'flauta') {
    ctx.strokeStyle = '#b07a3f'; ctx.lineWidth = 10;
    ctx.beginPath(); ctx.moveTo(204, 268); ctx.lineTo(312, 244); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(204, 268); ctx.lineTo(312, 244); ctx.stroke();
    ctx.strokeStyle = '#b07a3f'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(208, 267); ctx.lineTo(308, 245); ctx.stroke();
    ctx.fillStyle = INK;
    for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(234 + i * 15, 262 - i * 3.6, 3, 0, Math.PI * 2); ctx.fill(); }
  }
  if (o.prop === 'violin') {
    ctx.save(); ctx.translate(116, 330); ctx.rotate(-0.45);
    ctx.fillStyle = '#a8642a'; ctx.strokeStyle = INK; ctx.lineWidth = 5;
    ctx.beginPath(); ctx.arc(0, 10, 19, 0, Math.PI * 2); ctx.arc(2, -14, 15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(36,23,38,0.55)'; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.moveTo(-4, -22); ctx.lineTo(-4, 22); ctx.moveTo(3, -22); ctx.lineTo(3, 22); ctx.stroke();
    ctx.restore();
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(134, 306); ctx.lineTo(160, 248); ctx.stroke();
    ctx.fillStyle = '#5a3a22'; ctx.beginPath(); ctx.arc(162, 244, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(264, 262 + Math.sin(p * 2) * 13); ctx.lineTo(146, 300); ctx.stroke();
    ctx.strokeStyle = 'rgba(247,241,222,0.8)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(264, 266 + Math.sin(p * 2) * 13); ctx.lineTo(148, 302); ctx.stroke();
  }
  ctx.restore();
}

function dibujarCara(ctx, o) {
  const cara = o.cara || 'normal';
  const HC = 198;
  // barba grande bajo la boca, siguiendo la mandíbula redonda
  if (o.barba) {
    ctx.fillStyle = o.barba;
    ctx.beginPath();
    ctx.moveTo(86, 218);
    ctx.bezierCurveTo(92, 306, 132, 344, 192, 346);
    ctx.bezierCurveTo(252, 344, 292, 306, 298, 218);
    ctx.bezierCurveTo(288, 292, 250, 322, 192, 324);
    ctx.bezierCurveTo(134, 322, 96, 292, 86, 218);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = 'rgba(36,23,38,0.3)'; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.moveTo(140, 322); ctx.quadraticCurveTo(192, 336, 244, 322); ctx.stroke();
  }
  // mejillas rosas con degradado (verde si mareado)
  for (const s of [-1, 1]) {
    const gx = 192 + s * 94, gy = 256;
    const g = ctx.createRadialGradient(gx, gy, 2, gx, gy, 32);
    const col = cara === 'mareado' ? '150,190,110' : '255,125,148';
    g.addColorStop(0, 'rgba(' + col + ',0.55)'); g.addColorStop(1, 'rgba(' + col + ',0)');
    ctx.fillStyle = g;
    ctx.beginPath(); ctx.ellipse(gx, gy, 32, 19, 0, 0, Math.PI * 2); ctx.fill();
  }
  // cejas suaves según expresión
  ctx.strokeStyle = sombraColor(o.pelo, 0.8); ctx.lineWidth = 6.5; ctx.lineCap = 'round';
  const ceja = (cx, y, incl) => {
    ctx.beginPath(); ctx.moveTo(cx - 17, y + incl); ctx.quadraticCurveTo(cx, y - 7, cx + 17, y - incl); ctx.stroke();
    // pelitos de la ceja: tres trazos cortos siguiendo la curva
    ctx.lineWidth = 3.1; ctx.globalAlpha = 0.7;
    for (const dx of [-9, 0, 9]) {
      ctx.beginPath(); ctx.moveTo(cx + dx - 2.5, y + 2.5); ctx.lineTo(cx + dx + 2.5, y - 3); ctx.stroke();
    }
    ctx.globalAlpha = 1; ctx.lineWidth = 6.5;
  };
  if (cara === 'feliz') { ceja(139, 168, -3); ceja(245, 168, 3); }
  else if (cara === 'sorpresa') { ceja(139, 158, -4); ceja(245, 158, 4); }
  else if (cara === 'preocupada') { ceja(139, 172, 9); ceja(245, 172, -9); }
  else if (cara === 'cansado') { ceja(139, 178, 2); ceja(245, 178, -2); }
  else if (cara === 'mareado') { ceja(139, 164, -5); ceja(245, 176, 7); }
  else if (cara === 'dormido') { ceja(139, 174, 3); ceja(245, 174, -3); }
  else { ceja(139, 170, 0); ceja(245, 170, 0); }
  // ojos grandes: iris de color, pupila, doble brillo, pestaña superior
  for (const ex of [139, 245]) {
    if (o.parpadeo || cara === 'dormido') {
      ctx.strokeStyle = INK; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(ex, 218, 15, Math.PI * 0.15, Math.PI * 0.85); ctx.stroke();
    } else if (cara === 'mareado') {
      ctx.strokeStyle = INK; ctx.lineWidth = 4.6;
      ctx.beginPath();
      for (let a = 0; a < Math.PI * 5; a += 0.35) {
        const r = 1.4 + a * 1.6, x = ex + Math.cos(a) * r, y = 222 + Math.sin(a) * r;
        a === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
      }
      ctx.stroke();
    } else {
      // iris con degradado radial (luz arriba, borde oscuro) y aro fino
      const gi = ctx.createRadialGradient(ex - 4, 214, 2, ex, 222, 17);
      gi.addColorStop(0, aclarar(o.iris || '#6e4525', 0.45));
      gi.addColorStop(0.6, o.iris || '#6e4525');
      gi.addColorStop(1, sombraColor(o.iris || '#6e4525', 0.7));
      ctx.fillStyle = gi;
      ctx.beginPath(); ctx.arc(ex, 222, 16.5, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(20,10,16,0.35)'; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(ex, 222, 15.6, 0, Math.PI * 2); ctx.stroke();
      ctx.fillStyle = '#1c1218';
      ctx.beginPath(); ctx.arc(ex, 223, 9.5, 0, Math.PI * 2); ctx.fill();
      // media luna inferior del iris: profundidad
      ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 2.2;
      ctx.beginPath(); ctx.arc(ex, 222, 12.8, Math.PI * 0.25, Math.PI * 0.75); ctx.stroke();
      ctx.fillStyle = '#ffffff';
      ctx.beginPath(); ctx.arc(ex - 5, 216, 4.8, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.85;
      ctx.beginPath(); ctx.arc(ex + 4.5, 228, 2.3, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 1;
      // línea del párpado inferior, muy suave
      ctx.strokeStyle = 'rgba(36,23,38,0.28)'; ctx.lineWidth = 2.4;
      ctx.beginPath(); ctx.arc(ex, 224, 16.8, Math.PI * 0.22, Math.PI * 0.78); ctx.stroke();
      if (cara === 'cansado') { // párpado caído
        ctx.fillStyle = o.piel; ctx.strokeStyle = INK; ctx.lineWidth = 4.5;
        ctx.beginPath(); ctx.ellipse(ex, 210, 17, 10, 0, Math.PI, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.moveTo(ex - 16.5, 212); ctx.lineTo(ex + 16.5, 212); ctx.stroke();
      } else { // pestaña: arco superior + pestañita exterior
        ctx.strokeStyle = INK; ctx.lineWidth = 5.2;
        ctx.beginPath(); ctx.ellipse(ex, 222, 16.5, 16.5, 0, Math.PI * 1.08, Math.PI * 1.62); ctx.stroke();
        ctx.lineWidth = 3.6;
        const lx = ex + (ex < CX ? -14 : 14);
        ctx.beginPath(); ctx.moveTo(lx, 210); ctx.lineTo(lx + (ex < CX ? -6 : 6), 203); ctx.stroke();
      }
    }
  }
  // SIN nariz (estilo Rule Story). Boca pequeña según expresión.
  ctx.strokeStyle = INK; ctx.fillStyle = INK; ctx.lineWidth = 5.5; ctx.lineCap = 'round';
  ctx.beginPath();
  if (cara === 'feliz') {
    ctx.fillStyle = '#7a2e22';
    ctx.moveTo(172, 264); ctx.quadraticCurveTo(192, 298, 212, 264);
    ctx.quadraticCurveTo(192, 278, 172, 264); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath(); ctx.moveTo(178, 265); ctx.quadraticCurveTo(192, 272, 206, 265);
    ctx.quadraticCurveTo(192, 269, 178, 265); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#e07a7a';
    ctx.beginPath(); ctx.ellipse(192, 286, 8, 3.4, 0, 0, Math.PI * 2); ctx.fill();
  } else if (cara === 'sorpresa') {
    ctx.fillStyle = '#7a2e22';
    ctx.beginPath(); ctx.ellipse(192, 276, 9, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
  } else if (cara === 'preocupada') {
    ctx.beginPath(); ctx.moveTo(176, 282); ctx.quadraticCurveTo(192, 269, 208, 282); ctx.stroke();
  } else if (cara === 'cansado' || cara === 'mareado') {
    ctx.beginPath(); ctx.moveTo(172, 274);
    ctx.quadraticCurveTo(179, 266, 186, 274); ctx.quadraticCurveTo(193, 282, 200, 274);
    ctx.quadraticCurveTo(205, 269, 212, 274); ctx.stroke();
  } else if (cara === 'dormido') {
    ctx.beginPath(); ctx.arc(192, 276, 5.5, 0, Math.PI * 2); ctx.stroke();
  } else {
    ctx.beginPath(); ctx.moveTo(178, 268); ctx.quadraticCurveTo(192, 280, 206, 268); ctx.stroke();
    // labio inferior apenas insinuado
    ctx.strokeStyle = 'rgba(196,84,84,0.55)'; ctx.lineWidth = 2.6;
    ctx.beginPath(); ctx.moveTo(184, 283); ctx.quadraticCurveTo(192, 287, 200, 283); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
  }
  // gafas redondas grandes
  if (o.gafas) {
    ctx.strokeStyle = o.gafas === true ? '#3a2e28' : o.gafas; ctx.lineWidth = 5.5;
    for (const ex of [139, 245]) { ctx.beginPath(); ctx.arc(ex, 222, 30, 0, Math.PI * 2); ctx.stroke(); }
    ctx.beginPath(); ctx.moveTo(169, 218); ctx.lineTo(215, 218); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(109, 216); ctx.lineTo(56, 206); ctx.moveTo(275, 216); ctx.lineTo(328, 206); ctx.stroke();
  }
}

function dibujarPelo(ctx, o) {
  const estilo = o.estiloPelo;
  ctx.fillStyle = o.pelo; ctx.strokeStyle = INK; ctx.lineWidth = 5.5;
  const HC = 198, HR = 146;
  const capullo = () => { // casquete con flequillo ondeado sobre la frente
    ctx.beginPath();
    ctx.moveTo(50, 216);
    ctx.bezierCurveTo(44, 96, 104, 48, 192, 48);
    ctx.bezierCurveTo(280, 48, 340, 96, 334, 216);
    ctx.quadraticCurveTo(322, 156, 306, 178);
    ctx.quadraticCurveTo(292, 138, 272, 164);
    ctx.quadraticCurveTo(254, 128, 232, 158);
    ctx.quadraticCurveTo(212, 124, 192, 152);
    ctx.quadraticCurveTo(172, 124, 152, 158);
    ctx.quadraticCurveTo(130, 128, 112, 164);
    ctx.quadraticCurveTo(92, 138, 78, 178);
    ctx.quadraticCurveTo(62, 156, 50, 216);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.20)'; ctx.lineWidth = 8;
    ctx.beginPath(); ctx.moveTo(120, 92); ctx.quadraticCurveTo(160, 66, 208, 66); ctx.stroke();
    // mechones del flequillo: líneas que siguen las ondas del borde
    ctx.strokeStyle = sombraColor(o.pelo, 0.7); ctx.lineWidth = 3.2; ctx.globalAlpha = 0.8;
    for (const m of [[112, 158, 128, 126, 150, 150], [160, 148, 178, 116, 196, 144], [214, 146, 234, 118, 250, 152], [262, 158, 282, 132, 296, 168]]) {
      ctx.beginPath(); ctx.moveTo(m[0], m[1]); ctx.quadraticCurveTo(m[2], m[3], m[4], m[5]); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(255,255,255,0.13)'; ctx.lineWidth = 4.5;
    ctx.beginPath(); ctx.moveTo(96, 122); ctx.quadraticCurveTo(120, 84, 168, 70); ctx.stroke();
    ctx.strokeStyle = INK;
  };
  if (estilo === 'calvo') {
    for (const tx of [54, 330]) {
      ctx.beginPath(); ctx.arc(tx, 208, 11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.strokeStyle = 'rgba(255,255,255,0.55)'; ctx.lineWidth = 6;
    ctx.beginPath(); ctx.arc(192, 96, 42, Math.PI * 1.15, Math.PI * 1.5); ctx.stroke();
    return;
  }
  if (estilo === 'gorroPanadero') {
    ctx.fillStyle = '#f7f1de';
    for (const [gx, gy, gr] of [[146, 74, 27], [192, 58, 32], [238, 74, 27]]) {
      ctx.beginPath(); ctx.arc(gx, gy, gr, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillRect(118, 82, 148, 30); ctx.strokeRect(118, 82, 148, 30);
    return;
  }
  if (estilo === 'sombreroAncho') {
    ctx.fillStyle = o.sombrero || '#39404d';
    ctx.beginPath(); ctx.ellipse(192, 100, 168, 20, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(140, 98); ctx.quadraticCurveTo(144, 26, 192, 26);
    ctx.quadraticCurveTo(240, 26, 244, 98); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.acento || '#8a2432'; ctx.fillRect(141, 76, 102, 17);
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.strokeRect(141, 76, 102, 17);
    return;
  }
  if (estilo === 'cofia') {
    ctx.fillStyle = '#f7f1de';
    ctx.beginPath();
    ctx.moveTo(48, 226); ctx.bezierCurveTo(38, 92, 100, 40, 192, 40);
    ctx.bezierCurveTo(284, 40, 346, 92, 336, 226);
    for (let i = 0; i < 7; i++) { const x = 322 - i * 41; ctx.quadraticCurveTo(x - 20, 244, x - 41, 226); }
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = o.pelo;
    ctx.beginPath();
    ctx.moveTo(140, 148); ctx.quadraticCurveTo(156, 128, 172, 144);
    ctx.quadraticCurveTo(186, 124, 200, 144); ctx.quadraticCurveTo(214, 128, 228, 148);
    ctx.quadraticCurveTo(192, 136, 140, 148); ctx.closePath(); ctx.fill();
    return;
  }
  if (estilo === 'nina') {
    capullo();
    for (const bx of [62, 322]) {
      ctx.fillStyle = o.pelo;
      ctx.beginPath(); ctx.arc(bx, 84, 25, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.fillStyle = '#ffd83d'; ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.moveTo(192, 44); ctx.lineTo(166, 30); ctx.lineTo(169, 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(192, 44); ctx.lineTo(218, 30); ctx.lineTo(215, 54); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e2483d'; ctx.beginPath(); ctx.arc(192, 44, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    return;
  }
  if (estilo === 'fedora') {
    const col = o.sombrero || '#4a3b2c';
    ctx.fillStyle = col;
    ctx.beginPath(); ctx.ellipse(192, 132, 128, 17, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4;
    ctx.beginPath(); ctx.ellipse(192, 132, 128, 17, 0, 0, Math.PI * 2); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(122, 132); ctx.quadraticCurveTo(120, 58, 158, 52);
    ctx.lineTo(176, 68); ctx.lineTo(208, 68); ctx.lineTo(226, 52);
    ctx.quadraticCurveTo(264, 58, 262, 132); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = 'rgba(20,16,12,0.55)';
    ctx.fillRect(123, 114, 138, 12);
    return;
  }
  if (estilo === 'marinero') {
    ctx.fillStyle = '#f2ede2';
    ctx.beginPath();
    ctx.moveTo(56, 138); ctx.quadraticCurveTo(60, 52, 192, 50);
    ctx.quadraticCurveTo(324, 52, 328, 138);
    ctx.quadraticCurveTo(192, 112, 56, 138); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#2c3e57';
    ctx.beginPath();
    ctx.moveTo(56, 138); ctx.quadraticCurveTo(192, 112, 328, 138);
    ctx.lineTo(328, 150); ctx.quadraticCurveTo(192, 124, 56, 150); ctx.closePath(); ctx.fill();
    return;
  }
  if (estilo === 'oficial') {
    const col = o.sombrero || '#33465e';
    ctx.fillStyle = col;
    ctx.beginPath();
    ctx.moveTo(58, 130); ctx.quadraticCurveTo(62, 54, 192, 52);
    ctx.quadraticCurveTo(322, 54, 326, 130); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#14181f';
    ctx.beginPath(); ctx.ellipse(192, 134, 108, 13, 0, 0, Math.PI); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 3; ctx.stroke();
    ctx.fillStyle = '#e8b64c';
    ctx.beginPath(); ctx.arc(192, 106, 9, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 2.5; ctx.stroke();
    return;
  }
  capullo();
  if (estilo === 'despeinado') {
    ctx.fillStyle = o.pelo;
    for (const [x, y, a] of [[128, 66, -0.5], [168, 52, -0.2], [212, 50, 0.2], [250, 62, 0.5], [102, 88, -0.8], [282, 84, 0.8]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0, -12, 8, 19, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
    }
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    for (const [x, y, a] of [[128, 66, -0.5], [212, 50, 0.2], [250, 62, 0.5]]) {
      ctx.save(); ctx.translate(x, y); ctx.rotate(a);
      ctx.beginPath(); ctx.ellipse(0, -12, 8, 19, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
    }
  }
  if (estilo === 'coleta') {
    ctx.fillStyle = o.pelo;
    ctx.beginPath();
    ctx.moveTo(322, 130);
    ctx.bezierCurveTo(346, 190, 342, 268, 328, 322);
    ctx.bezierCurveTo(322, 340, 308, 340, 306, 322);
    ctx.bezierCurveTo(312, 268, 310, 190, 322, 130);
    ctx.closePath(); ctx.fill();
    ctx.strokeStyle = INK; ctx.lineWidth = 4; ctx.stroke();
    ctx.fillStyle = '#c33d4e';
    ctx.beginPath(); ctx.ellipse(323, 140, 11, 7, 0.4, 0, Math.PI * 2); ctx.fill();
  }
  if (estilo === 'capucha') {
    ctx.strokeStyle = o.capucha || '#5d7a4a'; ctx.lineWidth = 17;
    ctx.beginPath(); ctx.arc(192, HC, HR + 6, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
    ctx.strokeStyle = INK; ctx.lineWidth = 3;
    ctx.beginPath(); ctx.arc(192, HC, HR + 15, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
    ctx.beginPath(); ctx.arc(192, HC, HR - 3, Math.PI * 1.04, Math.PI * 1.96); ctx.stroke();
  }
  if (estilo === 'mono') {
    ctx.beginPath(); ctx.arc(258, 52, 24, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(36,23,38,0.35)'; ctx.lineWidth = 3.4;
    ctx.beginPath(); ctx.arc(258, 52, 14, 0.4, 2.4); ctx.stroke();
    ctx.beginPath(); ctx.arc(258, 52, 8, 2.8, 5.2); ctx.stroke();
    if (o.lazoPelo) {
      ctx.fillStyle = o.acento; ctx.strokeStyle = INK; ctx.lineWidth = 3.6;
      ctx.beginPath(); ctx.moveTo(258, 32); ctx.lineTo(240, 20); ctx.lineTo(243, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(258, 32); ctx.lineTo(276, 20); ctx.lineTo(273, 38); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (estilo === 'trenzas') {
    for (const lado of [-1, 1]) {
      const x0 = 192 + lado * 132;
      for (let i = 0; i < 7; i++) {
        ctx.fillStyle = i % 2 ? o.pelo : sombraColor(o.pelo, 0.82);
        ctx.beginPath(); ctx.ellipse(x0 + Math.sin(i * 1.2) * lado * 3, 196 + i * 38, 17, 22, lado * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = o.acento;
      ctx.fillRect(x0 - 12, 448, 24, 11);
      ctx.beginPath(); ctx.moveTo(x0, 459); ctx.lineTo(x0 - 10, 478); ctx.lineTo(x0 + 1, 463); ctx.lineTo(x0 + 10, 478); ctx.closePath(); ctx.fill(); ctx.stroke();
    }
  } else if (estilo === 'largo') {
    ctx.strokeStyle = 'rgba(255,255,255,0.18)'; ctx.lineWidth = 7;
    ctx.beginPath(); ctx.moveTo(118, 96); ctx.quadraticCurveTo(150, 70, 196, 68); ctx.stroke();
    // mechones laterales que caen junto a la cara
    ctx.strokeStyle = sombraColor(o.pelo, 0.7); ctx.lineWidth = 3.2; ctx.globalAlpha = 0.8;
    ctx.beginPath(); ctx.moveTo(90, 196); ctx.quadraticCurveTo(82, 300, 94, 414); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(294, 196); ctx.quadraticCurveTo(302, 300, 290, 414); ctx.stroke();
    ctx.globalAlpha = 1;
  } else if (estilo === 'gorra') {
    ctx.fillStyle = o.gorra || '#b5502f';
    ctx.beginPath();
    ctx.moveTo(84, 128); ctx.quadraticCurveTo(88, 52, 192, 50);
    ctx.quadraticCurveTo(296, 52, 300, 128);
    ctx.quadraticCurveTo(192, 100, 84, 128); ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(192, 130, 118, 15, 0, 0, Math.PI); ctx.fill(); ctx.stroke();
  }
}

// ============ POSES ============
function poseBaile(idx) {
  switch (idx) {
    case 0: return { pieI: [150, 610], pieD: [222, SUELO], bob: 6, incl: 3, brazos: 'baileB' };
    case 1: return { pieI: [162, SUELO], pieD: [234, 608], bob: 6, incl: -3, brazos: 'baileB' };
    case 2: return { pieI: [166, 638], pieD: [218, 638], bob: 14, incl: 0, brazos: 'baileA' };
    case 3: return { pieI: [176, SUELO], pieD: [208, 638], bob: 4, incl: 8, brazos: 'giro', faldaVuelo: true };
    case 4: return { pieI: [172, 598], pieD: [212, 598], bob: 18, incl: 0, brazos: 'baileA' };
    case 5: return { pieI: [156, 618], pieD: [228, SUELO], bob: 8, incl: 2, brazos: 'palmas', parpadeo: 1 };
    case 6: return { pieI: [146, SUELO], pieD: [238, SUELO], bob: 3, incl: -6, brazos: 'cintura' };
    default: return { pieI: [160, 614], pieD: [224, SUELO], bob: 10, incl: 4, brazos: 'baileA' };
  }
}
function poseCaminar(fase) {
  return {
    pieI: [164, SUELO - Math.max(0, Math.sin(fase)) * 30],
    pieD: [220, SUELO - Math.max(0, -Math.sin(fase)) * 30],
    bob: Math.abs(Math.sin(fase)) * 8, incl: 2,
  };
}

// ============ VESTUARIO / REPARTO ============
const VARIANTES = [
  { piel: '#f6c89f', iris: '#6e4525', pelo: '#3a2a20', estiloPelo: 'mono',    ropa: '#e2483d', acento: '#f6ead2', vestido: true },
  { piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'gorra',   ropa: '#3d7bd9', acento: '#f2a03d', vestido: false, chaleco: '#2c4a73', camisa: '#f7f1de' },
  { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'trenzas', ropa: '#3f9e4d', acento: '#ffd83d', vestido: true },
  { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'calvo',   ropa: '#f2a03d', acento: '#b5502f', vestido: false },
  { piel: '#e8a878', iris: '#6e4525', pelo: '#6e4525', estiloPelo: 'largo',   ropa: '#9b59d0', acento: '#f6ead2', vestido: true },
  { piel: '#f6c89f', iris: '#2e5a8a', pelo: '#b0b0b0', estiloPelo: 'cofia',   ropa: '#2aa198', acento: '#e2483d', vestido: true },
  { piel: '#d99a63', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'corto',   ropa: '#c9452f', acento: '#f6ead2', vestido: false, chaleco: '#7a2e22', camisa: '#f7f1de' },
  { piel: '#f6c89f', iris: '#6e4525', pelo: '#8a5a2a', estiloPelo: 'cofia',   ropa: '#e86a9a', acento: '#fff3f8', vestido: true },
  { piel: '#f6c89f', iris: '#6e4525', pelo: '#6e4525', estiloPelo: 'nina',    ropa: '#e86a9a', acento: '#ffd83d', vestido: true },
];
const FRAU_CFG = { piel: '#f6c89f', iris: '#6e4525', pelo: '#4a2c1a', estiloPelo: 'mono', lazoPelo: true, ropa: '#d63a2f', acento: '#f6ead2', vestido: true, delantal: '#fdf6df' };
const PANADERO_CFG = { piel: '#c97e4e', iris: '#3a2a20', pelo: '#20202a', estiloPelo: 'gorroPanadero', ropa: '#efe9dc', acento: '#b5502f', vestido: false, delantal: '#f7f1de', prop: 'bandeja', brazos: 'bandeja', cara: 'sorpresa' };
const MEDICO1_CFG = { piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'sombreroAncho', sombrero: '#39404d', ropa: '#39404d', acento: '#8a2432', camisa: '#f2efe8', vestido: false, prop: 'maletin', brazos: 'maletin', cara: 'normal' };
const MEDICO2_CFG = { piel: '#f6c89f', iris: '#6e4525', pelo: '#b0b0b0', estiloPelo: 'calvo', ropa: '#5a4632', acento: '#e8b64c', camisa: '#f7f1de', chaleco: '#3a2e20', vestido: false, colgante: true, brazos: 'senala', cara: 'preocupada' };
const MUSICO_CFG = {
  violin: { piel: '#f6c89f', iris: '#3f7a3a', pelo: '#c96a2c', estiloPelo: 'trenzas', ropa: '#7a4fa3', acento: '#ffd83d', vestido: true, prop: 'violin', brazos: 'violin', cara: 'feliz' },
  tambor: { piel: '#d99a63', iris: '#3a2a20', pelo: '#14100e', estiloPelo: 'corto', ropa: '#2aa198', acento: '#f6ead2', camisa: '#f7f1de', chaleco: '#1f6f68', vestido: false, prop: 'tambor', brazos: 'tambor', cara: 'feliz' },
  flauta: { piel: '#e8a878', iris: '#2e5a8a', pelo: '#20202a', estiloPelo: 'gorra', ropa: '#3d7bd9', acento: '#f2a03d', vestido: false, prop: 'flauta', brazos: 'flauta', cara: 'feliz' },
};

// Texturas prerenderizadas: variante × modo × fase
const TEX = {};
function texDe(vi, modo, faseIdx) {
  const clave = vi + '|' + modo + '|' + faseIdx;
  if (TEX[clave]) return TEX[clave];
  const c = lienzo(CW, CH), ctx = c.getContext('2d');
  const v = VARIANTES[vi];
  let extra = {};
  if (modo === 'baile') { const f = faseIdx * Math.PI / 4; extra = { cara: 'feliz', fase: f, ...poseBaile(faseIdx) }; }
  else if (modo === 'caminar') { const f = faseIdx * Math.PI / 2; extra = { brazos: 'caminar', cara: faseIdx === 3 ? 'normal' : 'normal', parpadeo: faseIdx === 3 ? 1 : 0, fase: f, ...poseCaminar(f) }; }
  else if (modo === 'quieto') extra = { brazos: 'abajo', cara: 'normal' };
  else if (modo === 'cansado') extra = { brazos: 'abajo', cara: 'cansado', incl: 3 };
  else if (modo === 'mareado') extra = { brazos: 'encogido', cara: 'mareado' };
  else if (modo === 'duerme') extra = { brazos: 'abajo', cara: 'dormido', parpadeo: 1, incl: 5 };
  else if (modo === 'asustado') extra = { brazos: 'encogido', cara: 'sorpresa', incl: -2 };
  drawChar(ctx, { ...v, ...extra });
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  TEX[clave] = t; return t;
}
function texUnica(drawFn, w = CW, h = CH, escala = 1) {
  const c = lienzo(w * escala, h * escala), ctx = c.getContext('2d');
  if (escala !== 1) ctx.scale(escala, escala);
  drawFn(ctx);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function texColapsado(vi) {
  return texUnica((ctx) => {
    ctx.translate(336, 150); ctx.rotate(Math.PI / 2 - 0.05); ctx.translate(-192, -336);
    drawChar(ctx, { ...VARIANTES[vi], brazos: 'abajo', cara: 'mareado' });
  }, 672, 380, 1.5);
}
function texCfg(cfg, fase) {
  return texUnica((x) => drawChar(x, { ...cfg, fase: fase || 0 }), CW, CH, 1.5);
}

// ---- Animación de personajes (orden del usuario 2026-12-08: nada de personajes estáticos) ----
// texAnim(cfg) genera 4 fases de UNA expresión: la fase mueve los brazos (pose
// 'gesto' si la escena no define pose; las poses con fase baileA/baileB/palmas/
// caminar/tambor se animan solas; las poses con prop — bandeja, maletín, flauta,
// violín, lupa, cámara, papel… — se conservan por contexto), la inclinación y el
// bob mueven cabeza/cuerpo y una fase parpadea. animarChar cicla las fases en
// posar() y añade balanceo y giro suave del plano: el personaje se mueve siempre.
const FASES_ANIM = [0, Math.PI / 2, Math.PI, 3 * Math.PI / 2];
const POSES_CON_FASE = ['baileA', 'baileB', 'palmas', 'caminar', 'tambor', 'gesto'];
function texAnim(cfg) {
  return FASES_ANIM.map((f, i) => {
    const o = { ...cfg, incl: (cfg.incl || 0) + [0, 2.5, 0, -2.5][i], bob: (cfg.bob || 0) + [0, 2, 4, 2][i], parpadeo: i === 2 ? 1 : (cfg.parpadeo || 0) };
    if (!cfg.brazos) o.brazos = 'gesto';
    return texCfg(o, f);
  });
}
function animarChar(pers, texs, t, b, yBase) {
  const fases = texs[b];
  const f = Math.floor(t * 2.4) % fases.length;
  if (pers.material.map !== fases[f]) pers.material.map = fases[f];
  pers.position.y = yBase + Math.sin(t * 2.4) * 0.05;
  pers.rotation.z = Math.sin(t * 1.3) * 0.035;
  pers.rotation.y = Math.sin(t * 0.8) * 0.10;
}
