# 11 · Código de referencia para el responsive

Implementaciones de referencia de las piezas compartidas del responsive, con los nombres reales del proyecto según `docs/responsive-audit.md` (`.wrap`, `PageHero`, `HomeHero`, `MobileMenu`, `Footer`). **No se copian a ciegas**: el agente debe adaptarlas a los nombres reales del proyecto (componentes, `src/content/site.ts`, `src/lib/whatsapp.ts`, hooks existentes) y conservar el aspecto de escritorio actual.

Medidas y decisiones: `docs/09-responsive.md`. Aspecto final: `docs/design-reference/responsive/capturas/` (sin anotaciones) y los HTML de la misma carpeta (con medidas).

Reglas de Tailwind 3 que aplican a todo este código:
- Las clases deben escribirse completas en el código (`object-[72%_center]`), nunca armadas con plantillas (`` `object-[${x}]` ``), o Tailwind no las genera.
- Opacidades: solo valores de la escala por defecto (`/10`, `/20`, `/30`…) o entre corchetes (`border-white/[.16]`). Nunca `/14`, `/86`, `/88`: no se generan.

---

## 1. `index.html`

```html
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover" />
<meta name="theme-color" content="#16325B" />
```

## 2. `tailwind.config.ts`

```ts
export default {
  // …
  future: {
    // los hover: solo se aplican en dispositivos con puntero fino (no se quedan "pegados" en táctil)
    hoverOnlyWhenSupported: true,
  },
  // …
} satisfies Config
```

## 3. `src/index.css` (utilidades compartidas)

Si ya existe un contenedor o tamaños de título equivalentes, **reemplázalos por estas clases** en lugar de duplicarlos. Ajusta `font-serif` y los colores a los tokens del proyecto.

```css
@layer components {
  /* Contenedor: el proyecto ya tiene .wrap. Solo cambia su padding base de px-4 (16) a px-5 (20); md:px-8 se queda.
     No crees otra clase de contenedor. */

  /* Ritmo vertical de secciones: 72 / 88 / 112 */
  .section-y { @apply py-[72px] md:py-[88px] xl:py-28; }

  /* Tipografía por viewport */
  .h1-hero    { @apply font-serif font-normal text-[40px] leading-[1.1] md:text-[52px] md:leading-[1.08] xl:text-[64px] xl:leading-[1.06]; }
  .h1-page    { @apply font-serif font-normal text-[34px] leading-[1.12] md:text-[44px] md:leading-[1.1] xl:text-[56px] xl:leading-[1.08]; }
  .h2-section { @apply font-serif font-normal text-[30px] leading-[1.2] md:text-[36px] md:leading-[1.15] xl:text-[44px]; }
  .lead       { @apply text-base leading-[1.75] md:text-[17px]; }

  /* Alturas de hero: pantalla completa en Inicio, 3/4 de pantalla en interiores (móvil) */
  .hero-home { min-height: 100vh; min-height: 100svh; }
  .hero-page { min-height: 75vh;  min-height: 75svh; }
  @screen md {
    .hero-home { min-height: 720px; }
    .hero-page { min-height: 560px; }
  }
  @screen lg {
    .hero-home { min-height: 820px; }
    .hero-page { min-height: 520px; }
  }

  /* Zona segura (iPhone con barra de inicio) */
  .bottom-safe { bottom: calc(20px + env(safe-area-inset-bottom)); }
  .pb-safe     { padding-bottom: calc(20px + env(safe-area-inset-bottom)); }

  /* Carruseles y chips con scroll horizontal sin barra visible */
  .no-scrollbar { scrollbar-width: none; }
  .no-scrollbar::-webkit-scrollbar { display: none; }

  /* Grupos de botones: apilados al 100 % en móvil, en fila desde sm */
  .btn-group { @apply flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:gap-3; }
  .btn-group > * { @apply w-full sm:w-auto; }
}
```

Botones (variantes de `Button`): alto `min-h-[48px]` en base y `xl:min-h-[52px]`.

Usa siempre valores entre corchetes para alturas mínimas (`min-h-[44px]`), porque `min-h-11`/`min-h-12` solo existen desde Tailwind 3.4.

## 4. Encuadres móviles de las fotos

Patrón: `object-[<móvil>] lg:object-[<escritorio actual>]`. El valor de escritorio es el que ya tiene el código hoy; no lo cambies.

