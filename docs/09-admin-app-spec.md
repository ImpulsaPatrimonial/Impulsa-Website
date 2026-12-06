# 09 · Especificación del Admin App (repositorio aparte)

> **Audiencia:** agente de IA / desarrollador que construye el **panel de administración** en un **repositorio distinto** al sitio público.
>
> **Sitio público:** `ImpulsaPatrimonial/Impulsa-Website` (Vite + React, consume datos publicados).
>
> **Este documento** define qué construir en el admin, cómo se conecta a la misma base Supabase, seguridad, modelos de datos, UX de edición (CRUD) y los estilos visuales de referencia de la página pública de actividades vulnerables.

---

## 0. Instrucciones para la IA (léeme primero)

1. Este admin es un **proyecto independiente**. No clones ni modifiques el sitio público salvo para leer referencias.
2. Ambos proyectos comparten el **mismo proyecto Supabase** (misma URL, mismas tablas, mismo bucket `media`).
3. El sitio público **solo lee** contenido `published`. El admin **crea, edita, publica y sube medios** con sesión de staff.
4. Replica la **estructura de datos** y los **shapes JSON** de este documento. Si el esquema SQL del proyecto Supabase ya existe, **adáptate a él**; no inventes tablas paralelas.
5. Textos de UI del admin en **español de México**, tratamiento de **usted**.
6. Esquinas **cuadradas** (`border-radius: 0`). Sin `rounded-*` salvo indicadores circulares explícitos (hoy no aplican).
7. No expongas `SUPABASE_SERVICE_ROLE_KEY` en el cliente. Solo `VITE_SUPABASE_URL` + `VITE_SUPABASE_ANON_KEY`.
8. Sanitiza HTML al **guardar** y documenta que el sitio público también sanitiza al renderizar.
9. Al terminar una fase: lint + build sin errores. Marca decisiones no especificadas con comentario `// DECISIÓN:`.

---

## 1. Contexto del producto

**Cliente:** Impulsa Patrimonial, Asesores Legales y Fiscales, S.C. (IMPPAT) — firma mexicana (PLD, Precios de Transferencia, Legal Corporativo).

**Problema que resuelve el admin:** el despacho debe poder:

- Crear y mantener **páginas de actividades vulnerables** (plantilla duplicable) sin pedir desarrollo por cada actividad.
- Crear y publicar **artículos del blog** con editor tipo WordPress básico + panel SEO tipo Yoast.
- (Opcional / fase posterior) gestionar prospectos y usuarios — ver §9.

**Consumidor de los datos:** el sitio público en rutas:

- `/actividades-vulnerables` y `/actividades-vulnerables/:slug`
- `/blog` y `/blog/:slug`
- Vista previa: `/blog/{slug}?preview=1` (requiere sesión staff en el sitio; coordinar auth compartida o enlace mágico — ver §4.4).

---

## 2. Arquitectura

```
┌─────────────────────────┐         ┌──────────────────────────────┐
│  Admin App (este repo)  │         │  Sitio público (otro repo)   │
│  SPA privada            │         │  SPA pública                 │
│  Auth + CRUD + uploads  │         │  Lectura published + SEO     │
└───────────┬─────────────┘         └──────────────┬───────────────┘
            │                                      │
            │  anon key + JWT staff                │  anon key
            ▼                                      ▼
            ┌────────────────────────────────────────┐
            │           Supabase (Postgres)          │
            │  Auth · RLS · Storage bucket "media"   │
            └────────────────────────────────────────┘
```

### 2.1 Stack recomendado (alineado al sitio)

| Necesidad | Paquete / decisión |
|---|---|
| Build | Vite 7 + React 19 + TypeScript 5.8 strict |
| Estilos | Tailwind 3 + tokens de marca (abajo) + shadcn/ui (`--radius: 0`) |
| Rutas | `react-router-dom@6` |
| Datos | `@tanstack/react-query@5` + `@supabase/supabase-js@2` |
| Formularios | React Hook Form + Zod 4 |
| Editor rico | TipTap (`@tiptap/react`, starter-kit, link, image) |
| Sanitizado | DOMPurify al guardar HTML |
| Auth UI | Supabase Auth (email + password) |
| Íconos | lucide-react |

