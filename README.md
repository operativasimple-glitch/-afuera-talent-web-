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
| Panel de salidas de la portada | `src/content.js` (filas) y `src/components/Board.astro` |
| Estructura de la página | `src/components/Home.astro` |
| Formulario de contacto | `src/components/Contact.astro` |
| Colores, tipografía y diseño | `src/styles/global.css` |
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

- Comprar el dominio y crear el correo `hola@afueratalent.com`.
- Crear las cuentas @afueratalent en Instagram y TikTok.
- Añadir fotos o vídeos reales de los creadores cuando los haya.
- Aviso legal y política de privacidad cuando la empresa esté registrada.
