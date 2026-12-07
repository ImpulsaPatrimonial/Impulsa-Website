# AGENTS.md — Impulsa Patrimonial (IMPPAT)

Instrucciones permanentes para el agente de Cursor en este repositorio. Léelas antes de cualquier tarea.

## Proyecto

Sitio web corporativo de **Impulsa Patrimonial, Asesores Legales y Fiscales, S.C. (IMPPAT)**, firma mexicana de contadores y abogados fundada en 2012. Prácticas: Prevención de Lavado de Dinero (PLD), Precios de Transferencia (PT) y Legal Corporativo. Diseño y desarrollo: Docabyte.

El diseño aprobado está en `docs/design-reference/*.html` (exportado del canvas de diseño). **Es la fuente de verdad visual**: medidas, colores, tipografía, espaciados y textos salen de ahí. La especificación funcional está en `docs/`.

## Stack (no cambiar sin aprobación)

- Vite 7 + React (18 o 19, la que instale la plantilla) + TypeScript 5 (strict)
- Tailwind CSS 3 + shadcn/ui (Radix) — con `--radius: 0`
- React Router 6 (`react-router-dom@6`, `createBrowserRouter`; no actualizar a la 7)
- TanStack Query 5 para datos remotos
- Supabase (Postgres, Auth, Storage, Edge Functions) + Resend para correos
- React Hook Form + Zod para formularios
- react-helmet-async para SEO
- lucide-react para íconos de UI
- Despliegue en Vercel
- Supabase CLI como dependencia de desarrollo: siempre `npx supabase …`

## Reglas de diseño (obligatorias)

1. **Esquinas cuadradas en todo.** Nada de `rounded-*` (excepto `rounded-full` en elementos circulares explícitos, que hoy no existen).
2. **Nunca poner líneas divisorias entre un título y su texto.**
3. Títulos en **Source Serif 4** (peso 400–500). Texto y UI en **Montserrat**. Sin otras fuentes en el sitio público.
4. Paleta: azul marino `#16325B`, azul `#005E9D`, gris `#6B7A83`, tinte `#F1F5F9`, borde `#DDE4EC`, azul claro `#8FB8E0`. Ver `docs/02-design-system.md`.
5. Tratamiento de **usted** en todos los textos. Español de México.
6. Las etiquetas rosas/magenta (`.tag`, fondo `#FCE7F3`) y los textos en mayúsculas monoespaciadas `Foto sugerida · …` de los HTML de referencia son **anotaciones de diseño**: no se implementan.
7. Respetar `prefers-reduced-motion` en todas las animaciones. Botones, enlaces y animaciones de entrada siguen `docs/12-interacciones-v2.md` (regla de clasificación §2): CTA de título = botón relleno con flecha ↗; secundario = contorno sin flecha; final de sección = `SectionLink`; dentro de tarjeta = `CardLink`.
8. Contenedor (`.wrap`): ancho de contenido 1200px hasta 1535px de viewport y `min(82vw, 1760px)` desde 1536px (pantallas grandes); padding lateral 20px en móvil y 32px desde `md` (768). Mobile-first con los breakpoints de Tailwind por defecto; ver `docs/09-responsive.md`.
9. Secciones con `padding-y` de 72px (móvil) / 88px (`md`) / 112px (`xl`) salvo que la referencia indique otra cosa.
10. No mostrar domicilios de oficinas: solo ciudades y "Atención en línea en todo México".
11. Responsive: diseño base iPhone 13 (390 px). Inputs con texto de 16px, áreas táctiles ≥ 44px, `min(…, 100%)` en rejillas auto-fit, `svh` en lugar de `100vh` y `env(safe-area-inset-bottom)` en elementos fijos abajo. Los wireframes móviles están en `docs/design-reference/responsive/` (HTML con medidas + `capturas/` con el aspecto final). Opacidades de Tailwind solo de la escala por defecto o entre corchetes (`border-white/[.16]`).

## Reglas de código

