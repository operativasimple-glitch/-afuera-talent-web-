# Rediseño negro con degradado y globo 3D · Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Pasar la web a fondo negro con un degradado de atardecer (rosa, rojo, naranja, amarillo) y un globo 3D en la portada, sin cambiar textos ni comportamiento.

**Architecture:** Astro estático. Tokens en `src/styles/global.css`. El globo es un componente `Globe.astro` con un `<canvas>` y un script de navegador sin dependencias; los continentes vienen de un mapa de bits codificado en `src/globe/land.js`, generado una vez desde Natural Earth.

**Tech Stack:** Astro 5, CSS, Canvas 2D. Verificación con Playwright (preinstalado en el entorno, fuera del proyecto).

**Spec:** `docs/superpowers/specs/2026-12-20-rediseno-negro-design.md`

## Global Constraints

- Textos existentes de `src/content.js` sin cambios; claves nuevas siempre en `es` y `en`.
- Sin dependencias nuevas en `package.json`.
- Fondo negro en todas las secciones; ninguna banda de color claro.
- Contraste de texto ≥ 4.5:1.
- Comportamiento intacto: asiento → tarjeta → chip del formulario; copiar email; `mailto:`.
- Movimiento reducido: nada se anima sola (globo quieto).

## Tokens (decididos)

| Token | Valor | Uso |
| --- | --- | --- |
| `--bg` | `#000000` | fondo |
| `--bg-2` | `#0d0c0f` | superficies (tarjetas de cristal, campos) |
| `--line` | `rgba(255,255,255,.12)` | líneas finas |
| `--text` | `#ffffff` | texto |
| `--text-soft` | `#b3aca6` | texto secundario |
| `--pink` `--red` `--orange` `--yellow` | `#ff4fa3` `#ff3b30` `#ff7a1a` `#ffc93c` | paradas del degradado |
| `--sunset` | `linear-gradient(100deg, var(--pink), var(--red) 35%, var(--orange) 65%, var(--yellow))` | botones principales, bordes, asiento elegido |

Anillo de foco: `--yellow`.

## Review Focus

1. Pestaña en segundo plano o globo fuera de la vista: la animación se detiene (no gasta batería). → revisión manual en Task 2 (no hay prueba automática sin código solo para pruebas).
2. Pantalla de 320 px en inglés: nada se sale. → Task 5.
3. Movimiento reducido: el globo no cambia entre dos fotogramas. → Task 2.
4. Texto sobre el halo de degradado: sigue legible (el halo va detrás y apagado). → Task 2, captura.
5. Asiento ocupado 1A: nota del fundador y sin botón de reservar. → Task 4.

## Archivo de pruebas

`$SCRATCH/check2.mjs` (fuera del repositorio): arranca `astro preview` en el puerto 4329, ejecuta comprobaciones con nombre, imprime `PASS`/`FAIL` y sale con 1 si alguna falla. Comando de cada tarea:

```bash
cd /home/user/-afuera-talent-web- && npm run build && node $SCRATCH/check2.mjs
```

---

### Task 1: Base negra

**Files:** Modify `src/styles/global.css` (tokens, `body`, botones, cabecera, todas las secciones a negro con lo mínimo para ser legibles), `src/layouts/Base.astro` (`theme-color` `#000000`), `src/components/Home.astro` (clases de botón).

**Interfaces:** Produces: tokens de la tabla; `.btn.sunset` (degradado, texto negro), `.btn.ghost-light` (borde blanco); `.glass` (fondo `--bg-2`, borde de 1 px en degradado con `border-image` o máscara, radio 20 px).

- [ ] **Step 1: Comprobaciones:** `bg-black` (fondo calculado de `body` = `rgb(0, 0, 0)`); `no-light-bands` (ningún hijo directo de `main` ni `footer` con fondo de luminancia > 0.2); `palette-contrast` (`--text`/`--bg`, `--text-soft`/`--bg`, `--text-soft`/`--bg-2` ≥ 4.5; `#000` sobre cada parada ≥ 4.5); `focus-ring` (foco con teclado en un botón de la portada → `outline-color` = `rgb(255, 201, 60)`); `no-console-errors` (`/` y `/en/`).
- [ ] **Step 2: Ejecutar y ver que fallan.**
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Ejecutar y ver que pasan.**
- [ ] **Step 5: Commit** "Base negra con degradado de atardecer".

### Task 2: Portada con globo 3D

**Files:** Create `src/globe/land.js`, `src/components/Globe.astro`. Modify `src/components/Home.astro` (portada: el globo sustituye a `<Board>`), `src/content.js` (`ROUTES`), `src/styles/global.css`. Delete `src/components/Board.astro`.

