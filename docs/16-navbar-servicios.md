# 16 · Menú de Servicios (navbar de escritorio y menú móvil)

Referencias:

- Tablero **03 · Servicios**: bloque "Referencia: menú desplegable", que muestra el panel abierto. En cualquier página, al pasar el cursor por "Servicios" del navbar, el panel se abre.
- `responsive/Movil-00-componentes.html` → "Menú móvil abierto".

Inspiración: componente "directional-menu" de 21st.dev. Solo se toma la **composición** del panel: badge, título y lista apilada a la izquierda, e imagen a la derecha. **No** se instala `gsap` ni se copia el componente, porque nuestro menú tiene un solo panel y basta con CSS.

## 1. Escritorio

### Disparador "Servicios"

- Texto + chevron de 12 px (`ChevronDown` de lucide, trazo 2.2), gap 6.
- **Chevron:** apunta hacia abajo en reposo y gira 180° (hacia arriba) al abrir. Transición de 350 ms `ease-ui`.
- Conserva el subrayado del navbar de `docs/12` §6.
- Abre con hover (retardo de 120 ms al entrar y 200 ms al salir), con clic y con teclado (Enter, Espacio, flecha abajo). `Esc` cierra y devuelve el foco al disparador.
- Atributos `aria-expanded` y `aria-controls`.
- Se mantiene el enlace a `/servicios`: el clic en el texto navega y el chevron solo abre. Si se usa `NavigationMenu` de Radix, sigue su patrón.

### Panel

- Ocupa todo el ancho del contenedor (`.wrap`), 12 px debajo del navbar.
- Fondo blanco, borde `line`, sombra `0 24px 60px rgba(12,28,52,.14)`, **sin esquinas redondeadas**.
- Entra con opacidad 0 → 1 y `translateY(-8px) → 0` (250/350 ms).
- Un "puente" invisible de 46 px cubre el hueco entre el disparador y el panel para que no se cierre al bajar el cursor.
- Grid `minmax(0,1.55fr) minmax(0,1fr)`, gap 48, padding 40.

**Columna izquierda**, en este orden:

1. **Eyebrow** "Áreas de práctica" (componente `Eyebrow`; equivale al "Product navigation" de la referencia).
2. **Título-enlace** "Explora nuestros servicios" → `/servicios`.
   - Serif 30 navy y flecha recta de 20 px.
   - En hover/foco: el color pasa a `brand`, el texto rueda y la flecha sale y entra (mismo efecto que el "Leer artículo" de `CardLink`; altura de la línea 36 px).
3. **Tres servicios apilados** (gap 10), en este orden: PLD, Precios de Transferencia, Legal Corporativo.
   - Cada uno: línea lateral izquierda de 2 px `brand` (igual en los tres), padding 18/22, título serif 21 navy y descripción 14 `muted`.
   - Hover/foco: fondo `tint`, línea `brand` y título `brand`.
   - Textos:
     - PLD: "Actividades vulnerables y sector financiero".
     - PT: "Operaciones con partes relacionadas".
     - Legal: "Constitución, operación y reorganización de empresas".

**Columna derecha:** imagen `src/assets/images/menu-servicios.jpg` (asesor revisando un documento con una clienta) en `object-cover`, `object-position: 38% center`, a la altura de la columna izquierda, con mínimo 340 px.

- **Se elimina "Soluciones complementarias"** del menú: no tiene página propia. Se sigue llegando a ella desde `/servicios#complementarios` (y desde el enlace del footer).
- Reduced motion: sin desplazamiento ni giro, solo aparece.

