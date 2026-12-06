# Línea de render en GitHub Actions (sin tarjeta)

Paquete listo para subir a **tu** cuenta de GitHub: usa los minutos gratuitos
de GitHub Actions (2.000 min/mes en repos privados) como una línea más de
render de videos cartoon, igual a la que ya corre en la VM de Romo.

## Qué trae

- `motor/` — el motor completo: personajes chibi de cabeza grande
  (`html/core_chars.js`), utilidades y Three.js, una escena de ejemplo
  (`html/escena_prueba.js`), guion de ejemplo (`canales/prueba.json`),
  TTS con la voz Jorge de edge-tts, música generada por video, mezcla de
  audio v2 (−14,8 LUFS, música ~20 dB bajo la voz), render de fotogramas
  con Chrome headless y verificación automática del MP4 final.
- `.github/workflows/render.yml` — el workflow: un lanzamiento renderiza
  **1 video** y lo sube como *artifact* descargable.
- El video de prueba es **`prueba`** («La semilla que se convirtió en
  árbol», ~65 s): sirve para validar que todo funciona en tu cuenta.

## Cómo se usa (una sola vez)

1. Entra a **github.com** con tu cuenta y crea un repositorio **privado**
   (por ejemplo `render-videos`).
2. Sube **todo el contenido de esta carpeta** al repositorio (incluida la
   carpeta `.github`). Puedes hacerlo desde la web con «uploading an
   existing file» o con git, como prefieras.
3. En el repo, ve a la pestaña **Actions** y acepta habilitar los workflows
   si GitHub lo pide.

## Cómo lanzar un video

1. **Actions → Render de video cartoon → Run workflow**.
2. En el campo `id` deja **`prueba`** para la primera validación (después
   será el nombre del guion que quieras renderizar, sin `.json`).
3. Espera a que termine (verde). Abre la ejecución y descarga el artifact
   **`video-prueba`**: dentro está el MP4 en 1080×1920, listo para subir.

## La cuenta de minutos (estimado)

- Gratis: **2.000 minutos/mes** de runner Linux (4 vCPU / 16 GB).
- Cada video de ~1 minuto tarda **~15–25 min** de runner (estimado: en un
  runner de 4 vCPU el render por fotogramas va más rápido que en la VM de
  Romo, pero la cifra exacta se confirma con la primera ejecución real).
- Eso da **~80–130 videos al mes** teóricos solo con esta línea, sin pagar
  nada y sin tarjeta. Es un estimado, no una garantía: depende del tema y
  de la cola de GitHub.

## Para hacer más videos

Cada video nuevo necesita dos archivos con el mismo `id`:

- `motor/canales/<id>.json` — canal, título, las 8 frases, los subtítulos
  en pantalla y el estilo de música (mira `prueba.json` como plantilla).
- `motor/html/escena_<id>.js` — la escena 3D del tema (8 planos distintos,
  personajes del core, cierre en bucle).

Romo puede preparar esos pares desde la línea local y tú solo lanzas el
workflow con ese `id`.

## Notas

- No hay secretos ni llaves en este paquete: la voz sale de edge-tts
  (servicio público de Microsoft) y todo lo demás corre dentro del runner.
- Si un lanzamiento falla, el paso en rojo dice en qué etapa cayó (audio,
  fotogramas, montaje o verificación) — pásale ese texto a Romo.
- Los artifacts se borran solos a los 7 días: descarga el MP4 cuando termine.
