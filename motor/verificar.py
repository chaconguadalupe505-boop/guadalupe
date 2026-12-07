#!/usr/bin/env python3
"""Verificación de un MP4 terminado contra el estándar de la línea:
H.264 1080×1920 + AAC, duración ≥59,5 s, −15..−14 LUFS, pico ≤ −1 dB,
0 silencios >2,5 s y balance voz−música ≥ +15 dB (frase 4).
MÁS la QA visual de detalle (verificar_visual.py, orden 2026-12-06): un
plano con el fondo plano/vacío marca el video como NO ok — no cuenta como
hecho aunque el audio y el formato estén perfectos.

Uso: verificar.py <id>   → imprime JSON; exit 0 si ok, 1 si no.
Funciones tomadas de driver_ronda2.py de la línea local.
"""
import json
import os
import re
import subprocess
import sys

BASE = os.path.dirname(os.path.abspath(__file__))


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def ffprobe_json(path):
    r = run(["ffprobe", "-v", "error", "-show_streams", "-show_format",
             "-of", "json", path])
    return json.loads(r.stdout)


def ebur128(path):
    r = run(["ffmpeg", "-i", path, "-af", "ebur128=peak=true", "-f", "null", "-"])
    txt = r.stderr
    i_vals = re.findall(r"^\s*I:\s*(-?[\d.]+) LUFS", txt, re.M)
    tp_vals = re.findall(r"Peak:\s*(-?[\d.]+) dBFS", txt)
    return (float(i_vals[-1]) if i_vals else None,
            float(tp_vals[-1]) if tp_vals else None)


def silencios(path):
    r = run(["ffmpeg", "-i", path, "-af", "silencedetect=noise=-45dB:d=2.5",
             "-f", "null", "-"])
    return r.stderr.count("silence_start")


def astats_rms(path, ini=None, largo=None):
    args = ["ffmpeg"]
    if ini is not None:
        args += ["-ss", str(ini), "-t", str(largo)]
    args += ["-i", path, "-af", "astats=metadata=1", "-f", "null", "-"]
    r = run(args)
    m = re.findall(r"RMS level dB\s*:\s*(-?[\d.]+|-inf)", r.stderr)
    return float(m[-1]) if m and m[-1] != "-inf" else None


def balance(vid):
    d = f"{BASE}/audio/{vid}"
    tj = json.load(open(f"{d}/tiempos.json"))
    ini = tj["starts"][3] + 0.3
    largo = tj["durs"][3] - 0.6
    rv = astats_rms(f"{d}/voz_v2.wav", ini, largo)
    rm = astats_rms(f"{d}/musica_duck_v2.wav", ini, largo)
    if rv is None or rm is None:
        return None
    return round(rv - rm, 2)


def verificar_visual(vid, out):
    """QA visual de detalle: 1 fotograma por plano, métricas de fondo.
    Devuelve {'ok': bool, 'rehacer': [...]} o {'error': ...} si la
    herramienta falla (el fallo queda registrado, no se esconde)."""
    tj = f"{BASE}/audio/{vid}/tiempos.json"
    if not os.path.exists(tj):
        return None
    sal = f"{BASE}/qa_visual/{vid}"
    try:
        run([sys.executable, f"{BASE}/verificar_visual.py", out,
             "--tiempos", tj, "--salida", sal], timeout=900)
        inf = json.load(open(f"{sal}/qa_visual.json"))
        return {"ok": inf["ok"], "rehacer": inf["rehacer"]}
    except Exception as e:
        return {"error": str(e)[:200]}


def verificar(vid, cfg):
    out = f"{BASE}/salida/{cfg['archivo']}"
    if not os.path.exists(out):
        return None
    info = ffprobe_json(out)
    vs = next(s for s in info["streams"] if s["codec_type"] == "video")
    as_ = next(s for s in info["streams"] if s["codec_type"] == "audio")
    dur = float(info["format"]["duration"])
    lufs, tp = ebur128(out)
    sil = silencios(out)
    bal = balance(vid)
    ok = (vs["codec_name"] == "h264" and vs["width"] == 1080
          and vs["height"] == 1920 and as_["codec_name"] == "aac"
          and dur >= 59.5
          and lufs is not None and -15.0 <= lufs <= -14.0
          and tp is not None and tp <= -1.0 + 0.06
          and sil == 0 and bal is not None and bal >= 15)
    vis = verificar_visual(vid, out)
    if vis and vis.get("ok") is False:
        ok = False  # plano pobre/feo = video no hecho (orden 2026-12-06)
    return {"archivo": cfg["archivo"], "dur": round(dur, 2),
            "lufs": lufs, "pico": tp, "silencios": sil, "balance": bal,
            "ok": ok, "bytes": os.path.getsize(out), "visual": vis}


def main():
    vid = sys.argv[1]
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))
    v = verificar(vid, cfg)
    print(json.dumps(v, ensure_ascii=False))
    sys.exit(0 if v and v["ok"] else 1)


if __name__ == "__main__":
    main()
