# 15 · CTA en todo el sitio, Servicios, Actividad, Blog y páginas de PT y Legal Corporativo

Referencias: `docs/design-reference/` (escritorio, incluidas las nuevas `04b-servicio-pt.html` y `04c-servicio-legal.html`) y `responsive/` con sus capturas.

## 1. CTA de cierre oscuro en todas las páginas

- `CtaSection` usa `tone="dark"` en **todas** las páginas que tienen CTA antes del footer: Inicio, Quiénes somos, Servicios, Servicio individual (PLD, PT y Legal), Actividad vulnerable, Blog y Artículo. Ver `docs/14` §2.
- Contacto y Legales siguen sin CTA.
- **CTA nuevo en Actividad vulnerable** (después de "Otras actividades vulnerables"):
  - Título: "¿Realiza alguna actividad vulnerable?"
  - Texto: "Le ayudamos a identificar sus obligaciones, presentar sus avisos y prepararse para una visita de verificación. Atendemos en todo México en línea y con reuniones presenciales bajo cita."
  - Botones: "Solicitar asesoría" y WhatsApp.
- **CTA nuevo en Blog** (después de Medios):
  - Título: "¿Tiene dudas sobre sus obligaciones?"
  - Texto: "Cuéntenos su actividad y le orientamos sobre las obligaciones que le aplican. Atendemos en todo México en línea y con reuniones presenciales bajo cita."
- Con esto `tone` puede tener `dark` como valor por defecto.

## 2. Inicio · video de Medios

- La columna del video se estira a la altura de la columna de texto, del eyebrow al botón "Ver más videos": grid con `items-stretch`.
- El contenedor del video usa `flex-1` y `aspect-auto`, con mínimo 320 px (200 px en tablet). La miniatura va en `object-cover`.
- En móvil no cambia (apilado, 16:9).

## 3. Servicios · Metodología y Sectores

Después de "Soluciones complementarias" van `MethodologySteps` y la cintilla de sectores, los mismos componentes de Inicio. Orden: Hero → Introducción → Prácticas principales → Complementarias → **Metodología** → **15 sectores atendidos** → CTA.

## 4. Actividad vulnerable · "Otras actividades vulnerables"

- Usan `ExpertiseCard` (`docs/14` §4) **sin número**: prop `num` opcional.
- Mismo hover: el título sube y aparecen descripción y "Conocer más" al pie. En táctil se ven abiertas.
- Descripciones de ejemplo:
  - Compraventa de inmuebles: "Obligaciones para quienes desarrollan, comercializan o intermedian la compraventa de inmuebles."
  - Joyería y metales preciosos: "Obligaciones para la comercialización de joyas, relojes, piedras y metales preciosos."
  - Activos virtuales: "Obligaciones para quienes ofrecen el intercambio, la transferencia o la custodia de activos virtuales."
- Los datos vienen del campo `summary` de `vulnerable_activities`.

## 5. Blog · Medios en blanco

- La sección Medios del Blog va en **blanco**, igual que la sección de paginación y etiquetas que tiene arriba. Padding superior mínimo, para que no queden dos huecos seguidos.
- Colores de fondo claro: eyebrow `brand`, H2 navy, títulos de video navy, meta `muted` con la fuente en navy.

## 6. Servicio individual · propuesta y línea divisoria

- **Propuesta** (sección bajo el hero): grid `minmax(0,1fr) auto`, `items-center`, gap 64. El texto va a la izquierda y los botones a la derecha.
  - **PT y Legal Corporativo:** solo el botón principal ("Solicitar asesoría en PT" / "Solicitar asesoría legal").
  - **PLD:** también solo el principal (el cliente quitó "Preguntas frecuentes"; ver `docs/16` §3).
  - Prop en `services.ts`: `secondaryCta?: { label, href }`, presente solo en PLD.
  - Móvil: botones apilados al 100 % debajo del texto, como antes.
