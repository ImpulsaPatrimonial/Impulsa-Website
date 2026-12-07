# 17 · Videos de "¿A quién aplica?" y cintilla de afiliaciones

## 1. Video en "¿A quién aplica?" de cada servicio

El **hero no cambia**: sigue siendo la foto de cada servicio. El video sustituye al placeholder de foto que está bajo el H2 "¿A quién aplica?", en la columna izquierda.

| Página | Video | Póster |
|---|---|---|
| Prevención de Lavado de Dinero | `src/assets/video/a-quien-pld.mp4` | `a-quien-pld-poster.jpg` |
| Precios de Transferencia | `src/assets/video/a-quien-precios-transferencia.mp4` | `a-quien-precios-transferencia-poster.jpg` |
| Legal Corporativo | `src/assets/video/a-quien-legal-corporativo.mp4` | `a-quien-legal-corporativo-poster.jpg` |

- **Archivos ya optimizados:** 1920 px, H.264, sin audio, `faststart`. Pesan 0.8, 1.6 y 1.8 MB y duran de 7 a 15 s. Los originales eran de 2560 px y hasta 15 MB.
- **Reproducción:**
  - `<video autoPlay muted loop playsInline preload="metadata" poster aria-hidden>` en `object-cover`, dentro del contenedor de la imagen.
  - Escritorio: el alto que el cliente ajustó en el canvas (PLD 436 px, PT 464 px, Legal 383 px). Conviene unificarlo con un `min-height` y que se estire a la altura de la lista de la derecha.
  - Móvil: 4:3. Tablet: 4:5.
- **Carga:**
  - Cargar el video solo cuando la sección se acerca a la pantalla (`IntersectionObserver` + `preload="none"`, y asignar `src` al entrar).
  - Pausarlo cuando sale de la pantalla.
  - Con `prefers-reduced-motion` o `saveData`, solo el póster.
- El dato va en `services.ts`: `whoVideo: { src, poster }`.

## 2. Afiliaciones: mini cintilla de logos (Inicio y Quiénes somos)

- Se conserva la tarjeta de afiliaciones (fondo `tint`). **Su etiqueta y su texto cambiaron: ver docs/18 §1.**
- A su derecha, en lugar de las dos tarjetas de logos, va una **cintilla** sobre fondo blanco, **sin borde** (el cliente lo quitó).
  - Escritorio: grid `minmax(260px,1fr) minmax(0,2fr)`, alto 132.
  - Tablet: `1fr 2fr`, alto 104.
  - Móvil: debajo de la tarjeta, alto 88.
- Logos, en este orden:
  1. COPARMEX (40 px de alto).
  2. **IMCP nacional** (`logos/logo-imcp-nacional.png`, 50 px), que sustituye al logo de IMCP Región Noreste.
  3. **CNBV** (`logos/logo-cnbv.png`, 54 px).
  4. **UIF** (`logos/logo-uif.png`, 52 px).
  - En tablet los logos van al 80 % y en móvil al 68 %.
- Animación igual que la cintilla de sectores:
  - Pista con los logos repetidos, `translateX(0 → -50%)` en 34 s, lineal e infinita. Separación 72 px (56 en tablet, 44 en móvil).
  - Desvanecido en los bordes con `mask-image`.
  - Pausa con hover. Reduced motion: estática.
  - Los logos duplicados llevan `alt=""` y `aria-hidden`.

```tsx
<div className="grid gap-5 lg:grid-cols-[minmax(260px,1fr)_minmax(0,2fr)] mt-5">
  <AffiliationsCard />
  <div className="group flex h-[88px] items-center overflow-hidden bg-white md:h-[104px] lg:h-[132px]">
    <div className="flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
      <div className="flex w-max animate-[amq_34s_linear_infinite] items-center group-hover:[animation-play-state:paused] motion-reduce:animate-none">
        {[...LOGOS, ...LOGOS].map((l, i) => (
          <img key={i} src={l.src} alt={i < LOGOS.length ? l.alt : ''} aria-hidden={i >= LOGOS.length}
            className="mr-11 block w-auto flex-none md:mr-14 lg:mr-[72px]" style={{ height: l.h }} />
        ))}
      </div>
    </div>
  </div>
</div>
```

`tailwind.config.ts` → `keyframes: { amq: { to: { transform: 'translateX(-50%)' } } }`. Para que el bucle no tenga salto, la pista debe contener la lista completa dos veces o más.

## 3. Preguntas frecuentes de los tres servicios (textos validados)

- **Contenido final** en `src/content/faqs.ts` (`faqPLD` 17, `faqPT` 11, `faqLegal` 12), tal como lo aprobó el despacho. Ese archivo sustituye a las preguntas propuestas de `docs/15` §7 y a las de PLD que había en `services.ts`. **No se cambia la redacción.** Las respuestas con dos párrafos llevan `\n\n`: renderizar con `whitespace-pre-line`.
- **Bloques:**
  - PLD: Lo básico de actividades vulnerables · Avisos, umbrales y plazos · Riesgos, autoridad y consecuencias · Trabajar con el despacho.
  - PT: ¿Me aplica? · El estudio y las declaraciones · Si ya tengo un pendiente · Trabajar con el despacho.
  - Legal: Constitución y documentos · Socios y riesgos · Trabajar con el despacho.
- **Diseño (escritorio):**
  - Columna izquierda con eyebrow "Preguntas frecuentes" y H2 "Lo que más nos preguntan", **fija** al hacer scroll (`sticky top-[120px]`).
  - Columna derecha: por cada bloque, una etiqueta (`Label`) con línea superior `line` (la primera sin línea), seguida de sus preguntas en acordeón.
  - Una sola pregunta abierta a la vez en toda la sección; la primera abierta al cargar.
  - Botón con `aria-expanded` e ícono + / −.
- **Móvil y tablet:** el encabezado va arriba (no fijo) y debajo los bloques con el mismo acordeón.
- **SEO:** JSON-LD `FAQPage` con todas las preguntas de la página, sin los bloques.

## 4. Legal Corporativo: sin concurso mercantil

El despacho atiende solo lo preventivo y documental:

- El servicio 09 queda como **"Disolución y liquidación"**: "Acompañamos el cierre ordenado de sociedades, desde el acuerdo de disolución hasta la liquidación."
- En "¿A quién aplica?", el punto 04 dice "Disolución y liquidación de la sociedad.".
- En Entorno regulatorio: "…los procedimientos de fusión, escisión, disolución o liquidación."
- Se quita la Ley de Concursos Mercantiles del marco normativo.
