#!/usr/bin/env python3
"""QA VISUAL de detalle — endurecimiento pedido por el usuario (2026-12-06):
«que no se vea feo nunca». Extrae UN fotograma por plano (los 8 beats) del MP4
y mide el detalle del fondo con criterios objetivos:

  - colores:    colores distintos (cuantizados) en el fotograma.
  - std_lum:    desviación típica de luminancia (un plano plano ≈ 0).
  - bordes:     fracción de píxeles con gradiente fuerte en todo el fotograma.
  - textura:    fracción de bloques de 24×24 con variación interna real
                (std ≥ 5): un fondo de degradado vacío puntúa muy bajo.
  - uni_cielo:  fracción de bloques casi planos (std < 3,5) en el tercio
                superior (el cielo: degradado vacío ≈ 1,0).
  - uni_suelo:  lo mismo en los dos tercios inferiores (suelo y escenario:
                un color liso sin props ni textura puntúa 0,65–0,71).
  - vacio:      media de uni_cielo y uni_suelo — el índice del plano pobre.

Veredicto por plano: REHACER si vacio ≥ 0,80 (calibrado: el motor anterior
sacaba 5 de 8 planos ahí; el motor con core_fondo, 0 de 8), o suelo casi
liso con textura mínima, o el plano es casi de un solo color. SOSPECHOSO
no bloquea: marca el plano para mirarlo a ojo. El informe queda en
<salida>/qa_visual.json junto a los 8 fotogramas y una hoja de contacto
(si hay PIL). Exit 1 si algún plano es REHACER.

Uso:
  verificar_visual.py <video.mp4> [--tiempos audio/<id>/tiempos.json]
                                  [--salida DIR] [--ancho 540]

Sin --tiempos, divide la duración en 8 tramos iguales. Umbrales calibrados
contra la salida real de ambos motores (ver el comentario de «vacio»).
"""
import argparse
import json
import os
import subprocess
import sys

import numpy as np

UMB_VACIO = 0.80      # índice de vacío (cielo+suelo uniformes) que bloquea
UMB_VACIO_AVISO = 0.70  # a partir de aquí el plano se mira a ojo
UMB_SUELO = 0.70      # suelo casi liso…
UMB_TEXTURA_MIN = 0.21  # …con textura total mínima = REHACER
UMB_TEXTURA_AVISO = 0.30
UMB_COLORES = 120     # suelo de colores: por debajo es casi un solo color
UMB_STD = 16.0        # std de luminancia mínima global


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, **kw)


def duracion(mp4):
    r = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
             "-of", "json", mp4])
    return float(json.loads(r.stdout)["format"]["duration"])


def extraer(mp4, t, destino, ancho):
    alto = round(ancho * 16 / 9)
    r = run(["ffmpeg", "-y", "-v", "error", "-ss", str(t), "-i", mp4,
             "-frames:v", "1", "-vf", f"scale={ancho}:{alto}", destino])
    return r.returncode == 0 and os.path.exists(destino)


def leer_rgb(path):
    r = run(["ffprobe", "-v", "error", "-select_streams", "v:0",
             "-show_entries", "stream=width,height", "-of", "csv=p=0", path])
    w, h = [int(v) for v in r.stdout.decode().strip().split(",")]
    r = run(["ffmpeg", "-v", "error", "-i", path, "-f", "rawvideo",
             "-pix_fmt", "rgb24", "-"])
    arr = np.frombuffer(r.stdout, dtype=np.uint8)
    return arr.reshape(h, w, 3).astype(np.float32)


def _bloques(lum, bs=24):
    h, w = lum.shape
    ny, nx = h // bs, w // bs
    return lum[:ny * bs, :nx * bs].reshape(ny, bs, nx, bs).std(axis=(1, 3))


