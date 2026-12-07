# 10 · Prompts de responsive para Cursor (v2)

**Versión ajustada a la auditoría R0** (`docs/responsive-audit.md`, 13/11/2026). Los prompts usan los nombres reales del proyecto (`.wrap`, `PageHero`, `HomeHero`, `MobileMenu`, `TrustStrip`, `ActivityToc`…) y atacan cada hallazgo del reporte.

Orden: **R1a → R1b → R2 → R3 → R4 → R5a → R5b → R5c → R6 → R7**. Un bloque por chat de Cursor (modo Agent). Commit al cerrar cada uno (`fix(responsive): R2 inicio`).

## Antes de cada bloque

- Adjunta lo que indica el bloque. Las carpetas de `capturas/` se adjuntan con `@`; si tu modelo no las abre así, arrastra las imágenes al chat.
- Cada prompt pide al agente marcar con ✅ en `docs/responsive-audit.md` los hallazgos que resolvió. Así sabes qué falta.
- Revisa en DevTools → iPhone 12/13 Pro (390 × 844) contra las capturas, y en 1440 para confirmar que el escritorio no cambió.
- Si algo no coincide: *"Compara {sección} en 390 px contra capturas/Movil-0X-…/NN.jpg y el HTML del tablero; corrige medidas, espaciados, tamaños de letra y encuadres exactos."*

**Regla común** (ya está en `.cursor/rules/responsive.mdc`, no hace falta pegarla): mobile-first; nada cambia en ≥ 1280 px; clases de Tailwind completas (sin plantillas); opacidades de la escala o entre corchetes; `min-h-[44px]` con corchetes.

---

## R1a · Base del sistema

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @index.html @tailwind.config.ts @src/index.css @src/components/ui/input.tsx @src/components/ui/textarea.tsx`

```
Bloque R1a · base del sistema. Corrige los hallazgos de docs/responsive-audit.md marcados R1 en §1 (breakpoints), §3 (rejillas), §4 (tipografía global), §5 (inputs), §7 (viewport-fit) y §8 (hover y 100vh), usando docs/09 §2–§4 y docs/11 §1–§3. No cambies el aspecto en ≥ 1280 px.

1. index.html: meta viewport con viewport-fit=cover y meta theme-color #16325B (docs/11 §1).
2. tailwind.config.ts: future.hoverOnlyWhenSupported = true.
3. src/index.css:
   - .wrap: padding base px-5 (20 px) en lugar de px-4; md:px-8 se queda. No crees otra clase de contenedor.
   - Agrega las utilidades de docs/11 §3: .section-y, .h1-hero, .h1-page, .h2-section, .lead, .hero-home, .hero-page, .bottom-safe, .pb-safe, .no-scrollbar, .btn-group.
   - Cambia los breakpoints propios por los de Tailwind: todo @media (max-width: 900px) → (max-width: 1023px) y (min-width: 901px) → (min-width: 1024px) en complement-bento, about-* y metodología. El @media (max-width: 720px) de article-prose pasa a (max-width: 767px).
4. Componentes: reemplaza min-[901px]: por lg: y max-[900px]: por max-lg: en Navbar.tsx, MobileMenu.tsx y MethodologySteps.tsx. Entre 768 y 1023 px ahora se verá el menú móvil; es lo esperado.
5. Tipografía global: usa .h2-section en todos los H2 de sección que hoy tienen text-[30px] md:text-[44px] (agrega xl:text-[52px] solo donde el escritorio ya usa 52); .lead en los párrafos introductorios de sección. Los H1 de PageHero y HomeHero se cambian en R1b y R2.
6. Rejillas: repeat(auto-fit,minmax(250px,1fr)) en ContactForm.tsx:188 y ActivityObligations.tsx:16, minmax(200px,1fr) en ActivityDeadlines.tsx:14 y CoverageSection.tsx:92 → minmax(min(Npx,100%),1fr).
7. Inputs a 16 px en todos los anchos: quita md:text-sm de input.tsx y textarea.tsx; .inp (index.css:246) y ContactSelect.tsx:56 a 16 px; BlogSearch.tsx:36 a text-base.
8. Secciones: donde una sección use el padding vertical de 112 px de escritorio, cámbialo por .section-y (72 / 88 / 112). No toques secciones con paddings propios distintos.

