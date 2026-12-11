#!/usr/bin/env python3
"""Pipeline de audio al ESTÁNDAR V2 para la tanda «un video por canal».

Uso: mezcla_canal.py <id>
Lee produccion/canales/<id>.json (frases, subs, estilo_musica) y
produccion/audio/<id>/tiempos.json + f1..f8.mp3. Produce:
  audio/<id>/musica.wav       (gen_musica_prod.py, estilo del canal)
  audio/<id>/voz_v2.wav       (pista de voz)
  audio/<id>/musica_duck_v2.wav
  audio/<id>/mezcla_v2.wav    (mezcla final: voz fuerte, música ~20 dB bajo la voz,
                               loudnorm dos pasos → −14 LUFS / pico ≤ −1 dB)
  subtitulos_<id>.ass
Imprime un JSON con la verificación de audio (LUFS, pico, silencios, balance).
Replica la lógica probada de corregir_audio.py.
"""
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from corregir_audio import loudnorm_measure, astats, run  # noqa: E402

BASE = os.path.dirname(os.path.abspath(__file__))
TARGET_MUSIC_BELOW_VOICE_DB = 20.0
TARGET_I = -14.2
TARGET_TP = -1.3


def ts(seg):
    h = int(seg // 3600); m = int((seg % 3600) // 60); s = seg % 60
    return f"{h}:{m:02d}:{s:05.2f}"


def main():
    vid = sys.argv[1]
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))
    d = f"{BASE}/audio/{vid}"
    tj = json.load(open(f"{d}/tiempos.json"))
    starts, durs, dur = tj["starts"], tj["durs"], tj["dur"]

    # música del estilo del canal
    r = run([sys.executable, f"{BASE}/gen_musica_prod.py",
             f"{d}/musica.wav", str(dur + 0.4), cfg["estilo_musica"]])
    if r.returncode != 0:
        raise RuntimeError("gen_musica: " + r.stderr[-300:])

    # 1) pista de voz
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
             "-t", str(dur), "-ar", "48000", "-ac", "1", voz])
    if r.returncode != 0:
        raise RuntimeError("voz: " + r.stderr[-400:])

    # 2) ganancia de música medida (~20 dB bajo el RMS de la voz)
    _, rms_voz = astats(voz)
    _, rms_mus = astats(f"{d}/musica.wav")
    g = 10 ** (((rms_voz - TARGET_MUSIC_BELOW_VOICE_DB) - rms_mus) / 20)
    g = max(0.005, min(1.0, g))

    # 3) mezcla con ducking (parámetros del pipeline original)
    raw = f"{d}/mezcla_v2_raw.wav"
    duck = f"{d}/musica_duck_v2.wav"
    nuevo = bool(cfg.get("nuevo_estandar"))
    if nuevo:
        # diseño de sonido: pista SFX sincronizada + bajada de música en el
        # silencio dramático (antes del dato clave)
        import sfx_gen
        sfx = f"{d}/sfx.wav"
        sfx_gen.generar(sfx, starts, durs, dur,
                        silencio_antes=cfg.get("silencio_antes", 5))
        sil_i = cfg.get("silencio_antes", 5)
        dip_ini = starts[sil_i] - 0.62
        dip_fin = starts[sil_i] + 0.05
        r = run(["ffmpeg", "-y", "-v", "error",
                 "-i", voz, "-i", f"{d}/musica.wav", "-i", sfx,
                 "-filter_complex",
                 "[1:a]aresample=48000,volume=%.5f,"
                 "volume='if(between(t,%.3f,%.3f),0.10,1)':eval=frame[mus];"
                 "[mus][0:a]sidechaincompress=threshold=0.025:ratio=8:attack=15:release=280[duck0];"
                 "[duck0]asplit=2[duck][duckout];"
                 "[2:a]aresample=48000,volume=0.85[sfxv];"
                 "[0:a][duck][sfxv]amix=inputs=3:normalize=0[mix]"
                 % (g, dip_ini, dip_fin),
                 "-map", "[mix]", "-t", str(dur), "-ar", "48000", "-ac", "1", raw,
                 "-map", "[duckout]", "-t", str(dur), "-ar", "48000", "-ac", "1", duck])
    else:
        r = run(["ffmpeg", "-y", "-v", "error",
                 "-i", voz, "-i", f"{d}/musica.wav",
                 "-filter_complex",
                 "[1:a]aresample=48000,volume=%.5f[mus];"
                 "[mus][0:a]sidechaincompress=threshold=0.025:ratio=8:attack=15:release=280[duck0];"
                 "[duck0]asplit=2[duck][duckout];"
                 "[0:a][duck]amix=inputs=2:normalize=0[mix]" % g,
                 "-map", "[mix]", "-t", str(dur), "-ar", "48000", "-ac", "1", raw,
                 "-map", "[duckout]", "-t", str(dur), "-ar", "48000", "-ac", "1", duck])
    if r.returncode != 0:
        raise RuntimeError("mezcla: " + r.stderr[-400:])

    # 4) loudnorm en dos pasos + corrección fina (igual que corregir_audio.py)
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
        raise RuntimeError("loudnorm: " + r.stderr[-400:])
    m2 = loudnorm_measure(fin_wav)
    # El WAV se apunta a −13,85 LUFS: la codificación AAC del MP4 final baja
    # ~0,5 dB, así el archivo entregado cae en −14,5..−14,3 (ventana −15..−14).
    corr = -13.85 - float(m2["input_i"])
    if abs(corr) > 0.05:
        tmp = fin_wav + ".tmp.wav"
        r = run(["ffmpeg", "-y", "-v", "error", "-i", fin_wav,
                 "-af", f"volume={corr:.2f}dB,alimiter=limit=0.78:level=false",
                 "-ar", "48000", "-ac", "1", tmp])
        if r.returncode == 0:
            run(["mv", tmp, fin_wav])
            m2 = loudnorm_measure(fin_wav)
    tp2 = float(m2["input_tp"])
    if tp2 > -1.05:
        trim = -1.12 - tp2
        tmp = fin_wav + ".tmp.wav"
        r = run(["ffmpeg", "-y", "-v", "error", "-i", fin_wav,
                 "-af", f"volume={trim:.2f}dB", "-ar", "48000", "-ac", "1", tmp])
        if r.returncode == 0:
            run(["mv", tmp, fin_wav])
            m2 = loudnorm_measure(fin_wav)

    # 5) subtítulos .ass
    if nuevo:
        # cinéticos palabra por palabra (karaoke \kf): grupos de ~4 palabras,
        # la palabra que suena se pinta amarilla; tiempos por longitud
        ev = []
        for i in range(8):
            palabras = cfg["frases"][i].split()
            pesos = [len(p) + 2 for p in palabras]
            total = sum(pesos)
            t_pal = []
            acum = 0.0
            for p, w in zip(palabras, pesos):
                t_pal.append((starts[i] + durs[i] * acum / total,
                              durs[i] * w / total))
                acum += w
            grupos, actual = [], []
            for p, (tp, dp) in zip(palabras, t_pal):
                if actual and (len(actual) >= 4 or
                               sum(len(x[0]) for x in actual) + len(p) > 24):
                    grupos.append(actual); actual = []
                actual.append((p, tp, dp))
            if actual:
                grupos.append(actual)
            for gr in grupos:
                ini = gr[0][1]
                fin_t = gr[-1][1] + gr[-1][2] + 0.06
                txt = " ".join("{\\kf%d}%s" % (max(8, int(dp * 100)), p)
                               for p, _, dp in gr)
                ev.append(f"Dialogue: 0,{ts(ini)},{ts(fin_t)},Cinetico,,0,0,0,,"
                          "{\\fad(60,40)}" + txt)
        estilo = ("Style: Cinetico,DejaVu Sans,68,&H0000E5FF,&H00FFFFFF,"
                  "&H00000000,&H78000000,-1,0,0,0,100,100,0,0,1,7,2,2,50,50,175,1")
    else:
        ev = []
        for i in range(8):
            ini = starts[i]
            fin_t = dur - 0.5 if i == 7 else starts[i] + durs[i] - 0.05
            ev.append(f"Dialogue: 0,{ts(ini)},{ts(fin_t)},Frase,,0,0,0,,{cfg['subs'][i]}")
        estilo = ("Style: Frase,DejaVu Sans,54,&H00FFFFFF,&H00FFFFFF,"
                  "&H00000000,&H78000000,-1,0,0,0,100,100,0,0,3,16,0,2,60,60,150,1")
    ass = f"""[Script Info]
Title: {cfg['canal']} {vid} - subtitulos
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
{estilo}

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
""" + "\n".join(ev) + "\n"
    open(f"{BASE}/subtitulos_{vid}.ass", "w", encoding="utf-8").write(ass)

    # 6) verificación del WAV final
    mv = loudnorm_measure(fin_wav)
    sil = run(["ffmpeg", "-i", fin_wav, "-af",
               "silencedetect=noise=-45dB:d=2.5", "-f", "null", "-"]).stderr
    ini = starts[3] + 0.3
    largo = durs[3] - 0.6
    _, rms_v_seg = astats(voz, (ini, largo))
    _, rms_m_seg = astats(duck, (ini, largo))
    res = {
        "id": vid, "ganancia_musica": round(g, 4),
        "lufs_integrado_wav": float(mv["input_i"]),
        "pico_real_wav_db": float(mv["input_tp"]),
        "silencios_gt_2.5s": sil.count("silence_start"),
        "balance_voz_menos_musica_db": round(rms_v_seg - rms_m_seg, 2),
    }
    print(json.dumps(res, ensure_ascii=False))


if __name__ == "__main__":
    main()
