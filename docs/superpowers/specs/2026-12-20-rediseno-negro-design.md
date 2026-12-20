# Rediseño: negro, degradado de atardecer y 3D

Fecha: 2026-12-20 · Estado: aprobado (sustituye a la propuesta "terminal de aeropuerto", descartada)

## Intención

Que la web parezca de una empresa seria y cuidada y dé confianza a creadores y marcas. El dueño lo resume así: negro, degradados de color y 3D, una web profesional. Paleta pedida: rojo, naranja, amarillo y rosa, en degradado.

## Objetivos

- Fondo negro en toda la página; el color llega como luz (halos y bordes en degradado), no como bandas.
- Un elemento 3D memorable en la portada: un globo terráqueo que gira con arcos de luz entre ciudades.
- Profundidad en los vídeos de ejemplo (móviles en 3D) y en la tarjeta de embarque (cristal).
- Sigue siendo bilingüe, accesible, rápida y estática; sin librerías 3D.

## No objetivos

- No cambiar los textos de `src/content.js` (solo se añaden claves si el diseño las necesita, en los dos idiomas).
- No cambiar el comportamiento: selección de asiento, chip de asiento en el formulario, copiar email, envío por `mailto:`.

## Anti-objetivos

- Que parezca un juego o una plantilla genérica.
- Degradados chillones que cansen o tapen el texto.
- Que el globo vaya a tirones en móvil o gaste batería cuando no se ve.

## Enfoques

1. **Globo 3D dibujado a mano en un `<canvas>` (elegido).** Puntos sobre una esfera con la forma de los continentes, arcos entre ciudades, sin librerías. Ligero y fluido; el resultado depende de nuestro dibujo.
2. Escena con Three.js. Más posibilidades (luces, materiales), pero añade unos 150 KB y una dependencia.
3. Solo efectos de profundidad con CSS (sin globo). Lo más ligero, pero no da el "3D" que se pidió.

## Decisiones

- **Paleta:** negro `#000`, texto blanco y gris cálido. Degradado de atardecer: rosa → rojo → naranja → amarillo.
- **Letra:** solo Archivo, en grosores algo más finos que ahora para los titulares.
- **Portada:** titular, subtítulo y botones sobre el globo girando, con un halo del degradado detrás. El panel de salidas desaparece como panel: sus rutas (hora, ciudad, historia, estado) pasan a ser los destinos del globo y se van mostrando una a una con su arco iluminado. Con movimiento reducido, el globo queda quieto. Se pausa cuando no se ve.
- **Dos caminos:** tarjetas de cristal oscuro con borde en degradado.
- **Vídeos de ejemplo:** móviles en 3D, inclinados, que se enderezan al pasar el ratón; pantallas con el degradado.
- **Primer embarque:** mapa de asientos y tarjeta de embarque en cristal oscuro con borde en degradado; asiento elegido relleno con el degradado.
- **Condiciones:** tabla limpia con líneas finas, sin billete.
- **Marcas, preguntas, contacto y pie:** sobre negro, sin bandas de color.
- **Orden de trabajo:** primero la portada y una captura para el dueño; después el resto.

## Lo que queda al constructor

- Tonos exactos del degradado, tamaños, espaciados.
- Datos de los continentes para el globo (generados una vez a partir de Natural Earth, dominio público) y su formato.
- Ciudades de origen de los arcos.

## Verificación

- `npm run build` sin errores.
- Capturas en portátil (1280 px) y móvil (390 px), en español e inglés, sin errores en la consola ni desbordes horizontales.
- Movimiento reducido, foco con teclado y contraste revisados.
