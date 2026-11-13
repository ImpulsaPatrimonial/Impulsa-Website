# Auditoría responsive (R0)

Fecha: 2026-11-13 · Referencia: `docs/09-responsive.md` · Alcance: sitio público (`src/`) · Viewport de prueba: **390 × 844**.

Severidades: **alta** (rompe layout/zoom/a11y táctil en móvil), **media** (desvía de docs/09 pero usable), **baja** (detalle o deuda menor).

Bloques de corrección: **R1** sistema/globales · **R2** Inicio · **R3** Quiénes somos · **R4** Servicios · **R5** Actividad/Blog/Artículo/Contacto · **R6** Legales/cookies.

---

## 1. Breakpoints

### Prefijos Tailwind observados

| Prefijo / query | Uso actual | ¿Coincide con docs/09 §2? |
|---|---|---|
| base | Estilos por defecto (escritorio-first en la práctica) | Parcial: el sitio **no** es mobile-first real |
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
| `index.css` article-prose | `767px` (✅ R1a) |
| `index.css` complement-bento / about-* / met | `1023` / `1024` (✅ R1a) |
| `ActivityToc` / `ArticleToc` | `lg:` aside vs acordeón |
| `CoverageSection` | `md:` etiquetas mapa; `sm:`/`lg:` cards |
| `Contact.tsx` / `ContactChannels` | `md:` intro; `lg:` aside |
| Resto de páginas | mezcla `sm`/`md`/`lg` sin utilidades `.section-y` / `.h1-*` |

### Hallazgos

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a Breakpoint propio **901/900** → `lg` / `max-lg` / MQ 1023–1024 | `Navbar.tsx`, `MobileMenu.tsx`, `MethodologySteps.tsx`, `index.css` | media | R1 |
| ✅ R1a Media query **720px** → **767px** (md) | `index.css` article-prose | media | R1 / R5 |
| ✅ R1a Utilidades `.section-y` / `.h1-hero` / `.h1-page` / `.h2-section` / `.lead` / `.hero-*` / `.bottom-safe` / `.pb-safe` / `.no-scrollbar` / `.btn-group` | `index.css` | alta | R1 |
| ✅ R1a `.wrap` base `px-5` (20); `md:px-8` | `index.css` | media | R1 |
| Enfoque efectivo escritorio-first (alturas/tipografía de canvas en base) | varios | alta | R1–R5 |

---

## 2. Anchos y altos fijos (riesgo en 390)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| Hero Inicio `min-h-[820px]` (docs: `100svh` en base) | `HomeHero.tsx:47` | alta | R2 |
| ✅ R1b Hero interior `.hero-page` (75svh / 560 md / 520 lg) | `PageHero.tsx` | alta | R1 |
| Carrusel actividades `h-[560px]` en todos los anchos (docs: solo desde `lg`; móvil 4:5) | `ActivitiesCarousel.tsx:58` | alta | R2 |
| `ActivityCard` / skeletons `h-[420px]` en base (docs: 280 apiladas; 420 desde `lg`) | `ActivityCard.tsx:25`, `Activities.tsx:47` | alta | R5 |
| Credenciales / institucional `min-h-[580px]` fijo | `InstitutionalCard.tsx:32` | alta | R2 / R3 |
| Bento `.complement-card` `min-height: 400px` (en ≤900 baja a 320; docs base padding 28 / min-h 320 OK en MQ propia) | `index.css:478`, `502–504` | media | R4 |
| Foto “La firma” Home `h-[560px]` fijo | `Home.tsx:72` | alta | R2 |
| About fotos `h-[440px]` / `h-[340px]` fijos | `About.tsx:49`, `87` | media | R3 |
| `PracticeBlock` `min-h-[280px]` / `md:min-h-[420px]` | `PracticeBlock.tsx:47` | baja | R4 |
| `AppliesToSection` imagen `h-[280px]` | `AppliesToSection.tsx:18` | media | R4 |
| `PostCard` imagen `h-[230px]` | `PostCard.tsx:34` | baja | R5 |
| `PracticeCard` `h-[260px]` | `PracticeCard.tsx:35` | media | R2 |
| Tabla umbrales `min-w-[560px]` (scroll interno; docs pide tarjetas en base) | `ActivityThresholds.tsx:16` | media | R5 |
| Mapa `max-w-[940px]` OK; etiquetas ocultas `<md` ya implementado | `CoverageSection.tsx:35` | — | — |
| HomeHero CTA `min-w-[300px]` puede forzar fila estrecha | `HomeHero.tsx:92` | media | R2 |
| BlogSearch `min-w-[260px]` | `BlogSearch.tsx:21` | media | R5 |
| TrustStrip `min-w-[220px]` / `flex-[1_1_220px]` | `TrustStrip.tsx:13` | media | R2 |
| ✅ R1a Principios fondo `height: min(100svh, 1100px)` (antes `100vh`) | `index.css` | alta | R3 |