No actualizar a Vite 8 / TypeScript 7 / React Router 7 sin aprobación (rompe plantillas y eslint del ecosistema del cliente).

### 2.2 Variables de entorno (cliente)

```env
VITE_SUPABASE_URL=https://xxxx.supabase.co
VITE_SUPABASE_ANON_KEY=eyJ...
VITE_PUBLIC_SITE_URL=https://impulsapatrimonial.com
```

- `VITE_PUBLIC_SITE_URL`: para armar enlaces de “Ver en sitio” y preview.
- Nunca prefijo `VITE_` en service role.

### 2.3 Capas internas sugeridas

```
src/
  components/
    ui/                 # shadcn
    layout/             # AdminShell, Sidebar, RequireAuth
    activities/         # ActivityForm + section editors CRUD
    blog/               # PostForm, SeoPanel, TipTapEditor, MediaPicker
  data/                 # repositorios Supabase (posts, activities, media, categories)
  hooks/
  lib/                  # supabase client, sanitize, slugify, readingTime
  pages/
    Login.tsx
    Dashboard.tsx
    activities/         # List, Edit, New
    blog/               # List, Edit, New
    categories/         # opcional
  types/                # mirror de dominio + database.types.ts generado
```

---

## 3. Seguridad

### 3.1 Roles

Tabla `profiles` (1:1 con `auth.users`):

| Rol | Blog + categorías | Actividades | Prospectos | Usuarios |
|---|---|---|---|---|
| `admin` | ✓ | ✓ | ✓ | ✓ |
| `editor` | ✓ | ✓ | ✗ | ✗ |

Helpers SQL (ya definidos en el backend del sitio):

- `is_staff()` → cualquier perfil autenticado
- `current_role_is('admin'|'editor')`

### 3.2 Auth en el admin

- Rutas privadas bajo `RequireAuth` (excepto `/login`).
- Tras login, cargar `profiles.role`; si no hay perfil → denegar.
- Sesión vía Supabase Auth (JWT en el cliente). RLS valida en servidor.
- Usuarios se crean por **invitación** en el dashboard de Supabase; el admin asigna rol en `profiles` (solo rol `admin`).
- Recuperación de contraseña por correo de Supabase.
- Todas las páginas del admin: `noindex` / no enlazar desde el sitio público.

### 3.3 RLS (resumen operativo)

- **Lectura pública:** solo filas `status = 'published'` (posts además `published_at <= now()`).
- **Staff:** SELECT/INSERT/UPDATE/DELETE en blog y actividades.
- **Storage `media`:** lectura pública; upload/update/delete solo staff; máx. 5 MB; `image/jpeg|png|webp`.
- **Prospectos:** sin insert anónimo desde el admin; lectura/update solo `admin`. (El insert público lo hace una Edge Function del sitio con service role.)

### 3.4 Hardening del admin

- Sanitizar `content_html` / `description_html` al guardar (whitelist de tags).
- Validar slugs únicos antes de publicar.
- No confiar solo en ocultar botones: RLS es la fuente de verdad.
- Subidas: renombrar archivos, path por entidad (`blog/{slug}/`, `actividades/{slug}/`).
- Rate-limit UX en saves (disable botón mientras muta).
- Logout limpia sesión; rutas redirigen a login.

### 3.5 Tags HTML permitidos (descripción de actividad)

Alineado al sitio público:

`p, ul, ol, li, strong, em, a, blockquote, br, h3`

Atributos en `a`: `href`, `target`, `rel`.

### 3.6 Tags HTML permitidos (artículos de blog)

Más amplios (el TOC público se genera de **H2**):

`p, h2, h3, ul, ol, li, strong, em, a, blockquote, br, img`

En `img`: `src`, `alt`, `width`, `height`. En `a`: `href`, `target`, `rel`.

---

## 4. Modelo de datos (fuente de verdad compartida)

### 4.1 `blog_categories`

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| slug | text unique | |
| name | text | |
| sort_order | int | default 0 |

