# 12 · Interacciones v2, blog de Inicio y Medios

Sustituye lo que diga `docs/04-interacciones.md` sobre botones, enlaces y hover de cards. Lo demás de 04 (navbar con scroll, menú Servicios, carrusel, cintilla, metodología, contador, acordeones) sigue vigente.

Referencias visuales:

- Canvas: tablero **00 · Interacciones** (`docs/design-reference/00-interacciones.html`). Se puede pasar el cursor por cada ejemplo y repetir la animación de entrada.
- Páginas actualizadas: `01-inicio.html` (blog nuevo + video), `06-blog.html` (sección Medios), y los wireframes `responsive/Movil-01-inicio.html`, `Movil-06-blog.html`, `Tablet-01-inicio.html`.

Inspiración analizada: Jurida (botones, "Read more", animaciones de entrada) y Semillas del Trópico (tarjetas "Pilares" y enlace con subrayado). No se copia código de esos sitios; solo el comportamiento.

---

## 1. Tokens de movimiento

| Token | Valor | Uso |
|---|---|---|
| `ease-ui` | `cubic-bezier(.22,1,.36,1)` | Botones, enlaces de tarjeta, hover de cards |
| `ease-line` | `cubic-bezier(.65,0,.35,1)` | Subrayados (enlace de sección y navbar) |
| `ease-rv` | `cubic-bezier(.25,0,.25,1)` | Animaciones de entrada |
| Botón principal | 450 ms | Texto que rueda + flecha + relleno |
| Botón secundario | 350 ms | Solo relleno |
| Subrayado | 500 ms (enlace) / 450 ms (navbar) | |
| Entrada | 0.9 s escritorio · 0.7 s < 768 | Una sola vez por elemento |

`tailwind.config.ts` → `theme.extend`:

```ts
transitionTimingFunction: {
  ui: 'cubic-bezier(.22,1,.36,1)',
  line: 'cubic-bezier(.65,0,.35,1)',
  rv: 'cubic-bezier(.25,0,.25,1)',
},
```

## 2. Regla de clasificación (qué es botón y qué es enlace)

| Caso | Componente | Aspecto |
|---|---|---|
| CTA que acompaña un título (encabezado de sección, hero, CTA final, "Ver todos los servicios", "Ver todos los artículos") | `Button` `primary` / `white` | Botón relleno. Fondo claro → navy con texto blanco. Fondo oscuro → blanco con texto navy. Con flecha diagonal ↗ |
| Acción alternativa junto a un principal ("Escribir por WhatsApp", "Rechazar") | `Button` `outline` / `ghostDark` | Contorno, **sin flecha**. En hover solo se rellena |
| Enlace al final de una sección ("Conozca la firma", "Ver todas las actividades", "Ver perfil en LinkedIn", "Ver oficinas y cobertura") | `SectionLink` | Texto + flecha recta → (16 px, trazo 1.6) + subrayado de 1 px |
| Enlace dentro de una tarjeta ("Conocer el servicio", "Conocer más", "Leer artículo", "Solicitar asesoría" de metodología) | `CardLink` | Texto + flecha recta, **sin subrayado** |
| Links del navbar | `NavLink` | Color + línea inferior que crece de izquierda a derecha |

Cambios concretos de la regla:

- Inicio: "Ver todos los servicios" y "Ver todos los artículos" pasan de enlace a **botón primario**.
- Inicio: "Conozca la firma" en La firma pasa de botón contorno a `SectionLink`.
- Quiénes somos, Servicio y Artículo: "Ver todos los artículos" pasa a **botón primario**.
- Footer: "Agendar asesoría" pasa de contorno a **botón blanco** con flecha.
- Paginación, buscador del blog y botones de formulario de cookies no cambian de tipo; solo reciben el hover que les toca por variante.

## 3. Botones

### Comportamiento

- **Principal (`primary`, `white`)**, en hover o foco con teclado:
  - El texto sube y lo reemplaza una copia que entra desde abajo.
  - La flecha ↗ sale por arriba a la derecha y otra entra desde abajo a la izquierda.
  - El relleno se vuelve transparente: queda el contorno y el texto toma el color que tenía el relleno.
- **Secundario (`outline`, `ghostDark`)**: no hay flecha ni texto que rueda; en hover se rellena.
  - `outline` → navy con texto blanco.
  - `ghostDark` → blanco con texto navy.