- **Línea divisoria sutil** entre la propuesta y "Entorno regulatorio":
  - 1 px `line` (#DDE4EC), **dentro del contenedor** (`.wrap`), no a todo el ancho. Es el mismo recurso que la línea del pie del footer.
  - Sustituye al antiguo borde inferior de la sección.
  - En Actividad vulnerable va igual, entre "Resumen" y el cuerpo con índice.

```tsx
export const SectionDivider = () => (
  <div className="wrap" aria-hidden="true"><div className="h-px bg-line" /></div>
);
```

## 7. Páginas de Precios de Transferencia y Legal Corporativo

Misma plantilla que PLD (`ServicePage` + `services.ts`), con estas diferencias:

- Sin "Calendario de exigibilidad" ni "Puente a actividades vulnerables" (solo PLD).
- La barra de fases usa proporciones según el número de servicios por fase:
  - PT: `2fr 4fr 2fr 3fr`.
  - Legal: `4fr 2fr 3fr 1.6fr`.
- El último servicio va destacado: fondo `tint` y borde superior `brand`.
  - PT: 11 · Art. 34-A del CFF.
  - Legal: 10 · Cumplimiento.
- Fotos:
  - PT: hero `servicio-precios-transferencia.jpg` (center 60 %).
  - Legal: hero `servicio-legal-corporativo.jpg` (center 55 %).
  - "¿A quién aplica?": placeholder de foto, pendiente.

> **Actualización:** las preguntas frecuentes finales están en `src/content/faqs.ts` (ver `docs/17` §3), y Legal Corporativo ya no incluye concurso mercantil (`docs/17` §4). Lo que sigue en esta sección queda como referencia del resto del contenido.

**Los textos son propuestos** a partir de los portafolios 2026 (fases, servicios y base legal). Hay que **validarlos con el despacho** antes de publicar.

### Precios de Transferencia

- **Propuesta:** Asesoría especializada para empresas con operaciones con partes relacionadas en México y el extranjero. · botón: "Solicitar asesoría en PT"
- **Entorno regulatorio — H2:** Operaciones con partes relacionadas a valor de mercado
  - Las operaciones entre empresas de un mismo grupo —venta de bienes, prestación de servicios, préstamos, regalías o uso de intangibles— deben pactarse con los precios y montos que habrían utilizado partes independientes en operaciones comparables. Es el principio de plena competencia que establece la Ley del Impuesto sobre la Renta.
  - La LISR, el Código Fiscal de la Federación y las Directrices de la OCDE definen las obligaciones de documentación, las declaraciones informativas y los métodos aplicables. La autoridad revisa estas operaciones con detalle en auditorías, dictámenes y en la información de los grupos multinacionales.
  - Cita: El objetivo es que su empresa documente sus operaciones con partes relacionadas con soporte técnico suficiente, cumpla en tiempo sus declaraciones y reduzca el riesgo de ajustes y contingencias.
- **¿A quién aplica?**
  01. **Empresas con partes relacionadas en el extranjero**: Que deben determinar sus ingresos y deducciones considerando los precios que habrían pactado partes independientes.
  02. **Empresas con operaciones entre partes relacionadas en México**: Que deben documentar y soportar el valor de mercado de esas operaciones.
  03. **Grupos empresariales multinacionales**: Que, según su caso, deben presentar las declaraciones informativas maestra, local y país por país.
  04. **Contribuyentes que dictaminan o presentan la ISSIF**: Que reportan sus operaciones con partes relacionadas en los anexos correspondientes.
- **Servicios — H2:** Del diagnóstico a la defensa · fases: Diagnóstico (01–02) · Documentación (03–06) · Planeación (07–08) · Revisión y defensa (09–11)
  01. **Identificación de partes relacionadas**: Determinamos qué personas y empresas califican como partes relacionadas y qué operaciones realiza su empresa con ellas.
  02. **Análisis funcional y de riesgos**: Documentamos las funciones, los activos y los riesgos de cada parte para caracterizar correctamente cada operación.
  03. **Estudio de precios de transferencia**: Elaboramos el estudio que soporta que sus operaciones se pactaron como entre partes independientes, con el método y los comparables aplicables.
  04. **Declaración informativa de operaciones con partes relacionadas**: Preparamos y presentamos la declaración informativa de las operaciones celebradas con partes relacionadas.
  05. **Declaraciones maestra, local y país por país**: Determinamos si su grupo está obligado y preparamos la información que se presenta a la autoridad.
  06. **Anexos del dictamen fiscal e ISSIF**: Integramos la información de operaciones con partes relacionadas en los anexos del dictamen fiscal y de la ISSIF.
  07. **Reestructuraciones corporativas**: Analizamos los efectos en precios de transferencia de los cambios en funciones, activos o riesgos dentro del grupo.
  08. **Ajustes de precios de transferencia**: Evaluamos y documentamos los ajustes necesarios para que los resultados queden dentro del rango de mercado.
  09. **Atención de requerimientos y revisiones**: Preparamos la información y acompañamos a su empresa en requerimientos, revisiones y auditorías de la autoridad.
  10. **Medios de defensa y acuerdos conclusivos**: Diseñamos la estrategia de defensa, incluidos los acuerdos conclusivos ante la PRODECON.
  11. **Resoluciones anticipadas (APA)** (destacado, etiqueta "11 · Art. 34-A del CFF"): Gestionamos la solicitud de resolución sobre la metodología para determinar los precios de operaciones futuras con partes relacionadas.
- **Preguntas frecuentes:**
  - *¿Mi empresa está obligada a contar con un estudio de precios de transferencia?* Depende de sus operaciones con partes relacionadas, de la residencia de esas partes y del nivel de ingresos de su empresa. Revisamos su caso para determinar qué obligaciones de documentación y de declaración le aplican.
  - *¿Qué es una parte relacionada?* En términos generales, son personas o empresas que participan, de manera directa o indirecta, en la administración, el control o el capital de otra, o cuando una misma persona participa en ambas. Le ayudamos a identificarlas dentro de su grupo.
  - *¿Qué son las declaraciones maestra, local y país por país?* Son declaraciones informativas sobre la estructura, las operaciones y la distribución de ingresos de los grupos multinacionales. Determinamos si su grupo está obligado y las preparamos.
  - *¿Qué pasa si la autoridad considera que mis precios no son de mercado?* Puede determinar ajustes y, en su caso, créditos fiscales. Le acompañamos en la revisión, preparamos el soporte técnico y definimos la estrategia de defensa, incluidos los acuerdos conclusivos ante la PRODECON.
  - *¿Atienden fuera de las ciudades donde tienen oficina?* Sí. Atendemos en línea a empresas de todo México y ofrecemos reuniones presenciales bajo cita en Ciudad de México, Guadalajara, Morelia y Querétaro.
- **Marco normativo:** Ley del Impuesto sobre la Renta, artículos 76, 76-A, 179 y 180; Código Fiscal de la Federación, incluido el artículo 34-A sobre resoluciones anticipadas; y Directrices de la OCDE en materia de precios de transferencia, en la medida en que sean congruentes con la legislación mexicana. Las obligaciones particulares se determinan para cada contribuyente y operación.
- **Artículos relacionados (ejemplo):** Declaraciones maestra, local y país por país: ¿su grupo está obligado? (Guía) · Partes relacionadas: cómo identificarlas dentro de su grupo (Artículo) · Acuerdos conclusivos en revisiones de precios de transferencia (Artículo)
- **CTA:** Conversemos sobre sus operaciones con partes relacionadas — Le ayudamos a documentar sus operaciones, cumplir sus declaraciones y prepararse ante una revisión. Atendemos en todo México en línea y con reuniones presenciales bajo cita.

### Legal Corporativo

- **Propuesta:** Asesoría legal para constituir, operar y reorganizar empresas en México con certeza jurídica. · botón: "Solicitar asesoría legal"
- **Entorno regulatorio — H2:** Certeza jurídica en cada etapa de su empresa
  - La vida de una sociedad está regulada desde su constitución: estatutos, asambleas, órganos de administración, libros corporativos, poderes y contratos deben cumplir con la Ley General de Sociedades Mercantiles y el Código de Comercio.
  - A estas obligaciones se suman la identificación del beneficiario controlador prevista en el Código Fiscal de la Federación, la protección de datos personales y, cuando la empresa se reorganiza o concluye operaciones, los procedimientos de fusión, escisión, liquidación o concurso mercantil.
  - Cita: El objetivo es que su empresa tenga su documentación corporativa en orden, tome decisiones con respaldo legal y pueda crecer o reorganizarse sin contingencias.
- **¿A quién aplica?**
  01. **Empresas que inician operaciones en México**: Constitución de sociedades, estatutos, poderes y registros iniciales, incluidas empresas con socios extranjeros.
  02. **Sociedades en operación**: Asambleas, sesiones de consejo, libros corporativos, contratos y representación legal.
  03. **Grupos corporativos que se reorganizan**: Fusiones, escisiones y reestructuras para ordenar su operación y su estructura accionaria.
  04. **Empresas que concluyen operaciones**: Disolución, liquidación y, en su caso, concurso mercantil.
- **Servicios — H2:** De la constitución a la reorganización · fases: Gobierno corporativo (01–04) · Operación (05–06) · Reorganización (07–09) · Cumplimiento (10)
  01. **Constitución de sociedades**: Definimos con usted el tipo de sociedad, redactamos los estatutos y acompañamos su constitución e inscripciones.
  02. **Asambleas y sesiones de consejo**: Preparamos convocatorias, actas y resoluciones de asambleas de socios o accionistas y de sesiones del consejo.
  03. **Libros corporativos**: Integramos y actualizamos los libros de actas, de registro de socios o accionistas y de variaciones de capital.
  04. **Beneficiario controlador**: Identificamos a los beneficiarios controladores e integramos y conservamos la información que exige la ley.
  05. **Contratos de negocios**: Redactamos y revisamos contratos comerciales, de prestación de servicios, de confidencialidad y entre empresas del grupo.
  06. **Poderes y representación legal**: Estructuramos los poderes y las facultades de sus representantes conforme a las necesidades de la operación.
  07. **Fusión y escisión**: Planeamos y ejecutamos fusiones y escisiones, con los acuerdos, publicaciones y registros correspondientes.
  08. **Reestructuración corporativa**: Reordenamos la estructura accionaria y operativa del grupo con su análisis legal.
  09. **Disolución, liquidación y concurso mercantil**: Acompañamos el cierre ordenado de sociedades y, en su caso, los procedimientos de concurso mercantil.
  10. **Due diligence y compliance** (destacado, etiqueta "10 · Cumplimiento"): Revisamos la situación legal de su empresa o de una adquisición e implementamos un programa de cumplimiento a su medida.
- **Preguntas frecuentes:**
  - *¿Qué tipo de sociedad me conviene constituir?* Depende del número de socios, de cómo quieren participar en la administración y de sus planes de crecimiento e inversión. Analizamos su caso y le recomendamos la figura adecuada.
  - *¿Por qué es importante tener al día los libros corporativos?* Son la evidencia de las decisiones de la sociedad y de quiénes son sus socios. Si faltan o están desactualizados, se complican trámites bancarios y fiscales, ventas de acciones y reestructuras.
  - *¿Qué es el beneficiario controlador?* Es la persona física que, directa o indirectamente, obtiene el beneficio o ejerce el control de una sociedad. Las empresas deben identificarlo y conservar su información; le ayudamos a integrarla.
  - *¿Pueden revisar la situación legal de una empresa antes de invertir o comprarla?* Sí. Realizamos procesos de due diligence para identificar contingencias corporativas, contractuales y regulatorias antes de tomar una decisión.
  - *¿Atienden fuera de las ciudades donde tienen oficina?* Sí. Atendemos en línea a empresas de todo México y ofrecemos reuniones presenciales bajo cita en Ciudad de México, Guadalajara, Morelia y Querétaro.
- **Marco normativo:** Ley General de Sociedades Mercantiles; Código de Comercio; Código Fiscal de la Federación, en lo relativo al beneficiario controlador; Ley de Concursos Mercantiles; y Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Las obligaciones particulares se determinan para cada sociedad y operación.
- **Artículos relacionados (ejemplo):** Beneficiario controlador: la información que su empresa debe identificar y conservar (Artículo) · Libros corporativos: qué deben contener y por qué mantenerlos al día (Guía) · Fusión o escisión: cuándo conviene cada una (Artículo)
- **CTA:** Conversemos sobre la estructura de su empresa — Le ayudamos a constituir, ordenar o reorganizar su empresa con certeza jurídica. Atendemos en todo México en línea y con reuniones presenciales bajo cita.
