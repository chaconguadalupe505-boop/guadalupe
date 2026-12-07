// ============ UTILIDADES DE ANIMACIÓN ============
function rr(ctx, x, y, w, h, r) { // rectángulo redondeado (solo traza la ruta; el llamador rellena/tracea)
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y); ctx.arcTo(x + w, y, x + w, y + r, r);
  ctx.lineTo(x + w, y + h - r); ctx.arcTo(x + w, y + h, x + w - r, y + h, r);
  ctx.lineTo(x + r, y + h); ctx.arcTo(x, y + h, x, y + h - r, r);
  ctx.lineTo(x, y + r); ctx.arcTo(x, y, x + r, y, r);
  ctx.closePath();
}
const clamp01 = (v) => Math.max(0, Math.min(1, v));
const suave = (v) => { v = clamp01(v); return v * v * v * (v * (v * 6 - 15) + 10); };
const lerp = (a, b, k) => a + (b - a) * k;
// RNG determinista (mulberry32): la misma semilla da la misma variación en cada
// render — las escenas y core_fondo lo usan para poblar fondos sin aleatoriedad
// entre fotogramas (nada de parpadeos raros por azar distinto en cada frame).
function rngSemilla(semilla) {
  let a = (semilla >>> 0) || 1;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const entre = (rng, a, b) => a + rng() * (b - a);
const elegir = (rng, arr) => arr[Math.floor(rng() * arr.length) % arr.length];
function faseBaile(t, desfase) { return Math.floor((t / BEAT) * 3 + desfase) % 8; }
function faseCaminar(t, desfase) { return Math.floor((t / BEAT) * 3 + desfase) % 4; }