Al terminar: npm run lint y npm run build sin errores; en 390 px ninguna ruta con scroll horizontal salvo los +7 px de la cintilla (se corrigen en R2); 1440 idéntico a antes. Marca con "✅ R1a" en docs/responsive-audit.md cada hallazgo resuelto.
```

---

## R1b · Componentes globales

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-00-componentes.html @docs/design-reference/responsive/capturas/Movil-00-componentes @docs/design-reference/responsive/Tablet-01-inicio.html @src/components/layout`
y el archivo de `PageHero.tsx`.

```
Bloque R1b · componentes globales según docs/09 §5 "Globales" y §5.1, docs/11 §5–§11 y los wireframes Movil-00-componentes (390) y Tablet-01-inicio (768). Las capturas sin anotaciones son el aspecto final; las etiquetas magenta del HTML son medidas, no se implementan. Nada cambia en ≥ 1280 px.

1. Navbar.tsx: alturas de la tabla de docs/11 §7 → base 64 y 60 con scroll; md 72 y 66; lg 86 y 66 (actual). Base: logo 32 + MobileMenu; desde md aparece "Contactar"; desde lg el menú de escritorio actual. Conserva la estructura sticky/absolute actual, solo ajusta alturas y visibilidad.
2. MobileMenu.tsx: hoy es un Sheet blanco a la derecha con links sans 16 y Servicios siempre abiertos. Rehazlo según docs/11 §7 y la captura del menú abierto: panel navy a pantalla completa; arriba logo blanco 32 y botón cerrar 44×44; links en Source Serif 26 con filas ≥ 60 px y borde inferior blanco 14 %; "Servicios" como acordeón (abierto por defecto) con PLD, PT, Legal Corporativo y Soluciones complementarias + "Ver todos los servicios →"; al pie botones Contactar (blanco) y WhatsApp (contorno) al 100 % y teléfono · correo en 13 px, con padding inferior que incluya env(safe-area-inset-bottom). Visible por debajo de lg.
3. PageHero.tsx (docs/11 §8): .hero-page (75svh en base, 560 md, 520 lg) en lugar de min-h-[520px]; H1 con .h1-page (34 / 44 / 56); contenido abajo con pt 120 y pb 40 en base y los paddings actuales desde lg; prop imageClassName con clases completas de encuadre (tabla de docs/11 §4) y prop titleClassName (artículo y legales: text-[30px] md:text-[40px]).
4. Footer.tsx (docs/09 §5.1 y docs/11 §11): en base, FooterContactMobile (Ubicación, Número telefónico y Email con íconos sky), FooterSocialMobile ("Síguenos:" centrado, íconos 48×48) y FooterBottomMobile ("Información legal" → /aviso-de-privacidad y © 2026 centrados). En base oculta las columnas Oficinas y Contacto y la rejilla de enlaces legales. md: marca arriba + columnas 2×2 + legales en 4 col (Tablet-01-inicio). lg: el footer actual sin cambios. Toma oficinas, teléfono, correo y redes de src/content/site.ts.
5. Íconos de marca (docs/11 §5) y WhatsAppFab (docs/11 §6): monta el FAB en SiteLayout después del Footer. Agrega data-hide-fab al <section> de HomeHero. El CookieBanner se implementa en R6 y llevará el mismo atributo.
6. CardScroller (docs/11 §9): créalo, pero no lo uses todavía; se integra en R2–R5.
7. Botones: min-h-[48px] en base y xl:min-h-[52px] (el size "nav" de 46 px se queda). En los grupos de botones de heros y del CTA de cierre usa .btn-group (apilados al 100 % hasta sm, en fila desde sm).

Al terminar: compara en 390 × 844 navbar (con y sin scroll), menú abierto, footer y FAB contra capturas/Movil-00-componentes y el final de capturas/Movil-01-inicio; en 768 contra capturas/Tablet-01-inicio; 1440 idéntico. Lint y build. Marca "✅ R1b" en docs/responsive-audit.md.
```

