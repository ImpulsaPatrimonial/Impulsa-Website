# 13 · Prompts: interacciones v2, blog de Inicio y Medios

Orden: **I1 → I2 → I3 → I4 → I5 → I6 → I7 → I8**. Un bloque por chat de Cursor (modo Agent). Commit al cerrar cada uno (`feat(ix): I2 enlaces`).

Antes de cada bloque:

- Abre `docs/design-reference/00-interacciones.html` en el navegador para ver el efecto esperado; pasa el cursor por los ejemplos.
- Revisa en 1440 y en 390 (DevTools → iPhone 12/13 Pro). En 390 no debe haber hover.
- La regla común de `.cursor/rules/responsive.mdc` sigue aplicando: clases de Tailwind completas, opacidades de la escala o entre corchetes.

---

## I1 · Base: tokens, piezas y botones

Adjunta: `@docs/12-interacciones-v2.md @tailwind.config.ts @src/index.css @src/components/ui/button.tsx`

```
Bloque I1 · base de interacciones. Sigue docs/12 §1 y §3.

1. tailwind.config.ts: añade transitionTimingFunction ui, line y rv (docs/12 §1).
2. src/index.css (@layer components): añade .roll, .arrow-swap y las reglas .ix-host (hover dentro de @media (hover: hover); focus-visible siempre) y el bloque de reduced motion.
3. Crea src/components/ui/motion-parts.tsx (Roll, ArrowSwap, ArrowRight, ArrowDown) y src/components/ui/ButtonLabel.tsx tal como están en docs/12.
4. button.tsx: reemplaza las variantes por las de docs/12 §3. primary/white: el relleno pasa a transparente y el texto toma el color del relleno; outline/ghostDark: solo se rellenan. Conserva asChild y los tamaños actuales.
5. Busca todos los usos de <Button variant="primary"> y variant="white" y cambia su contenido a <ButtonLabel>texto</ButtonLabel>. Quita los ArrowUpRight sueltos que ya tuvieran. outline y ghostDark quedan solo con texto (sin flecha).
6. Footer: "Agendar asesoría" pasa a variant="white" con ButtonLabel.

No cambies tamaños, espaciados ni colores en reposo. Corre npm run build y npm run lint.
```

## I2 · Enlaces y navbar

Adjunta: `@docs/12-interacciones-v2.md @src/index.css @src/components/sections/TextLink.tsx @src/components/layout/Navbar.tsx @src/components/layout/ServicesMenu.tsx @docs/design-reference/00-interacciones.html`

```
Bloque I2 · enlaces. Sigue docs/12 §2, §4, §5 y §6.

1. index.css: añade .link-section, .link-card y .nav-underline.
2. Crea src/components/sections/SectionLink.tsx y src/components/sections/CardLink.tsx (docs/12).
3. Aplica la regla de clasificación de docs/12 §2 en todo el sitio:
   - Enlace de final de sección → SectionLink: Inicio "Conozca la firma" (hoy es botón contorno) y "Ver todas las actividades"; Quiénes somos "Ver perfil de la socia directora en LinkedIn" (external); Contacto "Ver oficinas y cobertura" (icon="down"; quita la fila con borde inferior a todo el ancho que tenía). El subrayado debe medir lo mismo que texto + flecha: el enlace nunca se estira al ancho del contenedor. Sobre fondo oscuro usa tone="light".
   - Enlace dentro de tarjeta → CardLink + ix-host en la tarjeta: PracticeCard/PracticeCardWide ("Conocer el servicio"), ComplementCard (tone="light"), cards de servicios de Quiénes somos ("Conocer más"), card 04 de metodología ("Solicitar asesoría", tone="light"), PostCard ("Leer artículo").
   - CTA de encabezado → botón primario con ButtonLabel: "Ver todos los servicios" (Inicio) y "Ver todos los artículos" (Inicio, Quiénes somos, Servicio, Artículo). En móvil el botón va bajo el H2 a todo el ancho; desde md, a la derecha del encabezado como hoy.
   - Elimina TextLink cuando ya no tenga usos.
4. Navbar de escritorio: añade nav-underline a cada NavLink y al disparador "Servicios ▾"; quita el subrayado estático del activo (lo da aria-current). El menú móvil no cambia.

Verifica con el mouse en 1440 contra 00-interacciones.html (paneles 03, 04 y 05) y que en 390 no quede ningún estado hover pegado al tocar.
```

