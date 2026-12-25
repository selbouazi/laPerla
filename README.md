# La Perla · web

Landing centrada en la **organización de Sabe3** (la celebración del nacimiento, a los siete días): salón, decoración, mesas y comida tradicional. La pastelería, la panadería y la cafetería van en segundo plano. Está hecha con React, Vite, Tailwind 4 y Motion, en castellano, catalán y árabe (este último de derecha a izquierda).

El diseño es oscuro y cálido, con dorado, terracota, azul, azafrán y verde sobre un mosaico marroquí dibujado en CSS (`zellige` en `src/index.css`). Piezas principales:

- **Portada:** un arco con el vídeo del salón que al bajar se abre a pantalla completa (`Hero.jsx` y `.portal` en `index.css`).
- **Monta tu Sabe3:** configurador cuyo fondo toma los colores de la foto elegida (`Configurator.jsx`).
- **Platos que ruedan:** cuatro platos recortados en círculo, cada uno con su color (`Plates.jsx`).
- **Calculadora del séptimo día:** del nacimiento a la fecha del Sabe3, que pasa al presupuesto (`SeventhDay.jsx`). Cuenta el día del nacimiento como el primero; se cambia en `src/dates.js`. PENDIENTE: confirmarlo con el cliente.
- **Galería:** empieza con una foto a pantalla completa que se encoge hasta su sitio (`Gallery.jsx`).
- **Vitrina:** dos filas de pastas que se cruzan al bajar (`Shop.jsx`).

## Comandos

```powershell
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4173
npm run images     # regenera public/img desde source/eventos y source/catalogo
node scripts/media.mjs  # platos recortados y vitrina de pastas
npm run shots      # capturas a 1440 y 390 px en shots/ (con preview en marcha)
npm run audit      # axe + Lighthouse en reports/ (con preview en marcha)
```

`shots` y `audit` usan el Chromium de Playwright instalado en `node_modules` (`PLAYWRIGHT_BROWSERS_PATH=0`). Si se reinstala, hay que volver a descargarlo:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = '0'; npx playwright install chromium
```

Las fotos y el vídeo originales están en `source/` y no se suben a GitHub porque pesan mucho. Lo que usa la web ya está optimizado en `public/`.

## Vídeos

- `public/video/salon-ancho.mp4` y `salon-alto.mp4`: bucles de portada a cámara lenta (escritorio y móvil), sin personas, sin sonido y sin subtítulos. Se descargan después de cargar la página.
- `public/video/sabe3-previa.mp4`: vista previa sin sonido de la sección del vídeo. Solo se descarga al acercarse.
- `public/video/sabe3-film.mp4`: el vídeo completo con sonido. Solo se descarga cuando alguien le da al play.

Para regenerarlos desde el original (`source/eventos/sabe3-original.mp4`) hace falta ffmpeg:

```powershell
ffmpeg -i source/eventos/sabe3-original.mp4 -vf "scale=600:-2,format=yuv420p" -c:v libx264 -crf 30 -preset slow -c:a aac -b:a 96k -movflags +faststart public/video/sabe3-film.mp4
```

## Música

La canción está en `public/musica.mp3` y se controla desde `business.music` en `src/content.js`:

- Nunca suena sola. Se pone con el altavoz de la píldora de la portada, con el botón «Música» (escritorio) o desde la barra inferior (móvil).
- No se descarga hasta que alguien pulsa play, así que no afecta a la velocidad.
- **Para quitarla:** deja `src: ''`. Los botones desaparecen solos.
- **Para cambiarla:** sustituye `public/musica.mp3` y actualiza `credit`, que se muestra en el pie.

## Dónde cambiar las cosas

- Textos, teléfonos, horarios, precios, redes y traducciones: `src/content.js`.
- Qué foto va en cada sitio: `scripts/images.mjs` (y `images` en `src/content.js`), y después `npm run images`.
- Colores, tipografías y la animación de la portada: `src/index.css` y `src/components/Hero.jsx`.
- Metaetiquetas, JSON-LD y dominio: `index.html`.

## Desplegar en Vercel

1. El repositorio está en GitHub (`selbouazi/laPerla`). La web publicada sale de `main`; se trabaja en `integracion`.
2. En vercel.com, elige *Add New → Project*, importa el repositorio y deja la configuración que detecta: framework Vite, build `npm run build` y salida `dist`.
3. Si hay dominio propio, se añade en *Settings → Domains*. Después hay que cambiar `laperla-elvendrell.vercel.app` en `index.html` (canonical, `og:image` y JSON-LD) por el dominio real.

## Pendientes

- **Música:** el audio viene de TikTok. Falta saber título y artista para el crédito y confirmar que se puede usar (si es una canción comercial, puede necesitar licencia). Mientras tanto el pie muestra «[PENDIENTE]».
- **Nombre de un bebé en las fotos:** en la decoración y en una tarjeta de mesa se lee «Bautizo Iyad». Conviene confirmar que esa familia está de acuerdo en que salga en la web, o cambiar esas fotos.
- **Salón:** el vídeo dice que se encargan también del alquiler del salón. Hay que confirmar si el salón es suyo o alquilado, y si se puede hacer el Sabe3 en otro sitio.
- **Condiciones del Sabe3:** precio orientativo, mínimo de invitados y antelación. No se han publicado porque no están confirmados.
- **WhatsApp:** el formulario envía al 722 44 49 67, el único WhatsApp confirmado. Hay que confirmar si los Sabe3 usan ese número u otro.
- **Fotos de pan:** las del catálogo parecen sacadas de internet (una lleva marca de agua). Hay que sustituirlas por fotos propias o confirmar que se pueden usar.
- **Traducciones al catalán y al árabe:** hay que pedir que una persona nativa las revise.
- **Redes:** TikTok @laperla_panaderia está comprobado. Falta confirmar cuál es el Instagram oficial de la pastelería: está enlazado @pastelerialaperlaelvendrell._, pero también existe @pastelerialaperlaelvendrell.
- **Textos legales:** las páginas `/aviso-legal`, `/privacidad` y `/cookies` están hechas (textos en `src/legal.js`), pero faltan el nombre o razón social del titular, el NIF y un correo de contacto. Se rellenan en `business.legal`, dentro de `src/content.js`; mientras tanto aparece «[PENDIENTE]». Conviene que los revise un gestor o asesor antes de publicar.
- **Reseñas:** la sección enlaza a la ficha real de Google (4,9 con 35 opiniones). Para destacar más reseñas, copia su texto en `business.reviews` y, si quieres que lleve a esa reseña concreta, pega su enlace de «Compartir» en `url`.
- **Dominio**, logotipo en vector y corregir la descripción equivocada de la ficha de Google (la de la tienda de lencería).