---

## R2 · Inicio

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-01-inicio.html @docs/design-reference/responsive/capturas/Movil-01-inicio @docs/design-reference/responsive/capturas/Tablet-01-inicio @src/pages/Home.tsx`
y los componentes `HomeHero`, `TrustStrip`, `PracticeCard`, `DateRow`, `ActivitiesCarousel`, `InstitutionalCard`, `SectorsMarquee` y `MethodologySteps`.

```
Bloque R2 · Inicio según la tabla "Inicio" de docs/09 §5, el wireframe Movil-01-inicio (390) y las capturas de Movil-01-inicio y Tablet-01-inicio. Corrige los hallazgos R2 de docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

- HomeHero (HomeHero.tsx:47 y :92): .hero-home en lugar de min-h-[820px] (100svh en base: pantalla completa, sin que se vea la franja al cargar; 720 md; 820 lg). H1 con .h1-hero (40 / 52 / 64). Contenido alineado abajo con pb 40 en base. Cuadro "14 años" y botón "Solicitar asesoría" apilados al 100 % en base (w-full; el min-w-[300px] solo desde sm) y en fila desde md. Video y poster: object-[64%_center] en base y el encuadre actual desde lg.
- TrustStrip (TrustStrip.tsx:13): en base grid-cols-2 con el tercer ítem (IMCP · COPARMEX) en col-span-2, cifras 32; desde md 3 columnas y cifras 36. Quita min-w-[220px] / flex-[1_1_220px] por debajo de lg.
- La firma (Home.tsx:72): en base la foto va primero con aspect-[4/5], object-[45%_center] y marco desplazado 16 px; texto debajo. md: 2 col y marco 20. lg: h-[560px] actual.
- Áreas (PracticeCard.tsx:35): foto h-[200px] en base, md:h-[220px], lg:h-[260px]; padding 24 en base; encuadres de docs/11 §4 (PLD 70% center, PT center 65%, Legal 60% center). 1 col en base, 2×2 desde md.
- Reforma (DateRow.tsx:14): base grid-cols-[96px_1fr], md grid-cols-[150px_1fr]; la sección pasa a 2 col desde lg.
- ActivitiesCarousel (ActivitiesCarousel.tsx:58 y :115): h-[560px] solo desde lg. En base texto arriba y carrusel aspect-[4/5]; md aspect-[4/3]; nombre text-2xl en base (28 desde lg); swipe táctil con pointer events; flechas 44×44; indicadores con área táctil de 44×44 (botón w-11 h-11 con la línea visual de 28×2 adentro).
- Participación institucional (InstitutionalCard.tsx:32): en base foto aspect-[4/3] object-[center_28%] y debajo bloque navy con los 3 puntos apilados y logos en 2 col; md foto 16:9 + navy en 3 col y afiliaciones en 3 col; min-h-[580px] y overlay solo desde lg.
- SectorsMarquee (SectorsMarquee.tsx:24–36): corrige el overflow de +7 px en 390 (overflow-hidden o [overflow-x:clip] en la sección contenedora; confirma scrollWidth = clientWidth). Texto 36 / 48 / 64, isotipo 22 / 26 / 30, gap 32 / 40 / 56. La pausa al pasar el cursor solo con puntero fino.
- MethodologySteps: en base tarjetas apiladas, alto automático y fade-up por tarjeta (useInView, 0.5 s, escalonado 120 ms, sin crecimiento); md 2×2 estático; la animación escalonada actual solo desde lg. Todo con prefers-reduced-motion.
- Blog: CardScroller (3 tarjetas, 85 % de ancho en base).
- CTA de cierre: .btn-group.