- En táctil no hay hover. Las reglas van dentro de `@media (hover: hover)`; `focus-visible` aplica siempre.

### `src/index.css` (dentro de `@layer components`)

```css
/* Texto que rueda: dos copias apiladas */
.roll { position: relative; display: block; overflow: hidden; }
.roll > span { display: block; transition: transform .45s cubic-bezier(.22,1,.36,1); }
.roll > span + span { position: absolute; inset: 0; transform: translateY(105%); }

/* Flecha que sale y entra */
.arrow-swap { position: relative; display: block; flex: none; overflow: hidden; }
.arrow-swap > svg { position: absolute; inset: 0; transition: transform .45s cubic-bezier(.22,1,.36,1); }
.arrow-swap[data-dir='diag'] > svg + svg { transform: translate(-120%, 120%); }
.arrow-swap[data-dir='right'] > svg + svg { transform: translateX(-120%); }

/* Disparadores: el propio botón/enlace (.ix-host) o la tarjeta que lo contiene */
.ix-host:focus-visible .roll > span:first-child { transform: translateY(-105%); }
.ix-host:focus-visible .roll > span + span { transform: none; }
.ix-host:focus-visible .arrow-swap[data-dir='diag'] > svg:first-child { transform: translate(120%, -120%); }
.ix-host:focus-visible .arrow-swap[data-dir='right'] > svg:first-child { transform: translateX(120%); }
.ix-host:focus-visible .arrow-swap > svg + svg { transform: none; }
@media (hover: hover) {
  .ix-host:hover .roll > span:first-child { transform: translateY(-105%); }
  .ix-host:hover .roll > span + span { transform: none; }
  .ix-host:hover .arrow-swap[data-dir='diag'] > svg:first-child { transform: translate(120%, -120%); }
  .ix-host:hover .arrow-swap[data-dir='right'] > svg:first-child { transform: translateX(120%); }
  .ix-host:hover .arrow-swap > svg + svg { transform: none; }
}

@media (prefers-reduced-motion: reduce) {
  .roll > span, .arrow-swap > svg { transition: none; }
}
```

### `src/components/ui/motion-parts.tsx`

```tsx
import type { ReactNode } from 'react';

const Diag = () => (
  <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
);
const Right = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
);
export const ArrowDown = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
);
export const ArrowRight = Right;

export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  );
}

export function ArrowSwap({ dir = 'diag' }: { dir?: 'diag' | 'right' }) {
  const size = dir === 'diag' ? 'h-3.5 w-3.5' : 'h-4 w-4';
  return (
    <span className={`arrow-swap ${size}`} data-dir={dir} aria-hidden="true">
      {dir === 'diag' ? <><Diag /><Diag /></> : <><Right /><Right /></>}
    </span>
  );
}
```

### `src/components/ui/button.tsx` (variantes)

```tsx
const buttonVariants = cva(
  'ix-host inline-flex items-center justify-center gap-2.5 min-h-[52px] px-7 border text-sm font-semibold tracking-btn ' +
    'transition-[background-color,color,border-color] ease-ui focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky focus-visible:ring-offset-2 ' +
    'disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        primary:
          'duration-[450ms] bg-navy text-white border-navy hover:bg-transparent hover:text-navy focus-visible:bg-transparent focus-visible:text-navy',
        white:
          'duration-[450ms] bg-white text-navy border-white hover:bg-transparent hover:text-white focus-visible:bg-transparent focus-visible:text-white',
        outline:
          'duration-[350ms] bg-transparent text-navy border-navy/[.35] hover:bg-navy hover:text-white hover:border-navy',
        ghostDark:
          'duration-[350ms] bg-white/[.06] text-white border-white/[.55] hover:bg-white hover:text-navy hover:border-white',
      },
    },
    defaultVariants: { variant: 'primary' },
  },
);
```

Contenido del botón principal — `src/components/ui/ButtonLabel.tsx`:

```tsx
import { Roll, ArrowSwap } from './motion-parts';

export function ButtonLabel({ children, arrow = true }: { children: string; arrow?: boolean }) {
  return (
    <>
      <Roll>{children}</Roll>
      {arrow && <ArrowSwap dir="diag" />}
    </>
  );
}
```

Uso:

