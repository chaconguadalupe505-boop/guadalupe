#!/usr/bin/env python3
"""Monta html/<id>.html = head_<id>.html + core_chars.js + core_utils.js + escena_<id>.js
y genera head_<id>.html desde canales/<id>.json + audio/<id>/tiempos.json.

Uso: montar.py <id>
"""
import json
import os
import sys

BASE = os.path.dirname(os.path.abspath(__file__))


def main():
    vid = sys.argv[1]
    cfg = json.load(open(f"{BASE}/canales/{vid}.json", encoding="utf-8"))
    tj = json.load(open(f"{BASE}/audio/{vid}/tiempos.json"))
    starts = ", ".join(str(s) for s in tj["starts"])
    head = f"""<!DOCTYPE html>
<html lang="es"><head><meta charset="utf-8">
<title>{cfg['canal']} — {cfg['titulo']}</title>
<style>html,body{{margin:0;background:#000}}canvas{{display:block}}</style>
<script type="importmap">{{"imports":{{"three":"./three.module.js"}}}}</script>
</head><body>
<audio id="voz" src="../audio/{vid}/mezcla_v2.wav"></audio>
<script type="module">
import * as THREE from 'three';
const STARTS = [{starts}];
const DUR = {tj['dur']};
const BEAT = t => {{ for (let i = STARTS.length - 1; i >= 0; i--) if (t >= STARTS[i]) return i; return 0; }};
"""
    open(f"{BASE}/html/head_{vid}.html", "w", encoding="utf-8").write(head)
    partes = [head]
    for f in ["core_chars.js", "core_utils.js", "core_fondo.js", f"escena_{vid}.js"]:
        partes.append(open(f"{BASE}/html/{f}", encoding="utf-8").read())
    html = "".join(partes)
    open(f"{BASE}/html/{vid}.html", "w", encoding="utf-8").write(html)
    print(vid, "html montado:", len(html), "bytes; DUR", tj["dur"])


if __name__ == "__main__":
    main()