- Componentes funcionales con TypeScript; props tipadas, sin `any`.
- Un componente por archivo, nombres en PascalCase en inglés; textos visibles en español.
- Contenido estático (servicios, metodología, sectores, etc.) en `src/content/*.ts`, nunca hardcodeado dentro del JSX de las páginas.
- Contenido editable por el cliente (blog, actividades vulnerables, leads) viene de Supabase vía hooks en `src/hooks/queries/`.
- Estilos con clases de Tailwind usando los tokens del `tailwind.config.ts`. Evitar valores arbitrarios repetidos: si se repite, crear token o componente.
- Imágenes estáticas desde `src/assets/` con `import` (Vite genera hash). Siempre con `alt` descriptivo, `width`/`height` o `aspect-ratio`, y `loading="lazy"` salvo el hero.
- Accesibilidad: HTML semántico, foco visible, `aria-*` en carrusel/acordeones/menú, contraste AA.
- No instalar dependencias nuevas sin explicar por qué.
- Variables de entorno solo con prefijo `VITE_` en el cliente; nunca exponer la service role key.

## Cómo trabajar

- Antes de construir una página, abre su HTML en `docs/design-reference/` y su sección en `docs/03-paginas.md`.
- Construye primero los componentes compartidos (`docs/02-design-system.md`) y luego las páginas.
- Al terminar cada fase, corre `npm run build` y `npm run lint` sin errores.
- Si algo del diseño no está definido (p. ej. versión móvil de una sección), propón una solución coherente con el resto y deja un comentario `// DECISIÓN:` explicando.

## Mapa de documentación

| Archivo | Contenido |
|---|---|
| `docs/01-arquitectura.md` | Estructura de carpetas, rutas, capas de datos, decisiones técnicas |
| `docs/02-design-system.md` | Tokens, tipografía, componentes base y sus variantes |
| `docs/03-paginas.md` | Especificación sección por sección de cada página, con textos |
| `docs/04-interacciones.md` | Navbar, carrusel, cintilla, animaciones, contadores, acordeones |
| `docs/12-interacciones-v2.md` | **Manda sobre 04** en botones, enlaces, hover de cards y animaciones de entrada; blog de Inicio, tipo de publicación, video y Medios |
| `docs/13-interacciones-prompts.md` | Prompts I1–I8 (implementan 12) y O1–O3 (orden de Inicio, docs/14) |
| `docs/18-actividades-vulnerables.md` | Página general de actividades vulnerables (filtros, lista móvil, Supabase), puente en PLD y texto de afiliaciones. **Manda sobre 03 §5.1** |
| `docs/17-videos-afiliaciones.md` | Video en "¿A quién aplica?" de cada servicio y mini cintilla de afiliaciones |
| `docs/16-navbar-servicios.md` | Menú desplegable de Servicios (escritorio) y menú móvil |
| `docs/15-servicios-cta-v4.md` | CTA oscuro en todo el sitio, Servicios con Metodología y Sectores, Actividad y Blog, propuesta de servicio y contenido de PT y Legal Corporativo |
| `docs/14-inicio-qs-v3.md` | Fondos de Inicio, CTA oscuro con patrón, footer, Trayectoria animada, tarjetas de Especialización y orden de Quiénes somos |
| `docs/05-backend-supabase.md` | Esquema SQL, RLS, storage, edge functions, admin |
| `docs/06-assets.md` | Inventario de imágenes y dónde se usa cada una |
| `docs/07-seo-a11y-qa.md` | SEO, accesibilidad, rendimiento y checklist de QA |
| `docs/09-responsive.md` | Breakpoints, escala y decisiones móviles/tablet por sección |
| `docs/10-responsive-prompts.md` | Prompts R0–R7 para implementar el responsive |
| `docs/11-responsive-codigo.md` | Código de referencia: utilidades CSS, encuadres, menú móvil, FAB, carrusel, índice en chips, footer móvil |
| `docs/design-reference/` | HTML del diseño aprobado (fuente de verdad visual); `responsive/` con los wireframes de 390 y 768 |