```tsx
<Button asChild variant="primary"><Link to="/servicios"><ButtonLabel>Ver todos los servicios</ButtonLabel></Link></Button>
<Button asChild variant="outline"><a href={WHATSAPP_URL}>Escribir por WhatsApp</a></Button>
```

`primary` y `white` siempre usan `ButtonLabel`; `outline` y `ghostDark` llevan solo el texto. El `Roll` necesita `line-height` fija: `.roll` hereda `leading-5` (20 px) del botón; si el botón no la tiene, añade `leading-5`.

## 4. `SectionLink` (enlace de final de sección)

- Texto 14 px semibold `brand` + flecha recta de 16 px (trazo 1.6, mismo peso visual que la flecha de los botones).
- Subrayado de 1 px separado 8 px, **del mismo largo que texto + flecha** (nunca más ancho). El enlace no se estira aunque su contenedor sea flex/grid en columna: `width: fit-content` + `self-start`. Sin bordes ni padding lateral propios.
- En hover el subrayado se retira hacia la derecha (`scaleX(1 → 0)`, origen derecho, 500 ms `ease-line`), la flecha avanza 4 px y el texto pasa a navy.
- Al salir, la línea vuelve a dibujarse desde la izquierda.
- Variante `tone="light"` sobre fondo oscuro: blanco → `sky`.
- Variante `icon="down"` ("Ver oficinas y cobertura"): la flecha baja 3 px.

```css
.link-section { position: relative; display: inline-flex; width: fit-content; max-width: 100%; align-items: center; gap: .625rem; padding-bottom: .5rem;
  font-size: .875rem; font-weight: 600; letter-spacing: .03em; color: #005E9D; transition: color .3s cubic-bezier(.22,1,.36,1); }
.link-section::after { content: ''; position: absolute; inset: auto 0 0 0; height: 1px; background: currentColor;
  transform-origin: left center; transition: transform .5s cubic-bezier(.65,0,.35,1); }
.link-section svg { transition: transform .35s cubic-bezier(.22,1,.36,1); }
.link-section[data-tone='light'] { color: #fff; }
.link-section:focus-visible::after { transform-origin: right center; transform: scaleX(0); }
@media (hover: hover) {
  .link-section:hover { color: #16325B; }
  .link-section[data-tone='light']:hover { color: #8FB8E0; }
  .link-section:hover::after { transform-origin: right center; transform: scaleX(0); }
  .link-section:hover svg { transform: translateX(4px); }
  .link-section[data-icon='down']:hover svg { transform: translateY(3px); }
}
```

```tsx
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowDown } from '@/components/ui/motion-parts';

type Props = { to: string; children: string; tone?: 'dark' | 'light'; icon?: 'right' | 'down'; external?: boolean };

export function SectionLink({ to, children, tone = 'dark', icon = 'right', external }: Props) {
  const inner = <>{children}{icon === 'down' ? <ArrowDown /> : <ArrowRight />}</>;
  const common = { className: 'link-section self-start', 'data-tone': tone, 'data-icon': icon };
  return external
    ? <a href={to} target="_blank" rel="noopener noreferrer" {...common}>{inner}</a>
    : <Link to={to} {...common}>{inner}</Link>;
}
```

Sustituye al `TextLink` con subrayado. El `TextLink` sin subrayado desaparece: sus usos pasan a `CardLink`.

## 5. `CardLink` (enlace dentro de una tarjeta)

- Sin subrayado.
- Texto que rueda y flecha recta que sale por la derecha y entra por la izquierda, 450 ms.
- Se activa al pasar por el enlace **o por toda la tarjeta**: la tarjeta lleva la clase `ix-host`.

```css
.link-card { display: inline-flex; align-items: center; gap: .625rem; font-size: .875rem; font-weight: 600;
  letter-spacing: .03em; line-height: 22px; color: #005E9D; }
.link-card[data-tone='light'] { color: #fff; }
```

```tsx
import { Roll, ArrowSwap } from '@/components/ui/motion-parts';

export function CardLink({ children, tone = 'dark', as: As = 'span' }: { children: string; tone?: 'dark' | 'light'; as?: 'span' | 'div' }) {
  return (
    <As className="link-card ix-host self-start" data-tone={tone}>
      <Roll>{children}</Roll>
      <ArrowSwap dir="right" />
    </As>
  );
}
```

