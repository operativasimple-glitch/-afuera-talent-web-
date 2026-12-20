# Afuera Talent · web

Web de la agencia, hecha con [Astro](https://astro.build). Es una web estática en español (`/`) e inglés (`/en/`).

## Trabajar en local

Necesitas Node 18 o superior.

```bash
npm install
npm run dev       # abre http://localhost:4321
npm run build     # genera la web final en dist/
```

## Dónde se cambia cada cosa

| Qué | Archivo |
| --- | --- |
| Todos los textos (español e inglés), email y redes | `src/content.js` |
| Globo de la portada: rutas y textos | `src/content.js` (filas de `board` y `ROUTES`, en el mismo orden) y `src/components/Globe.astro` |
| Continentes del globo | `src/globe/land.js` (generado a partir de Natural Earth) |
| Vídeos de ejemplo ("Así se ve una campaña") | `src/content.js` (`reels`) y `src/components/Reels.astro` |
| Plazas del primer grupo y asientos ocupados | `src/content.js` (`SEATS`) y `src/components/Seats.astro` |
| Condiciones para creadores | `src/content.js` (`fare`) |
| Estructura de la página | `src/components/Home.astro` |
| Formulario de contacto | `src/components/Contact.astro` |
| Colores (negro y degradado de atardecer), tipografía y diseño | `src/styles/global.css` (variables al principio) |
| Dominio | `astro.config.mjs` (`site`) |

## Formulario

Mientras `FORM_ENDPOINT` esté vacío en `src/components/Contact.astro`, el formulario abre el correo del visitante con el mensaje ya escrito para `hola@afueratalent.com`.

Para que envíe directamente:

1. Crea una cuenta gratuita en Formspree y un formulario nuevo.
2. Copia su dirección (algo como `https://formspree.io/f/xxxxxx`).
3. Pégala en `FORM_ENDPOINT` y vuelve a publicar.

## Publicarla

La web ya trae `netlify.toml`, así que en Netlify no hay que configurar nada:

1. Entra en netlify.com con tu cuenta de GitHub.
2. "Add new site" > "Import an existing project" > GitHub > este repositorio.
3. Pulsa "Deploy". Sale en una dirección del tipo `algo.netlify.app`.
4. Cada vez que se suba un cambio a `main`, la web se actualiza sola.
5. Cuando tengáis `afueratalent.com`, conéctalo en "Domain management".

Vercel y Cloudflare Pages también sirven: detectan Astro solos (build `npm run build`, carpeta `dist`).

### Antes de que la vea todo el mundo

- `INDEXABLE` en `src/content.js` está en `false`: la web funciona, pero pide a Google que no la muestre. Ponedlo en `true` cuando el correo funcione y las condiciones estén confirmadas.
- Si cambia el dominio, cambiad `site` en `astro.config.mjs` (se usa para la imagen al compartir el enlace, `public/og.jpg`).

## Pendiente

- Confirmar entre los socios las condiciones que se publican (20 % de comisión, cobro en 15 días, 12 meses con salida a los 3, sin exclusividad fuera de campañas). Ahora son una propuesta.
- Cuando entre un creador, añadir su asiento a `SEATS.taken`.

- Comprar el dominio y crear el correo `hola@afueratalent.com`.
- Crear las cuentas @afueratalent en Instagram y TikTok.
- Añadir fotos o vídeos reales de los creadores cuando los haya.
- Aviso legal y política de privacidad cuando la empresa esté registrada.