| Página · imagen | Móvil (base) | md | Archivo |
|---|---|---|---|
| Inicio · video y poster del hero | `object-[64%_center]` | igual | `video/hero-inicio.mp4`, `video/hero-inicio-poster.jpg` |
| Inicio · La firma | `object-[45%_center]` | igual | `images/inicio-la-firma.jpg` |
| Inicio · Áreas · PLD | `object-[70%_center]` | igual | `images/servicio-pld.jpg` |
| Inicio · Áreas · Precios de Transferencia | `object-[center_65%]` | igual | `images/servicio-precios-transferencia.jpg` |
| Inicio · Áreas · Legal Corporativo | `object-[60%_center]` | igual | `images/servicio-legal-corporativo.jpg` |
| Inicio · Participación institucional | `object-[center_28%]` | igual | `images/inicio-credenciales.jpg` |
| Quiénes somos · hero | `object-[center_55%]` | igual | (imagen actual del hero) |
| Quiénes somos · La firma | `object-[42%_center]` | igual | `images/nosotros-la-firma.jpg` |
| Quiénes somos · Principios (fondo) | `object-[center_40%]` | igual | `images/nosotros-principios-fondo.jpg` |
| Quiénes somos · Trayectoria | `object-[center_65%]` | igual | `images/nosotros-trayectoria.jpg` |
| Servicios · hero | `object-[72%_center]` | `md:object-[60%_center]` | `images/hero-servicios.jpg` |
| Servicios · bloque PLD | `object-[85%_center]` | igual | `images/servicio-pld.jpg` |
| Servicios · bloque PT | `object-[center_65%]` | igual | `images/servicio-precios-transferencia.jpg` |
| Servicios · Soluciones fiscales | `object-[40%_center]` | igual | `images/complementarios-fiscales.jpg` |
| Servicios · Auditoría | `object-[center_45%]` | igual | `images/complementarios-auditoria.jpg` |
| Servicio PLD · hero | `object-[90%_center]` | `md:object-[70%_center]` | `images/servicio-pld.jpg` |
| Actividad · hero | `object-[center_55%]` | igual | (imagen de la actividad) |
| Actividad · Joyería (tarjeta) | `object-[45%_center]` | igual | `images/av-joyeria-metales.jpg` |
| Blog · hero y Artículo · hero | `object-[10%_center]` | igual | `images/hero-blog.jpg` |
| Contacto · hero | `object-[center_40%]` | igual | `images/hero-contacto.jpg` |
| Legales · hero | `object-[center_40%]` | igual | `images/hero-legales.jpg` |

---

## 5. Íconos de marca — `src/components/icons/BrandIcons.tsx`

lucide-react no incluye WhatsApp y marcó como obsoletos los íconos de marcas; se usan SVG propios con trazo, igual que en el diseño.

```tsx
import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base: IconProps = {
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.6,
  strokeLinecap: 'round',
  strokeLinejoin: 'round',
  'aria-hidden': true,
};

export function WhatsAppIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      <path d="M9 9.5c.3 1.8 1.7 3.4 3.5 4l1.2-1.2 2 1-.4 1.6c-3.6.3-7.2-3.1-7.1-6.6L9.8 8l1 2z" />
    </svg>
  );
}

export function InstagramIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17.5 6.5h.01" />
    </svg>
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <svg {...base} {...props}>
      <rect x="3" y="3" width="18" height="18" />
      <path d="M8 10.5V17M8 7.5h.01M12 17v-6.5M12 13.5c0-1.7 1-3 2.5-3s2.5 1 2.5 3V17" />
    </svg>
  );
}
```

## 6. Botón flotante de WhatsApp — `src/components/layout/WhatsAppFab.tsx`

Se oculta en `/contacto`, desde `lg`, y **mientras cualquier elemento con `data-hide-fab` esté en pantalla**. Marca con ese atributo el hero de Inicio y el contenedor del banner de cookies; así no hace falta estado global.

