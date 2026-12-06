#!/usr/bin/env python3
"""Genera MP3 de narración con edge-tts.

Versión para GitHub Actions (y cualquier Linux con salida directa a internet):
- El proxy es OPCIONAL: si existe HTTPS_PROXY en el entorno se usa; si no, la
  conexión es directa (en los runners de GitHub no hace falta proxy).
- El parche de CA solo se aplica si existe el bundle indicado en
  EDGE_TTS_CA_BUNDLE (en la VM de Romo sí; en GitHub no, y no hace falta).

Uso: tts_gen.py <voz> <salida.mp3> <texto> [rate] [pitch]
     tts_gen.py --jobs <jobs.json>   # {"voz":..., "rate":..., "escenas":[{"texto","salida"}]}
"""
import asyncio
import json
import os
import ssl
import sys

# --- Parche del websocket de aiohttp (igual que en la línea local) ----------
# El front-end de Microsoft puede devolver el 101 con
# "Connection: keep-alive, Upgrade" y aiohttp exige igualdad exacta con
# "upgrade". Se relaja SOLO esa comprobación a "contiene upgrade".
try:
    import inspect
    import textwrap

    import aiohttp.client as _ac

    _src = textwrap.dedent(inspect.getsource(_ac.ClientSession._ws_connect))
    _old = 'if resp.headers.get(hdrs.CONNECTION, "").lower() != "upgrade":'
    _new = 'if "upgrade" not in resp.headers.get(hdrs.CONNECTION, "").lower():'
    if _old in _src:
        _ns = dict(_ac.__dict__)
        exec(compile(_src.replace(_old, _new), "<_ws_connect parcheado>", "exec"), _ns)
        _ac.ClientSession._ws_connect = _ns["_ws_connect"]
except Exception as _e:  # si aiohttp cambia, seguimos sin parche
    print("aviso: parche ws no aplicado:", _e, file=sys.stderr)

# --- CA opcional -------------------------------------------------------------
_ca = os.environ.get("EDGE_TTS_CA_BUNDLE", "")
if _ca and os.path.exists(_ca):
    import edge_tts.communicate as _comm
    import edge_tts.network as _net

    _ctx = ssl.create_default_context(cafile=_ca)
    _net.SSL_CTX = _ctx
    _comm.SSL_CTX = _ctx

import edge_tts


async def gen(voice: str, text: str, out: str, proxy: str, rate: str = "+0%", pitch: str = "+0Hz") -> None:
    comm = edge_tts.Communicate(text, voice, proxy=proxy or None, rate=rate, pitch=pitch)
    await comm.save(out)


def main() -> int:
    proxy = os.environ.get("HTTPS_PROXY", "")
    if sys.argv[1] == "--jobs":
        jobs = json.load(open(sys.argv[2], encoding="utf-8"))
        voice = jobs["voz"]
        rate = jobs.get("rate", "+0%")
        for j in jobs["escenas"]:
            asyncio.run(gen(voice, j["texto"], j["salida"], proxy, j.get("rate", rate)))
            print("OK", j["salida"])
    else:
        voice, out, text = sys.argv[1], sys.argv[2], sys.argv[3]
        rate = sys.argv[4] if len(sys.argv) > 4 else "+0%"
        pitch = sys.argv[5] if len(sys.argv) > 5 else "+0Hz"
        asyncio.run(gen(voice, text, out, proxy, rate, pitch))
        print("OK", out)
    return 0


if __name__ == "__main__":
    sys.exit(main())