- Si la tarjeta entera es un `<Link>` (tarjetas del blog, practice cards), `CardLink` va como `span` dentro y el `<Link>` lleva `ix-host`.
- Si solo el texto es enlace, envuelve `CardLink` en el `<Link>` y añade `ix-host` al contenedor de la tarjeta.

Aplica en:

- `PracticeCard` y `PracticeCardWide` ("Conocer el servicio").
- `ComplementCard` ("Ver servicios complementarios", tono claro).
- Cards de servicios en Quiénes somos ("Conocer más").
- Card 04 de metodología ("Solicitar asesoría", tono claro).
- `PostCard` y tarjetas del blog de Inicio ("Leer artículo").

## 6. Navbar

- Hover: el color cambia como hoy y, además, aparece la línea del estado activo creciendo de izquierda a derecha.
- Al salir, la línea se retira hacia la derecha.
- La página activa conserva la línea completa.

```css
.nav-underline { position: relative; }
.nav-underline::after { content: ''; position: absolute; left: 0; right: 0; bottom: -4px; height: 1px; background: currentColor;
  transform: scaleX(0); transform-origin: right center; transition: transform .45s cubic-bezier(.65,0,.35,1); }
.nav-underline[aria-current='page']::after,
.nav-underline:focus-visible::after { transform: scaleX(1); transform-origin: left center; }
@media (hover: hover) { .nav-underline:hover::after { transform: scaleX(1); transform-origin: left center; } }
```

Añade `nav-underline` al `NavLink` de escritorio y al disparador "Servicios ▾"; quita el subrayado estático que tuviera el estado activo. `NavLink` de React Router ya pone `aria-current="page"`. El menú móvil no cambia.

## 7. Bento de Soluciones complementarias (Servicios)

Estilo de las tarjetas "Pilares", 350 ms `ease-ui`:

- **Card con ícono**: sube 4 px, fondo blanco 6 → 10 %, borde blanco 14 → 26 %.
  - Clases: `transition-[transform,background-color,border-color] duration-[350ms] ease-ui hover:-translate-y-1 hover:bg-white/10 hover:border-white/[.26]`.
- **Card con foto**: sube 4 px con sombra `0 24px 48px -18px rgba(4,12,26,.6)` y la foto hace zoom 1.05 en 600 ms.
  - Card: `group transition-[transform,box-shadow] duration-[350ms] ease-ui hover:-translate-y-1 hover:shadow-[0_24px_48px_-18px_rgba(4,12,26,.6)]`.
  - Contenedor de la foto: `overflow-hidden`.
  - `<img>`: `transition-transform duration-[600ms] ease-ui group-hover:scale-105`.
- Reduced motion: `motion-reduce:transition-none motion-reduce:hover:translate-y-0 motion-reduce:group-hover:scale-100`.

## 8. Animaciones de entrada

### Comportamiento

| Momento | Elemento | Desde | Duración | Retraso |
|---|---|---|---|---|
| Al cargar | Imagen o video del hero | `scale(1.12)` y opacidad 0 | opacidad 1.4 s · escala 2 s | 0 |
| Al cargar (solo la primera vez) | Navbar | `translateY(-24px)` y opacidad 0 | 0.8 s | 0 |
| Al cargar | Partes del hero (badge/eyebrow, H1, párrafo, botones, cuadro de cifras) | `translateY(40px)` y opacidad 0 | 1 s | 160 ms + 80 ms por parte |
| Al hacer scroll | Bloques (encabezado de sección, párrafo, formulario, imagen suelta) | `translateY(40px)` y opacidad 0 | 0.9 s | 80 ms por bloque dentro de la sección |
| Al hacer scroll | Tarjetas en rejilla o fila | `translateY(64px)` y opacidad 0 | 0.9 s | 80 ms por tarjeta (máx. 480 ms) |
| < 768 px | Todo lo anterior | 24 px (bloques/hero) · 40 px (tarjetas) | 0.7–0.8 s | igual |

- Cada elemento se anima **una vez**: cuando su borde superior entra en pantalla (`IntersectionObserver`, `threshold: 0`, `rootMargin: '0px 0px 64px 0px'`).
- Al llegar al final de la página se muestran los que falten (los últimos del footer pueden no cruzar el umbral).
- Al terminar la transición se quitan las clases, para no interferir con los hover que mueven tarjetas (`-translate-y-1`) ni con elementos `sticky`.
- Al cambiar de ruta, `ScrollToTop` sube y la nueva página repite el patrón: hero al cargar y el resto con scroll.
- `prefers-reduced-motion: reduce`: todo aparece sin animación.

