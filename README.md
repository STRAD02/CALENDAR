# Calendario de diciembre ❤️

Calendario web de 31 días con detalles personales: fotografías, audios, frases, canciones, videos y cartas. No incluye retos ni actividades.

## Para personalizar
Edita `content.js`. Cada día puede tener uno de estos tipos:
- `frase` o `carta`: solo texto.
- `foto`: agrega `archivo: "assets/mi-foto.jpg"`.
- `audio`: agrega `archivo: "assets/mi-audio.mp3"`.
- `video`: agrega `archivo: "assets/mi-video.mp4"`.
- `cancion`: agrega `url: "https://..."` (Spotify, YouTube, etc.).

Guarda fotos, audios y videos dentro de `assets/`. Cambia títulos y mensajes en `content.js`.

## Para que no se sienta repetitivo
Cada vez que se abre un día, la web elige al azar una de cuatro presentaciones visuales y una frase introductoria. El contenido personal del día se mantiene igual, pero la forma de mostrarlo cambia. También se pausa el audio/video al cerrar la sorpresa.

## Año y desbloqueo
En `script.js`, `currentYear` está configurado en 2026. Cada casilla se abre automáticamente desde su fecha local. Para usarlo otro año, cambia ese valor.

## Publicar en GitHub Pages
1. Crea un repositorio en GitHub y sube todos los archivos y la carpeta `assets`.
2. En **Settings → Pages**, elige **Deploy from a branch**.
3. Selecciona `main` y `/ (root)`, y guarda.

## Privacidad
GitHub Pages publica los archivos del sitio. No subas fotos, audios o videos privados que no quieras que otras personas puedan ver o descargar.