Al terminar: compara tramo por tramo con capturas/Movil-01-inicio (7 imágenes) en 390 × 844 y con capturas/Tablet-01-inicio en 768. Sin scroll horizontal en 360–1440; 1440 idéntico. Lint y build. Marca "✅ R2" en docs/responsive-audit.md.
```

---

## R3 · Quiénes somos

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-02-quienes-somos.html @docs/design-reference/responsive/capturas/Movil-02-quienes-somos @src/pages/About.tsx @src/index.css`
y `TimelineRow`.

```
Bloque R3 · Quiénes somos según docs/09 §5, Movil-02-quienes-somos (390) y sus capturas. Corrige los hallazgos R3 de docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

- Hero: PageHero con imageClassName "object-[center_55%] lg:<encuadre actual>".
- La firma (About.tsx:49): en base título → foto aspect-[4/3] object-[42%_center] (en lugar de h-[440px], que queda desde lg) → párrafos → cifras 14+ / 10+ / 7+ en 3 columnas a 40 px con el count-up actual.
- Principios (index.css:569–628): cambia height: min(100vh, 1100px) por min(100svh, 1100px). El fondo fijo se conserva. En base el texto de la izquierda NO es sticky y las tarjetas van apiladas con padding 28; desde md 2 col con texto sticky; lg actual.
- Trayectoria (About.tsx:87): foto aspect-[4/3] object-[center_65%] en base (h-[340px] desde lg); TimelineRow en base grid-cols-[72px_1fr] con el año a 24 px; el 110px actual desde sm.
- Especialización: 1 col en base, 3 col desde md.
- Credenciales: InstitutionalCard ya quedó en R2; verifica que aquí se vea igual que en la captura.
- Metodología y cintilla: ya adaptadas en R2. Blog de eventos: CardScroller.
- CTA de cierre: .btn-group.

Al terminar: compara con capturas/Movil-02-quienes-somos (6 imágenes) en 390; 1440 idéntico. Lint y build. Marca "✅ R3".
```

---

## R4 · Servicios y servicio individual

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-03-servicios.html @docs/design-reference/responsive/capturas/Movil-03-servicios @docs/design-reference/responsive/Movil-04-servicio.html @docs/design-reference/responsive/capturas/Movil-04-servicio @docs/design-reference/responsive/capturas/Tablet-04-servicio`
y `Services.tsx`, `ServiceDetail.tsx`, `PracticeBlock`, `AppliesToSection`, `ServiceCalendar`, `ActivitiesBridge`, `ServiceFaq`.

```
Bloque R4 · /servicios y la plantilla ServiceDetail (PLD, PT y Legal Corporativo) según docs/09 §5, los wireframes 390/768 y sus capturas. Corrige los hallazgos R4 de docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

/servicios
- Hero: PageHero con "object-[72%_center] md:object-[60%_center] lg:object-[center_32%]".
- Introducción: padding 56 / 40 en base, texto 17.
- PracticeBlock (PracticeBlock.tsx:47): en base foto arriba aspect-[16/10] (PLD object-[85%_center], PT object-[center_65%]), padding 24, la barra de fases se convierte en lista de 4 filas (cuadro 10 px + nombre + rango) y botones al 100 %; la barra proporcional vuelve desde md; alturas actuales desde lg.
- Bento de complementarios (index.css:464–504, docs/11 §12): 1 col en base y TODAS las tarjetas min-h 320 con padding 28 — las de foto con título arriba y texto abajo; las de ícono con ícono 56 arriba y título 24 + texto abajo. md: 2 col con las de foto ocupando 2 col. lg: la composición 3 + 2 y alturas actuales.
- Propuesta: serif 24 en base (28 desde lg), botones con .btn-group.