### 4.2 `blog_posts`

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| slug | text unique | auto desde título, editable |
| title | text | |
| excerpt | text | |
| content_html | text | TipTap |
| cover_image_url | text | Storage |
| cover_image_alt | text | |
| category_id | uuid FK nullable | |
| tags | text[] | |
| author_name / author_role / author_bio | text | |
| reading_minutes | int | auto ~200 palabras/min, editable |
| featured | boolean | un destacado reciente en home/listado |
| status | `draft` \| `published` | |
| published_at | timestamptz | |
| seo_title / seo_description | text | panel SEO |
| created_by | uuid | auth.users |
| created_at / updated_at | timestamptz | |

Índices: `(status, published_at desc)`, GIN `tags`, GIN `search` (tsvector español sobre title+excerpt).

### 4.3 `vulnerable_activities`

| Columna | Tipo | Notas |
|---|---|---|
| id | uuid PK | |
| slug | text unique | |
| name | text | H1 público |
| summary | text | intro bajo hero |
| hero_image_url / hero_image_alt | text | |
| card_image_url | text | cards y carrusel |
| body_image_url / body_image_alt | text | 16:9 bajo descripción |
| description_html | text | |
| obligations | jsonb | `string[]` |
| thresholds | jsonb | `{ supuesto, identificacion, aviso }[]` |
| deadlines | jsonb | `{ plazo, tramite }[]` |
| sanctions | jsonb | `{ incumplimiento, sancion }[]` |
| faqs | jsonb | `{ q, a }[]` |
| show_in_home_carousel | boolean | |
| sort_order | int | orden arrastrable en listado |
| status | `draft` \| `published` | |
| seo_title / seo_description | text | |
| created_at / updated_at | timestamptz | |

**Extensión UI (si aún no está en SQL):** columnas `hero_image_position text default 'center'` y `card_image_position text default 'center'` — el sitio público las usa en el hero/cards. Si faltan en la migración, agregarlas.

### 4.4 Preview

- Sitio: `/blog/{slug}?preview=1` muestra borradores solo con sesión staff.
- El admin debe ofrecer botón **Vista previa** que abre `VITE_PUBLIC_SITE_URL/blog/{slug}?preview=1`.
- **DECISIÓN sugerida:** misma instancia Supabase Auth (mismo proyecto); si el admin y el sitio están en dominios distintos, documentar cookies de sesión / flujo de login en el sitio para preview, o usar un token de preview de corta duración (fase 2).

---

## 5. Módulo · Actividades vulnerables (editor CRUD)

### 5.1 Listado

- Tabla: nombre, slug, status, `sort_order`, carrusel (sí/no), updated_at.
- Orden **arrastrable** que persiste `sort_order`.
- Acciones: editar, **Duplicar** (copia en `draft` con slug `-copia`), publicar/despublicar, eliminar (confirmar).
- Filtros: buscar por nombre, filtrar por status.

### 5.2 Formulario de edición — UX CRUD por sección

El formulario debe reflejar la plantilla pública. Cada bloque editable lleva:

- Título de sección
- Controles CRUD según tipo
- Botón primario **Agregar …** donde aplique
- En ítems de lista: editar campos + **Eliminar** (con confirmación suave)
- Guardar borrador / Publicar / Ver en sitio (si published)

#### A. General

- Nombre, slug, resumen (textarea)
- Imagen hero + alt + position
- Imagen card + position
- `show_in_home_carousel`
- SEO title / description (contadores)
- Status + published implícito al publicar

#### B. Descripción de la actividad

- Editor TipTap (texto largo / HTML permitido §3.5)
- Preview ligera del HTML

#### C. Imagen de cuerpo

- Upload / selector de medios → `body_image_url`
- Campo alt
- Preview 16:9 (`aspect-ratio: 16/9`)

#### D. Obligaciones aplicables

- Botón **Agregar obligación**
- Inserta un card numerado (`01`, `02`…) con textbox
- Reordenar (opcional v1: flechas arriba/abajo)
- Eliminar ítem
- Shape: `string[]`

