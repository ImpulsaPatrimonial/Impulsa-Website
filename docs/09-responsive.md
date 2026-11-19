# 09 · Responsive

Referencias visuales en `docs/design-reference/responsive/`:
- `Movil-00-componentes.html` · sistema y componentes globales a 390 px
- `Movil-01…09-*.html` · cada página a 390 px (iPhone 13, diseño base)
- `Tablet-01-inicio.html` y `Tablet-04-servicio.html` · 768 px
- `capturas/<tablero>/NN.jpg` · las mismas pantallas **sin anotaciones**, en tramos de 1688 px (dos pantallas de iPhone 13) a 2x: así debe verse el resultado final.

Los HTML traen las medidas en etiquetas magenta; las capturas muestran el aspecto final. Código de referencia de las piezas compartidas: `docs/11-responsive-codigo.md`. Si algo no está dibujado, aplica las reglas de este documento.

## 1. Enfoque

- **Mobile-first**: los estilos base son para celular; se agregan cambios con `sm:`, `md:`, `lg:`, `xl:`.
- Diseño base: **iPhone 13 (390 × 844)**. Debe verse bien de **360 a 430 px** con el mismo layout fluido.
- Sin scroll horizontal en ningún ancho.

## 2. Puntos de corte (Tailwind por defecto)

| Prefijo | Desde | Dispositivos | Cambios principales |
|---|---|---|---|
| base | 0 | Celulares 360–430 | 1 columna, botones 100 %, navbar con hamburguesa |
| `sm` | 640 | Celular horizontal, tablet chica | Algunas rejillas a 2 col, botones en fila |
| `md` | 768 | iPad vertical (744–834) | 2 col, footer 2 × 2, "Contactar" visible en el navbar, tablas en lugar de tarjetas |
| `lg` | 1024 | iPad horizontal, laptop | Menú completo, layout de escritorio, metodología escalonada, carrusel en 2 col |
| `xl` | 1280 | Escritorio | Diseño del canvas (contenedor `--content-max: 1200px`) |
| `2xl` | 1536 | Monitor grande | Contenido al 82 % del viewport (`min(82vw, 1760px)`) |

Probar en: 360, 375, 390, 430, 768, 820, 1024, 1180, 1440, 1600, 1920 y 2560.

## 3. Tokens que cambian por viewport

| Token | Base (390) | md (768) | xl (1280+) | 2xl (1536+) |
|---|---|---|---|---|
| `--content-max` / `.wrap` | 1200 px | 1200 px | 1200 px | `min(82vw, 1760px)` |
| Padding lateral del contenedor | 20 px | 32 px | 32 px | 32 px |
| Padding vertical de sección | 72 px | 88 px | 112 px | = |
| H1 hero Inicio | 40 / 1.1 | 52 / 1.08 | 64 / 1.06 | = |
| H1 hero interior | 34 / 1.12 | 44 / 1.1 | 56 / 1.08 | = |
| H2 de sección | 30 / 1.2 | 36 / 1.15 | 44 / 1.15 (52 en los grandes) | = |
| Párrafo / lead | 16 / 1.75 | 17 | 17–18 | = |
| Navbar (inicial → con scroll) | 64 → 60 | 72 → 66 | 86 → 66 | = |
| Botones | 48 alto, 100 % en grupos | 48, auto | 52, auto | = |
| Tamaño mínimo táctil | 44 × 44 | 44 × 44 | — | — |
| Texto en inputs | **16 px** (evita zoom en iOS) | 16 px | 16 px | 16 px |

Implementación: utilidades en `index.css` (`.h1-hero`, `.h1-page`, `.h2-section`, `.section-y`) con `clamp()` o con prefijos de Tailwind, pero **una sola definición** reutilizada en todas las páginas.

## 4. Reglas técnicas obligatorias

1. **Rejillas auto-fit**: nunca `minmax(360px, 1fr)` a secas; usar `minmax(min(360px, 100%), 1fr)` o, mejor, columnas explícitas por breakpoint (`grid-cols-1 md:grid-cols-2`).
2. **Alturas fijas de escritorio** (hero 820, carrusel 560, tarjeta de credenciales 580, bento 400, tarjetas de actividad 420) solo desde `lg`; en móvil usar `aspect-ratio` o altura automática (ver tabla §5).
3. **Altura de pantalla** (móvil, < 768): hero de Inicio `min-h-[100svh]` (pantalla completa: no se ve nada debajo al cargar) y heros interiores `min-h-[75svh]` (3/4 del viewport, 633 px en un iPhone 13). Usar `svh`, nunca `100vh`. Con `min-h` el contenido puede crecer en pantallas bajas o en horizontal.
4. **Zona segura**: `viewport-fit=cover` en el meta viewport; los elementos fijos abajo (banner de cookies, botón de WhatsApp) suman `env(safe-area-inset-bottom)`.
5. **Inputs**: `font-size: 16px`, `type` correcto (`email`, `tel`), `autocomplete` y `inputMode`.
6. **Imágenes**: `sizes` y `srcset` donde aplique; encuadres móviles distintos con clases (`object-[72%_center] lg:object-[center_32%]`).
7. **Hover**: los efectos de hover solo con `@media (hover: hover)`; en táctil no deben quedar "pegados".
8. **Animaciones**: la metodología escalonada solo desde `lg`; en móvil, fade-up suave por tarjeta. Todo con `prefers-reduced-motion`.
9. **Sticky**: el índice de chips se pega justo debajo del navbar **con scroll** (`top-[60px]` móvil, `md:top-[66px]`); `scroll-margin-top` de las secciones = navbar con scroll + chips + 16 (136 / 142).
10. **Bloqueo de scroll**: el menú móvil bloquea el scroll del body mientras está abierto y devuelve el foco al botón al cerrar.