```tsx
import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { cn } from '@/lib/utils';
import { WhatsAppIcon } from '@/components/icons/BrandIcons';
import { whatsappLink } from '@/lib/whatsapp'; // usa la función que ya existe

export function WhatsAppFab() {
  const { pathname } = useLocation();
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const visible = new Set<Element>();
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
      }
      setBlocked(visible.size > 0);
    });

    const observeAll = () => {
      io.disconnect();
      visible.clear();
      const targets = document.querySelectorAll('[data-hide-fab]');
      targets.forEach((el) => io.observe(el));
      if (targets.length === 0) setBlocked(false);
    };

    // Re-observa cuando cambia el DOM (cambio de ruta, banner de cookies que aparece o se cierra)
    let frame = 0;
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(observeAll);
    });
    frame = requestAnimationFrame(observeAll);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mo.disconnect();
      io.disconnect();
    };
  }, [pathname]);

  if (pathname === '/contacto') return null;

  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      aria-hidden={blocked || undefined}
      tabIndex={blocked ? -1 : undefined}
      className={cn(
        'bottom-safe fixed right-5 z-40 grid h-14 w-14 place-items-center bg-navy text-white',
        'shadow-[0_10px_28px_rgba(12,28,52,0.28)] transition-[opacity,transform] duration-300 motion-reduce:transition-none',
        'lg:hidden',
        blocked ? 'pointer-events-none translate-y-2 opacity-0' : 'opacity-100',
      )}
    >
      <WhatsAppIcon className="h-6 w-6" strokeWidth={1.8} />
    </a>
  );
}
```

Uso: en `SiteLayout`, después del `<Footer />`: `<WhatsAppFab />`. En el hero de Inicio: `<section data-hide-fab …>`. En el `CookieBanner`: `<div data-hide-fab …>`.

## 7. Menú móvil — `src/components/layout/MobileMenu.tsx`

Usa el primitivo de Radix (ya instalado con `sheet`/`dialog` de shadcn) para tener control total del diseño. Radix bloquea el scroll, atrapa el foco, cierra con Esc y devuelve el foco al botón.

```tsx
import { useState, type ReactNode } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Link, NavLink } from 'react-router-dom';
import { ArrowUpRight, Menu, Minus, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { whatsappLink } from '@/lib/whatsapp';
import logoWhite from '@/assets/brand/logo-horizontal-blanco.png';

// Toma estos datos de src/content/site.ts si ya existen ahí
const services = [
  { label: 'Prevención de Lavado de Dinero', to: '/servicios/prevencion-de-lavado-de-dinero' },
  { label: 'Precios de Transferencia', to: '/servicios/precios-de-transferencia' },
  { label: 'Legal Corporativo', to: '/servicios/legal-corporativo' },
  { label: 'Soluciones complementarias', to: '/servicios#complementarios' },
];

const rowClass =
  'flex min-h-[60px] items-center justify-between border-b border-white/[.14] font-serif text-[26px] leading-tight text-white';

function MenuLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Dialog.Close asChild>
      <NavLink to={to} end className={rowClass}>
        {children}
      </NavLink>
    </Dialog.Close>
  );
}

export function MobileMenu({ tone }: { tone: 'light' | 'dark' }) {
  const [open, setOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(true);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Abrir menú"
          className={cn(
            'grid h-11 w-11 place-items-center border lg:hidden',
            tone === 'light' ? 'border-white/30 text-white' : 'border-navy/20 text-navy',
          )}
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-[#D5DEE9] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none lg:hidden"
        >
          <Dialog.Title className="sr-only">Menú principal</Dialog.Title>

          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <img src={logoWhite} alt="Impulsa Patrimonial" className="h-8 w-auto" />
            <Dialog.Close
              aria-label="Cerrar menú"
              className="grid h-11 w-11 place-items-center border border-white/30 text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.5} />
            </Dialog.Close>
          </div>

          <nav aria-label="Principal" className="wrap flex flex-1 flex-col pt-4">
            <MenuLink to="/">Inicio</MenuLink>
            <MenuLink to="/quienes-somos">Quiénes somos</MenuLink>

            <div className="border-b border-white/[.14] pb-3.5">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
                onClick={() => setServicesOpen((v) => !v)}
                className="flex min-h-[60px] w-full items-center justify-between font-serif text-[26px] leading-tight text-white"
              >
                Servicios
                {servicesOpen ? <Minus className="h-5 w-5" /> : <Plus className="h-5 w-5" />}
              </button>
              <div id="mobile-services" hidden={!servicesOpen} className="flex flex-col gap-1">
                {services.map((s) => (
                  <Dialog.Close asChild key={s.to}>
                    <NavLink
                      to={s.to}
                      className={({ isActive }) =>
                        cn(
                          'border-l-2 py-2.5 pl-3.5 text-[15px] text-[#D5DEE9]',
                          isActive ? 'border-sky text-white' : 'border-white/20',
                        )
                      }
                    >
                      {s.label}
                    </NavLink>
                  </Dialog.Close>
                ))}
                <Dialog.Close asChild>
                  <Link to="/servicios" className="mt-2 inline-flex min-h-[44px] items-center gap-2 pl-4 text-sm font-semibold tracking-[.03em] text-sky">
                    Ver todos los servicios <span aria-hidden="true">→</span>
                  </Link>
                </Dialog.Close>
              </div>
            </div>

            <MenuLink to="/actividades-vulnerables">Actividades vulnerables</MenuLink>
            <MenuLink to="/blog">Blog</MenuLink>

            <div className="mt-auto flex flex-col gap-2.5 pt-8 pb-[calc(28px+env(safe-area-inset-bottom))]">
              <Dialog.Close asChild>
                <Link to="/contacto" className="flex min-h-[48px] items-center justify-center gap-2.5 bg-white text-sm font-semibold tracking-[.04em] text-navy">
                  Contactar <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </Dialog.Close>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center border border-white/[.55] bg-white/[.06] text-sm font-semibold tracking-[.04em] text-white"
              >
                WhatsApp
              </a>
              <p className="mt-1.5 text-[13px]">+52 33 3907 9868 · contacto@impulsapatrimonial.com</p>
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
```