Obligaciones por defecto sugeridas al crear actividad nueva (editables):

1. Identificar a sus clientes y usuarios e integrar sus expedientes.
2. Conocer e identificar al beneficiario controlador.
3. Presentar avisos en los plazos y formatos oficiales.
4. Conservar la información y documentación soporte.
5. Contar con manual de cumplimiento y enfoque basado en riesgos.
6. Capacitar al personal y someterse a auditoría.

#### E. Umbrales

- Botón **Agregar fila**
- Tabla editable: Supuesto | Umbral de identificación | Umbral de aviso
- Eliminar fila
- Nota fija (solo lectura en admin, se muestra en público):  
  `Montos expresados en Unidades de Medida y Actualización (UMA) vigentes.`

#### F. Plazos

- Botón **Agregar plazo**
- Campos: `plazo` (destacado) + `tramite`
- Eliminar

#### G. Sanciones

- Botón **Agregar sanción**
- Campos: `incumplimiento` + `sancion`
- Eliminar
- Nota pública (no editable o texto fijo): enlace a autorregularización espontánea → `/servicios/prevencion-de-lavado-de-dinero`

#### H. Preguntas frecuentes

- Botón **Agregar pregunta**
- Campos: pregunta (`q`) + respuesta (`a`) — textarea multilínea en respuesta
- Eliminar
- En público se renderizan como acordeón

#### I. Contacto (no CRUD de contenido)

Bloque fijo en el sitio público (CTA navy). En admin: solo mostrar nota informativa de que el CTA es estándar y usa el `name` de la actividad en query/WhatsApp.

---

## 6. Estilos CSS de referencia · página pública de actividad

> Usar estos tokens y reglas para que el **preview del editor** (y, si se desea, la UI CRUD) se sienta coherente con el sitio. El admin puede ser más “herramienta” (sidebar navy, fondo tint), pero las secciones de actividad deben poder previsualizarse con este CSS.

### 6.1 Design tokens

```css
:root {
  --navy: #16325b;
  --navy-deep: #0e2342;
  --brand: #005e9d;
  --sky: #8fb8e0;
  --ink: #3a4552;
  --muted: #5b6873;
  --tint: #f1f5f9;
  --tint-2: #e6edf5;
  --line: #dde4ec;
  --on-dark: #d5dee9;
  --radius: 0;
  --font-serif: "Source Serif 4", Georgia, serif;
  --font-sans: "Montserrat", system-ui, sans-serif;
  --wrap-max: 1200px;
}
```

Tailwind del sitio: `navy`, `brand`, `sky`, `ink`, `muted`, `tint`, `line`. Transparencias con `rgba()` explícito, no `/NN` fuera de la escala Tailwind.

### 6.2 Contenedor de página (cuerpo con TOC)

```css
/* Sección cuerpo */
.activity-body {
  padding: 64px 0 96px; /* pt-16 pb-24 */
}

.activity-body-inner {
  max-width: var(--wrap-max);
  margin-inline: auto;
  padding-inline: 32px;
  display: flex;
  flex-direction: column;
  gap: 40px;
}

@media (min-width: 1024px) {
  .activity-body-inner {
    flex-direction: row;
    align-items: flex-start;
    gap: 72px;
  }
}

.activity-content-col {
  flex: 999 1 560px;
  min-width: 0;
  display: flex;
  flex-direction: column;
}
```

### 6.3 Índice lateral (TOC)

```css
.activity-toc {
  position: sticky;
  top: 120px;
  width: 100%;
  max-width: 270px;
  flex-shrink: 0;
  display: none; /* visible desde lg */
  flex-direction: column;
  gap: 4px;
}

@media (min-width: 1024px) {
  .activity-toc { display: flex; }
}

.activity-toc-label {
  margin-bottom: 12px;
  font-size: 12px;
  font-weight: 600;
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: var(--brand);
}

.activity-toc a {
  display: block;
  border-left: 2px solid var(--line);
  padding: 10px 0 10px 16px;
  font-size: 14px;
  color: var(--ink);
  text-decoration: none;
}

.activity-toc a:hover { color: var(--brand); }

.activity-toc a.is-active {
  border-left-color: var(--brand);
  font-weight: 600;
  color: var(--navy);
}
```