## 5. Decisiones por componente (base → md → lg)

### Globales
| Componente | Base | md | lg+ |
|---|---|---|---|
| Navbar | Logo 32 + hamburguesa | Logo 36 + "Contactar" + hamburguesa | Menú completo |
| Menú móvil | Panel navy pantalla completa, links serif 26 (filas ≥ 60), Servicios en acordeón + "Ver todos", botones Contactar y WhatsApp, datos de contacto | Igual | — |
| Botón flotante WhatsApp | 56 × 56 navy, right 20, bottom 20 + safe-area. Oculto en `/contacto`, mientras el banner de cookies está visible y, en Inicio, mientras el hero está en pantalla (para no tapar "Solicitar asesoría") | Igual | Oculto (o igual, opcional) |
| Hero interior (todas las páginas excepto Inicio) | `min-h-[75svh]` (633 en 390 × 844), contenido abajo, pt 120, pb 40 | min-h 560 | min-h 520 (diseño) |
| CTA de cierre | Botones apilados 100 % | En fila | En fila |
| Footer | 1 columna (gap 40): marca → Sitio → Servicios → **Contacto unificado** → **Síguenos:** centrado. Pie centrado: un solo enlace "Información legal" + © 2026 (ver §5.1) | Marca arriba + columnas 2 × 2, legales en 4 col | Marca a la izquierda + 2 × 2 (diseño) |
| Banner de cookies | Hoja inferior; "Aceptar" 100 % y debajo Rechazar/Configurar en 2 col | Igual con botones en fila | Diseño |
| Carrusel de tarjetas (blog, relacionados) | Scroll-snap horizontal, tarjeta 85 % (≈ 298 px), gap 16, indicador de progreso | 2 col (o 2.2 visibles) | 3 col |

### 5.1 Footer móvil (< 768)

Solo en móvil; tablet y escritorio quedan igual.

- **Contacto unificado** (reemplaza las columnas Oficinas y Contacto): título `CONTACTO` y tres filas con grid `24px 1fr`, gap 24 entre filas:
  - Ícono ubicación (22 px, `#8FB8E0`) + etiqueta "Ubicación" (13 px, `#B9C6D6`); debajo, en la columna del texto, las ciudades (16 px, blanco, 500) y "Atención en línea en todo México" (14 px, `#8FB8E0`).
  - Ícono teléfono + "Número telefónico"; debajo `+52 33 3907 9868` como enlace `tel:` (área ≥ 44 px).
  - Ícono correo + "Email"; debajo `contacto@impulsapatrimonial.com` como enlace `mailto:` (área ≥ 44 px).
- **Síguenos:** título centrado y debajo los 3 íconos sociales (Instagram, LinkedIn, WhatsApp) centrados, 48 × 48, gap 12, con `aria-label`.
- **Pie centrado**: línea superior, enlace "Información legal" (13 px, blanco, 600, alto 44) a la sección legal (`/aviso-de-privacidad`, que tiene los chips para los demás documentos) y debajo "© 2026 Impulsa Patrimonial · Diseñado por Docabyte".
- "Preferencias de cookies" deja de estar en el footer móvil: el botón "Configurar cookies" debe existir dentro de la página Política de cookies.

### Inicio
| Sección | Base | md | lg+ |
|---|---|---|---|
| Hero | `min-h-[100svh]` (pantalla completa en todos los anchos), contenido abajo, cuadro "14 años" y botón apilados 100 %; video/poster `object-position: 64% center` | 100svh, cuadro y botón en fila | 100svh, card arriba del CTA; título en 2 renglones |
| Franja | Grid 2 + 1 (IMCP · COPARMEX a todo el ancho), cifras 32 | 3 col, cifras 36 | Diseño |
| La firma | Foto 4:5 arriba (marco 16), texto debajo | 2 col, marco 20 | Diseño |
| Áreas | 1 col, foto 200, padding 24; Legal vertical | 2 × 2, foto 220 | Diseño |
| Reforma | Apilado, fechas grid 96 px | Fechas 150 px | 2 col |
| Carrusel actividades | Texto arriba, carrusel 4:5, nombre 24, swipe | Apilado, 4:3 | 2 col, 560 alto |
| Participación | Foto 4:3 + bloque navy con los 3 puntos apilados; logos 2 col | Foto 16:9 + navy con 3 col; afiliaciones 3 col | Diseño (overlay) |
| Cintilla | Texto 36, isotipo 22, gap 32 | 48 / 26 / 40 | 64 / 30 / 56 |
| Metodología | Apiladas, alto automático, fade-up | 2 × 2 estático | Escalonada animada |
| Blog | Carrusel scroll-snap | 2 col | 3 col |