---

## 3. Rejillas (`minmax` / `auto-fit` sin `min(…, 100%)`)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `minmax(min(250px,100%),1fr)` | `ContactForm.tsx:188` | alta | R1 / R5 |
| ✅ R1a `minmax(min(250px,100%),1fr)` | `ActivityObligations.tsx:16` | alta | R1 / R5 |
| ✅ R1a `minmax(min(200px,100%),1fr)` | `ActivityDeadlines.tsx:14` | alta | R1 / R5 |
| ✅ R1a `minmax(min(200px,100%),1fr)` | `CoverageSection.tsx:92` | baja (solo lg) | R1 |
| `sm:grid-cols-[160px_1fr]` / `150px` / `110px` sin `min()` | `ServiceCalendar.tsx:44`, `DateRow.tsx:14`, `TimelineRow.tsx:43` | media | R2 / R4 |
| `grid-cols-[40px_1fr]` (AppliesTo) | `AppliesToSection.tsx:44` | baja | R4 |
| Bento `repeat(6, minmax(0,1fr))` colapsa a 1fr en ≤900 | `index.css:464` | media | R4 |

---

## 4. Tipografía (H1 / H2 / párrafos)

Docs §3: H1 Inicio 40→52→64 · H1 interior 34→44→56 · H2 30→36→44 · lead 16→17.

| Página / pieza | Actual | Escala? | Sev. | Bloque |
|---|---|---|---|---|
| Inicio H1 | `text-[40px] md:text-[64px]` — salta md, sin 52 | Parcial | media | R2 |
| ✅ R1b Interior H1 (`PageHero`) | `.h1-page` (34 / 44 / 56) | Sí | alta | R1 |
| ✅ R1b Artículo / legales H1 | `titleClassName="text-[30px] md:text-[40px]"` | Sí | alta | R5 |
| ✅ R1a H2 secciones | `.h2-section` (30→36→44; `xl:text-[52px]` donde ya era 52) | Sí | media | R1 |
| Activity H2 bloques | `text-[32px]` fijo | No | media | R5 |
| Resumen actividad | serif `28px` fijo (docs base 22) | No | media | R5 |
| ActivityCard nombre | `28px` fijo (docs móvil 24) | No | media | R5 |
| Carrusel nombre | `28px` fijo (docs móvil 24) | No | media | R5 |
| Contact intro | serif `26px` fijo | Parcial | baja | R5 |
| Servicios propuesta | serif `28px` (docs móvil 24) | Parcial | media | R4 |
| Prosa artículo | H2 34→28@767; p 17→16@767 — docs H2 26 / p 16 en base | Parcial | media | R5 |
| ✅ R1a Lead / párrafos intro de sección | `.lead` en SectionHeader y intros | Sí | media | R1 |
| Cintilla sectores | `text-[40px] md:text-[64px]` (docs 36/48/64) | Parcial | media | R2 |
| ✅ R1a Clases `.h1-hero` / `.h1-page` / `.h2-section` definidas (H1 en héroes: R1b/R2) | `index.css` | alta | R1 |

---

## 5. Formularios

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `.inp` / ContactSelect a **16px** | `index.css`, `ContactSelect.tsx:56` | alta | R5 |
| ✅ R1a `BlogSearch` input `text-base` (16) | `BlogSearch.tsx:36` | alta | R5 |
| ✅ R1a `input.tsx` / `textarea.tsx`: `text-base` en todos los anchos (sin `md:text-sm`) | `input.tsx`, `textarea.tsx` | media | R1 |
| Contacto: `type="email"` / `type="tel"` OK; falta `inputMode` (`email` / `tel` / `text`) | `ContactForm.tsx` campos | media | R5 |
| `autoComplete` en name/org/email/tel OK; actividad/giro y selects sin (aceptable) | `ContactForm.tsx` | baja | R5 |
| Checkbox privacidad / honeypot OK | — | — | — |
| Alturas input contacto 52 (docs móvil 48) | `.inp` / botón envío | baja | R5 |

---

## 6. Táctil (< 44 × 44)

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| Indicadores carrusel `h-11 w-[30px]` (alto 44, **ancho 30**) | `ActivitiesCarousel.tsx:115` | media | R2 |
| Chips categorías `min-h-11` (44) OK en alto; ancho variable | `CategoryFilters.tsx:41` | baja | R5 |
| Tags blog `px-3 py-1.5 text-[13px]` ≪ 44 | `TagCloud.tsx:31`, `ArticleBody.tsx:49` | media | R5 |
| ShareButtons `size-11` = 44 OK | `ShareButtons.tsx:34+` | — | — |
| ✅ R1b Footer social móvil **48×48**; escritorio sigue 44 | `Footer.tsx` FooterSocialMobile | baja | R1 |
| Navbar links desktop sin min 44 (solo ≥ lg) | `Navbar.tsx` | baja | R1 |
| MobileMenu trigger `size-11` OK | `MobileMenu.tsx` | — | — |
| ✅ R1b Links menú móvil filas ≥ 60 + acordeón Servicios | `MobileMenu.tsx` | media | R1 |
| Puente actividades `min-h-11` OK; docs filas 48 | `ActivitiesBridge.tsx:23` | baja | R4 |
| TOC links `py-2` / `py-2.5` — área vertical ~36–40 | `ArticleToc.tsx:35`, `ActivityToc.tsx:36` | media | R5 |
| Accordion FAQ `py-[22px]` / `py-5` ≥ 44 OK | `ServiceFaq` / `ActivityFaqs` | — | — |
| Botón `size="nav"` `min-h-[46px]` ≥ 44 OK | `button.tsx:31` | — | — |