## I3 · Hover de tarjetas (bento de complementarios)

Adjunta: `@docs/12-interacciones-v2.md @src/components/cards/BentoCard.tsx @src/pages/Services.tsx @docs/design-reference/03-servicios.html`

```
Bloque I3 · bento de Soluciones complementarias. Sigue docs/12 §7.

1. BentoCard con ícono: sube 4 px, fondo blanco 6→10 %, borde 14→26 %, 350 ms ease-ui.
2. BentoCard con foto: sube 4 px con sombra 0 24px 48px -18px rgba(4,12,26,.6); la foto hace zoom 1.05 en 600 ms (contenedor con overflow-hidden).
3. Añade motion-reduce para quitar el movimiento.

Compara con el panel 06 de 00-interacciones.html.
```

## I4 · Animaciones de entrada

Adjunta: `@docs/12-interacciones-v2.md @src/index.css @src/components/layout/SiteLayout.tsx @src/components/layout/Navbar.tsx @src/components/layout/ScrollToTop.tsx @src/components/sections/HomeHero.tsx @src/components/sections/PageHero.tsx`

```
Bloque I4 · animaciones de entrada (estilo Jurida). Sigue docs/12 §8.

1. index.css: añade .rv, .rv-bg y sus media queries (móvil y reduced motion).
2. Crea src/lib/reveal.ts (observador compartido con rootMargin '0px 0px 64px 0px', threshold 0 y vaciado al llegar al final de la página) y src/components/motion/Reveal.tsx (Reveal + useHeroBgReveal).
3. HomeHero y PageHero: la foto/video de fondo usa useHeroBgReveal; cada parte del contenido (badge/eyebrow, H1, párrafo, botones, cuadro de cifras) va en <Reveal variant="hero" index={n}>.
4. Navbar: envuelve el contenido interno (no el contenedor sticky) en <Reveal variant="nav">.
5. ScrollToTop: al cambiar de ruta sube al inicio, salvo que haya hash (#medios): entonces hace scroll a ese id cuando exista.

No apliques todavía Reveal a las secciones; eso es I5. Verifica: al recargar, la foto del hero hace zoom-out y el texto sube en cascada; al navegar a otra página el navbar no se anima y el hero sí.
```

## I5 · Entrada por scroll en todas las páginas

Adjunta: `@docs/12-interacciones-v2.md @src/pages @src/components/sections @src/components/layout/Footer.tsx`

```
Bloque I5 · aplica Reveal a las secciones de todas las páginas públicas. Sigue docs/12 §8 (tabla y lista "No se animan").

Regla:
- Encabezado de sección (SectionHeader), párrafos sueltos, formularios, imágenes sueltas y mapas → <Reveal> (variant block); index = orden del bloque dentro de la sección.
- Cada tarjeta de una rejilla o fila (PracticeCard, PostCard, ValueCard, ActivityCard, BentoCard, StatItem, filas de Timeline/DateRow, columnas del footer) → <Reveal variant="card" index={i}>, siempre por fuera de la tarjeta.
- No animar: cintilla de sectores, MethodologySteps, índice en chips sticky, FAB, banner de cookies, menú móvil, admin.
- No anides Reveal dentro de Reveal.

Página por página: Inicio, Quiénes somos, Servicios, Servicio (PLD/PT/Legal), Actividad vulnerable, Blog, Artículo, Contacto, Legales. Haz scroll completo en 1440 y 390: todo debe terminar visible, incluido el pie del footer. Activa reduced motion y confirma que todo aparece sin movimiento.
```