**No se animan:**

- Cintilla de sectores, `MethodologySteps` (tiene su propia animación) y el índice en chips sticky.
- FAB de WhatsApp, banner de cookies, menú móvil y modales.
- Contenido del admin.

### CSS (`src/index.css`)

```css
.rv { opacity: 0; transform: translate3d(0, var(--ry, 40px), 0);
  transition: opacity .9s cubic-bezier(.25,0,.25,1) var(--rd, 0ms), transform .9s cubic-bezier(.25,0,.25,1) var(--rd, 0ms); }
.rv[data-rv='card'] { --ry: 64px; }
.rv[data-rv='hero'] { transition-duration: 1s; }
.rv[data-rv='nav'] { --ry: -24px; transition-duration: .8s; }
.rv.is-in { opacity: 1; transform: none; }
.rv-bg { opacity: 0; transform: scale(1.12);
  transition: opacity 1.4s cubic-bezier(.25,.1,.25,1), transform 2s cubic-bezier(.25,.1,.25,1); }
.rv-bg.is-in { opacity: 1; transform: none; }
@media (max-width: 767px) {
  .rv { --ry: 24px; transition-duration: .7s; }
  .rv[data-rv='card'] { --ry: 40px; }
  .rv[data-rv='hero'] { transition-duration: .8s; }
}
@media (prefers-reduced-motion: reduce) {
  .rv, .rv-bg { opacity: 1 !important; transform: none !important; transition: none !important; }
}
```

### Observador compartido — `src/lib/reveal.ts`

```ts
type Cb = () => void;
const pending = new Map<Element, Cb>();
let io: IntersectionObserver | null = null;
let tailBound = false;

function flushAll() {
  pending.forEach((cb) => cb());
  pending.clear();
}

function onScrollTail() {
  const d = document.documentElement;
  if (window.innerHeight + window.scrollY >= d.scrollHeight - 4) flushAll();
}

export function prefersReducedMotion() {
  return typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function observeReveal(el: Element, cb: Cb) {
  if (!('IntersectionObserver' in window)) { cb(); return () => {}; }
  if (!io) {
    io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (!e.isIntersecting) return;
        pending.get(e.target)?.();
        pending.delete(e.target);
        io?.unobserve(e.target);
      }),
      { rootMargin: '0px 0px 64px 0px', threshold: 0 },
    );
  }
  if (!tailBound) { window.addEventListener('scroll', onScrollTail, { passive: true }); tailBound = true; }
  pending.set(el, cb);
  io.observe(el);
  return () => { pending.delete(el); io?.unobserve(el); };
}
```

### Componente — `src/components/motion/Reveal.tsx`

```tsx
import { useEffect, useRef, useState, type ElementType, type ReactNode, type CSSProperties, type TransitionEvent, type Ref } from 'react';
import { observeReveal, prefersReducedMotion } from '@/lib/reveal';

type Variant = 'block' | 'card' | 'hero' | 'nav';
type Props = {
  as?: ElementType;
  variant?: Variant;
  /** Orden dentro de su grupo: retraso = index × 80 ms (hero: +160 ms) */
  index?: number;
  /** true: se anima al montar (hero, navbar); false: al entrar en pantalla */
  onMount?: boolean;
  className?: string;
  style?: CSSProperties;
  children: ReactNode;
} & Record<string, unknown>;

export function Reveal({ as: As = 'div', variant = 'block', index = 0, onMount, className = '', style, children, ...rest }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [phase, setPhase] = useState<'idle' | 'in' | 'done'>(() => (prefersReducedMotion() ? 'done' : 'idle'));

  useEffect(() => {
    if (phase !== 'idle' || !ref.current) return;
    const go = () => requestAnimationFrame(() => setPhase('in'));
    if (onMount ?? (variant === 'hero' || variant === 'nav')) { const id = requestAnimationFrame(go); return () => cancelAnimationFrame(id); }
    return observeReveal(ref.current, go);
  }, [phase, onMount, variant]);

  const delay = Math.min(index, 6) * 80 + (variant === 'hero' ? 160 : 0);
  const cls = phase === 'done' ? className : `rv ${phase === 'in' ? 'is-in' : ''} ${className}`;
  return (
    <As
      ref={ref as Ref<HTMLElement>}
      className={cls.trim()}
      data-rv={phase === 'done' ? undefined : variant}
      style={phase === 'done' ? style : ({ ...style, '--rd': `${delay}ms` } as CSSProperties)}
      onTransitionEnd={(e: TransitionEvent<HTMLElement>) => { if (e.target === ref.current && e.propertyName === 'transform' && phase === 'in') setPhase('done'); }}
      {...rest}
    >
      {children}
    </As>
  );
}

/** Imagen/video de fondo del hero: zoom de 1.12 a 1 al cargar */
export function useHeroBgReveal() {
  const [on, setOn] = useState(prefersReducedMotion());
  useEffect(() => { const id = requestAnimationFrame(() => requestAnimationFrame(() => setOn(true))); return () => cancelAnimationFrame(id); }, []);
  return `rv-bg ${on ? 'is-in' : ''}`;
}
```

