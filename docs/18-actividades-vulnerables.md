# 18 · Página general de actividades vulnerables, puente en PLD y texto de afiliaciones

Referencias:

- Escritorio: `docs/design-reference/05-actividades-vulnerables.html` (nueva), `04-servicio-pld.html`, `05-actividad-vulnerable.html`, `01-inicio.html`, `02-quienes-somos.html`.
- Móvil: `responsive/Movil-05a-actividades.html` (nueva) y `Movil-04-servicio.html`, con sus capturas.
- Datos: `src/content/activities-seed.ts` (nuevo).

**Manda sobre** `docs/03-paginas.md` §5.1, porque el índice ya tiene diseño propio.

---

## 1. Afiliaciones (Inicio y Quiénes somos, todos los anchos)

Los abogados aclararon que la CNBV y la UIF son instituciones con las que la firma tiene **certificaciones**, y que la firma **forma parte** del IMCP y de COPARMEX. La tarjeta de la izquierda de la cintilla cambia así:

| | Antes | Ahora |
|---|---|---|
| Etiqueta (`Label`) | Afiliaciones | **Afiliaciones y certificaciones** |
| Texto escritorio y móvil | Organismos de los que forma parte la firma | **Formamos parte del IMCP y de COPARMEX, y contamos con certificaciones de la CNBV y de la UIF.** |
| Texto tablet | Organismos de la firma | **Miembros del IMCP y COPARMEX · certificaciones de la CNBV y la UIF** |

- El texto vive en `src/content/institutional.ts`.
- La cintilla de logos no cambia.
- El texto largo ocupa 3 líneas en escritorio. La tarjeta ya está centrada verticalmente y no requiere más ajustes.

## 2. PLD · "Consulte su actividad vulnerable"

La tarjeta con enlaces tipo píldora se sustituye por una sección con el mismo encabezado que el blog de Inicio:

- **Encabezado:** flex `justify-between items-end`, `mb-12`.
  - Izquierda: eyebrow "Actividades vulnerables" + H2 "Consulte su actividad vulnerable" (44 px).
  - Derecha: botón **primario** "Ver todas" con flecha diagonal (`Button` con `ArrowUpRight` y la animación de docs/12), que enlaza a `/actividades-vulnerables`.
- **Tres `ExpertiseCard` sin número**, las mismas del final de la página de detalle (docs/14 §4 y docs/15): Compraventa de inmuebles, Comercialización de vehículos y Activos virtuales.
  - Cada tarjeta enlaza a `/actividades-vulnerables/:slug`.
  - Descripción: el `summary` de la actividad.
- **Móvil:**
  - El botón va debajo del H2, alineado a la izquierda.
  - Las tarjetas van en un carrusel horizontal (scroll-snap, 298 × 420, gap 16) y se ven abiertas, como en táctil.
- **Datos:** consulta a `vulnerable_activities` por slug (los tres) o `show_in_pld_bridge = true` si prefieres que el admin lo controle. Esa columna es opcional; si no la agregas, deja los slugs en una constante.
- **Página de detalle:** el encabezado de "Otras actividades vulnerables" también lleva el botón "Ver todas" a la derecha (mismo patrón). Las migas quedan así: Inicio / PLD / **Actividades vulnerables** (enlace) / nombre de la actividad.

## 3. Índice `/actividades-vulnerables` (escritorio)

Orden: Navbar → Hero → Catálogo → CTA oscuro ("¿Realiza alguna actividad vulnerable?", el mismo de la página de detalle) → Footer.

### 3.1 Hero (560 px)

- **Fondo:** mosaico de 5 fotos en `grid-cols-5 gap-[2px]` sobre `navy-deep`, con las fotos de las actividades que ya tienen imagen.
- **Overlay:** `linear-gradient(180deg, rgba(12,28,52,.8) 0%, rgba(12,28,52,.5) 40%, rgba(12,28,52,.93) 100%)`.
- **Contenido abajo:**
  - Badge "Prevención de Lavado de Dinero".
  - H1 "Actividades vulnerables" (56).
  - Párrafo de 18 px en `#D5DEE9`, máx. 640: "Consulte qué establece la ley para cada actividad: identificación de clientes, avisos, umbrales, plazos y sanciones."
  - Migas a la derecha.
- En móvil y tablet el mosaico es de 3 fotos.

### 3.2 Catálogo

- **Encabezado** en 2 columnas, alineado abajo:
  - Izquierda: eyebrow "Catálogo" + H2 "Encuentre su actividad".
  - Derecha: párrafo de 17 px, máx. 560.
- **Barra de filtros:** botones tipo chip, esquinas rectas, 44 px de alto, borde `#C9D6E4`.
  - Cada chip lleva su conteo en IBM Plex Mono 12.
  - Activo: fondo navy, texto blanco y conteo `sky`.
  - Opciones: **Todas (16) · Bienes de alto valor (4) · Inmuebles (2) · Financieras y de pago (5) · Servicios y otras (5)**.
  - A la derecha, un contador `aria-live` ("16 actividades" / "2 de 16 actividades").
  - Volver a pulsar un chip activo regresa a "Todas".
  - Usa `aria-pressed`.