Notas:
- `animate-in`/`fade-in-0` vienen de `tailwindcss-animate` (ya instalado).

### Navbar (ajustes)

| | Base | md | lg |
|---|---|---|---|
| Alto inicial | `h-16` (64) | `md:h-[72px]` | `lg:h-[86px]` |
| Alto con scroll (> 48 px) | `h-[60px]` | `md:h-[66px]` | `lg:h-[66px]` |
| Logo | `h-8` (blanco) / `h-7` a color con scroll | `md:h-9` | actual |
| Botón "Contactar" | oculto | `md:inline-flex` | actual |
| Links de escritorio | ocultos | ocultos | `lg:flex` |
| `MobileMenu` | visible | visible | `lg:hidden` |

## 8. Hero interior — `PageHero.tsx` (componente existente)

```tsx
import type { ReactNode } from 'react';
import { cn } from '@/lib/utils';
import { HeroBadge } from '@/components/sections/HeroBadge'; // componente existente

type PageHeroProps = {
  image: string;
  /** Clases completas de encuadre, p. ej. 'object-[90%_center] lg:object-[center_35%]' */
  imageClassName?: string;
  badge: string;
  title: string;
  /** Para artículo y legales: 'text-[30px] md:text-[40px]' */
  titleClassName?: string;
  breadcrumbs?: ReactNode;
};

export function PageHero({ image, imageClassName = 'object-center', badge, title, titleClassName, breadcrumbs }: PageHeroProps) {
  return (
    <section className="hero-page relative flex overflow-hidden text-white">
      <img src={image} alt="" className={cn('absolute inset-0 h-full w-full object-cover', imageClassName)} />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,.72)_0%,rgba(12,28,52,.30)_38%,rgba(12,28,52,.90)_100%)]"
      />
      <div className="wrap relative z-[1] flex flex-col justify-end gap-3.5 pb-10 pt-[120px] lg:pb-16 lg:pt-[180px]">
        <HeroBadge>{badge}</HeroBadge>
        <h1 className={cn('h1-page text-white', titleClassName)}>{title}</h1>
        {breadcrumbs}
      </div>
    </section>
  );
}
```

Adapta el `PageHero.tsx` actual a esta estructura (no crees un componente nuevo). `HeroBadge` es el componente existente. Conserva el overlay propio de cada página y los paddings de escritorio actuales.

## 9. Carrusel de tarjetas — `src/components/sections/CardScroller.tsx`

Blog (Inicio y Quiénes somos), "Artículos relacionados" y relacionados de servicio. Móvil: deslizable con snap; md: 2 columnas; lg: 3 columnas.