Uso:

```tsx
// Hero
<img className={`absolute inset-0 h-full w-full object-cover ${useHeroBgReveal()}`} … />
<Reveal variant="hero" index={0}><HeroBadge>Blog</HeroBadge></Reveal>
<Reveal variant="hero" index={1} as="h1" className="h1-page">Análisis y actualizaciones</Reveal>

// Sección
<Reveal><SectionHeader … /></Reveal>
<div className="grid gap-8 lg:grid-cols-3">
  {posts.map((p, i) => <Reveal key={p.id} variant="card" index={i}><PostCard post={p} /></Reveal>)}
</div>
```

- Navbar: envuelve el contenido (no el contenedor `sticky`) con `<Reveal variant="nav">`. Como el layout no se desmonta al navegar, solo se anima en la primera carga.
- Un `Reveal` por tarjeta, **por fuera** de la tarjeta. Así el `hover:-translate-y-1` de la tarjeta no choca con el `transform` de la entrada.

## 9. Blog en Inicio (estilo "News & Insights")

Escritorio:

- Encabezado: eyebrow "Blog" + H2 "Análisis y actualizaciones" a la izquierda y botón primario "Ver todos los artículos" a la derecha, alineado abajo.
- Rejilla `grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] gap-8`.
- **Izquierda, tarjeta principal** (el artículo publicado más reciente):
  - Foto a sangre con `min-h-[540px]` y degradado `linear-gradient(180deg, rgba(12,28,52,.05) 20%, rgba(12,28,52,.55) 55%, rgba(12,28,52,.94) 100%)`.
  - Contenido abajo con padding 40: label `sky`, título serif 32 blanco (máx. 540 px), meta clara y `CardLink` claro "Leer artículo".
  - Toda la tarjeta es enlace; en hover la foto hace zoom 1.04 en 800 ms.
- **Derecha: los dos siguientes**, en columna con gap 32.
  - Cada uno: `grid-cols-[220px_minmax(0,1fr)] gap-7`, foto con `min-h-[254px]`.
  - Texto: label, título serif 24 (máx. 3 líneas), extracto 15 px (máx. 2 líneas), meta y `CardLink` "Leer artículo".

Tablet (768–1023):

- Principal a todo el ancho con `min-h-[460px]`, título 28.
- Los dos siguientes en 2 columnas, con foto 16:10 arriba.

Móvil (< 768):

- Principal con `min-h-[440px]`, padding 24, título 24.
- Debajo, dos filas compactas `grid-cols-[112px_minmax(0,1fr)] gap-4`: foto cuadrada, label 10 px, título serif 18 (máx. 3 líneas) y meta. Sin extracto ni "Leer artículo"; toda la fila es enlace.
- El botón "Ver todos los artículos" va bajo el H2, a todo el ancho.

### Meta: tipo de publicación en lugar del autor

`<b>Artículo</b> | [fecha] · 7 min de lectura`:

- Tipo en semibold navy (blanco sobre foto).
- Divisor vertical de 1 × 12 px con opacidad 45 %.
- Fecha y minutos en `muted`.