**Interfaces:**
- `src/globe/land.js` exporta `LAND = { w: 180, h: 90, bits: '<base64>' }`: rejilla de 2°, fila 0 = latitud 90° N, columna 0 = longitud 180° O, bit a 1 = tierra (orden de bits: bit más alto primero).
- `src/content.js` exporta `ROUTES`: para cada fila del panel (mismo orden), `{ from: [lat, lon], to: [lat, lon] }`. Orígenes: Madrid, Ciudad de México, Bogotá, Buenos Aires; destinos: los del panel; "Casa" = Berlín → Madrid.
- `Globe.astro` props `{ b }` (el panel de `content.js`). Pinta `<div class="globe">` con `<canvas aria-hidden="true">`, un pie visible `.route` con la ruta activa (hora, ciudad, historia, estado) y una lista `.sr` con todas las rutas.
- Script: proyección ortográfica, inclinación 18°, giro 6°/s; puntos de tierra de cara (blancos, opacidad según profundidad) y de espalda (apagados); arcos como círculos máximos elevados, con el degradado; la ruta activa cambia cada 3,2 s y su arco brilla; el globo se inclina un poco hacia el puntero. Pausa con `IntersectionObserver` y `visibilitychange`. `prefers-reduced-motion`: un único fotograma, sin rotación ni cambio de ruta. `devicePixelRatio` hasta 2.

- [ ] **Step 1: Comprobaciones:** `globe-draws` (el canvas tiene > 500 píxeles no transparentes tras 1 s); `globe-moves` (dos `toDataURL` con 600 ms de diferencia son distintos); `globe-still-reduced` (con movimiento reducido son iguales); `route-cycles` (el texto de `.route` cambia en 4 s); `routes-list` (`.globe .sr li` = 6 elementos, el primero contiene "Sídney" y "Primer piso compartido"); `no-board` (no existe `.board`).
- [ ] **Step 2: Ejecutar y ver que fallan.**
- [ ] **Step 3: Generar `land.js`** con un script de una sola vez en `$SCRATCH` (paquetes `world-atlas`, `topojson-client`, `d3-geo` instalados en `$SCRATCH`, no en el proyecto; `geoContains` con el centro de cada celda).
- [ ] **Step 4: Implementar** `Globe.astro`, `ROUTES` y la portada (titular y botones a la izquierda, globo a la derecha y detrás; en móvil, globo debajo del titular), halo del degradado detrás del globo con `radial-gradient` desenfocado.
- [ ] **Step 5: Ejecutar y ver que pasan.**
- [ ] **Step 6: Capturas** de la portada (1280 y 390 px) y **enviarlas al dueño antes de seguir**.
- [ ] **Step 7: Commit** "Portada con globo 3D".

### Task 3: Dos caminos y vídeos en 3D

**Files:** Modify `src/components/Home.astro` (`.picks`), `src/components/Reels.astro`, `src/styles/global.css`.

- [ ] **Step 1: Comprobaciones:** `picks-glass` (cada `.pick` tiene fondo `rgb(13, 12, 15)`); `reels-3d` (cada `.reel` tiene `transform` distinto de `none` y su contenedor `perspective` distinto de `none`); `reels-flat-reduced` (con movimiento reducido, `transform` de `.reel` = `none`).
- [ ] **Step 2: Ejecutar y ver que fallan.**
- [ ] **Step 3: Implementar.** Móviles con marco negro, isla, pantallas con el degradado (cada una con su ángulo); inclinación alterna `rotateY(±14deg) rotateX(6deg)` que vuelve a 0 al pasar el ratón o al enfocar.
- [ ] **Step 4: Ejecutar y ver que pasan.**
- [ ] **Step 5: Commit** "Dos caminos de cristal y vídeos en 3D".

### Task 4: Primer embarque y condiciones

**Files:** Modify `src/components/Seats.astro` (clases), `src/components/Home.astro` (condiciones como tabla), `src/styles/global.css`.

Los `id` (`pass`, `pass-seat`, `pass-note`, `pass-book`) y `data-seat`, `data-pick`, `aria-pressed` no cambian.

- [ ] **Step 1: Comprobaciones:** `seat-flow` (clic en 2C → `#pass-seat` = 2C; clic en reservar → `#seat-chip` visible con 2C y `#k-creador` marcado); `seat-taken` (1A → nota visible, botón oculto); `seat-picked-sunset` (el asiento elegido tiene `background-image` con `linear-gradient`); `fare-table` (no existe `.ticket-stub`; `.fare-rows` tiene 6 filas).
- [ ] **Step 2: Ejecutar y ver que fallan** (`seat-picked-sunset`, `fare-table`).
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Ejecutar y ver que pasan.**
- [ ] **Step 5: Commit** "Primer embarque de cristal y condiciones en tabla".

### Task 5: Marcas, preguntas, contacto, pie y repaso

**Files:** Modify `src/styles/global.css`, `src/components/Contact.astro` (si hace falta), `public/favicon.svg`, `README.md` (tabla "Dónde se cambia cada cosa": globo y `ROUTES`).

- [ ] **Step 1: Comprobaciones:** `no-overflow` (`/` y `/en/` a 320, 390 y 1280 px: `scrollWidth` = ancho); `steps-sunset` (los números de los pasos usan el degradado: `background-clip: text`); `contact-still-mails` (formulario válido → `#status` con el texto de `mail`).
- [ ] **Step 2: Ejecutar y ver que fallan** (`steps-sunset`).
- [ ] **Step 3: Implementar.**
- [ ] **Step 4: Ejecutar todo y ver que pasa; capturas finales a 1280 y 390 px.**
- [ ] **Step 5: Commit** "Marcas, preguntas, contacto y pie en negro".
