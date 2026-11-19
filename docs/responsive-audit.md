# Auditoría responsive (R0)

Fecha: 2026-11-13 · Referencia: `docs/09-responsive.md` · Alcance: sitio público (`src/`) · Viewport de prueba: **390 × 844**.

Severidades: **alta** (rompe layout/zoom/a11y táctil en móvil), **media** (desvía de docs/09 pero usable), **baja** (detalle o deuda menor).

Bloques de corrección: **✅ R1** sistema/globales · **✅ R2** Inicio · **✅ R3** Quiénes somos · **✅ R4** Servicios · **✅ R5a** Actividad · **✅ R5b** Blog/Artículo · **✅ R5c** Contacto · **✅ R6** Legales/cookies · **✅ R7** QA final.

---

## 1. Breakpoints

### Prefijos Tailwind observados

| Prefijo / query | Uso actual | ¿Coincide con docs/09 §2? |
|---|---|---|
| base | Estilos mobile-first + utilidades `.section-y` / `.h1-*` / `.hero-*` | Sí (✅ R1–R7) |
| `sm:` (640) | Footer 2 col, Trust/Date/Timeline grids, Coverage cards, Blog featured | Sí |
| `md:` (768) | Tipografía H2, PageHero H1, wrap padding, grids 2–3 col | Sí |
| `lg:` (1024) | TOC aside, Coverage labels, Activities grid 3 col, Contact aside | Sí |
| `xl:` | `.section-y` / tipografía (`.h1-*`, `.h2-section`) | Sí (✅ R1a) |
| `lg:` menú / metodología | Navbar, MobileMenu, MethodologySteps, CSS About/Bento/met | Sí (✅ R1a; antes 900/901) |
| `@media (max-width: 767px)` | `index.css` article-prose | Sí (✅ R1a; antes 720) |

### Por componente (resumen)

| Componente / archivo | Breakpoints |
|---|---|
| `Navbar.tsx` | `lg:` menú / Contactar (✅ R1a) |
| `MobileMenu.tsx` | `lg:hidden` trigger (✅ R1a) |
| `Footer.tsx` | `sm:grid-cols-2` |
| `PageHero.tsx` | `md:text-[56px]` |
| `HomeHero.tsx` | `md:text-[64px]` |
| `MethodologySteps.tsx` | `max-lg:` / `lg:` (✅ R1a) |
| `index.css` `.wrap` | `px-5 md:px-8` (✅ R1a) |
| `index.css` article-prose | mobile-first + `md`/`lg` (✅ R5b) |
| `index.css` complement-bento / about-* / met | `1023` / `1024` (✅ R1a) |
| `ActivityToc` / `ArticleToc` | `lg:` aside vs acordeón (✅ R5a / ✅ R5b) |
| `CoverageSection` | `md:` etiquetas mapa; `sm:`/`lg:` cards |
| `Contact.tsx` / `ContactChannels` | intro apilada; WA shortcut `<md`; canales md 2 col; `lg:` aside (✅ R5c) |
| Resto de páginas | `sm`/`md`/`lg` + utilidades tipográficas compartidas (✅ R1–R7) |

### Hallazgos

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a Breakpoint propio **901/900** → `lg` / `max-lg` / MQ 1023–1024 | `Navbar.tsx`, `MobileMenu.tsx`, `MethodologySteps.tsx`, `index.css` | media | R1 |
| ✅ R1a Media query **720px** → **767px** (md) | `index.css` article-prose | media | R1 / R5 |
| ✅ R5b article-prose mobile-first (H2 26/30/34, p 16→17, scroll-mt 76/82/120) | `index.css` | media | R5b |
| ✅ R1a Utilidades `.section-y` / `.h1-hero` / `.h1-page` / `.h2-section` / `.lead` / `.hero-*` / `.bottom-safe` / `.pb-safe` / `.no-scrollbar` / `.btn-group` | `index.css` | alta | R1 |
| ✅ R1a `.wrap` base `px-5` (20); `md:px-8` | `index.css` | media | R1 |
| ✅ R1–R7 Enfoque mobile-first (alturas/tipografía base → md → lg/xl) | varios | alta | R1–R7 |

---