### Quiénes somos
| Sección | Base | md | lg+ |
|---|---|---|---|
| La firma | Título → foto 4:3 → párrafos → cifras 3 col (40 px) | 2 col | Diseño |
| Principios | Fondo sticky (sí), texto **no** sticky, tarjetas apiladas padding 28 | 2 col con texto sticky | Diseño |
| Trayectoria | Foto 4:3, años grid 72 px (24 px) | 2 col | Diseño |
| Especialización | 1 col | 3 col | Diseño |
| Credenciales | Apilado, cifras 3 col, logos 2 col | 2 col | Diseño |

### Servicios y servicio individual
| Sección | Base | md | lg+ |
|---|---|---|---|
| Hero Servicios | Encuadre `72% center` | `60% center` | `center 32%` |
| Bloques de práctica | Foto 16:10 arriba, padding 24, fases como lista de 4 filas, botones 100 % | 2 col | Diseño |
| Bento complementarios | 1 col; **todas las tarjetas del mismo tamaño** (min-h 320, padding 28): las de foto con título arriba y texto abajo; las de ícono con ícono 56 arriba y título 24 + texto abajo | 2 col (foto a 2 col de ancho) | 3 + 2 |
| Propuesta | Serif 24, botones apilados | 2 col | Diseño |
| ¿A quién aplica? | Imagen tras el título, filas grid 32 px | 2 col | Diseño |
| Servicios especializados | Fases como lista; servicios 1 col | Barra proporcional; 2 col | Diseño |
| Calendario | Fecha arriba del texto | Grid 140 px | Grid 160 px |
| Puente | Enlaces como filas de 48 px | 2 col | Diseño |
| FAQ | Header + acordeón (filas ≥ 60) | Igual | 2 col |

### Actividad vulnerable
| Sección | Base | md | lg+ |
|---|---|---|---|
| Resumen | Serif 22, botones apilados | Fila | Diseño |
| Índice | **Chips horizontales sticky** bajo el navbar (marca la sección visible) | Chips | Aside sticky (diseño) |
| Obligaciones | 1 col compacta | 2 col | Diseño |
| Umbrales | **Tarjeta por supuesto** | Tabla | Tabla |
| Plazos / Sanciones | 1 col | 2 col | Diseño |
| Otras actividades | Tarjetas 280 apiladas, nombre 24 y la flecha siempre en su propio renglón | 2 col (+1) | 3 col, 420 |

### Blog y artículo
| Sección | Base | md | lg+ |
|---|---|---|---|
| Buscador | 100 %, input 16 px | Fila con filtros | Diseño |
| Filtros | Chips con scroll horizontal | Wrap | Diseño |
| Destacado | Apilado, imagen 16:10 | 2 col | Diseño |
| Rejilla | 1 col, gap 40 | 2 col | 3 col |
| Paginación | Compacta: ← Anterior · "Página X de Y" · Siguiente → | Numérica | Diseño |
| Hero artículo | 75svh, H1 30 | 480, H1 40 | Diseño |
| Índice del artículo | "Contenido" plegable (cerrado) | Igual | Aside sticky |
| Compartir | Fila tras el autor (44 px) | Igual | Aside |
| Prosa | H2 26, mt 48; p 16/1.8 | H2 30 | Diseño |

### Contacto
| Sección | Base | md | lg+ |
|---|---|---|---|
| Atajo WhatsApp | Barra navy arriba del formulario | Oculto | Oculto |
| Formulario | 1 col, gap 18, inputs 48 | 2 col | Diseño |
| Canales | Debajo del formulario | 2 tarjetas en fila | Aside |
| Cobertura | Mapa 100 % sin etiquetas + lista de oficinas | Mapa con etiquetas + 2 col | Diseño |

### Legales
Base: hero 75svh, H1 30; documentos como chips con scroll; artículo a ancho completo. md: chips. lg: aside (diseño).

## 6. Encuadres de foto

La tabla completa de `object-position` por imagen y breakpoint está en `docs/11-responsive-codigo.md` §4.

## 7. Checklist rápido

- [x] Sin scroll horizontal en 360–1440. *(R7 · `npm run qa:responsive`)*
- [x] Ningún texto de input < 16 px.
- [x] Todos los botones y enlaces táctiles ≥ 44 px. *(navbar desktop ≥ lg: excepción aceptada)*
- [x] Hero no queda tapado por la barra del navegador (svh).
- [x] Banner de cookies y FAB respetan la zona segura.
- [x] Menú móvil: abre, bloquea scroll, Esc/cierre devuelve el foco.
- [x] Chips del índice siguen la lectura y no se ocultan bajo el navbar.
- [x] Encuadres de foto correctos en 390 y 768 (docs/11 §4).
- [x] Cada página en 390 coincide con sus capturas (`capturas/`).
- [x] Reduced motion: todo legible y estático.