```tsx
// src/components/layout/ServicesMenu.tsx (estructura)
<div className="relative" onMouseEnter={openSoon} onMouseLeave={closeSoon}>
  <div className="inline-flex items-center gap-1.5">
    <NavLink to="/servicios" className="nav-underline">Servicios</NavLink>
    <button aria-expanded={open} aria-controls="menu-servicios" onClick={toggle} aria-label="Abrir menú de servicios">
      <ChevronDown className={`h-3 w-3 transition-transform duration-[350ms] ease-ui ${open ? 'rotate-180' : ''}`} strokeWidth={2.2} />
    </button>
  </div>
  {/* El panel va posicionado respecto al <header> (absolute left-0 right-0 top-full), no respecto a este div */}
</div>

<div id="menu-servicios" role="region" aria-label="Servicios"
  className={`absolute inset-x-0 top-full z-[60] pt-3 transition-[opacity,transform] duration-300 ease-ui
    ${open ? 'visible opacity-100 translate-y-0' : 'invisible opacity-0 -translate-y-2 pointer-events-none'}`}>
  <div className="wrap">
    <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-12 border border-line bg-white p-10 shadow-[0_24px_60px_rgba(12,28,52,.14)]">
      <div className="flex flex-col gap-[22px]">
        <Eyebrow>Áreas de práctica</Eyebrow>
        <Link to="/servicios" className="ix-host group inline-flex items-center gap-3.5 self-start font-serif text-[30px] leading-[1.2] text-navy transition-colors hover:text-brand">
          <span className="roll leading-[36px]"><span>Explora nuestros servicios</span><span aria-hidden>Explora nuestros servicios</span></span>
          <ArrowSwap dir="right" />
        </Link>
        <div className="flex flex-col gap-2.5">
          {SERVICES.map((s) => (
            <Link key={s.slug} to={`/servicios/${s.slug}`}
              className={`flex flex-col gap-1.5 border-l-2 px-[22px] py-[18px] transition-colors hover:border-brand hover:bg-tint border-brand`}>
              <span className="font-serif text-[21px] leading-tight text-navy group-hover:text-brand">{s.title}</span>
              <span className="text-sm text-muted">{s.menuDescription}</span>
            </Link>
          ))}
        </div>
      </div>
      <div className="relative min-h-[340px] overflow-hidden bg-navy">
        <img src={menuServicios} alt="Asesor revisando un documento con una clienta" className="absolute inset-0 h-full w-full object-cover object-[38%_center]" />
      </div>
    </div>
  </div>
</div>
```

## 2. Móvil (menú a pantalla completa)

- Se mantiene el diseño actual.
- **Servicios** es un botón de acordeón (`aria-expanded`):
  - **Icono + / −:** dos barras de 18 × 1.5 px. Al abrir, la barra vertical gira y se desvanece (300 ms) y queda "−".
  - **Submenú:** se despliega con `grid-template-rows 0fr → 1fr` (350 ms).
  - Contenido: PLD, Precios de Transferencia, Legal Corporativo (los tres con línea lateral `sky`) y "Ver todos los servicios →". **Sin** Soluciones complementarias.
- **Pie del menú:**
  - Botón blanco "Contactar ↗".
  - Debajo, **cuatro íconos centrados** de 48 × 48 (borde blanco al 30 %, gap 12), los mismos del footer: Instagram, LinkedIn, WhatsApp y **Correo** (`Mail`, `mailto:contacto@impulsapatrimonial.com`).
  - Se eliminan el botón "WhatsApp" y las líneas de teléfono y correo.

## 3. Cambios hechos por el cliente en el canvas (aplicar)

- Servicio individual: en la propuesta bajo el hero **queda solo el botón principal en las tres páginas**, también en PLD (se quitó "Preguntas frecuentes"). Esto sustituye lo dicho en `docs/15` §6: `secondaryCta` ya no se usa.
- El encabezado de los artículos relacionados de los servicios dice **"Artículos relacionados"** en las tres páginas.

## 4. Página Servicios · tarjetas de las prácticas principales

- **Barra de fases en 2 × 2** (`grid-cols-2`, gap 4) en lugar de 4 columnas, para que nombres como "Implementación", "Documentación" o "Reorganización" no se corten.
- Cada fase muestra en el primer renglón los **pasos** (11 px, semibold, tracking .08em) y en el segundo el **nombre**:
  - PLD: 01 · 11 Diagnóstico · 02–07 Implementación · 08 Formación · 09–10 Evaluación y defensa.
  - PT: 01–02 Diagnóstico · 03–06 Documentación · 07–08 Planeación · 09–11 Revisión y defensa.
  - Legal: 01–04 Gobierno corporativo · 05–06 Operación · 07–09 Reorganización · 10 Cumplimiento.
  - Mismos datos que la barra de fases de cada página de servicio (`services.ts`).
- **Botones:**
  - Las tres prácticas llevan "Conocer el servicio" como botón **primario** con flecha ↗. Legal Corporativo era de contorno.
  - Enlaces: `/servicios/prevencion-lavado-de-dinero`, `/servicios/precios-de-transferencia` y `/servicios/legal-corporativo`.
  - **Sin** botón "Actividades vulnerables" en la tarjeta de PLD (el cliente lo quitó), tampoco en móvil.
