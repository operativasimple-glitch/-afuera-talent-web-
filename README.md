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

Cualquier hosting de webs estáticas sirve. La forma más sencilla:

1. Sube este repositorio a GitHub.
2. En Netlify o Vercel, crea un sitio nuevo desde ese repositorio.
3. Comando de build: `npm run build`. Carpeta a publicar: `dist`.
4. Conecta el dominio `afueratalent.com` desde el panel del hosting.

## Pendiente

- Confirmar entre los socios las condiciones que se publican (20 % de comisión, cobro en 15 días, 12 meses con salida a los 3, sin exclusividad fuera de campañas). Ahora son una propuesta.
- Cuando entre un creador, añadir su asiento a `SEATS.taken`.

- Comprar el dominio y crear el correo `hola@afueratalent.com`.
- Crear las cuentas @afueratalent en Instagram y TikTok.
- Añadir fotos o vídeos reales de los creadores cuando los haya.
- Aviso legal y política de privacidad cuando la empresa esté registrada.
