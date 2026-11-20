# QA · Interacciones v2 (I1–I8) + CLS

Checklist de `docs/12-interacciones-v2.md` §11. Actualizado: 2026-11-19 (corrección CLS).

## CLS · línea base, diagnóstico y remediación

### 1. Línea base (worktree `a2b543f` = kit post-R7, antes de I1)

Commit: `a2b543f` (`docs: kit actualizado`). Lighthouse móvil (`form-factor=mobile`):

| Página | CLS R7 (antes I1) |
|---|---|
| Inicio | **0.02** |
| Blog | **0.60** |

**Conclusión:** el CLS ~0.60 del **Blog** ya existía antes de I1 (fallback de Suspense `min-h-[40vh]` → footer visible y luego empujado). En **Inicio**, I1–I8 empeoraron el CLS (0.02 → 0.60): chunk de Home más pesado + misma reserva insuficiente de altura en el fallback.

### 2. Diagnóstico (versión I8, antes del fix)

Lighthouse atribuía ~0.60 al `footer` (elemento desplazado). Causa raíz: `RouteFallback` con solo `min-h-[40vh]` mientras carga la ruta lazy → `main` corto → footer en viewport → al resolver Suspense el contenido crece y el footer baja.

Aportes menores: banner de cookies (~0.004) y swap de fuentes.

`PerformanceObserver('layout-shift')` tras el fix: **0 eventos** en Inicio y Blog (carga + scroll). Lighthouse residual **0.002**.

### 3. Correcciones aplicadas

- `RouteFallback`: `min-h-[100svh]` (reserva viewport completa).
- `SiteLayout`: contenedor y `main` con `min-h-[100svh]`.
- `HomeBlog`: skeleton de altura equivalente (featured + dos laterales); solo `null` si la query terminó sin posts.
- Fuentes: preload de latinos Source Serif 4 y Montserrat; fallbacks métricos (`size-adjust`) en CSS + stacks de Tailwind.
- Reveal: confirmado — solo `opacity` / `transform` (no cambia dimensiones).

### 4. Lighthouse móvil · después del fix

| Página | CLS antes (I8) | CLS después | Perf score |
|---|---|---|---|
| Inicio | 0.60 | **0.002** | 0.75 |
| Blog | 0.60 | **0.002** | 0.86 |
| Quiénes somos | — | **0.002** | 0.79 |
| Servicio PLD | — | **0.002** | 0.84 |
| Contacto | — | **0.002** | 0.82 |

Objetivo CLS &lt; 0.1: **cumplido** en las cinco páginas medidas.

---

## Checklist §11 (interacciones)

| # | Criterio | Resultado | Nota |
|---|---|---|---|
| 1 | Hover solo con mouse; en táctil no se queda pegado | ✅ | `hoverOnlyWhenSupported` + `@media (hover: hover)`. |
| 2 | `SectionLink`: subrayado = texto + flecha | ✅ | `width: fit-content` + `inline-flex`. |
| 3 | Teclado: `focus-visible` + anillo | ✅ | Botones shadcn + enlaces. |
| 4 | `prefers-reduced-motion` | ✅ | Reveal `done` + CSS sin transición. |
| 5 | Recarga a mitad de página | ✅ | IntersectionObserver. |
| 6 | Footer al llegar al fondo | ✅ | `flushAll` en `reveal.ts`. |
| 7 | Cards hover tras entrada | ✅ | Clases `rv` se quitan al terminar. |
| 8 | Navbar no se reanima; hero sí | ✅ | Layout persistente + hero por montaje. |
| 9 | Blog Inicio: reciente + tipo; artículo conserva autor | ✅ | `useLatestPosts` + `PostMeta`. |
| 10 | Video sin YouTube hasta clic | ✅ | `YouTubeLite`. |
| 11 | `/blog#medios` hace scroll | ✅ | `ScrollToTop` + `id="medios"`. |
| 12 | Lighthouse CLS | ✅ | Ver tabla arriba (0.002 tras fix). |
