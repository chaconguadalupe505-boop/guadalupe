#!/usr/bin/env python3
"""Corrección de audio v2: voz clara y fuerte, música súper baja pero presente.

Por video (v1..v8):
 1. Construye la pista de voz desde f1..f8.mp3 con los delays de tiempos.json.
 2. Calcula la ganancia de música para que su RMS quede ~20 dB bajo el RMS de la voz
    (medido, no a ciegas) y mezcla con el mismo ducking del pipeline original.
 3. Normaliza con loudnorm en dos pasos a -14 LUFS / TP -1 dB.
 4. Re-muxa en hc_misterios_NN_v2.mp4 copiando el video sin tocarlo.
 5. Verifica: LUFS integrado, pico real, silencios >2,5 s y balance voz/música
    en un tramo con narración (frase 4).

Uso: corregir_audio.py v1 [v2 ...]   (sin argumentos: los 8)
"""
import json
import subprocess
import sys
import os

BASE = os.path.dirname(os.path.abspath(__file__))
TARGET_MUSIC_BELOW_VOICE_DB = 20.0
TARGET_I = -14.2  # la codificación AAC baja ~0,2 dB; así el MP4 final cae en -14,5..-14,0
TARGET_TP = -1.3  # margen: la codificación AAC puede subir el pico real ~0,3 dB


def run(cmd, **kw):
    return subprocess.run(cmd, capture_output=True, text=True, **kw)


def astats(path, seg=None):
    """Devuelve (peak dB, rms dB) del archivo o del tramo seg=(ini, dur)."""
    cmd = ["ffmpeg"]
    if seg:
        cmd += ["-ss", str(seg[0]), "-t", str(seg[1])]
    cmd += ["-i", path, "-af", "astats=metadata=1", "-f", "null", "-"]
    out = run(cmd).stderr
    peak = rms = None
    for line in out.splitlines():
        if "Peak level dB" in line:
            peak = float(line.rsplit(" ", 1)[-1])
        if "RMS level dB" in line:
            rms = float(line.rsplit(" ", 1)[-1])
    return peak, rms


def loudnorm_measure(path):
    """Mide con loudnorm (print_format=json): integrated, true peak, etc."""
    cmd = ["ffmpeg", "-i", path, "-vn", "-af",
           "loudnorm=I=-14:TP=-1:LRA=11:print_format=json", "-f", "null", "-"]
    err = run(cmd).stderr
    ini = err.rfind("{")
    fin = err.rfind("}") + 1
    return json.loads(err[ini:fin])


def dur_of(path):
    out = run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
               "-of", "csv=p=0", path]).stdout.strip()
    return float(out)