### 6.4 Bloque de sección (`ActivityBlock`)

```css
.activity-block {
  display: flex;
  flex-direction: column;
  gap: 18px;
  padding: 48px 0;
  scroll-margin-top: 100px;
  border-top: 1px solid var(--line);
}

.activity-block.is-first {
  border-top: 0;
  padding-top: 0;
}

.activity-block h2 {
  margin: 0;
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 32px;
  line-height: 1.2;
  color: var(--navy);
  letter-spacing: -0.01em;
}
```

**Títulos de sección (labels fijos):**

- Descripción de la actividad  
- Obligaciones aplicables  
- Umbrales  
- Plazos  
- Sanciones  
- Preguntas frecuentes  
- Contacto  

### 6.5 Descripción + imagen

```css
/* Prose reducido para actividades (sitio usa .article-prose / .article-prose-chunk) */
.article-prose {
  max-width: none; /* en actividad no se limita a 720px */
  color: var(--ink);
  font-family: var(--font-sans);
}

.article-prose-chunk p {
  font-size: 17px;
  line-height: 1.9;
  margin: 0 0 24px;
}

.article-prose-chunk h3 {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 24px;
  line-height: 1.3;
  color: var(--navy);
  margin: 40px 0 14px;
}

.article-prose-chunk ul,
.article-prose-chunk ol {
  margin: 0 0 28px;
  padding-left: 22px;
  display: grid;
  gap: 10px;
}

.article-prose-chunk ul { list-style: square; }
.article-prose-chunk ol { list-style: decimal; }
.article-prose-chunk li::marker { color: var(--brand); }
.article-prose-chunk li { font-size: 17px; line-height: 1.8; }
.article-prose-chunk strong { color: var(--navy); font-weight: 600; }
.article-prose-chunk a {
  color: var(--brand);
  text-decoration: underline;
  text-underline-offset: 3px;
}
.article-prose-chunk a:hover { color: var(--navy); }
.article-prose-chunk blockquote {
  margin: 40px 0;
  padding: 6px 0 6px 28px;
  border-left: 2px solid var(--navy);
  font-family: var(--font-serif);
  font-style: italic;
  font-size: 24px;
  line-height: 1.5;
  color: var(--navy);
}

.activity-body-image {
  margin-top: 14px; /* mt-3.5 */
  width: 100%;
  aspect-ratio: 16 / 9;
  object-fit: cover;
}
```

### 6.6 Obligaciones (grid de cards)

```css
.obligations-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 12px; /* gap-3 */
}

.obligation-card {
  display: flex;
  gap: 14px; /* gap-3.5 */
  border: 1px solid var(--line);
  padding: 20px; /* p-5 */
  font-size: 15px;
  color: var(--navy);
  background: #fff;
}

.obligation-num {
  font-family: var(--font-serif);
  font-size: 20px; /* text-xl */
  font-weight: 400;
  line-height: 1.2;
  color: var(--brand);
}
```

Numeración visual: `String(index + 1).padStart(2, '0')` → `01`, `02`…

### 6.7 Umbrales (tabla)

```css
.thresholds-wrap {
  overflow-x: auto;
  border: 1px solid var(--line);
}

.thresholds-table {
  width: 100%;
  min-width: 560px;
  border-collapse: collapse;
  text-align: left;
  font-family: var(--font-sans);
}

.thresholds-table th {
  background: var(--tint);
  padding: 16px 18px;
  font-size: 13px;
  font-weight: 600;
  letter-spacing: 0.04em;
  color: var(--navy);
}

.thresholds-table td {
  padding: 16px 18px;
  font-size: 15px;
  color: var(--ink);
  border-bottom: 1px solid var(--line);
}

.thresholds-table tr:last-child td {
  border-bottom: 0;
}

.thresholds-note {
  font-size: 13px;
  color: var(--muted);
}
```

Columnas: **Supuesto** · **Umbral de identificación** · **Umbral de aviso**.

