#!/usr/bin/env python3
"""Prepara el audio completo de un video: TTS (Jorge plano) → tiempos.json →
mezcla v2 + subtítulos. Adaptado para GitHub Actions: rutas relativas a este
archivo y TTS con el python del entorno.

Uso: preparar_canal.py <id>
"""
import json
import os
import subprocess
import sys

BASE = os.path.dirname(os.path.abspath(__file__))
TTS_GEN = os.path.join(BASE, "tts_gen.py")


def main():
    vid = sys.argv[1]
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))
    d = f"{BASE}/audio/{vid}"
    os.makedirs(d, exist_ok=True)
    jobs = {"voz": "es-MX-JorgeNeural", "rate": "+0%", "escenas": [
        {"texto": cfg["frases"][i], "salida": f"{d}/f{i+1}.mp3"} for i in range(8)]}
    jp = f"{d}/jobs.json"
    json.dump(jobs, open(jp, "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    r = subprocess.run([sys.executable, TTS_GEN, "--jobs", jp],
                       capture_output=True, text=True)
    print(r.stdout[-500:])
    if r.returncode != 0:
        print("TTS ERROR:", r.stderr[-600:]); sys.exit(1)
    r = subprocess.run([sys.executable, f"{BASE}/tiempos.py", vid],
                       capture_output=True, text=True)
    print(r.stdout, r.stderr[-300:])
    if r.returncode != 0:
        sys.exit(1)
    r = subprocess.run([sys.executable, f"{BASE}/mezcla_canal.py", vid],
                       capture_output=True, text=True)
    print(r.stdout, r.stderr[-400:])
    if r.returncode != 0:
        sys.exit(1)


if __name__ == "__main__":
    main()