## 2. Anchos y altos fijos (riesgo en 390)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R2 Hero Inicio `.hero-home` (100svh / 720 md / 820 lg) | `HomeHero.tsx` | alta | R2 |
| ✅ R1b Hero interior `.hero-page` (75svh / 560 md / 520 lg) | `PageHero.tsx` | alta | R1 |
| ✅ R2 Carrusel actividades `aspect-[4/5]` / `md:aspect-[4/3]` / `lg:h-[560px]` | `ActivitiesCarousel.tsx` | alta | R2 |
| ✅ R5a `ActivityCard` / skeletons `h-[280px]` base; `lg:h-[420px]`; flecha en renglón propio | `ActivityCard.tsx`, `Activities.tsx` | alta | R5a |
| ✅ R2 Institucional: stack foto+navy bajo lg; overlay `min-h-[580px]` solo lg | `InstitutionalCard.tsx` | alta | R2 / R3 |
| ✅ R4 Bento `.complement-card` min-h 320 / padding 28 base; 400/40 desde lg; md 2 col foto span 2 | `index.css` | media | R4 |
| ✅ R2 Foto “La firma” `aspect-[4/5]` base; `lg:h-[560px]` | `Home.tsx` | alta | R2 |
| ✅ R3 About fotos `aspect-[4/3]` base; `lg:h-[440px]` / `lg:h-[340px]` | `About.tsx` | media | R3 |
| ✅ R4 `PracticeBlock` foto `aspect-[16/10]` base; `lg:min-h-[420px]`; fases lista → barra md | `PracticeBlock.tsx` | baja | R4 |
| ✅ R4 `AppliesToSection` imagen `aspect-[4/3]` base; `lg:h-[280px]`; filas `32px` | `AppliesToSection.tsx` | media | R4 |
| ✅ R5b `PostCard` imagen `aspect-[16/10]` base; `lg:h-[230px]` | `PostCard.tsx:34` | baja | R5b |
| ✅ R2 `PracticeCard` foto 200 / 220 / 260 | `PracticeCard.tsx` | media | R2 |
| ✅ R5a Umbrales: tarjetas en base; tabla desde md (sin `min-w-[560px]`) | `ActivityThresholds.tsx` | media | R5a |
| Mapa `max-w-[940px]` OK; etiquetas ocultas `<md` ya implementado | `CoverageSection.tsx:35` | — | — |
| ✅ R2 HomeHero CTA `w-full`; `min-w-[300px]` solo desde sm | `HomeHero.tsx` | media | R2 |
| ✅ R5b BlogSearch `w-full` base; `md:min-w-[260px]` | `BlogSearch.tsx:21` | media | R5b |
| ✅ R2/fix TrustStrip: base 2+1; md `1fr 1fr 1.6fr` gap 24 + `min-w-0`; nowrap solo lg | `TrustStrip.tsx` | media | R2 |
| ✅ R1a Principios fondo `height: min(100svh, 1100px)` (antes `100vh`) | `index.css` | alta | R3 |

---

## 3. Rejillas (`minmax` / `auto-fit` sin `min(…, 100%)`)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `minmax(min(250px,100%),1fr)` | `ContactForm.tsx:188` | alta | R1 / R5 |
| ✅ R1a `minmax(min(250px,100%),1fr)` | `ActivityObligations.tsx:16` | alta | R1 / R5 |
| ✅ R1a `minmax(min(200px,100%),1fr)` | `ActivityDeadlines.tsx:14` | alta | R1 / R5 |
| ✅ R1a `minmax(min(200px,100%),1fr)` | `CoverageSection.tsx:92` | baja (solo lg) | R1 |
| ✅ R2 `DateRow` `grid-cols-[96px_1fr]` / `md:[150px_1fr]` | `DateRow.tsx` | media | R2 |
| ✅ R3 `TimelineRow` `grid-cols-[72px_1fr]` / año 24; `sm:[110px_1fr]` / 30 | `TimelineRow.tsx` | media | R3 |
| ✅ R4 `ServiceCalendar` fecha arriba; `md:[140px_1fr]` / `lg:[160px_1fr]` | `ServiceCalendar.tsx` | media | R4 |
| ✅ R4 AppliesTo `grid-cols-[32px_1fr]` | `AppliesToSection.tsx` | baja | R4 |
| ✅ R4 Bento mobile-first 1 → md 2 (foto 2 col) → lg 3+2 | `index.css` | media | R4 |

---

## 4. Tipografía (H1 / H2 / párrafos)

Docs §3: H1 Inicio 40→52→64 · H1 interior 34→44→56 · H2 30→36→44 · lead 16→17.