### 6.8 Plazos (cards)

```css
.deadlines-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 12px;
}

.deadline-card {
  display: flex;
  flex-direction: column;
  gap: 6px; /* gap-1.5 */
  background: var(--tint);
  padding: 24px; /* p-6 */
}

.deadline-plazo {
  font-family: var(--font-serif);
  font-size: 28px;
  color: var(--navy);
}

.deadline-tramite {
  font-size: 14px;
  color: var(--ink);
}
```

### 6.9 Sanciones

```css
.sanctions-box {
  display: flex;
  flex-direction: column;
  gap: 14px; /* gap-3.5 */
  border-left: 2px solid var(--navy);
  background: var(--tint);
  padding: 28px 32px; /* py-7 px-8 */
}

.sanction-row {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  gap: 16px;
  padding-bottom: 14px;
  border-bottom: 1px solid var(--line);
  color: var(--ink);
}

.sanction-row:last-child {
  padding-bottom: 0;
  border-bottom: 0;
}

.sanction-range {
  font-weight: 600;
  color: var(--navy);
}

.sanctions-note {
  font-size: 14px;
  color: var(--ink);
}

.sanctions-note a {
  font-weight: 600;
  color: var(--brand);
  text-decoration: none;
}

.sanctions-note a:hover { color: var(--navy); }
```

### 6.10 Preguntas frecuentes (acordeón)

```css
.faq-accordion {
  border-bottom: 1px solid var(--line);
}

.faq-item {
  border-top: 1px solid var(--line);
}

.faq-trigger {
  display: flex;
  width: 100%;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 0; /* py-5 */
  text-align: left;
  font-weight: 600;
  color: var(--navy);
  background: transparent;
  border: 0;
  cursor: pointer;
  font-family: var(--font-sans);
}

.faq-icon {
  flex-shrink: 0;
  color: var(--brand);
  font-size: 18px;
}

.faq-content {
  padding-bottom: 20px;
  font-size: 15px;
  line-height: 1.8;
  color: var(--ink);
}
```

Ícono: `+` cerrado / `−` abierto (no chevron).

### 6.11 Contacto (CTA fijo)

```css
.activity-contact {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 28px; /* gap-7 */
  background: var(--navy);
  padding: 44px; /* p-11 */
  color: var(--on-dark);
}

.activity-contact-title {
  font-family: var(--font-serif);
  font-size: 28px;
  line-height: 1.25;
  color: #fff;
}

.activity-contact-text { max-width: 520px; }

.btn-white {
  display: inline-flex;
  align-items: center;
  padding: 12px 20px;
  background: #fff;
  color: var(--navy);
  border: 0;
  font-weight: 600;
  text-decoration: none;
}

.btn-ghost-dark {
  display: inline-flex;
  align-items: center;
  padding: 12px 20px;
  background: transparent;
  color: #fff;
  border: 1px solid rgba(255, 255, 255, 0.45);
  font-weight: 600;
  text-decoration: none;
}
```

Textos fijos:

- Título: `¿Realiza esta actividad?`
- Texto: `Le ayudamos a identificar y cumplir sus obligaciones. Atendemos en todo México.`
- Botones: `Ir al formulario` · `WhatsApp`

### 6.12 Controles CRUD del admin (sobre el preview)

Patrón sugerido (no está en el sitio público; es del admin):

```css
.crud-section {
  border: 1px dashed var(--line);
  background: #fff;
  padding: 20px;
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.crud-section-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
}

.crud-add {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-height: 40px;
  padding: 8px 14px;
  background: var(--tint);
  color: var(--navy);
  border: 1px solid var(--line);
  font-weight: 600;
  cursor: pointer;
}

.crud-add:hover {
  background: var(--navy);
  color: #fff;
  border-color: var(--navy);
}

.crud-item-actions {
  display: flex;
  gap: 8px;
}

.crud-remove {
  color: #9b1c1c;
  background: transparent;
  border: 1px solid var(--line);
  padding: 6px 10px;
  cursor: pointer;
}
```

---

## 7. Módulo · Blog (WordPress básico + Yoast práctico)