Aplica en **todas las tarjetas de listados**: Inicio, Blog, Quiénes somos (Eventos), Servicio, Artículos relacionados. **Dentro del artículo** se mantiene el autor (cabecera y caja de autor).

Tipos: `articulo` → Artículo · `noticia` → Noticia · `guia` → Guía · `evento` → Evento.

### Supabase

Migración `supabase/migrations/<timestamp>_blog_post_type.sql`:

```sql
alter table public.blog_posts
  add column post_type text not null default 'articulo'
  check (post_type in ('articulo', 'noticia', 'guia', 'evento'));

create index blog_posts_type_idx on public.blog_posts (post_type);
```

- Regenera los tipos (`npx supabase gen types typescript …`).
- Añade `post_type` al select de los hooks de listados.
- En el admin, añade un select "Tipo de publicación" (requerido, por defecto Artículo).
- Constantes en `src/content/blog.ts`:

```ts
export const POST_TYPE_LABEL = { articulo: 'Artículo', noticia: 'Noticia', guia: 'Guía', evento: 'Evento' } as const;
export type PostType = keyof typeof POST_TYPE_LABEL;
```

Hook para Inicio: `useLatestPosts(3)` → `status = 'published'` ordenado por `published_at desc`, `limit 3`. El primero es la tarjeta principal. Si hay menos de 3, la columna derecha muestra los que haya; si no hay ninguno, se oculta la sección.

## 10. Video en Inicio y sección Medios en Blog

Los videos son contenido fijo por ahora: `src/content/media.ts`. Si después se administran desde el panel, se crea una tabla `media_videos` con los mismos campos y el componente no cambia.

```ts
import reglas from '@/assets/images/media/yt-reglas-antilavado.jpg';
import reglamento from '@/assets/images/media/yt-reglamento-antilavado.jpg';
import uif from '@/assets/images/media/yt-titular-uif.jpg';

export type MediaVideo = { id: string; title: string; source: string; date: string; isoDate: string; duration: string; thumb: string };

/** Ordenados del más reciente al más antiguo */
export const MEDIA_VIDEOS: MediaVideo[] = [
  { id: '_iQCWtHOfUg', title: 'Principales modificaciones a las Reglas de Carácter General de la Ley Antilavado', source: 'COPARMEX · Punto Fiscal', date: '17 ago 2026', isoDate: '2026-08-17', duration: '10:08', thumb: reglas },
  { id: 'Jiz99-xOUIo', title: 'Reforma al Reglamento de la Ley Antilavado del 27 de marzo de 2026', source: 'COPARMEX · Punto Fiscal', date: '13 abr 2026', isoDate: '2026-04-13', duration: '14:20', thumb: reglamento },
  { id: 'boTv2VHym5Q', title: 'Nuevo titular de la UIF: entrevista en Fórmula Financiera', source: 'IMCP · Fórmula Financiera', date: '5 ago 2025', isoDate: '2025-08-05', duration: '9:28', thumb: uif },
];

export const HOME_VIDEO_TEXT =
  'Angélica María Ruiz López, socia directora de Impulsa Patrimonial, explica en Punto Fiscal, el podcast de COPARMEX, los principales cambios a las Reglas de Carácter General de la Ley Antilavado.';
```

### `YouTubeLite` — `src/components/media/YouTubeLite.tsx`

Miniatura local + botón de play. El iframe de `youtube-nocookie.com` se carga **solo al hacer clic**: no hay peticiones a YouTube ni cookies antes de que el usuario lo pida, y no afecta el LCP.

```tsx
import { useState } from 'react';
import type { MediaVideo } from '@/content/media';

type Props = { video: MediaVideo; size?: 'lg' | 'sm' | 'xs'; autoplay?: boolean; className?: string };

const PLAY = { lg: 'h-[72px] w-[72px]', sm: 'h-[52px] w-[52px]', xs: 'h-10 w-10' };

export function YouTubeLite({ video, size = 'lg', autoplay = false, className = '' }: Props) {
  const [on, setOn] = useState(autoplay);
  return (
    <div className={`group relative aspect-video overflow-hidden bg-navy-deep ${className}`}>
      {on ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="absolute inset-0 h-full w-full" aria-label={`Reproducir video: ${video.title}`}>
          <img src={video.thumb} alt="" loading="lazy" width={1280} height={720}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-ui group-hover:scale-[1.04]" />
          <span className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,0)_50%,rgba(12,28,52,.55)_100%)]" />
          <span className={`absolute left-1/2 top-1/2 z-[1] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white text-navy transition-[transform,background-color,color] duration-[400ms] ease-ui group-hover:scale-[1.08] group-hover:bg-navy group-hover:text-white ${PLAY[size]}`}>
            <svg viewBox="0 0 24 24" className={size === 'xs' ? 'h-4 w-4' : 'h-[22px] w-[22px]'} aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="currentColor" /></svg>
          </span>
          <span className="absolute bottom-3 right-3.5 z-[1] bg-[rgba(12,28,52,.85)] px-2 py-[3px] text-xs font-semibold tracking-[.04em] text-white">{video.duration}</span>
        </button>
      )}
    </div>
  );
}
```