ServiceDetail
- Hero PLD: "object-[90%_center] md:object-[70%_center] lg:<encuadre actual>".
- ¿A quién aplica? (AppliesToSection.tsx:18 y :44): en base la imagen va después del título con aspect-[4/3] (h-[280px] desde lg); filas con grid-cols-[32px_1fr].
- Servicios especializados: fases como lista en base, barra proporcional desde md; servicios 1 col → md 2 col.
- Calendario (ServiceCalendar.tsx:44): en base la fecha va arriba del texto; md grid-cols-[140px_1fr]; lg grid-cols-[160px_1fr].
- Puente a actividades (ActivitiesBridge.tsx:23): filas min-h-[48px]; md 2 col.
- FAQ: encabezado arriba y acordeón con filas ≥ 60 px en base; 2 col desde lg.
- Relacionados: CardScroller.

Al terminar: compara con capturas/Movil-03-servicios (4), capturas/Movil-04-servicio (5) y capturas/Tablet-04-servicio (4); 1440 idéntico. Lint y build. Marca "✅ R4".
```

---

## R5a · Actividad vulnerable

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-05-actividad.html @docs/design-reference/responsive/capturas/Movil-05-actividad @src/components/activities @src/pages/ActivityDetail.tsx @src/pages/Activities.tsx`

```
Bloque R5a · /actividades-vulnerables/:slug y el índice /actividades-vulnerables según docs/09 §5, Movil-05-actividad (390) y sus capturas. Corrige los hallazgos R5 de esas páginas en docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

- Hero: PageHero con "object-[center_55%] lg:<encuadre actual>" y migas de 12 px debajo del H1.
- Resumen: serif 22 en base (28 desde lg); botones con .btn-group.
- Índice (ActivityToc.tsx:78–92): por debajo de lg reemplaza el acordeón por ChipsToc (docs/11 §10): chips horizontales sticky debajo del navbar con scroll (top-[60px], md:top-[66px]), con scroll horizontal, que marcan la sección visible y desplazan el chip activo a la vista. Desde lg se queda el aside sticky actual.
- scroll-margin-top de las secciones: scroll-mt-[136px] md:scroll-mt-[142px] y el valor actual desde lg.
- H2 de bloques: 26 en base (32 desde lg).
- Obligaciones: 1 col compacta en base, 2 col desde md.
- Umbrales (ActivityThresholds.tsx:16): en base una tarjeta por supuesto (fondo tint, padding 18: nombre del supuesto, "Umbral de identificación" y "Umbral de aviso" con su valor); la tabla actual desde md, sin min-w-[560px] en base.
- Plazos y sanciones: 1 col en base, 2 col desde md.
- FAQ: filas ≥ 60 px.
- Otras actividades (ActivityCard.tsx:25) y esqueletos (Activities.tsx:47): h-[280px] en base y lg:h-[420px]; nombre text-2xl en base (28 desde lg); la flecha siempre en su propio renglón (docs/11 §12); apiladas en base, 2 col desde md, 3 col desde lg. Aplica lo mismo a la rejilla de /actividades-vulnerables.

Al terminar: compara con capturas/Movil-05-actividad (4 imágenes); prueba que al tocar un chip se llegue a la sección sin que el título quede bajo el navbar o la barra de chips. 1440 idéntico. Lint y build. Marca "✅ R5a".
```

---

## R5b · Blog y artículo

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-06-blog.html @docs/design-reference/responsive/capturas/Movil-06-blog @docs/design-reference/responsive/Movil-07-articulo.html @docs/design-reference/responsive/capturas/Movil-07-articulo @src/components/blog @src/pages/Blog.tsx @src/pages/BlogPost.tsx @src/index.css`

```
Bloque R5b · /blog y /blog/:slug según docs/09 §5, Movil-06-blog y Movil-07-articulo (390) y sus capturas. Corrige los hallazgos R5 de esas páginas en docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