### 7.1 Listado

- Columnas: título, categoría, status, featured, fecha, autor, updated_at
- Filtros: búsqueda, categoría, status, etiqueta
- Acciones: editar, duplicar, vista previa, publicar/despublicar, eliminar

### 7.2 Editor del artículo (tipo WordPress)

**Metadatos**

- Título
- Slug (auto, editable)
- Extracto
- Categoría (select, 1)
- Etiquetas (chips; crear al vuelo)
- Portada + alt (upload a `media/blog/...`)
- Autor: nombre, cargo, bio
- Minutos de lectura (auto 200 wpm, editable)
- Destacado (boolean)
- Fecha de publicación (inmediata; programar = fase 2)

**Cuerpo (TipTap)**

- Párrafo, H2, H3, negrita, cursiva, listas, enlace, cita, imagen
- Contador de palabras
- Deshacer/rehacer
- **Obligatorio conceptual:** al menos un H2 (el TOC público se genera de H2)

**Publicación**

- Guardar borrador
- Publicar / despublicar
- Vista previa en sitio
- Estado siempre visible

### 7.3 Panel SEO (tipo Yoast, v1 útil)

- SEO title + contador (~50–60 chars) + fallback al título
- Meta description + contador (~140–160) + fallback al extracto
- Snippet preview estilo Google (título, URL, descripción)
- Checklist / semáforo:
  - ¿SEO title?
  - ¿Meta description?
  - ¿Portada con alt?
  - ¿≥ 1 H2?
  - ¿Longitud de contenido razonable?
  - Keyword foco opcional: presencia en título, slug, primer párrafo, H2
- Open Graph (recomendado v1):
  - og:title / og:description (default = SEO)
  - imagen social (default = portada)
  - preview LinkedIn/Facebook simple

**Fuera de alcance v1:** redirecciones, search console, schema editor avanzado, bulk SEO.

### 7.4 Taxonomías

- CRUD categorías: name, slug, sort_order
- Etiquetas: crear desde el post; pantalla de limpieza opcional

### 7.5 Medios

- Picker + upload a bucket `media`
- Paths: `blog/{postId-or-slug}/cover.jpg`, `blog/{…}/inline-{n}.webp`
- Validar tipo/tamaño (5 MB)
- Alt obligatorio o warning fuerte al publicar

### 7.6 Estilos tipográficos del artículo (referencia pública)

Usar la misma familia `.article-prose-chunk` del §6.5, con:

```css
.article-prose { max-width: 720px; color: #3a4552; }

.article-prose-chunk h2 {
  font-family: var(--font-serif);
  font-weight: 400;
  font-size: 34px;
  line-height: 1.2;
  color: var(--navy);
  margin: 64px 0 20px;
}

.article-prose-chunk h3 {
  font-size: 24px;
  margin: 40px 0 14px;
}

.article-prose-chunk p {
  font-size: 17px;
  line-height: 1.9;
  margin: 0 0 24px;
}
```

El preview del editor TipTap debería aproximarse a estos estilos.

---

## 8. Shell del admin (UI de aplicación)

Diseño funcional y sobrio:

- Fondo página: `tint` (`#F1F5F9`)
- Sidebar: `navy`, texto `on-dark`, item activo con acento `brand`
- Tipografía: Montserrat UI; títulos de página pueden usar Source Serif 4
- Esquinas cuadradas
- Navegación sugerida:
  - Resumen
  - Blog
  - Actividades vulnerables
  - Categorías (si no va dentro de Blog)
  - Prospectos (solo admin)
  - Usuarios (solo admin)
  - Cerrar sesión

Login: correo + contraseña + enlace “Recuperar contraseña”.

---

## 9. Alcance por fases (para la IA)

### Fase A — Fundaciones
Auth, shell, RequireAuth, cliente Supabase, roles, layout.

### Fase B — Actividades
Listado + formulario CRUD por secciones (§5) + upload imágenes + preview CSS (§6) + duplicar + sort_order.

### Fase C — Blog
Listado + TipTap + taxonomías + SEO panel (§7) + media + preview.

