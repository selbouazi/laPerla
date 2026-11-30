# La Perla · web

Landing estática centrada en el **catering para celebraciones**, con la pastelería, la panadería y la cafetería en segundo plano. Está hecha con React, Vite y Tailwind 4, en castellano, catalán y árabe (este último de derecha a izquierda).

## Comandos

```powershell
npm install
npm run dev        # desarrollo en http://localhost:5173
npm run build      # genera dist/
npm run preview    # sirve dist/ en http://localhost:4173
npm run images     # regenera public/img desde source/catalogo
npm run shots      # capturas a 1440 y 390 px en shots/ (con preview en marcha)
npm run audit      # axe + Lighthouse en reports/ (con preview en marcha)
```

`shots` y `audit` usan el Chromium de Playwright instalado en `node_modules` (`PLAYWRIGHT_BROWSERS_PATH=0`). Si se reinstala, hay que volver a descargarlo:

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = '0'; npx playwright install chromium
```

## Dónde cambiar las cosas

- Textos, teléfonos, horarios, precios y traducciones: `src/content.js`.
- Qué foto va en cada sitio: `scripts/images.mjs`, y después `npm run images`.
- Colores y tipografías: `src/index.css` (bloque `@theme`).
- Metaetiquetas, JSON-LD y dominio: `index.html`.

## Desplegar en Vercel

1. Sube la carpeta a un repositorio de GitHub. `.gitignore` ya excluye `node_modules`, `dist` y las fotos originales.
2. En vercel.com, elige *Add New → Project*, importa el repositorio y deja la configuración que detecta: framework Vite, build `npm run build` y salida `dist`.
3. Si hay dominio propio, se añade en *Settings → Domains*. Después hay que cambiar `laperla-elvendrell.vercel.app` en `index.html` (canonical, `og:image` y JSON-LD) por el dominio real.

## Pendientes

- **Fotos:** las de pan del catálogo parecen sacadas de internet (una lleva marca de agua). Hay que sustituirlas por fotos propias o confirmar que se pueden usar. También faltan fotos de la cafetería y los originales sin franja negra.
- **WhatsApp del catering:** el formulario envía al 722 44 49 67, el único WhatsApp confirmado. Hay que confirmar si el catering usa ese número u otro.
- **Detalles del catering:** pedido mínimo, antelación, zona de reparto y si sirven a domicilio. No se han publicado porque no están confirmados.
- **Nombres de las pastas:** el catálogo solo trae fotos y el precio por kilo.
- **Traducciones al catalán y al árabe:** hay que pedir que una persona nativa las revise.
- **Redes:** la sección «Síguenos» y el pie enlazan a @pastelerialaperlaelvendrell._ y a @cafeterialaperla_elvendrell. Hay que confirmar con el cliente que la cuenta oficial es la que termina en «._», porque también existe @pastelerialaperlaelvendrell. No se ha encontrado ninguna cuenta de TikTok; para añadirla, rellena `handle` y `url` en `business.social` dentro de `src/content.js` y aparecerá sola.
- **Textos legales:** las páginas `/aviso-legal`, `/privacidad` y `/cookies` están hechas (textos en `src/legal.js`), pero faltan el nombre o razón social del titular, el NIF y un correo de contacto. Se rellenan en `business.legal`, dentro de `src/content.js`; mientras tanto aparece «[PENDIENTE]». Los textos son una plantilla: conviene que los revise un gestor o asesor antes de publicar.
- **Cookies:** la web no usa analítica ni publicidad. El mapa de Google instala cookies de terceros, así que solo se carga cuando el visitante acepta en el aviso de cookies; desde entonces aparece siempre cargado. La decisión se puede cambiar con «Configurar cookies» en el pie.
- **Reseñas:** la sección enlaza a la ficha real de Google (4,9 con 35 opiniones) para verlas todas y para escribir una. Hay una reseña destacada; para añadir más, copia el texto de Google en `business.reviews` (`src/content.js`) y, si quieres que lleve a esa reseña concreta, pega su enlace de «Compartir» en `url`. Si cambian la nota o el número de opiniones, actualiza `business.rating`.
- **Dominio** y logotipo en vector, si existe.
- **Ficha de Google:** corregir la descripción equivocada (la de la tienda de lencería).