| Página / pieza | Actual | Escala? | Sev. | Bloque |
|---|---|---|---|---|
| ✅ R2 Inicio H1 | `.h1-hero` (40 / 52 / 64) | Sí | media | R2 |
| ✅ R1b Interior H1 (`PageHero`) | `.h1-page` (34 / 44 / 56) | Sí | alta | R1 |
| ✅ R5b Artículo H1 | `titleClassName="text-[30px] md:text-[40px] lg:text-[52px]"` | Sí | alta | R5b |
| ✅ R6 Legales H1 | `titleClassName="text-[30px] md:text-[40px] lg:text-[52px]"` | Sí | alta | R6 |
| ✅ R1a H2 secciones | `.h2-section` (30→36→44; `xl:text-[52px]` donde ya era 52) | Sí | media | R1 |
| ✅ R5a Activity H2 bloques | 26 / 32 lg | Sí | media | R5a |
| ✅ R5a Resumen actividad | serif 22 / 28 lg + `.btn-group` | Sí | media | R5a |
| ✅ R5a ActivityCard nombre | `text-2xl` / 28 lg; flecha aparte | Sí | media | R5a |
| ✅ R2 Carrusel nombre | `text-2xl` base / `lg:text-[28px]` | Sí | media | R5 |
| ✅ R5c Contact intro | 18/1.6 base; serif 26 desde lg | Sí | baja | R5c |
| ✅ R4 Servicios propuesta | serif 24 / 28 lg | Sí | media | R4 |
| ✅ R5b Prosa artículo | H2 26 / 30 md / 34 lg; p 16→17 lg; cita 20 | Sí | media | R5b |
| ✅ R1a Lead / párrafos intro de sección | `.lead` en SectionHeader y intros | Sí | media | R1 |
| ✅ R2 Cintilla sectores | 36 / 48 / 64; isotipo 22 / 26 / 30; gap 32 / 40 / 56 | Sí | media | R2 |
| ✅ R1a Clases `.h1-hero` / `.h1-page` / `.h2-section` definidas (H1 en héroes: R1b/R2) | `index.css` | alta | R1 |

---

## 5. Formularios

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `.inp` / ContactSelect a **16px** | `index.css`, `ContactSelect.tsx:56` | alta | R5 |
| ✅ R1a `BlogSearch` input `text-base` (16) | `BlogSearch.tsx:36` | alta | R5 |
| ✅ R1a `input.tsx` / `textarea.tsx`: `text-base` en todos los anchos (sin `md:text-sm`) | `input.tsx`, `textarea.tsx` | media | R1 |
| ✅ R5c Contacto `inputMode` email/tel/text | `ContactForm.tsx` | media | R5c |
| `autoComplete` en name/org/email/tel OK; actividad/giro y selects sin (aceptable) | `ContactForm.tsx` | baja | R5c |
| Checkbox privacidad / honeypot OK | — | — | — |
| ✅ R5c Inputs 48 base / 52 lg; mensaje min 132; botón 100 % / 52 | `.inp`, `ContactForm`, `ContactSelect` | baja | R5c |
| ✅ R5c Atajo WhatsApp `<md` arriba del form | `WhatsAppShortcut.tsx` | media | R5c |
| ✅ R5c Canales debajo del form; 2 col md; aside lg | `ContactChannels.tsx` | media | R5c |
| ✅ R5c Cobertura: mapa sin etiquetas + lista en base; etiquetas md+ | `CoverageSection.tsx` | media | R5c |

---

## 6. Táctil (< 44 × 44)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R2 Indicadores carrusel `h-11 w-11` con línea 28×2 | `ActivitiesCarousel.tsx` | media | R2 |
| ✅ R5b Chips categorías scroll horizontal + wrap md | `CategoryFilters.tsx` | baja | R5b |
| ✅ R5b Tags blog área táctil 44 (`before:-inset-y-2`) | `TagCloud.tsx:31`, `ArticleBody.tsx:49` | media | R5b |
| ShareButtons `size-11` = 44 OK | `ShareButtons.tsx:34+` | — | — |
| ✅ R1b Footer social móvil **48×48**; escritorio sigue 44 | `Footer.tsx` FooterSocialMobile | baja | R1 |
| ✅ R7 Navbar links desktop sin min 44 (aceptable: solo ≥ lg, puntero) | `Navbar.tsx` | baja | R7 |
| MobileMenu trigger `size-11` OK | `MobileMenu.tsx` | — | — |
| ✅ R1b Links menú móvil filas ≥ 60 + acordeón Servicios | `MobileMenu.tsx` | media | R1 |
| ✅ R4 Puente actividades filas `min-h-12` (48); md chips | `ActivitiesBridge.tsx` | baja | R4 |
| ✅ R5b ArticleToc “Contenido (N)” plegable; links `min-h-11` | `ArticleToc.tsx` | media | R5b |
| ✅ R5a ActivityToc chips sticky / aside lg | `ActivityToc.tsx` / `ChipsToc.tsx` | media | R5a |
| Accordion FAQ `py-[22px]` / `py-5` ≥ 44 OK | `ServiceFaq` / `ActivityFaqs` | — | — |
| Botón `size="nav"` `min-h-[46px]` ≥ 44 OK | `button.tsx:31` | — | — |

