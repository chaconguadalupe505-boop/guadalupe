#!/usr/bin/env python3
"""Diseño de sonido por código (nuevo estándar 2026-12-10): efectos
sincronizados con la acción, sintetizados con numpy, sin librerías externas.
Genera una pista SFX mono 48 kHz alineada con los beats de tiempos.json:
impacto del frenazo, whoosh en transiciones, pops en números, ambiente de
viento/agua por sección, riser + silencio dramático + golpe en la revelación.
La mezcla (voz encima, SFX debajo) la hace mezcla_canal.py.
"""
import wave

import numpy as np

SR = 48000
RNG = np.random.default_rng(20261210)


def _ruido(n):
    return RNG.uniform(-1, 1, n)


def _suavizar(x, k):
    """Pasa-bajos barato por media móvil (k impar)."""
    if k <= 1:
        return x
    ker = np.ones(k) / k
    return np.convolve(x, ker, mode="same")


def _env(n, ataque=0.01, caida=3.0):
    t = np.arange(n) / SR
    return (1 - np.exp(-t / max(ataque, 1e-4))) * np.exp(-t * caida)


def impacto(dur=0.9, amp=0.55, f0=130.0, f1=34.0):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = f0 * (f1 / f0) ** (t / dur)
    fase = 2 * np.pi * np.cumsum(f) / SR
    cuerpo = np.sin(fase) * np.exp(-t * 4.5)
    golpe = _suavizar(_ruido(n), 25) * np.exp(-t * 22)
    return amp * (cuerpo + 0.7 * golpe)


def whoosh(dur=0.45, amp=0.16, sube=True):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = _ruido(n)
    # barrido de brillo: mezcla ruido crudo (agudo) y suavizado (grave)
    k = np.linspace(0, 1, n) if sube else np.linspace(1, 0, n)
    y = x * k + _suavizar(x, 31) * (1 - k) * 2.2
    env = np.sin(np.pi * t / dur) ** 1.6
    return amp * y * env


def pop(amp=0.22, f=880.0):
    dur = 0.16
    n = int(dur * SR)
    t = np.arange(n) / SR
    fr = f * (1.6 - 0.6 * t / dur)
    fase = 2 * np.pi * np.cumsum(fr) / SR
    return amp * np.sin(fase) * _env(n, 0.004, 26)


def riser(dur=1.2, amp=0.20):
    n = int(dur * SR)
    t = np.arange(n) / SR
    f = 180 * (950 / 180) ** (t / dur)
    fase = 2 * np.pi * np.cumsum(f) / SR
    tono = np.sin(fase) + 0.4 * np.sin(2 * fase)
    aire = _suavizar(_ruido(n), 9) * 0.5
    env = (t / dur) ** 2.2
    return amp * (tono * 0.6 + aire) * env


def ambiente(dur, tipo="viento", amp=0.055):
    n = int(dur * SR)
    t = np.arange(n) / SR
    x = _ruido(n)
    if tipo == "viento":
        y = _suavizar(x, 61) * 3.2 + _suavizar(x, 9) * 0.5
        mod = 0.55 + 0.45 * np.sin(2 * np.pi * 0.23 * t + 1.7 * np.sin(2 * np.pi * 0.07 * t))
    else:  # agua: grave con oleaje lento
        y = _suavizar(x, 121) * 4.0 + _suavizar(x, 21) * 0.8
        mod = 0.5 + 0.5 * np.sin(2 * np.pi * 0.16 * t) ** 2
    fade = np.minimum(1, np.minimum(t / 0.4, (dur - t) / 0.4))
    return amp * y * mod * fade


def generar(ruta, starts, durs, dur, silencio_antes=5):
    """Escribe la pista SFX completa alineada con los beats."""
    n = int(dur * SR) + SR // 2
    pista = np.zeros(n)

    def poner(sig, t0):
        i0 = int(max(0.0, t0) * SR)
        fin = min(n, i0 + len(sig))
        if fin > i0:
            pista[i0:fin] += sig[:fin - i0]

    # impacto del frenazo al abrir (gancho) + whoosh de título
    poner(impacto(1.0, 0.6), starts[0] + 0.02)
    poner(whoosh(0.5, 0.14), starts[0] + 0.05)
    poner(pop(0.20, 660), starts[0] + durs[0] * 0.42)   # «1.670»
    # transiciones entre secciones: whoosh en cada corte de beat
    for i in range(1, 8):
        if i != silencio_antes:
            poner(whoosh(0.42, 0.13, sube=(i % 2 == 0)), starts[i] - 0.18)
    # pops en números/datos
    poner(pop(0.18, 740), starts[1] + durs[1] * 0.55)
    poner(pop(0.20, 820), starts[4] + durs[4] * 0.38)   # «seis meses»
    poner(pop(0.20, 820), starts[4] + durs[4] * 0.62)
    poner(pop(0.22, 980), starts[7] + durs[7] * 0.30)   # «1.670» cierre
    poner(pop(0.24, 1100), starts[7] + durs[7] * 0.86)  # gancho loop
    # ambientes por sección: viento (beats 3) y agua (beat 4), viento suave b2
    poner(ambiente(durs[1] + 0.4, "viento", 0.035), starts[1])
    poner(ambiente(durs[2] + 0.4, "viento", 0.065), starts[2])
    poner(ambiente(durs[3] + 0.4, "agua", 0.06), starts[3])
    poner(ambiente(durs[6] + 0.4, "viento", 0.03), starts[6])
    # riser → silencio dramático (el hueco de tiempos.py) → golpe revelación
    poner(riser(1.25, 0.20), starts[silencio_antes] - 1.55)
    poner(impacto(1.1, 0.62, 150, 30), starts[silencio_antes] + 0.03)
    poner(whoosh(0.6, 0.15), starts[silencio_antes] + 0.05)
    # rumble grave bajo la sección del daño (beat 7)
    poner(impacto(1.4, 0.30, 70, 28), starts[6] + 0.1)

    pico = np.max(np.abs(pista)) or 1.0
    pista = pista * (0.72 / pico)
    datos = (np.clip(pista, -1, 1) * 32767).astype("<i2")
    with wave.open(ruta, "wb") as w:
        w.setnchannels(1)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(datos.tobytes())
    return ruta