```tsx
import { Children, useEffect, useRef, useState, type ReactNode } from 'react';
import { cn } from '@/lib/utils';

export function CardScroller({ children, label }: { children: ReactNode; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const items = Children.toArray(children);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null;
      if (!first) return;
      const step = first.offsetWidth + 16; // gap-4
      setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)));
    };
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [items.length]);

  return (
    <div>
      <div
        ref={ref}
        role="list"
        aria-label={label}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-8"
      >
        {items.map((child, i) => (
          <div key={i} role="listitem" className="w-[85%] shrink-0 snap-start md:w-auto">
            {child}
          </div>
        ))}
      </div>
      {items.length > 1 && (
        <div aria-hidden="true" className="mt-5 flex gap-1.5 md:hidden">
          {items.map((_, i) => (
            <span key={i} className={cn('h-0.5 w-7 transition-colors', i === active ? 'bg-navy' : 'bg-line')} />
          ))}
        </div>
      )}
    </div>
  );
}
```

Ajusta `lg:gap-*` al gap de escritorio actual de cada rejilla.

## 10. Índice en chips — `src/components/activities/ChipsToc.tsx`

Actividad vulnerable (y opcionalmente Artículo). Visible por debajo de `lg`; en `lg` se queda el aside actual.

```tsx
import { useEffect, useRef, useState } from 'react';
import { cn } from '@/lib/utils';
import { useReducedMotion } from '@/hooks/useReducedMotion';

export type TocSection = { id: string; label: string };

export function ChipsToc({ sections }: { sections: TocSection[] }) {
  const [active, setActive] = useState(sections[0]?.id);
  const barRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
        if (hit) setActive(hit.target.id);
      },
      { rootMargin: '-140px 0px -55% 0px' },
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, [sections]);

  // Mantiene el chip activo a la vista dentro de la barra
  useEffect(() => {
    const bar = barRef.current;
    const chip = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`);
    if (!bar || !chip) return;
    bar.scrollTo({
      left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    });
  }, [active, reduce]);

  return (
    <nav
      aria-label="Contenido de la página"
      className="sticky top-[60px] z-30 border-y border-line bg-white/95 backdrop-blur md:top-[66px] lg:hidden"
    >
      <div ref={barRef} className="no-scrollbar relative flex gap-2 overflow-x-auto px-5 py-2.5 md:px-8">
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-id={s.id}
            aria-current={active === s.id ? 'true' : undefined}
            className={cn(
              'inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap px-3.5 text-[13px]',
              active === s.id ? 'bg-navy font-semibold text-white' : 'bg-tint font-medium text-navy',
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
```

- Define `sections` fuera del componente (o con `useMemo`) para que no se reinicie el observer en cada render.
- Cada sección destino: `className="scroll-mt-[136px] md:scroll-mt-[142px] lg:scroll-mt-[110px]"` (navbar con scroll + barra de chips + 16).
- El `top` coincide con el alto del navbar **con scroll** (60 / 66), porque cuando el índice se pega el navbar ya está en ese estado.

## 11. Footer móvil — piezas para `src/components/layout/Footer.tsx`

En `md+` el footer actual no cambia. En base se ocultan las columnas "Oficinas" y "Contacto" (`hidden md:flex`) y la rejilla de enlaces legales (`hidden md:grid`), y se muestran estas piezas (`md:hidden`).

```tsx
import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone } from 'lucide-react';
import { InstagramIcon, LinkedInIcon, WhatsAppIcon } from '@/components/icons/BrandIcons';
import { whatsappLink } from '@/lib/whatsapp';

// Toma estos datos de src/content/site.ts
const offices = ['Ciudad de México', 'Guadalajara', 'Morelia', 'Querétaro'];
const phone = { label: '+52 33 3907 9868', href: 'tel:+523339079868' };
const email = 'contacto@impulsapatrimonial.com';
const social = [
  { label: 'Instagram', href: '#', Icon: InstagramIcon },
  { label: 'LinkedIn', href: '#', Icon: LinkedInIcon },
  { label: 'WhatsApp', href: whatsappLink(), Icon: WhatsAppIcon },
];

function ContactRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <div className="grid grid-cols-[24px_1fr] items-center gap-x-3.5 gap-y-1">
      <span className="text-sky [&>svg]:h-[22px] [&>svg]:w-[22px]">{icon}</span>
      <span className="text-[13px] tracking-[.02em] text-[#B9C6D6]">{label}</span>
      <div className="col-start-2 flex flex-col gap-1 text-base font-medium leading-normal text-white">{children}</div>
    </div>
  );
}

