# Invitación de quince años

Página estática hecha con HTML, CSS y JavaScript. No necesita instalación, servidor ni dependencias para publicarse en GitHub Pages.

## Personalización rápida

1. Reemplaza los archivos `.svg` de `assets/fotos/` por tus fotos `.jpg`, `.png` o `.webp`; conserva los nombres o actualiza el atributo `src` correspondiente en `index.html`.
2. Cambia el nombre, los textos, los padres, el salón, la dirección, Google Maps, el QR y el álbum en `index.html`.
3. En `script.js`, actualiza `eventDate` con el formato `AAAA-MM-DDTHH:MM:SS±HH:MM`, incluyendo el desfase UTC de la ciudad. Cambia el objeto de `tracks` para agregar título, artista y MP3.
4. Para añadir canciones, copia cada MP3 en `assets/audio/` y agrega su objeto `{ title, artist, src }` al arreglo `tracks` de `script.js`.
5. Para cambiar la galería, edita sus tarjetas `<figure class="polaroid">` en `index.html`: reemplaza `src` y el pie, duplica una tarjeta para añadir otra o elimina la que no quieras.
6. Reemplaza `assets/qr/qr-fotos.svg` por tu QR. Si usas `qr-fotos.png`, actualiza el `src` de la imagen QR en `index.html`.

Los nombres, fecha, dirección y enlaces actuales son ejemplos; sustitúyelos antes de compartir la invitación. Las rutas de archivos están escritas de forma relativa para que funcionen localmente y dentro de un proyecto publicado en GitHub Pages.

## Publicar gratis en GitHub Pages

1. Crea un repositorio en GitHub y sube `index.html`, `styles.css`, `script.js`, `README.md` y la carpeta `assets/`.
2. En el repositorio abre **Settings → Pages**.
3. En **Build and deployment**, selecciona **Deploy from a branch**, elige `main` y la carpeta `/(root)`, y pulsa **Save**.
4. Espera a que GitHub termine la publicación. La URL aparecerá en esa misma sección de Pages.

Se puede previsualizar abriendo `index.html` en el navegador. Para escuchar una canción, añade el MP3 indicado en `assets/audio/`. Las tipografías Google Fonts se cargan desde Internet; si quieres que también sean autónomas, elimina el `@import` de `styles.css` y se usarán las tipografías de respaldo del sistema.