---

## 7. Fijos / sticky / safe-area / viewport-fit

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a `viewport-fit=cover` + `theme-color #16325B` | `index.html` | alta | R1 |
| ✅ R1a Utilidades `.bottom-safe` / `.pb-safe` con `env(safe-area-inset-bottom)` (uso en FAB/cookies: R6) | `index.css` | alta | R1 / R6 |
| CookieBanner **no implementado** (R6; usará `data-hide-fab`) | `SiteLayout.tsx` | alta | R1 / R6 |
| ✅ R1b WhatsApp FAB (oculta en /contacto, lg, y con `data-hide-fab`) | `WhatsAppFab.tsx` + `HomeHero` | alta | R1 |
| ✅ R1b Navbar alturas 64/60 → 72/66 → 86/66; tops de índices TOC aún 120 (R5) | `Navbar.tsx`; TOC pendiente | media | R1 / R5 |
| ChipsToc sticky bajo navbar **no existe** (móvil usa acordeón) | `ActivityToc.tsx:78–88` | alta | R5 |
| Principios: copy sticky `top: 140px` se anula ≤900; docs dice no sticky en base | `index.css:605–628` | media | R3 |
| `scroll-margin-top` secciones 100/120; docs chips: 136/142 | varios `scroll-mt-[100px]` | media | R5 |

---

## 8. `100vh`, hover y reduced-motion

| Hallazgo | Archivo:línea | Sev. | Bloque |
|---|---|---|---|
| ✅ R1a Principios usan **`100svh`** (antes `100vh`) | `index.css` | alta | R3 |
| ✅ R1b `PageHero` usa `.hero-page` / `svh`; `HomeHero` pendiente `.hero-home` (R2) | `PageHero.tsx`, `HomeHero.tsx` | alta | R1 / R2 |
| ✅ R1a `future.hoverOnlyWhenSupported = true` | `tailwind.config.ts` | alta | R1 |
| Marquee `group-hover:[animation-play-state:paused]` (cubre hover-only vía flag) | `SectorsMarquee.tsx:35` | media | R2 |
| `prefers-reduced-motion` global en `html` + metodología + ActivityCard/spinner | `index.css` | — (parcial OK) | — |
| Carrusel / marquee / count-up: reducen motion vía hooks en varios, no en todos los hover-scale de cards | `PostCard` / `PracticeCard` `group-hover:scale` | media | R1 |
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
| `/` | **Sí** | +7 px | Cintilla `SectorsMarquee`: track `w-max` / `animate-marquee` ensancha el scrollable overflow pese a `.mq { overflow: hidden }` (`SectorsMarquee.tsx:24–36`) |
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
| Inicio: scrollWidth 397 > 390 por marquee | `SectorsMarquee.tsx:24–36` | media | R2 |
| Riesgo latente: `min-w-[560px]` / `min-w-[260px]` / `whitespace-nowrap` en cifras (`minmax` R1a resuelto) | ver §§2–3 | media | R2 / R5 |

---

## Resumen (10 líneas)

1. ✅ R1a/R1b: utilidades + `PageHero` cableado; `HomeHero` `.hero-home` pendiente (R2).  
2. ✅ R1a: breakpoints **900/901** → `lg`; **720** → **767**.  
3. Alturas fijas de canvas (HomeHero 820, carrusel 560, cards 420/580) aplican aún en 390.  
4. ✅ R1a: rejillas `auto-fit` críticas con `minmax(min(Npx,100%),1fr)`; quedan grids fijos en R2/R4.  
5. ✅ R1a/R1b: H2/lead + H1 interior; H1 Inicio pendiente (R2).  
6. ✅ R1a: inputs a **16 px** en todos los anchos.  
7. ✅ R1a/R1b: viewport-fit + FAB + safe-area; CookieBanner en R6.  
8. ✅ R1a/R1b: hover-only + PageHero `svh`; HomeHero en R2.  
9. ✅ R1b: menú móvil navy / serif 26 / acordeón Servicios / Contactar+WhatsApp.  
10. A 390 px solo **Inicio** muestra overflow documental (+7 px, cintilla); el resto de rutas medidas no ensanchan el documento.