export function FooterContactMobile() {
  return (
    <div className="flex flex-col gap-6 md:hidden">
      <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-white">Contacto</p>
      <ContactRow icon={<MapPin strokeWidth={1.6} />} label="Ubicación">
        {offices.map((city) => (
          <span key={city}>{city}</span>
        ))}
        <span className="mt-1 text-sm font-medium text-sky">Atención en línea en todo México</span>
      </ContactRow>
      <ContactRow icon={<Phone strokeWidth={1.6} />} label="Número telefónico">
        <a href={phone.href} className="-my-2.5 flex min-h-[44px] items-center">{phone.label}</a>
      </ContactRow>
      <ContactRow icon={<Mail strokeWidth={1.6} />} label="Email">
        <a href={`mailto:${email}`} className="-my-2.5 flex min-h-[44px] items-center break-all">{email}</a>
      </ContactRow>
    </div>
  );
}

export function FooterSocialMobile() {
  return (
    <div className="mt-1 flex flex-col items-center gap-4 text-center md:hidden">
      <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-white">Síguenos:</p>
      <div className="flex justify-center gap-3">
        {social.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-12 w-12 place-items-center border border-white/30 text-white"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  );
}

export function FooterBottomMobile() {
  return (
    <div className="mt-12 flex flex-col items-center gap-1.5 border-t border-white/[.16] pt-5 text-center text-xs text-[#B9C6D6] md:hidden">
      <Link to="/aviso-de-privacidad" className="flex min-h-[44px] items-center text-[13px] font-semibold tracking-[.03em] text-white">
        Información legal
      </Link>
      <p>
        © 2026 Impulsa Patrimonial · Diseñado por <span className="font-semibold text-white">Docabyte</span>
      </p>
    </div>
  );
}
```

Orden en base: marca (logo 44, frase serif 24, botón "Agendar asesoría" al 100 %) → Sitio → Servicios → `FooterContactMobile` → `FooterSocialMobile` (gap 40 entre bloques) → `FooterBottomMobile`. Padding del footer en base: `pt-16 pb-8`.

## 12. Tarjetas que cambian en móvil

**Bento de complementarios** (todas iguales en base):

```tsx
// Con foto
<article className="relative flex min-h-[320px] flex-col justify-between overflow-hidden p-7 text-white lg:min-h-[400px]">
  <img src={img} alt="" className="absolute inset-0 h-full w-full object-cover object-[40%_center]" />
  <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,.72)_0%,rgba(12,28,52,.3)_42%,rgba(12,28,52,.9)_100%)]" />
  <h3 className="relative font-serif text-2xl">{title}</h3>
  <p className="relative text-[15px] leading-[1.7] text-[#E3EAF2]">{text}</p>
</article>

// Con ícono
<article className="flex min-h-[320px] flex-col justify-between border border-white/[.14] bg-white/[.06] p-7 lg:min-h-[400px]">
  <span className="grid h-14 w-14 place-items-center bg-white/10 text-white">{icon}</span>
  <div className="flex flex-col gap-3">
    <h3 className="font-serif text-2xl leading-[1.2] text-white">{title}</h3>
    <p className="text-[15px] leading-[1.7] text-[#C9D6E4]">{text}</p>
  </div>
</article>
```

En `lg` conserva la composición y alturas de escritorio actuales (3 + 2); si el escritorio usa otro orden interno, aplica este solo por debajo de `lg`.

**Otras actividades vulnerables** (la flecha siempre en su propio renglón):

```tsx
<span className="absolute inset-x-6 bottom-[22px] font-serif text-2xl leading-[1.25] text-white">
  {name}
  <span aria-hidden="true" className="mt-1.5 block">→</span>
</span>
```

## 13. Verificación automática (opcional, R7)

`scripts/responsive-check.ts` con Playwright (devDependency): recorre las rutas en 360, 390, 430, 768, 1024 y 1440; guarda capturas en `.qa/<ancho>/<ruta>.png` y falla si `document.documentElement.scrollWidth > clientWidth`. Compara las capturas de 390 con `docs/design-reference/responsive/capturas/`.