def analizar(rgb):
    h, w, _ = rgb.shape
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722], dtype=np.float32)
    q = (rgb[::2, ::2] // 16).astype(np.int32)
    codigo = q[..., 0] * 256 + q[..., 1] * 16 + q[..., 2]
    colores = int(len(np.unique(codigo)))
    std = float(lum.std())
    grad = np.zeros_like(lum)
    grad[:, 1:] += np.abs(np.diff(lum, axis=1))
    grad[1:, :] += np.abs(np.diff(lum, axis=0))
    bordes = float((grad > 16).mean())
    stds = _bloques(lum)
    textura = float((stds >= 5).mean())
    corte = int(h * 0.35)
    uni_cielo = float((_bloques(lum[:corte]) < 3.5).mean())
    uni_suelo = float((_bloques(lum[corte:]) < 3.5).mean())
    vacio = (uni_cielo + uni_suelo) / 2
    return {"colores": colores, "std_lum": round(std, 2),
            "bordes": round(bordes, 4), "textura": round(textura, 3),
            "uni_cielo": round(uni_cielo, 3), "uni_suelo": round(uni_suelo, 3),
            "vacio": round(vacio, 3)}


def veredicto(m):
    if m["vacio"] >= UMB_VACIO \
            or (m["uni_suelo"] >= UMB_SUELO and m["textura"] <= UMB_TEXTURA_MIN) \
            or m["colores"] < UMB_COLORES or m["std_lum"] < UMB_STD:
        return "REHACER"
    if m["vacio"] >= UMB_VACIO_AVISO or m["textura"] < UMB_TEXTURA_AVISO:
        return "SOSPECHOSO"
    return "OK"


def tiempos_muestreo(mp4, tiempos_json, stills=False):
    dur = duracion(mp4)
    if stills:
        # Modo stills: el MP4 es 8 fotogramas de 1 s (uno por beat, en
        # orden cronológico tras el arreglo de stills_r2.py) + relleno.
        # OJO: ffmpeg -ss t -frames:v 1 devuelve el PRIMER fotograma
        # con pts >= t, no el que cubre t: muestrear en 0.5+i salta un
        # fotograma (el beat 1 nunca se medía y el beat 8 salía dos
        # veces). Muestrear en segundos ENTEROS 0..7: pts i = beat i+1.
        # La tarjeta final se trata aparte en modo stills.
        return [float(i) for i in range(8)], dur
    if tiempos_json and os.path.exists(tiempos_json):
        tj = json.load(open(tiempos_json))
        starts, durs = tj["starts"], tj["durs"]
        return [starts[i] + durs[i] / 2 for i in range(len(starts))], dur
    paso = dur / 8
    return [min(paso * (i + 0.5), max(0.05, dur - 0.05)) for i in range(8)], dur


def hoja_contacto(frames, destino):
    try:
        from PIL import Image
    except ImportError:
        return False
    ims = [Image.open(f) for f in frames]
    w, h = ims[0].size
    hoja = Image.new("RGB", (w * 4 // 2, h * 2 // 2), "black")
    for i, im in enumerate(ims[:8]):
        im2 = im.resize((w // 2, h // 2))
        hoja.paste(im2, ((i % 4) * w // 2, (i // 4) * h // 2))
    hoja.save(destino)
    return True


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("mp4")
    ap.add_argument("--tiempos", default=None)
    ap.add_argument("--salida", default=None)
    ap.add_argument("--ancho", type=int, default=540)
    ap.add_argument("--stills", action="store_true",
                    help="MP4 de stills (8 fotogramas de 1 s): muestrea "
                         "en 0, 1, ..., 7 s (un still por beat)")
    a = ap.parse_args()

    nombre = os.path.splitext(os.path.basename(a.mp4))[0]
    salida = a.salida or os.path.join(os.path.dirname(os.path.abspath(a.mp4)),
                                     f"qa_visual_{nombre}")
    os.makedirs(salida, exist_ok=True)
    ts, dur = tiempos_muestreo(a.mp4, a.tiempos, stills=a.stills)

    planos, frames = [], []
    for i, t in enumerate(ts):
        fp = os.path.join(salida, f"plano_{i + 1}.png")
        if not extraer(a.mp4, t, fp, a.ancho):
            planos.append({"plano": i + 1, "t": round(t, 2),
                           "veredicto": "REHACER", "error": "sin fotograma"})
            continue
        frames.append(fp)
        m = analizar(leer_rgb(fp))
        m.update({"plano": i + 1, "t": round(t, 2), "veredicto": veredicto(m)})
        planos.append(m)
        print(f"plano {i + 1} t={t:5.2f}s colores={m['colores']:5d} "
              f"std={m['std_lum']:6.2f} bordes={m['bordes']:.4f} "
              f"textura={m['textura']:.3f} vacio={m['vacio']:.3f} "
              f"(cielo={m['uni_cielo']:.2f} suelo={m['uni_suelo']:.2f}) "
              f"-> {m['veredicto']}", flush=True)

    rehacer = [p["plano"] for p in planos if p["veredicto"] == "REHACER"]
    informe = {"archivo": os.path.basename(a.mp4), "dur": round(dur, 2),
               "planos": planos, "rehacer": rehacer, "ok": not rehacer,
               "umbrales": {"vacio": UMB_VACIO, "vacio_aviso": UMB_VACIO_AVISO,
                            "suelo": UMB_SUELO, "textura_min": UMB_TEXTURA_MIN,
                            "colores": UMB_COLORES, "std_lum": UMB_STD}}
    json.dump(informe, open(os.path.join(salida, "qa_visual.json"), "w"),
              indent=1, ensure_ascii=False)
    if frames:
        hoja_contacto(frames, os.path.join(salida, "contacto.png"))
    print("QA VISUAL:", "OK" if not rehacer else f"REHACER planos {rehacer}",
          "->", salida)
    sys.exit(0 if not rehacer else 1)


if __name__ == "__main__":
    main()