## I6 · Tipo de publicación en el blog

Adjunta: `@docs/12-interacciones-v2.md @docs/05-backend-supabase.md @src/components/cards/PostCard.tsx @src/hooks/queries @src/pages/admin @src/content`

```
Bloque I6 · tipo de publicación. Sigue docs/12 §9 ("Meta" y "Supabase").

1. Crea la migración supabase/migrations/<timestamp>_blog_post_type.sql (post_type con check y default 'articulo' + índice). Aplícala con npx supabase db push y regenera los tipos.
2. src/content/blog.ts: POST_TYPE_LABEL y PostType.
3. Hooks de listados: incluye post_type en el select. Crea useLatestPosts(limit) (published, published_at desc).
4. Admin del blog: select "Tipo de publicación" (Artículo, Noticia, Guía, Evento), requerido, por defecto Artículo; visible también en la tabla de posts.
5. PostCard: la meta pasa de "Autor · Fecha · N min" a <b>Tipo</b> | Fecha · N min de lectura (divisor 1×12 px al 45 %). Aplica en todos los listados. La página del artículo NO cambia: conserva el autor.
6. Datos de prueba (seed): asigna tipos variados a los posts existentes (Guía, Artículo, Noticia, Evento).

Recuerda: la service role key nunca va al cliente.
```

## I7 · Blog de Inicio y video

Adjunta: `@docs/12-interacciones-v2.md @src/pages/Home.tsx @src/components/cards/PostCard.tsx @docs/design-reference/01-inicio.html @docs/design-reference/responsive/Movil-01-inicio.html @docs/design-reference/responsive/Tablet-01-inicio.html @docs/design-reference/responsive/capturas/Movil-01-inicio`

```
Bloque I7 · Inicio: blog estilo News & Insights + video. Sigue docs/12 §9 y §10.

1. Copia las miniaturas ya incluidas en src/assets/images/media/ (yt-reglas-antilavado.jpg, yt-reglamento-antilavado.jpg, yt-titular-uif.jpg) si no están, y crea src/content/media.ts.
2. Crea src/components/media/YouTubeLite.tsx (clic → iframe youtube-nocookie con autoplay). Si vercel.json tiene CSP, añade frame-src.
3. Crea src/components/blog/HomeBlog.tsx con useLatestPosts(3): tarjeta principal (el más reciente) + dos siguientes, con los layouts de escritorio, tablet y móvil de docs/12 §9. Sustituye la sección Blog de Inicio.
4. Crea la sección HomeVideo (fondo navy) justo después del blog, con MEDIA_VIDEOS[0] y el botón blanco "Ver más videos" → /blog#medios.
5. Reveal: encabezado como block, tarjetas como card; en HomeVideo, video y columna de texto como block.

Compara en 1440 con 01-inicio.html (secciones 09 y 09b) y en 390/768 con los wireframes y capturas.
```

## I8 · Sección Medios del Blog y QA final

Adjunta: `@docs/12-interacciones-v2.md @src/pages/Blog.tsx @docs/design-reference/06-blog.html @docs/design-reference/responsive/Movil-06-blog.html`

```
Bloque I8 · Blog: sección Medios + QA. Sigue docs/12 §10 y §11.

1. Crea src/components/media/MediaSection.tsx (id="medios", fondo navy) con el video activo destacado y la lista de los otros dos; clic en una fila → ese video pasa a activo y se reproduce. Insértala antes del CTA final del Blog. Móvil y escritorio según docs/12 §10.
2. Confirma que /blog#medios desde Inicio llega a la sección.
3. Recorre el checklist de docs/12 §11 completo y anota el resultado en docs/ix-qa.md (✅ / ❌ + nota).
4. Corre npm run build, npm run lint y Lighthouse móvil de Inicio y Blog (CLS sin cambios respecto al build anterior).
```

---

## O1 · Nuevo orden de secciones en Inicio

