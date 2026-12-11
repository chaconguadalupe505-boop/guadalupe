#!/usr/bin/env python3
"""Música v3 (orden del usuario 2026-12-06): CADA video con su pista PROPIA.

Uso: gen_musica_v3.py <salida.wav> <dur_s> <estilo>
El id del video se deriva de la ruta (audio/<id>/musica.wav) y define tema,
instrumentos, ambiente, progresión y una melodía generada con semilla única
(motivo con variaciones): ninguna pista se repite entre videos.
Salida 48 kHz estéreo, pico ~0.55, fades suaves. La mezcla (voz −20 dB,
ducking, loudnorm) la sigue haciendo mezcla_canal.py.
"""
import hashlib
import math
import os
import sys
import wave

import numpy as np

SR = 48000


def fm(midi):
    return 440.0 * 2 ** ((np.asarray(midi, dtype=float) - 69) / 12.0)


# tema por video: (lead, pad, ambiente, beat, bpb, tonica_melodia, escala,
#                  progresión [(bajo_midi, [acorde midis]), ...], densidad)
TEMAS = {
    "r1":  dict(lead="bell",  pad="cosmos", amb=None,     beat=0.52, bpb=3, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [58, 62, 67])], den=0.55),
    "r2":  dict(lead="bell",  pad="suave",  amb=None,     beat=0.48, bpb=4, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])], den=0.7),
    "r3":  dict(lead="marimba", pad="synth", amb=None,    beat=0.44, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (40, [59, 64, 67]), (38, [57, 62, 66])], den=0.8),
    "r4":  dict(lead="marimba", pad="suave", amb="olas",  beat=0.50, bpb=3, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (40, [56, 59, 64]), (41, [57, 60, 65]), (43, [59, 62, 65])], den=0.65),
    "r5":  dict(lead="cuerda", pad="folk",  amb=None,     beat=0.46, bpb=4, ton=71, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (38, [57, 62, 67])], den=0.8),
    "r6":  dict(lead="flauta", pad="aire",  amb="viento", beat=0.56, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 9, 10], prog=[(38, [57, 62, 65]), (34, [57, 62, 65]), (36, [57, 60, 64]), (38, [57, 62, 65])], den=0.45),
    "r7":  dict(lead="piano", pad="frio",   amb=None,     beat=0.50, bpb=4, ton=64, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (41, [60, 65, 69]), (43, [59, 62, 67])], den=0.5),
    "r8":  dict(lead="piano", pad="cuerdas", amb=None,    beat=0.47, bpb=4, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.75),
    "r9":  dict(lead="synth", pad="synth",  amb=None,     beat=0.45, bpb=4, ton=76, esc=[0, 2, 4, 7, 9], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.8),
    "r10": dict(lead="bell",  pad="suave",  amb="olas",   beat=0.48, bpb=3, ton=74, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (41, [57, 60, 65])], den=0.7),
    "r11": dict(lead="campana", pad="dron", amb=None,     beat=0.58, bpb=3, ton=57, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(33, [57, 60, 64]), (29, [53, 57, 60]), (31, [55, 59, 62]), (33, [57, 60, 64])], den=0.4),
    "r12": dict(lead="xilo",  pad="suave",  amb=None,     beat=0.43, bpb=4, ton=76, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (41, [57, 60, 65]), (43, [59, 62, 67]), (45, [57, 60, 64])], den=0.85),
    "r13": dict(lead="flauta", pad="folk",  amb=None,     beat=0.47, bpb=3, ton=74, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (38, [57, 62, 66]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.7),
    "r14": dict(lead="marimba", pad="dron", amb=None,     beat=0.45, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 66]), (43, [59, 62, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.8),
    "r15": dict(lead="marimba", pad="frio", amb="selva",  beat=0.50, bpb=4, ton=71, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (35, [58, 62, 65]), (36, [57, 60, 64]), (38, [59, 62, 66])], den=0.6),
    "r16": dict(lead="bell",  pad="aire",   amb="viento", beat=0.52, bpb=3, ton=71, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (36, [60, 64, 67]), (43, [59, 62, 67])], den=0.6),
    "r17": dict(lead="bell",  pad="synth",  amb=None,     beat=0.46, bpb=4, ton=76, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (41, [57, 60, 65]), (45, [57, 60, 64])], den=0.75),
    "r18": dict(lead="bell",  pad="cosmos", amb=None,     beat=0.50, bpb=4, ton=74, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(38, [57, 62, 66]), (43, [59, 62, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.65),
    "r19": dict(lead="cuerda", pad="folk",  amb=None,     beat=0.44, bpb=4, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (45, [57, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 67])], den=0.85),
    "r20": dict(lead="piano", pad="suave",  amb=None,     beat=0.48, bpb=4, ton=69, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67]), (48, [60, 64, 67])], den=0.7),
    # Muestras de estilos (2026-12-09): tema propio por muestra
    "muestra_arena":    dict(lead="marimba", pad="dron",  amb="viento", beat=0.50, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (43, [55, 59, 64]), (41, [57, 60, 65]), (43, [59, 62, 65])], den=0.5),
    "muestra_estanque": dict(lead="flauta",  pad="folk",  amb="olas",   beat=0.47, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.7),
    "muestra_af1":      dict(lead="synth",   pad="cosmos", amb=None,    beat=0.46, bpb=4, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (46, [58, 62, 65]), (45, [57, 60, 64])], den=0.75),
    "muestra_silencio": dict(lead="piano",   pad="frio",  amb=None,     beat=0.56, bpb=3, ton=64, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.35),
    # Muestra nuevo estándar (2026-12-10): tensión épica con viento
    "muestra_tierra":   dict(lead="synth",   pad="dron",  amb="viento", beat=0.47, bpb=4, ton=67, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(38, [57, 62, 65]), (36, [55, 60, 64]), (41, [57, 60, 65]), (43, [59, 62, 65])], den=0.62),
    # Tanda 60 n.3 (2026-12-10): tema propio por video
    "zonaf5": dict(lead="synth", pad="cosmos", amb=None, beat=0.5, bpb=4, ton=69, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.7),
    "pasaria5": dict(lead="marimba", pad="dron", amb='viento', beat=0.49, bpb=4, ton=70, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.5),
    "planetaext5": dict(lead="flauta", pad="folk", amb=None, beat=0.52, bpb=4, ton=67, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.7),
    "cuerpo5": dict(lead="piano", pad="suave", amb=None, beat=0.48, bpb=4, ton=67, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.65),
    "hc5": dict(lead="campana", pad="dron", amb=None, beat=0.43, bpb=3, ton=72, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.42),
    "misteriosmar5": dict(lead="flauta", pad="aire", amb='olas', beat=0.46, bpb=4, ton=67, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.6),
    "datoproh5": dict(lead="piano", pad="frio", amb=None, beat=0.53, bpb=3, ton=68, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.5),
    "elmas5": dict(lead="piano", pad="frio", amb=None, beat=0.44, bpb=4, ton=73, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.5),
    "planetac5": dict(lead="marimba", pad="suave", amb=None, beat=0.46, bpb=4, ton=65, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.75),
    "sabias5": dict(lead="xilo", pad="suave", amb=None, beat=0.45, bpb=4, ton=66, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.8),
    "cerebro5": dict(lead="synth", pad="cosmos", amb=None, beat=0.45, bpb=3, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.7),
    "mente5": dict(lead="piano", pad="suave", amb=None, beat=0.47, bpb=4, ton=74, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.65),
    "universo5": dict(lead="synth", pad="cosmos", amb=None, beat=0.46, bpb=4, ton=75, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.7),
    "sabor5": dict(lead="flauta", pad="folk", amb=None, beat=0.56, bpb=4, ton=65, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.7),
    "ano20505": dict(lead="synth", pad="cosmos", amb=None, beat=0.47, bpb=3, ton=64, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.7),
    "cuestac5": dict(lead="piano", pad="frio", amb=None, beat=0.52, bpb=4, ton=73, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.5),
    "prohibido5": dict(lead="marimba", pad="dron", amb='viento', beat=0.43, bpb=4, ton=70, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.5),
    "todo605": dict(lead="xilo", pad="suave", amb=None, beat=0.52, bpb=4, ton=71, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.8),
    "cajita5": dict(lead="flauta", pad="folk", amb=None, beat=0.54, bpb=4, ton=75, esc=[0, 2, 4, 7, 9], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.7),
    "detodito5": dict(lead="marimba", pad="suave", amb=None, beat=0.5, bpb=4, ton=73, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.75),
    "historia3": dict(lead="bell", pad="cuerdas", amb=None, beat=0.55, bpb=4, ton=70, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.6),
    "inventos3": dict(lead="marimba", pad="suave", amb=None, beat=0.54, bpb=4, ton=65, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.75),
    "reino3": dict(lead="flauta", pad="folk", amb=None, beat=0.49, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.7),
    "deportes3": dict(lead="xilo", pad="suave", amb=None, beat=0.48, bpb=4, ton=65, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.8),
    "ciencialoca3": dict(lead="campana", pad="dron", amb=None, beat=0.5, bpb=4, ton=65, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.42),
    "mitos3": dict(lead="piano", pad="suave", amb=None, beat=0.44, bpb=4, ton=69, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.65),
    "terror3": dict(lead="marimba", pad="dron", amb='viento', beat=0.54, bpb=4, ton=71, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.5),
    "viajes3": dict(lead="flauta", pad="aire", amb='olas', beat=0.5, bpb=4, ton=75, esc=[0, 2, 4, 7, 9], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.6),
    "comidamundo3": dict(lead="xilo", pad="suave", amb=None, beat=0.44, bpb=4, ton=67, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.8),
    "dinero3": dict(lead="piano", pad="frio", amb=None, beat=0.47, bpb=4, ton=66, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.5),
    "autos3": dict(lead="xilo", pad="suave", amb=None, beat=0.45, bpb=3, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.8),
    "cine3": dict(lead="piano", pad="frio", amb=None, beat=0.54, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.5),
    "videojuegos3": dict(lead="cuerda", pad="folk", amb='viento', beat=0.48, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.55),
    "musica3": dict(lead="marimba", pad="suave", amb=None, beat=0.5, bpb=4, ton=67, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.75),
    "clima3": dict(lead="flauta", pad="aire", amb='olas', beat=0.48, bpb=4, ton=73, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.6),
    "tesoros3": dict(lead="campana", pad="dron", amb=None, beat=0.48, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.42),
    "crimen3": dict(lead="marimba", pad="dron", amb='viento', beat=0.45, bpb=4, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.5),
    "batallas3": dict(lead="bell", pad="cuerdas", amb=None, beat=0.54, bpb=4, ton=69, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.6),
    "dinos3": dict(lead="flauta", pad="folk", amb=None, beat=0.53, bpb=3, ton=64, esc=[0, 2, 4, 7, 9], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.7),
    "civilizaciones3": dict(lead="piano", pad="suave", amb=None, beat=0.49, bpb=4, ton=74, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.65),
    "robots3": dict(lead="piano", pad="frio", amb=None, beat=0.45, bpb=3, ton=72, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.5),
    "volcanes3": dict(lead="marimba", pad="dron", amb='viento', beat=0.46, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.5),
    "piratas3": dict(lead="flauta", pad="aire", amb='olas', beat=0.49, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.6),
    "espias3": dict(lead="campana", pad="dron", amb=None, beat=0.53, bpb=3, ton=64, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.42),
    "supervivencia3": dict(lead="cuerda", pad="folk", amb='viento', beat=0.55, bpb=4, ton=70, esc=[0, 2, 3, 5, 7, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.55),
    "fenomenos3": dict(lead="cuerda", pad="folk", amb='viento', beat=0.55, bpb=4, ton=74, esc=[0, 2, 3, 5, 7, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.55),
    "momias3": dict(lead="campana", pad="dron", amb=None, beat=0.56, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.42),
    "megaobras3": dict(lead="bell", pad="cuerdas", amb=None, beat=0.45, bpb=3, ton=64, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.6),
    "aviones3": dict(lead="synth", pad="cosmos", amb=None, beat=0.49, bpb=4, ton=70, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.7),
    "cohetes3": dict(lead="synth", pad="cosmos", amb=None, beat=0.47, bpb=3, ton=68, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.7),
    "venenos3": dict(lead="marimba", pad="dron", amb='viento', beat=0.51, bpb=4, ton=66, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.5),
    "islas3": dict(lead="flauta", pad="folk", amb=None, beat=0.47, bpb=3, ton=68, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.7),
    "castillos3": dict(lead="bell", pad="cuerdas", amb=None, beat=0.46, bpb=4, ton=65, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.6),
    "laboratorio3": dict(lead="synth", pad="cosmos", amb=None, beat=0.51, bpb=4, ton=66, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(43, [59, 62, 67]), (48, [60, 64, 67]), (45, [57, 60, 64]), (43, [59, 62, 67])], den=0.7),
    "gigantes3": dict(lead="flauta", pad="aire", amb='olas', beat=0.47, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.6),
    "cuevas3": dict(lead="campana", pad="dron", amb=None, beat=0.52, bpb=4, ton=71, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.42),
    "fugas3": dict(lead="flauta", pad="aire", amb='olas', beat=0.46, bpb=4, ton=65, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.6),
    "ovnis3": dict(lead="campana", pad="dron", amb=None, beat=0.54, bpb=4, ton=67, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.42),
    "mascota3": dict(lead="piano", pad="suave", amb=None, beat=0.5, bpb=4, ton=69, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.65),
    "bichos3": dict(lead="marimba", pad="suave", amb=None, beat=0.48, bpb=4, ton=65, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.75),
    # Tanda 60 n.4 (2026-12-11): tema propio por video
    "zonaf6": dict(lead="piano", pad="frio", amb='olas', beat=0.54, bpb=4, ton=67, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.62),
    "pasaria6": dict(lead="flauta", pad="folk", amb=None, beat=0.47, bpb=4, ton=76, esc=[0, 2, 4, 7, 9], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.56),
    "planetaext6": dict(lead="synth", pad="cosmos", amb='selva', beat=0.45, bpb=4, ton=73, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.62),
    "cuerpo6": dict(lead="xilo", pad="aire", amb='viento', beat=0.48, bpb=4, ton=67, esc=[0, 2, 3, 5, 7, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.77),
    "hc6": dict(lead="marimba", pad="cuerdas", amb='viento', beat=0.46, bpb=3, ton=71, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.44),
    "misteriosmar6": dict(lead="cuerda", pad="dron", amb=None, beat=0.46, bpb=4, ton=73, esc=[0, 2, 3, 5, 7, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.58),
    "datoproh6": dict(lead="cuerda", pad="frio", amb='selva', beat=0.46, bpb=3, ton=70, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.47),
    "elmas6": dict(lead="marimba", pad="cuerdas", amb=None, beat=0.47, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.81),
    "planetac6": dict(lead="bell", pad="suave", amb=None, beat=0.54, bpb=4, ton=70, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.65),
    "sabias6": dict(lead="piano", pad="aire", amb=None, beat=0.46, bpb=4, ton=68, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.43),
    "cerebro6": dict(lead="xilo", pad="cuerdas", amb='selva', beat=0.57, bpb=4, ton=75, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.71),
    "mente6": dict(lead="marimba", pad="suave", amb='olas', beat=0.56, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.43),
    "universo6": dict(lead="flauta", pad="frio", amb='olas', beat=0.52, bpb=4, ton=69, esc=[0, 2, 3, 5, 7, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.50),
    "sabor6": dict(lead="piano", pad="suave", amb=None, beat=0.45, bpb=3, ton=64, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.41),
    "ano20506": dict(lead="bell", pad="cosmos", amb='selva', beat=0.52, bpb=4, ton=73, esc=[0, 2, 3, 5, 7, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.51),
    "cuestac6": dict(lead="cuerda", pad="cosmos", amb='selva', beat=0.48, bpb=3, ton=66, esc=[0, 2, 3, 5, 7, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.81),
    "prohibido6": dict(lead="synth", pad="suave", amb=None, beat=0.46, bpb=4, ton=72, esc=[0, 2, 3, 5, 7, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.67),
    "todo606": dict(lead="cuerda", pad="cosmos", amb=None, beat=0.45, bpb=3, ton=72, esc=[0, 2, 3, 5, 7, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.72),
    "cajita6": dict(lead="marimba", pad="aire", amb='selva', beat=0.55, bpb=4, ton=66, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.68),
    "detodito6": dict(lead="marimba", pad="cosmos", amb=None, beat=0.52, bpb=4, ton=70, esc=[0, 2, 3, 5, 7, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.76),
    "historia4": dict(lead="synth", pad="dron", amb=None, beat=0.46, bpb=4, ton=75, esc=[0, 2, 4, 7, 9], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.72),
    "inventos4": dict(lead="synth", pad="aire", amb='viento', beat=0.44, bpb=3, ton=73, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.84),
    "reino4": dict(lead="cuerda", pad="cuerdas", amb=None, beat=0.56, bpb=3, ton=64, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.63),
    "deportes4": dict(lead="xilo", pad="cosmos", amb=None, beat=0.52, bpb=3, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.58),
    "ciencialoca4": dict(lead="xilo", pad="cuerdas", amb='olas', beat=0.49, bpb=3, ton=71, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.46),
    "mitos4": dict(lead="flauta", pad="aire", amb=None, beat=0.55, bpb=3, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.53),
    "terror4": dict(lead="cuerda", pad="synth", amb=None, beat=0.52, bpb=4, ton=68, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.60),
    "viajes4": dict(lead="piano", pad="dron", amb=None, beat=0.45, bpb=3, ton=66, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.41),
    "comidamundo4": dict(lead="flauta", pad="suave", amb='selva', beat=0.53, bpb=4, ton=66, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.80),
    "dinero4": dict(lead="cuerda", pad="frio", amb='viento', beat=0.47, bpb=4, ton=66, esc=[0, 2, 3, 5, 7, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.83),
    "autos4": dict(lead="synth", pad="frio", amb=None, beat=0.46, bpb=3, ton=75, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.62),
    "cine4": dict(lead="bell", pad="dron", amb=None, beat=0.51, bpb=3, ton=76, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.85),
    "videojuegos4": dict(lead="xilo", pad="suave", amb=None, beat=0.52, bpb=3, ton=64, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.44),
    "musica4": dict(lead="cuerda", pad="cosmos", amb='viento', beat=0.47, bpb=3, ton=69, esc=[0, 2, 3, 5, 7, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.47),
    "clima4": dict(lead="bell", pad="frio", amb=None, beat=0.51, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.47),
    "tesoros4": dict(lead="flauta", pad="frio", amb='selva', beat=0.54, bpb=3, ton=76, esc=[0, 2, 3, 5, 7, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.78),
    "crimen4": dict(lead="synth", pad="dron", amb=None, beat=0.48, bpb=4, ton=72, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.42),
    "batallas4": dict(lead="xilo", pad="folk", amb='viento', beat=0.44, bpb=4, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.48),
    "dinos4": dict(lead="marimba", pad="cosmos", amb=None, beat=0.44, bpb=4, ton=68, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.85),
    "civilizaciones4": dict(lead="flauta", pad="synth", amb=None, beat=0.54, bpb=3, ton=69, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.70),
    "robots4": dict(lead="bell", pad="cosmos", amb='olas', beat=0.52, bpb=3, ton=70, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.61),
    "volcanes4": dict(lead="flauta", pad="suave", amb=None, beat=0.49, bpb=4, ton=64, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.68),
    "piratas4": dict(lead="marimba", pad="aire", amb=None, beat=0.47, bpb=4, ton=75, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.65),
    "espias4": dict(lead="piano", pad="cosmos", amb='olas', beat=0.50, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.54),
    "supervivencia4": dict(lead="cuerda", pad="synth", amb=None, beat=0.57, bpb=4, ton=68, esc=[0, 2, 4, 7, 9], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.61),
    "fenomenos4": dict(lead="cuerda", pad="suave", amb=None, beat=0.57, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.55),
    "momias4": dict(lead="campana", pad="synth", amb=None, beat=0.52, bpb=4, ton=74, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.61),
    "megaobras4": dict(lead="piano", pad="dron", amb='olas', beat=0.51, bpb=4, ton=64, esc=[0, 2, 4, 7, 9], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.41),
    "aviones4": dict(lead="campana", pad="folk", amb='selva', beat=0.52, bpb=3, ton=66, esc=[0, 2, 3, 5, 7, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.66),
    "cohetes4": dict(lead="marimba", pad="aire", amb='selva', beat=0.48, bpb=3, ton=75, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.52),
    "venenos4": dict(lead="piano", pad="frio", amb='selva', beat=0.47, bpb=4, ton=67, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.72),
    "islas4": dict(lead="synth", pad="frio", amb=None, beat=0.51, bpb=4, ton=64, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.48),
    "castillos4": dict(lead="piano", pad="dron", amb='olas', beat=0.54, bpb=4, ton=74, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.60),
    "laboratorio4": dict(lead="flauta", pad="suave", amb='olas', beat=0.45, bpb=3, ton=65, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(38, [57, 62, 65]), (41, [57, 60, 65]), (46, [58, 62, 65]), (43, [59, 62, 67])], den=0.51),
    "gigantes4": dict(lead="cuerda", pad="frio", amb='viento', beat=0.46, bpb=4, ton=72, esc=[0, 2, 4, 7, 9], prog=[(45, [57, 60, 64]), (41, [57, 60, 65]), (48, [60, 64, 67]), (43, [59, 62, 65])], den=0.81),
    "cuevas4": dict(lead="synth", pad="cosmos", amb='olas', beat=0.53, bpb=3, ton=72, esc=[0, 2, 3, 5, 7, 10], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.45),
    "fugas4": dict(lead="campana", pad="dron", amb=None, beat=0.43, bpb=4, ton=71, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(40, [59, 64, 67]), (36, [60, 64, 67]), (38, [57, 60, 64]), (40, [59, 64, 67])], den=0.62),
    "ovnis4": dict(lead="marimba", pad="frio", amb=None, beat=0.56, bpb=3, ton=69, esc=[0, 2, 4, 7, 9], prog=[(48, [60, 64, 67]), (43, [59, 62, 67]), (45, [57, 60, 64]), (41, [57, 60, 65])], den=0.80),
    "mascota4": dict(lead="synth", pad="suave", amb='viento', beat=0.53, bpb=4, ton=67, esc=[0, 2, 4, 5, 7, 9, 11], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.61),
    "bichos4": dict(lead="campana", pad="synth", amb=None, beat=0.54, bpb=4, ton=75, esc=[0, 2, 3, 5, 7, 8, 10], prog=[(41, [57, 60, 65]), (46, [58, 62, 65]), (48, [60, 64, 67]), (43, [59, 62, 67])], den=0.84),
}
ESTILO_FALLBACK = dict(lead="bell", pad="suave", amb=None, beat=0.48, bpb=4,
                       ton=72, esc=[0, 2, 4, 5, 7, 9, 11],
                       prog=[(48, [60, 64, 67]), (45, [57, 60, 64]),
                             (41, [57, 60, 65]), (43, [59, 62, 67])], den=0.7)


def nota(buf, t0, dur_n, freq, gain, kind, pan=0.0):
    """Añade una nota estéreo a buf (float32 [N,2])."""
    N = buf.shape[0]
    i0 = int(t0 * SR)
    n = min(int(dur_n * SR), N - i0)
    if n <= 0 or i0 < 0:
        return
    t = np.arange(n) / SR
    if kind in ("bell", "campana", "xilo"):
        dec = 2.6 if kind == "bell" else (4.2 if kind == "campana" else 5.5)
        env = np.exp(-t * dec) * (1 - np.exp(-t * 90))
        v = (np.sin(2 * np.pi * freq * t)
             + 0.35 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 5)
             + 0.12 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 8))
    elif kind == "cuerda":  # Karplus-Strong (guitarra/ukelele)
        per = max(2, int(SR / freq))
        exc = np.random.default_rng(int(freq * 10) + i0).uniform(-1, 1, per)
        v = np.zeros(n)
        ring = exc.copy()
        idx = 0
        for i in range(n):
            cur = ring[idx]
            nxt = ring[(idx + 1) % per]
            nv = 0.996 * 0.5 * (cur + nxt)
            ring[idx] = nv
            v[i] = cur
            idx = (idx + 1) % per
        env = np.minimum(1.0, t / 0.005 + 0.2)
        v = v * env
    elif kind == "marimba":
        env = np.exp(-t * 6.5) * (1 - np.exp(-t * 120))
        v = (np.sin(2 * np.pi * freq * t)
             + 0.22 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 14))
    elif kind == "piano":
        env = np.exp(-t * 2.4) * (1 - np.exp(-t * 70))
        v = (np.sin(2 * np.pi * freq * t)
             + 0.45 * np.sin(2 * np.pi * freq * 2 * t) * np.exp(-t * 3.5)
             + 0.2 * np.sin(2 * np.pi * freq * 3 * t) * np.exp(-t * 5.5)
             + 0.08 * np.sin(2 * np.pi * freq * 4 * t) * np.exp(-t * 8))
    elif kind == "flauta":
        vib = 1 + 0.004 * np.sin(2 * np.pi * 5.2 * t)
        env = np.minimum(1.0, t / 0.09) * np.exp(-t * 0.55)
        v = (np.sin(2 * np.pi * freq * vib * t)
             + 0.12 * np.sin(2 * np.pi * freq * 2 * vib * t))
    elif kind == "synth":
        env = np.exp(-t * 3.4) * (1 - np.exp(-t * 60))
        v = (np.sin(2 * np.pi * freq * t)
             + 0.3 * np.sin(2 * np.pi * freq * 1.5 * t) * np.exp(-t * 4))
    elif kind == "bajo":
        env = np.minimum(1.0, t / 0.02) * np.exp(-t * 1.1)
        v = np.sin(2 * np.pi * freq * t) + 0.35 * np.sin(2 * np.pi * freq * 2 * t)
    else:  # seno genérico
        env = np.exp(-t * 2.0) * (1 - np.exp(-t * 60))
        v = np.sin(2 * np.pi * freq * t)
    gl = gain * (1.0 - max(0.0, pan)) ** 0.7
    gr = gain * (1.0 + min(0.0, pan)) ** 0.7
    buf[i0:i0 + n, 0] += v * gl
    buf[i0:i0 + n, 1] += v * gr


def pad_acorde(buf, t0, dur_n, midis, gain, kind):
    N = buf.shape[0]
    i0 = int(t0 * SR)
    n = min(int(dur_n * SR), N - i0)
    if n <= 0:
        return
    t = np.arange(n) / SR
    env = np.minimum(1.0, t / (dur_n * 0.3)) * np.minimum(1.0, (dur_n - t) / (dur_n * 0.3) + 0.15)
    trem = 0.8 + 0.2 * np.sin(2 * np.pi * 0.09 * (t + t0))
    for j, m in enumerate(midis):
        f0 = float(fm(m))
        det = 1.0 + (j - 1) * 0.0012
        if kind in ("cosmos", "synth"):
            v = np.sin(2 * np.pi * f0 * det * t) + 0.4 * np.sin(2 * np.pi * f0 * 2 * det * t)
        elif kind == "frio":
            v = np.sin(2 * np.pi * f0 * det * t) + 0.15 * np.sin(2 * np.pi * f0 * 3 * det * t)
        elif kind == "dron":
            v = np.sin(2 * np.pi * f0 * t) + 0.3 * np.sin(2 * np.pi * f0 * 0.5 * t)
        elif kind == "cuerdas":
            v = (np.sin(2 * np.pi * f0 * det * t) + 0.5 * np.sin(2 * np.pi * f0 * 2.003 * det * t)
                 + 0.25 * np.sin(2 * np.pi * f0 * 3.01 * det * t))
        else:  # suave / folk / aire
            v = np.sin(2 * np.pi * f0 * det * t) + 0.25 * np.sin(2 * np.pi * f0 * 2 * det * t)
        pan = (j - 1) * 0.35
        buf[i0:i0 + n, 0] += gain * env * trem * v * (1 - max(0.0, pan)) ** 0.7
        buf[i0:i0 + n, 1] += gain * env * trem * v * (1 + min(0.0, pan)) ** 0.7


def ambiente(buf, kind, dur, rng):
    N = buf.shape[0]
    t = np.arange(N) / SR
    if kind in ("olas", "viento"):
        ruido = rng.standard_normal(N)
        # paso bajo simple (media móvil)
        k = 900 if kind == "olas" else 500
        ruido = np.convolve(ruido, np.ones(k) / k, mode="same")
        if kind == "olas":
            g = 0.05 * (0.55 + 0.45 * np.sin(2 * np.pi * 0.09 * t)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.023 * t + 1.7))
        else:
            g = 0.038 * (0.5 + 0.5 * np.sin(2 * np.pi * 0.05 * t + 0.6)) * (0.7 + 0.3 * np.sin(2 * np.pi * 0.013 * t))
        buf[:, 0] += ruido * g
        buf[:, 1] += np.roll(ruido, 1400) * g
    elif kind == "selva":
        for _ in range(int(dur / 3.5)):
            t0 = rng.uniform(0.5, max(0.6, dur - 1.0))
            n = int(0.16 * SR)
            i0 = int(t0 * SR)
            if i0 + n >= N:
                continue
            tt = np.arange(n) / SR
            f0 = rng.uniform(2300, 3100)
            fr = f0 * (1 + 0.25 * np.sin(2 * np.pi * rng.uniform(18, 30) * tt))
            fase = np.cumsum(fr) / SR
            chirp = np.sin(2 * np.pi * fase) * np.exp(-tt * 16) * 0.028
            buf[i0:i0 + n, 0] += chirp
            buf[i0:i0 + n, 1] += chirp * 0.7


def generar(salida, dur, estilo):
    partes = os.path.normpath(salida).split(os.sep)
    vid = partes[-2] if len(partes) >= 2 else ""
    T = TEMAS.get(vid, ESTILO_FALLBACK)
    seed = int(hashlib.sha256((vid or estilo).encode()).hexdigest()[:8], 16)
    rng = np.random.default_rng(seed)
    N = int(SR * dur)
    buf = np.zeros((N, 2), dtype=np.float64)
    beat, bpb = T["beat"], T["bpb"]
    bar_dur = beat * bpb
    nbars = int(dur / bar_dur) + 1
    prog = T["prog"]
    esc = T["esc"]
    ton = T["ton"]
    # escala completa (2 octavas desde la tónica de melodía)
    pool = sorted({ton + e for e in esc} | {ton + 12 + e for e in esc} | {ton - 12 + e for e in esc if ton - 12 + e >= ton - 7})
    # ---- motivo de 2 compases (único por semilla) y sus variaciones
    def gen_motivo():
        notas = []
        grado = int(rng.integers(2, 6))
        pasos = bpb * 2
        for s in range(pasos):
            if rng.random() < T["den"]:
                grado += int(rng.choice([-2, -1, -1, 0, 1, 1, 2, 3]))
                grado = max(0, min(len(pool) - 1, grado))
                ln = 1.0 if rng.random() > 0.25 else 2.0
                notas.append((s, pool[grado], ln))
        return notas
    motivo = gen_motivo()
    for bar in range(nbars):
        tb = bar * bar_dur
        bajo, acorde = prog[bar % len(prog)]
        # bajo en el tiempo 1 (y 3 en 4/4 suave)
        nota(buf, tb, beat * 1.5, float(fm(bajo)), 0.34, "bajo")
        if bpb == 4:
            nota(buf, tb + 2 * beat, beat * 1.3, float(fm(bajo + 7)), 0.22, "bajo")
        # pad del acorde
        pad_acorde(buf, tb, bar_dur * 1.02, acorde, 0.075, T["pad"])
        # arpegio suave del acorde en tiempos débiles (solo algunos temas)
        if T["lead"] in ("piano", "bell") and rng.random() < 0.8:
            for k, m in enumerate(acorde):
                nota(buf, tb + (k + 1) * beat * 0.98, beat * 0.9, float(fm(m + 12)), 0.05, T["lead"], pan=(k - 1) * 0.2)
        # melodía: el motivo dura 2 compases; el compás par toca la primera
        # mitad y el impar la segunda. En repeticiones alternas, la segunda
        # mitad sube un grado de la escala (variación simple y musical).
        par = (bar // 2) % 2
        for (s, midi, ln) in motivo:
            if bar % 2 == 0 and s >= bpb:
                continue
            if bar % 2 == 1 and s < bpb:
                continue
            ss = s - (bpb if bar % 2 == 1 else 0)
            m2 = midi
            if par == 1 and bar % 2 == 1:
                i = pool.index(midi) if midi in pool else -1
                if 0 <= i < len(pool) - 1:
                    m2 = pool[i + 1]
            nota(buf, tb + ss * beat, ln * beat * 1.05, float(fm(m2)), 0.16, T["lead"], pan=float(rng.uniform(-0.15, 0.15)))
    ambiente(buf, T["amb"], dur, rng)
    # normalización y fades
    peak = np.max(np.abs(buf)) or 1.0
    g = 0.55 / peak
    t = np.arange(N) / SR
    fade = np.minimum(1.0, t / 0.4) * np.minimum(1.0, np.maximum(0.0, (dur - t) / 2.5))
    out = np.clip(buf * g * fade[:, None], -1, 1)
    pcm = (out * 32767).astype(np.int16)
    with wave.open(salida, "wb") as w:
        w.setnchannels(2)
        w.setsampwidth(2)
        w.setframerate(SR)
        w.writeframes(pcm.tobytes())
    print("OK v3", salida, dur, "s", vid or estilo, T["lead"])


if __name__ == "__main__":
    generar(sys.argv[1], float(sys.argv[2]), sys.argv[3] if len(sys.argv) > 3 else "")