/blog
- Hero: PageHero con "object-[10%_center] lg:<encuadre actual>".
- BlogSearch (BlogSearch.tsx:21): al 100 % en base (min-w-[260px] solo desde md), input de 16 px y alto 48.
- CategoryFilters: chips en una fila con scroll horizontal (.no-scrollbar) en base; wrap desde md.
- Destacado: apilado con imagen aspect-[16/10] en base; 2 col desde md.
- PostCard (PostCard.tsx:34): imagen aspect-[16/10] en base (h-[230px] desde lg); rejilla 1 col con gap 40 → md 2 col → lg 3 col.
- Paginación: en base compacta "← Anterior · Página X de Y · Siguiente →" (13 px, whitespace-nowrap); numérica desde md.
- Etiquetas (TagCloud.tsx:31): conserva el tamaño visual, pero amplía el área táctil a 44 px de alto (pseudo-elemento before:absolute before:-inset-y-1 o padding vertical mayor).

/blog/:slug
- Hero: PageHero con "object-[10%_center] lg:<encuadre actual>" y titleClassName "text-[30px] md:text-[40px] lg:text-[52px]" (quita el md:text-[52px] actual).
- Entradilla serif 20, autor y fila de compartir con botones de 44 px debajo del autor por debajo de lg; aside desde lg.
- ArticleToc (ArticleToc.tsx:35 y :97): por debajo de lg, bloque "Contenido (N)" plegable y cerrado por defecto, con enlaces de al menos 44 px de alto; aside sticky desde lg. scroll-margin-top de los H2 acorde al navbar con scroll (60 / 66 + 16).
- Prosa (index.css article-prose): en base H2 26 / 1.2 con mt 48 y mb 16, p 16 / 1.8 con mb 20, listas con gap 10; md H2 30; desde lg los tamaños actuales.
- Etiquetas del artículo (ArticleBody.tsx:49): mismo tratamiento táctil que en /blog.
- Artículos relacionados: CardScroller.

Al terminar: compara con capturas/Movil-06-blog (3) y capturas/Movil-07-articulo (3); 1440 idéntico. Lint y build. Marca "✅ R5b".
```

---

## R5c · Contacto

Adjunta: `@docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/responsive/Movil-08-contacto.html @docs/design-reference/responsive/capturas/Movil-08-contacto @src/pages/Contact.tsx`
y `ContactForm`, `ContactSelect`, `ContactChannels`, `CoverageSection`.

```
Bloque R5c · /contacto según docs/09 §5, Movil-08-contacto (390) y sus capturas. Corrige los hallazgos R5 de contacto en docs/responsive-audit.md. Nada cambia en ≥ 1280 px.

- Hero: PageHero con "object-[center_40%] lg:<encuadre actual>".
- Introducción apilada: texto 18 / 1.6 y nota de 14 px; padding 40 en base (serif 26 actual desde lg).
- Atajo de WhatsApp: barra navy arriba del formulario solo por debajo de md (ícono 40×40 con borde, "¿Prefiere WhatsApp?" + "Respuesta más rápida" y flecha), enlazada a WhatsApp.
- ContactForm: 1 col con gap 18 en base y 2 col desde md; inputs y selects de 48 px de alto en base (52 desde lg) con texto de 16 px; agrega inputMode="email", inputMode="tel" e inputMode="text" donde corresponda; botón de envío al 100 % en base.
- Canales (ContactChannels): debajo del formulario en base; 2 tarjetas en fila desde md; aside actual desde lg.
- Cobertura (CoverageSection): en base mapa al 100 % sin etiquetas y debajo la lista de oficinas (solo ciudades) + "Atención en línea en todo México"; etiquetas del mapa desde md.
- El WhatsAppFab no se muestra en esta ruta (ya lo resuelve el componente; verifícalo).