def procesar(v):
    n = v[1:]
    mp4 = f"{BASE}/hc_misterios_0{n}.mp4" if n != "8" or True else None
    mp4 = f"{BASE}/hc_misterios_{int(n):02d}.mp4"
    out_mp4 = f"{BASE}/hc_misterios_{int(n):02d}_v2.mp4"
    d = f"{BASE}/audio/{v}"
    tj = json.load(open(f"{d}/tiempos.json"))
    starts, durs = tj["starts"], tj["durs"]
    mp4_dur = dur_of(mp4)

    # 1) Pista de voz
    voz = f"{d}/voz_v2.wav"
    inputs, filtros, refs = [], [], []
    for i in range(8):
        inputs += ["-i", f"{d}/f{i+1}.mp3"]
        ms = int(starts[i] * 1000)
        filtros.append(f"[{i}:a]aresample=48000,adelay={ms}:all=1[a{i}]")
        refs.append(f"[a{i}]")
    filtros.append("".join(refs) + "amix=inputs=8:normalize=0[voz]")
    r = run(["ffmpeg", "-y", "-v", "error"] + inputs +
            ["-filter_complex", ";".join(filtros), "-map", "[voz]",
             "-t", str(mp4_dur), "-ar", "48000", "-ac", "1", voz])
    if r.returncode != 0:
        raise RuntimeError(f"{v} voz: {r.stderr[-400:]}")

    # 2) Ganancia de música medida
    _, rms_voz = astats(voz)
    _, rms_mus = astats(f"{d}/musica.wav")
    g_db = (rms_voz - TARGET_MUSIC_BELOW_VOICE_DB) - rms_mus
    g = 10 ** (g_db / 20)
    g = max(0.005, min(1.0, g))

    # 3) Mezcla con ducking (mismos parámetros que el pipeline original)
    raw = f"{d}/mezcla_v2_raw.wav"
    duck = f"{d}/musica_duck_v2.wav"
    r = run(["ffmpeg", "-y", "-v", "error",
             "-i", voz, "-i", f"{d}/musica.wav",
             "-filter_complex",
             "[1:a]aresample=48000,volume=%.5f[mus];"
             "[mus][0:a]sidechaincompress=threshold=0.025:ratio=8:attack=15:release=280[duck0];"
             "[duck0]asplit=2[duck][duckout];"
             "[0:a][duck]amix=inputs=2:normalize=0[mix]" % g,
             "-map", "[mix]", "-t", str(mp4_dur), "-ar", "48000", "-ac", "1", raw,
             "-map", "[duckout]", "-t", str(mp4_dur), "-ar", "48000", "-ac", "1", duck])
    if r.returncode != 0:
        raise RuntimeError(f"{v} mezcla: {r.stderr[-400:]}")

    # 4) loudnorm en dos pasos
    m1 = loudnorm_measure(raw)
    fin_wav = f"{d}/mezcla_v2.wav"
    af = ("loudnorm=I=%.1f:TP=%.1f:LRA=11:"
          "measured_I=%s:measured_LRA=%s:measured_TP=%s:measured_thresh=%s:"
          "offset=%s:linear=true" % (
              TARGET_I, TARGET_TP, m1["input_i"], m1["input_lra"],
              m1["input_tp"], m1["input_thresh"], m1["target_offset"]))
    r = run(["ffmpeg", "-y", "-v", "error", "-i", raw, "-af", af,
             "-ar", "48000", "-ac", "1", fin_wav])
    if r.returncode != 0:
        raise RuntimeError(f"{v} loudnorm: {r.stderr[-400:]}")
    # Corrección fina sobre el WAV: loudnorm con linear=true se queda ~0,8 dB corto
    # por el techo de pico real, y el AAC baja otros ~0,25 dB. Se apunta el WAV a
    # -14,15 LUFS con limitador (limit=0.78 deja margen: el pico real medido tras
    # limitar+AAC queda ~0,75 dB por encima del límite de muestra).
    m2 = loudnorm_measure(fin_wav)
    i2 = float(m2["input_i"])
    corr = -14.15 - i2
    if abs(corr) > 0.05:
        tmp = fin_wav + ".tmp.wav"
        r = run(["ffmpeg", "-y", "-v", "error", "-i", fin_wav,
                 "-af", f"volume={corr:.2f}dB,alimiter=limit=0.78:level=false",
                 "-ar", "48000", "-ac", "1", tmp])
        if r.returncode == 0:
            run(["mv", tmp, fin_wav])
            m2 = loudnorm_measure(fin_wav)
    # Recorte final de seguridad: si el pico real del WAV supera -1,05 dB, se baja
    # lo justo para dejarlo en -1,12 dB (la sonoridad baja lo mismo, <0,3 dB).
    tp2 = float(m2["input_tp"])
    if tp2 > -1.05:
        trim = -1.12 - tp2
        tmp = fin_wav + ".tmp.wav"
        r = run(["ffmpeg", "-y", "-v", "error", "-i", fin_wav,
                 "-af", f"volume={trim:.2f}dB", "-ar", "48000", "-ac", "1", tmp])
        if r.returncode == 0:
            run(["mv", tmp, fin_wav])
            m2 = loudnorm_measure(fin_wav)

    # 5) Re-mux (video intacto)
    r = run(["ffmpeg", "-y", "-v", "error", "-i", mp4, "-i", fin_wav,
             "-map", "0:v", "-map", "1:a", "-c:v", "copy",
             "-c:a", "aac", "-b:a", "192k", "-ar", "48000", "-ac", "1",
             "-t", str(mp4_dur), out_mp4])
    if r.returncode != 0:
        raise RuntimeError(f"{v} remux: {r.stderr[-400:]}")

    # 6) Verificación sobre el MP4 final
    mv = loudnorm_measure(out_mp4)
    sil = run(["ffmpeg", "-i", out_mp4, "-af",
               "silencedetect=noise=-45dB:d=2.5", "-f", "null", "-"]).stderr
    n_sil = sil.count("silence_start")
    # Balance: frase 4 (índice 3), tramo central con narración
    ini = starts[3] + 0.3
    largo = durs[3] - 0.6
    _, rms_v_seg = astats(voz, (ini, largo))
    _, rms_m_seg = astats(duck, (ini, largo))
    balance = rms_v_seg - rms_m_seg

    res = {
        "video": v, "mp4": out_mp4, "ganancia_musica": round(g, 4),
        "rms_voz_db": round(rms_voz, 2), "rms_musica_original_db": round(rms_mus, 2),
        "lufs_integrado": float(mv["input_i"]), "pico_real_db": float(mv["input_tp"]),
        "silencios_gt_2.5s": n_sil,
        "balance_voz_menos_musica_db": round(balance, 2),
        "rms_voz_tramo_db": round(rms_v_seg, 2),
        "rms_musica_duck_tramo_db": round(rms_m_seg, 2),
    }
    print(json.dumps(res, ensure_ascii=False))
    return res


if __name__ == "__main__":
    vs = sys.argv[1:] or [f"v{i}" for i in range(1, 9)]
    for v in vs:
        try:
            procesar(v)
        except Exception as e:
            print(json.dumps({"video": v, "ERROR": str(e)}, ensure_ascii=False))