- **Rejilla:** `grid-cols-4 gap-6` en ≥ 1280, 3 columnas en lg y 2 en md.
  - Usa `ExpertiseCard` sin número, `min-h-[440px]`, título serif de 24 y padding de 28.
  - El hover es el mismo de Especialización.
- **Filtro:** del lado del cliente sobre la lista ya cargada (no hace otra consulta). Opcional: reflejarlo en `?categoria=` para poder compartir el enlace.
- **Actividades sin foto:**
  - Fondo degradado navy (`.ph`) con un ícono de línea de lucide al 64 px, color `sky` al 70 % y trazo 1.2, a 96 px del borde superior. El ícono de cada actividad está en `activities-seed.ts`.
  - Tiene el mismo zoom en hover.
  - La etiqueta "Foto por definir" del canvas es una anotación y **no** se implementa.
  - En cuanto el admin sube `card_image_url`, la tarjeta usa la foto.

### 3.3 Datos (Supabase)

Agrega a `vulnerable_activities`:

```sql
alter table public.vulnerable_activities
  add column category text not null default 'servicios'
    check (category in ('bienes', 'inmuebles', 'financieras', 'servicios')),
  add column card_summary text,          -- 1 línea para tarjetas y lista móvil
  add column card_icon text;             -- nombre de ícono lucide si no hay foto
```

- **Siembra:** las 16 de `src/content/activities-seed.ts`.
  - Las 5 que ya existen conservan su slug y su contenido; solo se les agregan `category` y `card_summary`.
  - Las 11 nuevas se crean como `published`, con el resto de campos `[pendiente]`, para que la página de detalle no quede vacía.
  - Si prefieres no publicarlas aún, el índice debe mostrar solo las `published`, y los conteos de los chips se calculan sobre esa lista. Nunca uses números fijos.
- **Admin:** selector de categoría, campo de resumen de tarjeta (máx. 110 caracteres) y selector de ícono en el editor de actividades.
- **La lista de actividades y sus descripciones está pendiente de validación del despacho**, porque la reforma de 2025 a la LFPIORPI pudo mover fracciones. No muestres en el sitio ningún número de fracción ni de artículo por actividad.

## 4. Índice en móvil (390) — lista compacta

16 tarjetas de 440 px suman unos 7,400 px de scroll. Por eso en móvil el catálogo es una **lista agrupada** de unos 1,600 px.

1. **Hero compacto** de 520 px (≈ 62svh) para que el buscador se vea pronto.
2. **Encabezado:** eyebrow, H2 y una línea de texto.
3. **Buscador:**
   - Campo de 50 px, borde `#C9D6E4`, ícono de lupa y `font-size: 16px` (evita el zoom en iOS).
   - Busca en nombre y resumen, sin distinguir acentos ni mayúsculas (`normalize('NFD')`).
4. **Chips de categoría:**
   - En una fila con scroll horizontal (sin barra visible), a sangre (`-mx-5 px-5`).
   - **Fijos** bajo la navbar al hacer scroll: `sticky top-[64px]`, fondo blanco y borde inferior.
   - 40 px de alto y `whitespace-nowrap`.
5. **Contador** `aria-live` en Plex Mono 12.
6. **Grupos:**
   - Etiqueta de categoría (`Label`) con su conteo a la derecha.
   - Filas `grid-cols-[56px_1fr_18px] gap-3.5`, `min-h-[76px]`, separador superior `line`. Cada fila contiene:
     - Miniatura de 56 × 56: foto `object-cover`, o el degradado navy con el ícono de 26 px.
     - Nombre: 15 px, semibold, navy.
     - Resumen: 13 px, `ink-soft`, una línea con elipsis.
     - Chevron `brand`.
   - Toda la fila es enlace. En `:active`, fondo `tint`.
   - Un grupo se oculta si no le queda ninguna fila.
7. **Sin resultados:** bloque `tint` con "No encontramos esa actividad", una línea de ayuda y enlace "Contactar".
8. CTA oscuro y footer.

**Tablet (768):** rejilla de 2 columnas con las `ExpertiseCard` abiertas, chips en una sola fila con scroll y sin buscador.

## 5. Enlaces

`/actividades-vulnerables` (el índice) recibe ahora todos los enlaces generales:

- Navbar, escritorio y móvil.
- Footer, columna Sitio.
- "Ver todas las actividades" de Inicio.
- "Ver todas" de PLD y de la página de detalle.
- Migas de la página de detalle.

Las tarjetas y el carrusel de Inicio siguen yendo a `/actividades-vulnerables/:slug`.