Al terminar: compara con capturas/Movil-08-contacto (3 imágenes); prueba el formulario en 390 con el teclado abierto (los campos no deben hacer zoom ni quedar tapados). 1440 idéntico. Lint y build. Marca "✅ R5c".
```

---

## R6 · Legales y banner de cookies

Adjunta: `@docs/03-paginas.md @docs/09-responsive.md @docs/11-responsive-codigo.md @docs/responsive-audit.md @docs/design-reference/09-legales.html @docs/design-reference/responsive/Movil-09-legales.html @docs/design-reference/responsive/capturas/Movil-09-legales @docs/design-reference/responsive/Movil-00-componentes.html @src/pages/Legal.tsx @src/components/layout/SiteLayout.tsx`

```
Bloque R6 · páginas legales y banner de cookies. La auditoría (§7) indica que el CookieBanner de la Fase 8 no se implementó: constrúyelo completo aquí, para escritorio y móvil.

Páginas legales (Legal.tsx, 4 rutas)
- Hero: PageHero con "object-[center_40%] lg:<encuadre actual>" y titleClassName "text-[30px] md:text-[40px]" + el tamaño actual desde lg.
- Documentos: por debajo de lg, chips con scroll horizontal (.no-scrollbar) que enlazan a las 4 rutas, con el actual resaltado en navy; desde lg el aside actual.
- Cuerpo a ancho completo con la misma prosa del artículo (R5b).
- /politica-de-cookies incluye un botón "Configurar cookies" que abre el mismo diálogo de configuración.

CookieBanner (src/components/layout/CookieBanner.tsx) según docs/03-paginas.md "Banner de cookies", 09-legales.html (escritorio) y Movil-00-componentes (móvil)
- Primera visita: barra fija abajo con el texto de docs/03 y los botones Configurar · Rechazar · Aceptar.
- Móvil (< md): hoja inferior blanca con borde superior navy de 2 px y sombra; texto 13 px; "Aceptar" al 100 % y debajo Rechazar y Configurar en 2 columnas; padding inferior con .pb-safe. Desde md, botones en fila como el escritorio.
- "Configurar" abre un Dialog con interruptores: Necesarias (fijo activo) y Analítica.
- Guarda la elección en localStorage (clave imppat-consent, con versión y fecha). GA4 (VITE_GA_MEASUREMENT_ID) solo se carga tras aceptar la analítica.
- El contenedor del banner lleva data-hide-fab para que el botón de WhatsApp se oculte mientras está visible.
- Accesible: role="region" con aria-label, foco visible y operable con teclado.
- Móntalo en SiteLayout (sustituye el comentario de la Fase 8).

Al terminar: compara con capturas/Movil-09-legales (2) y con el bloque "Banner de cookies" de capturas/Movil-00-componentes; prueba aceptar, rechazar, configurar y volver a configurar desde /politica-de-cookies; confirma que GA4 no se carga sin consentimiento. 1440 idéntico. Lint y build. Marca "✅ R6".
```

---

## R7 · QA responsive

Adjunta: `@docs/09-responsive.md @docs/responsive-audit.md` y toda `@docs/design-reference/responsive`

```
Bloque R7 · QA responsive final.

1. Si Playwright está disponible (o instálalo como devDependency), crea scripts/responsive-check.ts: recorre todas las rutas públicas en 360, 375, 390, 430, 768, 820, 1024, 1180 y 1440; guarda capturas de página completa en .qa/<ancho>/<ruta>.png (agrega .qa/ a .gitignore) y falla si document.documentElement.scrollWidth > clientWidth.
2. Compara .qa/390 y .qa/768 con docs/design-reference/responsive/capturas/ sección por sección (orden, medidas, tamaños de letra, encuadres y textos) y corrige las diferencias.
3. Recorre el checklist de docs/09 §7.
4. Revisa en docs/responsive-audit.md que todos los hallazgos tengan ✅; resuelve los que falten o explica por qué quedan.
5. Agrega al final de docs/responsive-audit.md una sección "Resultado final" con lo corregido, lo pendiente y lo que depende de contenido del cliente.

Lint y build sin errores.
```

Además, prueba en un iPhone y un Android reales: el hero con la barra del navegador, el menú móvil, el teclado sobre el formulario, el banner de cookies y el botón de WhatsApp.