### Fase D — Extra (opcional)
Prospectos (solo admin), usuarios/roles, programar publicación, OG avanzado, historial de versiones.

---

## 10. Criterios de aceptación

### Actividades
- [ ] Crear actividad en borrador y publicarla; aparece en el sitio público al refrescar datos.
- [ ] Cada sección tiene **Agregar** y **Eliminar** donde corresponde.
- [ ] Obligaciones se numeran `01…n` automáticamente.
- [ ] Umbrales / plazos / sanciones / FAQs persisten como JSON con el shape correcto.
- [ ] Imágenes en Storage y URLs públicas correctas.
- [ ] Duplicar crea `draft` con slug único.
- [ ] Editor no-staff no puede saltarse RLS.

### Blog
- [ ] CRUD completo draft/published.
- [ ] TipTap guarda HTML sanitizado compatible con el sitio.
- [ ] SEO title/description se guardan y el sitio los usa (fallback a title/excerpt).
- [ ] Featured, categoría, tags y portada funcionan en listados públicos.
- [ ] Semáforo SEO visible y útil (no bloquea publicar, solo advierte — salvo reglas que el producto marque como hard).

### Seguridad / calidad
- [ ] Sin service role en el bundle.
- [ ] `noindex` en admin.
- [ ] Lint + build OK.
- [ ] Textos en español (usted).

---

## 11. Mapeo TypeScript (dominio)

```ts
type ActivityThreshold = {
  supuesto: string
  identificacion: string
  aviso: string
}

type ActivityDeadline = {
  plazo: string
  tramite: string
}

type ActivitySanction = {
  incumplimiento: string
  sancion: string
}

type ActivityFaq = {
  q: string
  a: string
}

type VulnerableActivity = {
  id: string
  slug: string
  name: string
  summary: string
  heroImageUrl: string | null
  heroImageAlt: string | null
  heroImagePosition: string
  cardImageUrl: string | null
  cardImagePosition?: string
  bodyImageUrl: string | null
  bodyImageAlt: string | null
  descriptionHtml: string
  obligations: string[]
  thresholds: ActivityThreshold[]
  deadlines: ActivityDeadline[]
  sanctions: ActivitySanction[]
  faqs: ActivityFaq[]
  showInHomeCarousel: boolean
  sortOrder: number
  status: 'draft' | 'published'
  seoTitle: string | null
  seoDescription: string | null
  updatedAt: string
}

type BlogCategory = {
  id: string
  slug: string
  name: string
  sortOrder: number
}

type BlogPost = {
  id: string
  slug: string
  title: string
  excerpt: string
  contentHtml: string
  coverImageUrl: string | null
  coverImageAlt: string | null
  category: BlogCategory | null
  tags: string[]
  authorName: string
  authorRole: string
  authorBio: string
  readingMinutes: number
  featured: boolean
  status: 'draft' | 'published'
  publishedAt: string
  seoTitle: string | null
  seoDescription: string | null
  updatedAt: string
}
```

Mapear siempre `snake_case` (DB) ↔ `camelCase` (UI) en una capa `mapPost` / `mapActivity`.

---

## 12. Notas para prompts posteriores

Al implementar, adjuntar este archivo y pedir **una fase a la vez** (A → B → C).

Prompt mínimo sugerido:

```
Implementa la Fase B del admin según docs/09-admin-app-spec.md.
Conecta a Supabase con las variables VITE_*.
No inventes tablas. Respeta shapes JSON y CSS de secciones.
Al final: lint, build, y lista de archivos nuevos + // DECISIÓN:.
```

---

## 13. Relación con el sitio público

| Concepto | Sitio público | Admin (este repo) |
|---|---|---|
| Repo | Impulsa-Website | Nuevo |
| Auth | Solo preview staff / futuro | Login obligatorio |
| Datos | Lectura published (o mock) | Escritura staff |
| Actividades UI | Componentes de solo lectura | Formulario CRUD + preview |
| Blog UI | Listado + artículo | Editor WP-like + Yoast |
| Branding | Estricto al diseño HTML | Sobrio con mismos tokens |

Fin del documento.