---

## 7. Fijos / sticky / safe-area / viewport-fit

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `viewport-fit=cover` + `theme-color #16325B` | `index.html` | alta | R1 |
| ✅ R1a Utilidades `.bottom-safe` / `.pb-safe` con `env(safe-area-inset-bottom)` (uso en FAB/cookies: R6) | `index.css` | alta | R1 / R6 |
| ✅ R6 CookieBanner + consent `imppat-consent` + GA4 + `data-hide-fab` | `CookieBanner.tsx`, `ConsentContext` | alta | R6 |
| ✅ R6 Legales: chips &lt; lg, aside lg, prosa R5b, Configurar cookies | `Legal.tsx` | alta | R6 |
| ✅ R1b WhatsApp FAB (oculta en /contacto, lg, y con `data-hide-fab`) | `WhatsAppFab.tsx` + `HomeHero` | alta | R1 |
| ✅ R1b Navbar alturas 64/60 → 72/66 → 86/66; ChipsToc top 60/66 | `Navbar.tsx`, `ChipsToc.tsx` | media | R1 / R5a |
| ✅ R5a ChipsToc sticky bajo navbar; aside desde lg | `ChipsToc.tsx`, `ActivityToc.tsx` | alta | R5a |
| ✅ R3 Principios: copy estático en base; sticky desde `md`; padding cards 28 → 44 lg | `index.css` | media | R3 |
| ✅ R5a ActivityBlock `scroll-mt-[136px]` / md 142 / lg 110 | `ActivityBlock.tsx` | media | R5a |
| ✅ R5b article H2/H3 `scroll-mt` 76 / 82 md / 120 lg | `index.css` article-prose | media | R5b |
| ✅ R5c Cobertura `scroll-mt` 76 / 82 md / 100 lg | `CoverageSection.tsx` | baja | R5c |
| ✅ R7 `scroll-mt` FAQ servicio / bento / cobertura alineados 76 / 82 / 100 | `ServiceFaq`, `ComplementBento`, `CoverageSection` | baja | R7 |

---

## 8. `100vh`, hover y reduced-motion

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a Principios usan **`100svh`** (antes `100vh`) | `index.css` | alta | R3 |
| ✅ R2 / R1b Heros con `svh` (`.hero-home` / `.hero-page`) | `HomeHero.tsx`, `PageHero.tsx` | alta | R1 / R2 |
| ✅ R1a `future.hoverOnlyWhenSupported = true` | `tailwind.config.ts` | alta | R1 |
| ✅ R2 Marquee pausa hover solo con puntero fino (flag + overflow-x-clip) | `SectorsMarquee.tsx` | media | R2 |
| ✅ R7 `prefers-reduced-motion` en `html` + piezas con motion (carrusel, marquee, count-up, metodología) | `index.css` + hooks | — | R7 |
| ✅ R7 Hover-scale en cards solo con `@media (hover: hover)` (flag Tailwind); decorative, no bloquea lectura | `PostCard` / `PracticeCard` | baja | R7 |
| ✅ R1a Metodología escalonada solo desde `lg` (1024) | `index.css` + `MethodologySteps` | media | R2 |

---

## 9. Menú móvil

| Aspecto | Estado actual | Sev. | Bloque |
|---|---|---|---|
| ✅ R1b Existe | `MobileMenu.tsx` con Radix **Dialog** pantalla completa | — | R1 |
| Apertura | Botón hamburguesa `h-11 w-11`, `aria-label="Abrir menú"` | — | — |
| Cierre | Dialog.Close / Esc / click en links | — | — |
| ✅ R1b Diseño | Panel navy full-screen; links serif 26; Servicios acordeón + “Ver todos”; Contactar + WhatsApp + tel·mail | alta | R1 |
| Bloqueo de scroll | Radix Dialog bloquea `body` al abrir | — | — |
| Foco | Radix restaura foco al trigger al cerrar | — | — |
| ✅ R1a Breakpoint | Oculto desde `lg` (1024); menú móvil visible 768–1023 | media | R1 |

