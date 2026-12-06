#!/usr/bin/env python3
"""Render completo de UN video en un runner (sin slots ni locks: un job = un
video). Flujo idéntico al de la línea local (driver_ronda2.py):
preparar audio (TTS+mezcla v2) → control de duración (≥60 s) → montar html →
render de fotogramas (Chrome headless por CDP) → montaje MP4 → verificación.

Uso: render_uno.py <id>     (el id es el nombre del archivo en canales/)
El MP4 final queda en salida/<archivo> y la verificación se imprime en JSON.
"""
import json
import os
import subprocess
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
DUR_MIN = 60.3


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def main():
    vid = sys.argv[1]
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))

    # 1) audio (TTS + tiempos + mezcla v2)
    if not os.path.exists(f"{BASE}/audio/{vid}/mezcla_v2.wav"):
        r = run([sys.executable, f"{BASE}/preparar_canal.py", vid])
        print(r.stdout[-1500:], r.stderr[-500:], flush=True)
        if r.returncode != 0:
            print("ERROR preparar audio"); sys.exit(1)
    tj = json.load(open(f"{BASE}/audio/{vid}/tiempos.json"))
    dur = tj["dur"]
    if dur < DUR_MIN:
        print(f"ERROR: audio corto dur={dur} < {DUR_MIN}: alarga el guion")
        sys.exit(1)

    # 2) montar html
    r = run([sys.executable, f"{BASE}/montar.py", vid])
    print(r.stdout.strip(), r.stderr[-300:], flush=True)
    if r.returncode != 0:
        print("ERROR montar html"); sys.exit(1)

    # 3) render de fotogramas (reanuda desde los ya existentes si los hay)
    fdir = f"{BASE}/frames/{vid}"
    n_ex = 0
    if os.path.isdir(fdir):
        n_ex = len([f for f in os.listdir(fdir) if f.startswith("f_")])
    inicio = max(0, n_ex - 1) if n_ex else 0
    r = run(["node", f"{BASE}/grabar_gha.js", "frames", f"html/{vid}.html",
             f"frames/{vid}", str(dur), "1080", str(inicio)])
    print(r.stdout[-800:], r.stderr[-500:], flush=True)
    if r.returncode != 0:
        print("ERROR render de fotogramas"); sys.exit(1)

    # 4) montaje MP4 (subtítulos quemados, estándar de la línea)
    os.makedirs(f"{BASE}/salida", exist_ok=True)
    out = f"{BASE}/salida/{cfg['archivo']}"
    r = run(["ffmpeg", "-y", "-v", "error", "-framerate", "30",
             "-i", f"{BASE}/frames/{vid}/f_%04d.jpg",
             "-i", f"{BASE}/audio/{vid}/mezcla_v2.wav",
             "-vf", f"subtitles={BASE}/subtitulos_{vid}.ass",
             "-c:v", "libx264", "-preset", "medium", "-crf", "17",
             "-pix_fmt", "yuv420p", "-r", "30",
             "-c:a", "aac", "-b:a", "160k", "-ar", "48000",
             "-t", str(dur), out])
    if r.returncode != 0:
        print("MONTAJE ERROR:", r.stderr[-600:]); sys.exit(1)

    # 5) verificación
    r = run([sys.executable, f"{BASE}/verificar.py", vid])
    print("VERIF:", r.stdout.strip(), r.stderr[-300:], flush=True)
    sys.exit(r.returncode)


if __name__ == "__main__":
    main()