Se puede correr en cualquier momento (antes o después de I1–I8). Adjunta: `@docs/03-paginas.md @src/pages/Home.tsx @docs/design-reference/01-inicio.html`

```
Bloque O1 · reordena las secciones de Inicio según docs/03-paginas.md §1 (tabla actualizada). Solo cambia el orden; no toques el diseño, textos ni espaciados internos de ninguna sección.

Orden final: Hero → Franja de confianza → La firma → Áreas de especialización → Reforma PLD → Actividades vulnerables → Metodología → Cintilla de sectores → Participación institucional → Blog → Medios (video, si ya existe) → CTA.

1. En src/pages/Home.tsx mueve Metodología justo después de Actividades vulnerables, luego la cintilla de sectores y después Participación institucional.
2. Si Participación institucional y la cintilla comparten un mismo <section> o contenedor, sepáralos para que cada uno sea su propio bloque.
3. Revisa los espacios entre secciones en 1440, 768 y 390 contra 01-inicio.html y los wireframes Movil-01-inicio / Tablet-01-inicio: Metodología conserva su padding (88 arriba / 120 abajo en escritorio), la cintilla 40/56 y Participación 112/88.
4. Si el contenido de Inicio vive en src/content/home.ts con un arreglo de secciones, cambia el orden ahí.
5. La animación de Metodología (aparece al 35 % visible + 1.5 s) debe seguir funcionando en la nueva posición.

npm run build y npm run lint sin errores.


## O2 · Inicio: fondos, CTA oscuro y footer

Adjunta: `@docs/14-inicio-qs-v3.md @src/pages/Home.tsx @src/components/sections/CtaSection.tsx @src/components/layout/Footer.tsx @src/index.css @docs/design-reference/01-inicio.html @docs/design-reference/responsive/capturas/Movil-01-inicio`

```
Bloque O2 · sigue docs/14 §1 y §2.

