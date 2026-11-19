# 14 · Fondos de Inicio, CTA oscuro y cambios en Quiénes somos

Referencias: `docs/design-reference/01-inicio.html` y `02-quienes-somos.html`; móvil: `responsive/Movil-01-inicio.html`, `Movil-02-quienes-somos.html` y `Tablet-01-inicio.html` (con sus capturas).

---

## 1. Inicio · fondos

| Sección | Antes | Ahora |
|---|---|---|
| Actividades vulnerables | blanco | `tint` (#F1F5F9), igual que Áreas de especialización. El marco decorativo desplazado del carrusel pasa de `tint` a `tint-2` (#E6EDF5) para que siga viéndose. |
| Medios (video) | navy | `tint`. El texto pasa a colores de fondo claro: eyebrow `brand`, H2 navy, párrafo `ink`, meta normal (no la variante clara) y botón **primario** navy "Ver más videos". |
| CTA de cierre | `tint` | **oscuro con patrón** (§2) |

Ritmo final: Áreas (tint) → Reforma (navy) → Actividades (tint) → Metodología → Sectores → Participación → Blog (blanco) → Medios (tint) → CTA (oscuro) → Footer.

## 2. CTA de cierre oscuro con patrón de columnas

Aplica en **Inicio** y **Quiénes somos**. Las demás páginas conservan el CTA `tint` (componente `CtaSection` con prop `tone="dark"`).

- Fondo `navy-deep` (#0E2342). Eyebrow `sky`, H2 blanco, párrafo `#C9D6E4`.
- Botones según la regla de fondo oscuro: principal `white` con flecha ↗ y secundario `ghostDark`.
- **Sin líneas** divisorias arriba ni abajo: el cambio de color marca la sección.
- Patrón (solo en el fondo de este CTA; inspirado en el componente "download-with-columnlines" de 21st.dev, del que **solo** se toma el fondo):
  - 14 columnas centradas de 80 px (56 px en móvil, 64 px en tablet).
  - Cada columna es un degradado horizontal de blanco 0 % → 6.5 % (izquierda → derecha), así que el borde derecho de cada columna se lee como una línea suave.
  - Máscara radial: visible al centro y desvanecido hacia las orillas (`#000 30%` → `transparent 70%`).
  - Es CSS puro: **no** instales `motion` ni copies el componente de 21st.dev.

```css
/* src/index.css (@layer components) */
.column-lines { position: absolute; inset: 0; overflow: hidden; pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse at center, #000 30%, transparent 70%);
          mask-image: radial-gradient(ellipse at center, #000 30%, transparent 70%); }
.column-lines::before { content: ''; position: absolute; top: 0; bottom: 0; left: 50%;
  width: calc(var(--col, 56px) * 14); transform: translateX(-50%);
  background: repeating-linear-gradient(90deg, rgba(255,255,255,0) 0, rgba(255,255,255,.065) var(--col, 56px)); }
@media (min-width: 768px) { .column-lines { --col: 64px; } }
@media (min-width: 1280px) { .column-lines { --col: 80px; } }
```

```tsx
// CtaSection: prop tone?: 'light' | 'dark' (default 'light')
<section className={tone === 'dark' ? 'relative overflow-hidden bg-navy-deep text-[#C9D6E4] section-y' : 'bg-tint section-y'}>
  {tone === 'dark' && <div className="column-lines" aria-hidden="true" />}
  <div className="wrap relative z-[1] …">…</div>
</section>
```

### Footer (todas las páginas)

Para que el CTA oscuro y el footer se lean como un solo bloque de cierre, sin escalón de color:

- **Escritorio:** en la capa de color del footer, el primer tono del degradado pasa de `rgba(22,50,91,.93)` a `rgba(14,35,66,.985)`. El segundo tono y el patrón diagonal no cambian.
- **Móvil y tablet:** el fondo pasa de degradado `#16325B → #0E2342` a `#0E2342` sólido.

En las páginas con CTA claro el cambio casi no se nota, y así el `Footer` sigue siendo un solo componente.

## 3. Quiénes somos · Trayectoria animada (patrón "Tu ruta")

Basado en la card "Tu ruta" de la sección Pacientes de EE.UU. de Glova Dental Studio, con la marca de IMPPAT: puntos cuadrados (regla de esquinas rectas) y azul `brand`.

Columna izquierda: eyebrow, H2 y foto. La foto crece para igualar la altura de la línea de tiempo y termina **32 px más abajo** que el último texto ("…en todo el país."). Grid con `items-stretch`, columna izquierda en flex columna, foto `flex-1 min-h-[340px] -mb-8`. En móvil sigue 4:3.

Estructura de la línea de tiempo: `ol` en grid `24px 110px 1fr` (columna del riel, año y texto); en móvil `20px 1fr` con el año arriba del texto. Sin separadores horizontales: el riel vertical los sustituye.

Riel:

- **Punto:** cuadro de 14 px.
  - Apagado: borde 2 px `#B9C6D6`, fondo blanco.
  - Encendido: fondo y borde `brand`, halo `0 0 0 6px rgba(0,94,157,.14)`.
- **Tramo:** línea de 2 px `line`. Encima lleva un relleno `brand` que crece de arriba hacia abajo (`scaleY 0 → 1`, `cubic-bezier(.65,0,.35,1)`).
- **Año y texto:** opacidad .35 apagados y 1 encendidos.

Secuencia en bucle de **12 s** con 5 hitos. Para cada hito k (0–4), su inicio es `a = k × 18 %`:

- Punto y texto se encienden en `a + 4 %`.
- El tramo hacia el siguiente hito se llena de `a + 4 %` a `a + 18 %`.
- Todo se mantiene encendido hasta 90 %, se apaga entre 90 y 97 %, y el ciclo reinicia.

Generar los `@keyframes` por índice (5 de punto, 5 de texto y 4 de tramo):

```ts
// src/components/about/Timeline.tsx (resumen)
const PERIOD = 12, STEP = 18;
export function timelineKeyframes(n: number) {
  const off = 'background:#fff;border-color:#B9C6D6;box-shadow:none';
  const on = 'background:#005E9D;border-color:#005E9D;box-shadow:0 0 0 6px rgba(0,94,157,.14)';
  let css = '';
  for (let k = 0; k < n; k++) {
    const a = k * STEP, s = a + 4, z = k === 0 ? '0%' : `0%,${a}%`;
    css += `@keyframes tlD${k}{${z}{${off}}${s}%,90%{${on}}97%,100%{${off}}}`;
    css += `@keyframes tlT${k}{${z}{opacity:.35}${s}%,90%{opacity:1}97%,100%{opacity:.35}}`;
    if (k < n - 1) css += `@keyframes tlF${k}{0%,${s}%{transform:scaleY(0)}${a + STEP}%,90%{transform:scaleY(1)}97%,100%{transform:scaleY(0)}}`;
  }
  return css;
}
// Cada punto: style={{ animation: `tlD${k} ${PERIOD}s ease infinite` }}
// Año y texto: `tlT${k}` · relleno del tramo: `tlF${k} ${PERIOD}s cubic-bezier(.65,0,.35,1) infinite`
```

- Arranca cuando la línea de tiempo entra en pantalla: `IntersectionObserver` y `animation-play-state: paused` hasta entonces.
- Con `prefers-reduced-motion`: todo encendido, sin animación.
- Los `@keyframes` pueden ir fijos en `index.css` (son 5 hitos), sin generarlos en tiempo de ejecución.

## 4. Quiénes somos · tarjetas de Especialización (`ExpertiseCard`)

- Rejilla de 3 columnas, gap 28. Tarjeta vertical `min-h-[540px]` (móvil 440), foto a sangre.
- Capas:
  - La foto.
  - Un degradado: oscuro arriba al 50 % (para leer el número), transparente en medio y `rgba(12,28,52,.9)` abajo.
  - Un velo `rgba(12,28,52,.38)` que aparece en hover.
- Número `01/02/03` arriba a la izquierda (estilo `Label` a 15 px, tracking .16em, color `sky`, top 28 / left 32).
- **En reposo** se ve solo el título (serif 28 blanco), abajo con padding 32.
- **En hover o con foco de teclado:**
  - La foto hace zoom 1.05 y aparece el velo.
  - El título pasa a `sky`.
  - Aparece un bloque con descripción (15 px, `#D5DEE9`) y `CardLink` claro "Conocer más". El bloque crece con `grid-template-rows: 0fr → 1fr` (550 ms `ease-ui`) y `opacity 0 → 1`, y eso empuja el título hacia arriba.
- "Conocer más" queda **siempre al pie y a la misma altura** en las tres tarjetas: el contenido se ancla abajo y la descripción tiene `min-height` de 3 líneas.
- En táctil (`@media (hover: none)`) y en móvil, las tarjetas se ven abiertas: título, descripción y enlace.
- Fotos: PLD `servicio-pld.jpg` (92 % center, para que se vea completa la estatuilla), PT `servicio-precios-transferencia.jpg` (center 60 %), Legal `servicio-legal-corporativo.jpg` (58 % center). Toda la tarjeta es enlace a la página del servicio.

```tsx
<Link to={href} className="group ix-host relative isolate flex min-h-[440px] flex-col justify-end overflow-hidden bg-navy text-white lg:min-h-[540px]">
  <img src={img} alt={alt} className="absolute inset-0 -z-[3] h-full w-full object-cover transition-transform duration-[800ms] ease-ui group-hover:scale-105 group-focus-visible:scale-105" style={{ objectPosition: pos }} />
  <span aria-hidden className="absolute inset-0 -z-[2] bg-[linear-gradient(180deg,rgba(12,28,52,.5)_0%,rgba(12,28,52,0)_22%,rgba(12,28,52,0)_40%,rgba(12,28,52,.9)_100%)]" />
  <span aria-hidden className="absolute inset-0 -z-[1] bg-[rgba(12,28,52,.38)] opacity-0 transition-opacity duration-500 ease-ui group-hover:opacity-100 group-focus-visible:opacity-100" />
  <Label className="absolute left-8 top-7 text-[15px] tracking-[.16em] text-sky">{num}</Label>
  <span className="flex flex-col p-6 lg:p-8">
    <span className="font-serif text-[24px] leading-[1.2] transition-colors duration-[450ms] ease-ui group-hover:text-sky lg:text-[28px]">{title}</span>
    <span className="grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-[550ms] ease-ui [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
      <span className="flex min-h-0 flex-col items-start overflow-hidden">
        <span className="mt-3.5 min-h-[calc(1.7em*3)] text-[15px] leading-[1.7] text-[#D5DEE9]">{description}</span>
        <CardLink tone="light" className="mt-[18px]">Conocer más</CardLink>
      </span>
    </span>
  </span>
</Link>
```

## 5. Quiénes somos · orden y Participación institucional

Orden nuevo: Hero → La firma → Principios → Trayectoria → Especialización → Metodología → **Sectores** → **Participación institucional** → Blog · Eventos → CTA oscuro.

- La cintilla de sectores sube justo después de Metodología.
- **Participación institucional** queda **idéntica a la de Inicio**: mismo fondo blanco, misma estructura y por ahora el mismo contenido. Extrae la sección de Inicio a `src/components/sections/InstitutionalSection.tsx` y úsala en ambas páginas, con el contenido en `src/content/institutional.ts`. El texto de Quiénes somos se ajustará después; deja preparada una prop `content` para pasarle otro contenido sin duplicar el componente.
- En Quiénes somos, el botón "Conozca la firma" de esta sección enlaza a la misma página. Por ahora se deja igual (copia idéntica), pero el componente acepta una prop `cta` opcional para cambiarlo u ocultarlo cuando se ajuste el contenido.
- La antigua sección navy "Credenciales" de Quiénes somos se elimina.
