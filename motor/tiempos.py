#!/usr/bin/env python3
"""Construye tiempos.json de audio/<id>/ desde f1..f8.mp3 (gap 0,22 s, cola 0,6 s).

Uso: tiempos.py <id>
"""
import json
import subprocess
import sys
import os

BASE = os.path.dirname(os.path.abspath(__file__))


def dur_of(path):
    out = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                          "-of", "csv=p=0", path], capture_output=True, text=True).stdout.strip()
    return float(out)


def main():
    vid = sys.argv[1]
    d = f"{BASE}/audio/{vid}"
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))
    durs = [round(dur_of(f"{d}/f{i}.mp3"), 3) for i in range(1, 9)]
    starts = [0.3]
    for i in range(7):
        # nuevo estándar: silencio dramático (~0,55 s extra) antes del dato clave
        gap = 0.78 if cfg.get("silencio_antes") == i + 1 else 0.22
        starts.append(round(starts[-1] + durs[i] + gap, 3))
    dur = round(starts[-1] + durs[-1] + 0.6, 3)
    tj = {"starts": starts, "durs": durs, "dur": dur}
    json.dump(tj, open(f"{d}/tiempos.json", "w"), indent=1)
    print(vid, "tiempos OK dur=", dur)


if __name__ == "__main__":
    main()
