# Referencias de diseño

HTML exportados del canvas de diseño aprobado (escritorio, 1440 px). Son la **fuente de verdad visual** del sitio.

| Archivo | Página |
|---|---|
| `00-mapa-del-sitio.html` | Arquitectura de información |
| `00-navbar-estados.html` | Navbar: estado inicial y con scroll |
| `00-interacciones.html` | Botones, enlaces, navbar, bento y animación de entrada (interactivo: pasa el cursor) |
| `01-inicio.html` | Inicio |
| `02-quienes-somos.html` | Quiénes somos |
| `03-servicios.html` | Servicios (general) |
| `04b-servicio-pt.html` | Servicio individual · Precios de Transferencia (textos propuestos) |
| `04c-servicio-legal.html` | Servicio individual · Legal Corporativo (textos propuestos) |
| `04-servicio-pld.html` | Servicio individual (plantilla para PLD, PT y Legal Corporativo) |
| `05-actividades-vulnerables.html` | Actividades vulnerables · página general con filtros (docs/18) |
| `05-actividad-vulnerable.html` | Actividad vulnerable (plantilla duplicable) |
| `06-blog.html` | Blog |
| `07-blog-articulo.html` | Artículo |
| `08-contacto.html` | Contacto |
| `09-legales.html` | Páginas legales + banner de cookies |

## Cómo leerlos

No son HTML listos para producción. Usan un formato de componentes del canvas:

- `<x-dc>` envuelve la página; `<helmet>` contiene las fuentes y el `<style>` con las clases (`.eb`, `.lbl`, `.btn`, `.btn2`, `.btnw`, `.btno`, `.lnk`, `.ph`, `.met`, `.mq`, etc.).
- Los estilos están casi todos en línea (`style="…"`): de ahí salen medidas, colores y espaciados exactos.
- `{{variable}}` son valores dinámicos; `<sc-if value="…">` es render condicional y `<sc-for list="…">` es un bucle. Sus datos y la lógica (carrusel, contador, scroll del navbar, acordeones, filtros) están en el `<script type="text/x-dc">` al final de cada archivo, dentro de `renderVals()` y `componentDidMount()`.
- `class="tag"` (etiquetas magenta) y los textos `Foto sugerida · …` / `.phc` / `.hcap` son **anotaciones del diseñador**: no se implementan.
- `.ph` es un placeholder de foto (degradado navy). Si contiene un `<img>`, se usa esa foto; si no, la foto está pendiente.
- Las rutas de imágenes apuntan a `../../src/assets/…`, así que se ven si abres el archivo directamente desde el repositorio.
- Los enlaces entre páginas (`01-inicio.html`, etc.) deben traducirse a las rutas reales de `docs/01-arquitectura.md`.
- El bloque "Referencia: menú desplegable" en `03-servicios.html` es el diseño del menú de Servicios del navbar, **no** una sección de esa página.

## Responsive (`responsive/`)

Wireframes móviles y de tablet con medidas. Son HTML estáticos (sin `{{}}` ni lógica); las etiquetas magenta (`.an`) son anotaciones con medidas y no se implementan.

| Archivo | Página | Ancho |
|---|---|---|
| `Movil-00-componentes.html` | Sistema: escala, navbar, menú, botones, formularios, footer, cookies, FAB | 390 |
| `Movil-01-inicio.html` | Inicio | 390 |
| `Movil-02-quienes-somos.html` | Quiénes somos | 390 |
| `Movil-03-servicios.html` | Servicios | 390 |
| `Movil-04-servicio.html` | Servicio individual (PLD) | 390 |
| `Movil-05a-actividades.html` | Actividades vulnerables · general (buscador, chips y lista) | 390 |
| `Movil-05-actividad.html` | Actividad vulnerable | 390 |
| `Movil-06-blog.html` | Blog | 390 |
| `Movil-07-articulo.html` | Artículo | 390 |
| `Movil-08-contacto.html` | Contacto | 390 |
| `Movil-09-legales.html` | Legales | 390 |
| `Tablet-01-inicio.html` | Inicio | 768 |
| `Tablet-04-servicio.html` | Servicio individual | 768 |

Ábrelos en el navegador con DevTools en modo dispositivo del mismo ancho. La especificación está en `docs/09-responsive.md` y el código de referencia en `docs/11-responsive-codigo.md`.

### `responsive/capturas/`

Las mismas pantallas **sin anotaciones**, exportadas a 2x en tramos de 1688 px de alto (dos pantallas de iPhone 13 por imagen): `capturas/Movil-01-inicio/01.jpg`, `02.jpg`… Son el aspecto final que debe lograr el sitio en 390 px (y en 768 para los tableros `Tablet-*`). Úsalas para comparar visualmente; las medidas exactas están en los HTML.