`vercel.json`: si hay CSP, añade `frame-src https://www.youtube-nocookie.com` (el reproductor puede pedir `https://www.youtube.com` también).

### Inicio · sección Video (después del blog)

- Fondo navy, `section-y`.
- Escritorio: `grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] gap-16 items-center`.
  - Izquierda: `YouTubeLite` con `MEDIA_VIDEOS[0]`, el más reciente.
  - Derecha: eyebrow "Medios" (`sky`), H2 serif 34 blanco con el título del video, el párrafo `HOME_VIDEO_TEXT` (16 px, `#C9D6E4`), meta clara (`COPARMEX · Punto Fiscal | 17 ago 2026 · 10 min`) y botón **blanco** "Ver más videos" → `/blog#medios`.
- Tablet: 2 columnas `1.1fr / 1fr`, gap 32, H2 26, sin párrafo.
- Móvil: en columna con este orden: eyebrow, video, H2 24, párrafo, meta y botón a todo el ancho.

### Blog · sección "Medios" (`id="medios"`, antes del CTA final)

- Fondo navy.
- Encabezado: eyebrow "Medios", H2 "Videos y entrevistas" y, a la derecha, el párrafo "Análisis sobre prevención de lavado de dinero en podcasts, foros, entrevistas y más."
- Escritorio: `grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] gap-12 items-start`.
  - Izquierda: el video activo (`YouTubeLite`), título serif 28 blanco y meta.
  - Derecha: los demás videos en lista, gap 36. Cada fila es `grid-cols-[220px_minmax(0,1fr)] gap-6`: miniatura con play `sm` y duración, título serif 21 blanco y "fuente · fecha".
- Al hacer clic en una fila, ese video pasa a ser el activo y empieza a reproducirse (`autoplay`). La lista muestra siempre los otros dos.
- Móvil: en columna, el destacado arriba (título 21). Filas `grid-cols-[140px_minmax(0,1fr)] gap-4`, play `xs`, título 17.
- `ScrollToTop` debe respetar el ancla: al llegar desde Inicio con `/blog#medios`, hacer scroll a la sección.

## 11. Checklist de QA

- [ ] 1440, 1024, 768 y 390: el hover solo existe con mouse; en táctil, los botones no se quedan "pegados" en el estado hover después de tocarlos.
- [ ] Cada `SectionLink`: el subrayado mide lo mismo que texto + flecha (Contacto "Ver oficinas y cobertura" ya no es una fila con borde a todo el ancho).
- [ ] Teclado (Tab): botones y enlaces muestran el mismo efecto con `focus-visible` y el anillo de foco.
- [ ] Reduced motion activado (DevTools → Rendering): nada se desplaza al cargar ni al hacer scroll.
- [ ] Recarga en medio de la página: lo que ya está en pantalla aparece y lo de abajo espera al scroll.
- [ ] El último bloque del footer aparece al llegar al fondo.
- [ ] Las tarjetas que suben 4 px en hover lo hacen igual después de la animación de entrada.
- [ ] Navegar entre páginas: el navbar no se vuelve a animar y el hero de la nueva página sí.
- [ ] Blog en Inicio: el principal es el más reciente; el tipo sustituye al autor; en el artículo sigue el autor.
- [ ] Video: antes del clic no hay peticiones a youtube.com en la pestaña Network; después del clic se reproduce.
- [ ] `/blog#medios` desde Inicio hace scroll a la sección.
- [ ] Lighthouse móvil: CLS sin cambios (las animaciones usan `transform`/`opacity`).