1. Actividades vulnerables: fondo bg-tint; el marco desplazado del carrusel pasa a #E6EDF5 (tint-2).
2. Medios (HomeVideo): fondo bg-tint y colores de fondo claro (eyebrow brand, H2 navy, párrafo ink, meta normal, botón primary "Ver más videos").
3. Añade .column-lines a index.css y la prop tone="dark" a CtaSection (fondo navy-deep, patrón, eyebrow sky, H2 blanco, párrafo #C9D6E4, botones white + ghostDark). Úsala en Inicio. Sin bordes ni líneas entre secciones. No instales motion ni copies componentes de 21st.dev.
4. Footer: primer tono de la capa de color a rgba(14,35,66,.985) en escritorio; en móvil y tablet fondo #0E2342 sólido.

Compara en 1440, 768 y 390 contra las referencias.
```

## O3 · Quiénes somos: trayectoria, especialización, orden, participación y CTA

Adjunta: `@docs/14-inicio-qs-v3.md @docs/12-interacciones-v2.md @src/pages/About.tsx @src/pages/Home.tsx @src/index.css @docs/design-reference/02-quienes-somos.html @docs/design-reference/responsive/Movil-02-quienes-somos.html @docs/design-reference/responsive/capturas/Movil-02-quienes-somos`

```
Bloque O3 · sigue docs/14 §3, §4 y §5.

1. Trayectoria: crea src/components/about/Timeline.tsx con el riel animado en bucle de 12 s (5 hitos, puntos cuadrados, tramo que se llena, opacidad .35 → 1), que arranca al entrar en pantalla y respeta reduced motion. Sustituye las filas con separadores. Móvil: año arriba del texto.
2. Especialización: crea ExpertiseCard (docs/14 §4) y úsala en la rejilla de 3. En reposo solo el título; en hover/foco aparecen descripción y "Conocer más" al pie, a la misma altura en las tres. En táctil, abiertas.
3. Orden: Metodología → cintilla de sectores → Participación institucional → Blog · Eventos → CTA.
4. Extrae la Participación institucional de Inicio a InstitutionalSection (contenido en src/content/institutional.ts, props content y cta opcionales) y úsala en Inicio y Quiénes somos, idéntica. Elimina la sección navy "Credenciales".
5. CTA de Quiénes somos con tone="dark" (requiere O2).

Revisa en 1440 y 390 contra las referencias y capturas. npm run build y npm run lint sin errores.
```


## O4 · CTA oscuro global, Servicios, Actividad, Blog y propuesta de servicio

Adjunta: `@docs/15-servicios-cta-v4.md @docs/14-inicio-qs-v3.md @src/components/sections/CtaSection.tsx @src/pages @src/components @docs/design-reference/03-servicios.html @docs/design-reference/04-servicio-pld.html @docs/design-reference/05-actividad-vulnerable.html @docs/design-reference/06-blog.html`

```
Bloque O4 · sigue docs/15 §1–§6 (requiere O2 y O3).

1. CtaSection tone="dark" en todas las páginas con CTA; agrega el CTA en Actividad vulnerable y en Blog con los textos de §1.
2. Inicio: el video de Medios se estira a la altura de la columna de texto (§2).
3. Servicios: agrega MethodologySteps y la cintilla de sectores después de Complementarias (§3).
4. Actividad vulnerable: "Otras actividades" con ExpertiseCard sin número (§4).
5. Blog: Medios en blanco (§5).
6. Servicio individual: propuesta en grid con botones a la derecha (solo principal en PT y Legal; PLD conserva ambos con secondaryCta) y SectionDivider dentro del contenedor entre propuesta y Entorno regulatorio; también entre Resumen y cuerpo en Actividad vulnerable (§6).

Revisa en 1440, 768 y 390 contra referencias y capturas.
```

## O5 · Contenido de Precios de Transferencia y Legal Corporativo

Adjunta: `@docs/15-servicios-cta-v4.md @src/content/services.ts @docs/design-reference/04b-servicio-pt.html @docs/design-reference/04c-servicio-legal.html`

```
Bloque O5 · completa services.ts con el contenido de PT y Legal Corporativo de docs/15 §7 (propuesta, entorno, ¿a quién aplica?, fases con proporciones, servicios con el último destacado, FAQ, marco normativo y CTA). Oculta calendario y puente a actividades para estos dos servicios. Marca en un comentario // PENDIENTE VALIDAR que los textos son propuestos. Compara con 04b-servicio-pt.html y 04c-servicio-legal.html.
```


## O6 · Menú de Servicios (escritorio y móvil)

Adjunta: `@docs/16-navbar-servicios.md @src/components/layout/Navbar.tsx @src/components/layout/ServicesMenu.tsx @src/components/layout/MobileMenu.tsx @src/content/services.ts @docs/design-reference/03-servicios.html @docs/design-reference/responsive/Movil-00-componentes.html`

```
Bloque O6 · sigue docs/16.

1. ServicesMenu (escritorio): chevron que gira 180° al abrir; panel blanco a todo el ancho del contenedor con eyebrow "Áreas de práctica", título-enlace "Explora nuestros servicios" (texto que rueda + flecha, color brand en hover), los 3 servicios apilados con línea lateral y la imagen menu-servicios.jpg a la derecha. Quita Soluciones complementarias. Hover con retardo, clic y teclado (Esc cierra). No instales gsap.
2. Agrega menuDescription a cada servicio en services.ts.
3. MobileMenu: acordeón de Servicios con + / − animado y submenú con grid-rows; sin Soluciones complementarias; pie con Contactar y 4 íconos centrados (Instagram, LinkedIn, WhatsApp, Correo); elimina el botón WhatsApp y el texto de teléfono/correo.
4. Aplica §3: solo botón principal en la propuesta de las 3 páginas de servicio y H2 "Artículos relacionados".
```


## O7 · Página Servicios: fases 2 × 2 y botones

Adjunta: `@docs/16-navbar-servicios.md @src/pages/Services.tsx @docs/design-reference/03-servicios.html @docs/design-reference/responsive/Movil-03-servicios.html`

```
Bloque O7 · sigue docs/16 §4: barra de fases de cada práctica en grid 2 × 2, con los pasos (01–02, etc.) en el primer renglón y el nombre de la fase en el segundo; "Conocer el servicio" primario con flecha en las tres (con su ruta correcta); sin botón "Actividades vulnerables" en PLD.
```


## O8 · Video en "¿A quién aplica?" y cintilla de afiliaciones

Adjunta: `@docs/17-videos-afiliaciones.md @src/pages/ServicePage.tsx @src/content/services.ts @src/components/sections/InstitutionalSection.tsx @docs/design-reference/01-inicio.html @docs/design-reference/04-servicio-pld.html`

```
Bloque O8 · sigue docs/17 §1 y §2.

1. Servicio individual: el hero se queda con su foto. En "¿A quién aplica?" sustituye el placeholder de foto por el video de cada servicio (whoVideo en services.ts): muted, loop, playsInline, póster, carga diferida al acercarse y pausa fuera de pantalla; reduced motion → póster.
2. InstitutionalSection: conserva la tarjeta de Afiliaciones y sustituye las dos tarjetas de logos por la mini cintilla sin borde (COPARMEX, IMCP nacional, CNBV, UIF) con las medidas de escritorio, tablet y móvil. Reemplaza el logo de IMCP Región Noreste por logo-imcp-nacional.png en todo el sitio.
```


## O9 · Preguntas frecuentes por bloques y ajuste de Legal Corporativo

Adjunta: `@docs/17-videos-afiliaciones.md @src/content/faqs.ts @src/content/services.ts @src/pages/ServicePage.tsx @docs/design-reference/04-servicio-pld.html @docs/design-reference/responsive/Movil-04-servicio.html`

```
Bloque O9 · sigue docs/17 §3 y §4.

1. Usa src/content/faqs.ts (textos aprobados, no cambies la redacción) en las tres páginas de servicio: columna izquierda fija (sticky top 120) y a la derecha los bloques con su etiqueta y acordeón; una abierta a la vez; whitespace-pre-line en las respuestas; JSON-LD FAQPage.
2. Legal Corporativo: servicio 09 "Disolución y liquidación", punto 04 de "¿A quién aplica?", texto de Entorno regulatorio y marco normativo sin Ley de Concursos Mercantiles.
```


## O10 · Página general de actividades vulnerables, puente en PLD y afiliaciones

Adjunta: `@docs/18-actividades-vulnerables.md @src/content/activities-seed.ts @src/content/institutional.ts @docs/design-reference/05-actividades-vulnerables.html @docs/design-reference/04-servicio-pld.html @docs/design-reference/responsive/Movil-05a-actividades.html`

```
Bloque O10 · sigue docs/18.

1. Afiliaciones (§1): etiqueta "Afiliaciones y certificaciones" y el texto nuevo (escritorio/móvil y tablet) en institutional.ts.
2. PLD (§2): sustituye la tarjeta de píldoras por encabezado (eyebrow + H2 + botón primario "Ver todas" con flecha diagonal a /actividades-vulnerables) y 3 ExpertiseCard sin número; en móvil, carrusel horizontal. Agrega el mismo botón al encabezado de "Otras actividades" del detalle y el enlace en las migas.
3. Supabase (§3.3): migración con category, card_summary y card_icon; siembra las 16 de activities-seed.ts sin tocar slugs ni contenido de las 5 existentes; campos nuevos en el editor del admin.
4. /actividades-vulnerables (§3 y §4): hero con mosaico, filtros por categoría con conteo y aria-pressed, rejilla de 4 columnas con placeholder de ícono cuando no hay foto; en móvil, buscador + chips fijos + lista agrupada con miniaturas y estado sin resultados. Conteos calculados, nunca fijos.
5. Enlaces (§5): navbar, menú móvil, footer y "Ver todas las actividades" de Inicio apuntan al índice.
```