---

## 10. Scroll horizontal a 390 px

Método: emulación CDP 390×844; `history.pushState` + medición de `document.documentElement.scrollWidth` vs `clientWidth`; culpable = elemento con `getBoundingClientRect().right > clientWidth` sin ancestro `overflow-x: hidden|auto|scroll|clip`.

| Ruta | ¿Overflow? | Δ | Culpable / nota |
|---|---|---|---|
| `/` | ✅ R2 No | 0 | Cintilla con `overflow-x-clip` en la sección |
| `/quienes-somos` | No | 0 | — |
| `/servicios` | No | 0 | — |
| `/servicios/prevencion-de-lavado-de-dinero` | No | 0 | — |
| `/actividades-vulnerables` | No | 0 | — |
| `/actividades-vulnerables/comercializacion-de-vehiculos` | No | 0 | Tabla umbrales con scroll **interno** (`overflow-x-auto`); no ensancha el documento |
| `/blog` | No | 0 | — |
| `/blog/reforma-lfpriorpi-que-cambia` | No | 0 | (carga lazy; sin overflow en medición) |
| `/contacto` | No | 0 | — |
| `/aviso-de-privacidad` | No | 0 | — |
| `/terminos-de-uso` | No | 0 | — |
| `/politica-de-cookies` | No | 0 | — |
| `/descargo-de-responsabilidad` | No | 0 | — |

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R2 Inicio: scrollWidth = clientWidth (marquee clip) | `SectorsMarquee.tsx` | media | R2 |
| ✅ R7 Sin `min-w` peligrosos en documento; umbrales/tabla y TrustStrip/BlogSearch ya mobile-first | ver §§2–3 | media | R7 |

---

## Resumen (10 líneas)

1. ✅ R1a/R1b/R2: utilidades + heros cableados (`.hero-home` / `.hero-page`).  
2. ✅ R1a: breakpoints **900/901** → `lg`; **720** → **767**.  
3. ✅ R2/R5a: alturas mobile-first; ActivityCard 280→420.  
4. ✅ R1a/R2/R3/R4: rejillas críticas + DateRow + TimelineRow + ServiceCalendar.  
5. ✅ R1a/R1b/R2/R4/R5a: tipografía H1/H2/lead + actividad 22/26.  
6. ✅ R1a: inputs a **16 px** en todos los anchos.  
7. ✅ R1a/R1b/R6: viewport-fit + FAB + safe-area + CookieBanner.  
8. ✅ R1a/R1b/R2: hover-only + `svh` en heros + marquee clip.  
9. ✅ R1b: menú móvil navy / serif 26 / acordeón Servicios / Contactar+WhatsApp.  
10. ✅ R2–R7: sitio público responsive + CookieBanner + QA Playwright; **✅ R7**.

---

## Resultado final (R7)

Fecha QA: 2026-11-16 · Script: `npm run qa:responsive` (`scripts/responsive-check.ts`) · Capturas: `.qa/<ancho>/` (gitignored).

### Corregido en R7

- Script Playwright multi-ancho (360–1440) con captura full-page, consentimiento descartado y fallo si hay scroll horizontal.
- Detalle de servicio: sin migas en el hero; bloque propuesta en **2 columnas desde md** (texto | botones apilados), alineado a Tablet-04.
- Actividad vulnerable: chips del índice con labels cortos (`Descripción`, `Obligaciones`, `FAQ`…).
- `scroll-mt` de FAQ de servicio y ComplementBento alineados a 76 / 82 / 100.
- Checklist docs/09 §7 recorrido; menú móvil ≤ 1023 y escritorio ≥ 1024 verificado.
- Sin desborde documental en ninguna ruta pública × 12 anchos.

### Pendiente (deuda baja aceptable)

- Links del navbar de escritorio sin área táctil 44 px (solo ≥ lg, uso con puntero).
- `group-hover:scale` decorativo en algunas cards (ya limitado por `hoverOnlyWhenSupported`).

### Depende del contenido del cliente

- Textos definitivos de avisos legales, política de cookies y descargo (hoy hay placeholders `[pendiente]`).
- Artículos y actividades reales en Supabase (fotos, umbrales, FAQ); el QA usa mocks / datos seed cuando no hay CMS.
- Copy fino y fotos finales si el cliente ajusta textos o reemplaza assets tras el diseño aprobado.
- ID de GA4 (`VITE_GA_MEASUREMENT_ID`) en el entorno de producción para que el consentimiento active analítica real.
