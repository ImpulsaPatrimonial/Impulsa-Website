/**
 * Textos legales del sitio · versión entregada por el despacho
 * (documento "Documentos legales del sitio web", diciembre 2026).
 *
 * Formato de texto en línea (lo interpreta `LegalInline` en `pages/Legal.tsx`):
 *   **negritas**   ·   [texto](/ruta-interna | mailto:… | tel:… | https://…)
 */

export type LegalBlock =
  | { type: 'p'; text: string }
  | { type: 'h3'; text: string }
  | { type: 'ul'; items: string[] }
  | { type: 'ol'; items: string[] }
  | { type: 'table'; caption: string; head: string[]; rows: string[][] }

export type LegalSection = {
  /** Sin título: bloque introductorio. */
  title?: string
  blocks: LegalBlock[]
}

export type LegalDocument = {
  path: string
  /** Etiqueta completa (aside / H1 / SEO). */
  label: string
  /** Etiqueta corta en chips móviles. */
  chipLabel: string
  updatedAt: string
  sections: LegalSection[]
  /** Solo en Política de cookies: abre el diálogo de preferencias. */
  configureCookies?: boolean
}

/** Fecha de última actualización de los cuatro documentos. Cámbiela si se publican en otra fecha. */
export const LEGAL_UPDATED_AT = '10 de diciembre de 2026'

const SITE = 'impulsapatrimonial.com'
const EMAIL = '[contacto@impulsapatrimonial.com](mailto:contacto@impulsapatrimonial.com)'
const PHONE = '[33 3907 9868](tel:+523339079868)'
const PRIVACY = '[Aviso de privacidad](/aviso-de-privacidad)'
const COOKIES = '[Política de cookies](/politica-de-cookies)'

const p = (text: string): LegalBlock => ({ type: 'p', text })
const ul = (...items: string[]): LegalBlock => ({ type: 'ul', items })
const ol = (...items: string[]): LegalBlock => ({ type: 'ol', items })

export const legalDocuments: LegalDocument[] = [
  // ───────────────────────── Aviso de privacidad integral
  {
    path: '/aviso-de-privacidad',
    label: 'Aviso de privacidad',
    chipLabel: 'Aviso de privacidad',
    updatedAt: LEGAL_UPDATED_AT,
    sections: [
      {
        blocks: [
          p(
            'Este aviso se emite conforme a la Ley Federal de Protección de Datos Personales en Posesión de los Particulares, publicada en el Diario Oficial de la Federación el 20 de marzo de 2025.',
          ),
        ],
      },
      {
        title: '1. Responsable de sus datos personales',
        blocks: [
          p(
            `Impulsa Patrimonial, Asesores Legales y Fiscales, S.C. (en adelante, "IMPPAT"), con domicilio en Avenida Michoacán 1196, colonia Primo Tapia Poniente, código postal 58158, Morelia, Michoacán, es responsable del tratamiento de los datos personales que usted nos proporcione a través del sitio ${SITE}, de nuestro formulario de contacto, de WhatsApp y del correo electrónico.`,
          ),
          p(
            `Para cualquier asunto relacionado con sus datos personales puede escribirnos a ${EMAIL} o llamarnos al ${PHONE}.`,
          ),
        ],
      },
      {
        title: '2. Datos personales que recabamos',
        blocks: [
          ul(
            '**Identificación y contacto:** nombre, correo electrónico, teléfono, ciudad y estado.',
            '**Datos profesionales:** empresa, cargo y giro o actividad de su negocio.',
            '**Contenido de su mensaje:** la información que usted decida incluir al escribirnos.',
            `**Datos de navegación:** información sobre su visita al sitio, como páginas consultadas, tipo de dispositivo y navegador, obtenida mediante cookies, en los términos de nuestra ${COOKIES}.`,
          ),
          p(
            'IMPPAT no solicita datos personales sensibles ni datos financieros o patrimoniales a través del sitio, del formulario ni de WhatsApp. Le pedimos no incluirlos en su mensaje. Si llegara a contratar nuestros servicios, el tratamiento de esa información se regirá por el aviso de privacidad y los documentos que firmemos para ese efecto.',
          ),
          p('El sitio no está dirigido a menores de edad.'),
        ],
      },
      {
        title: '3. Finalidades del tratamiento',
        blocks: [
          p('**Finalidades necesarias para atender su solicitud:**'),
          ul(
            'Responder a su mensaje y darle la información que solicite sobre nuestros servicios.',
            'Agendar llamadas, reuniones o diagnósticos.',
            'Elaborar propuestas de servicios profesionales.',
            'Dar seguimiento a la comunicación que inicie con nosotros.',
            'Cumplir con las obligaciones legales que nos correspondan.',
          ),
          p('**Finalidades que requieren su consentimiento:**'),
          ul(
            'Enviarle alertas regulatorias, boletines y contenido informativo sobre prevención de lavado de dinero y temas legales y fiscales.',
            'Invitarle a webinars, cursos y eventos.',
            'Elaborar estadísticas sobre el uso del sitio mediante cookies analíticas.',
          ),
          p(
            `Usted puede negarse a estas finalidades al no marcar la casilla correspondiente del formulario, al rechazar las cookies analíticas en el banner del sitio o en cualquier momento escribiendo a ${EMAIL}. Su negativa no afectará la atención de su solicitud.`,
          ),
        ],
      },
      {
        title: '4. Remisiones y transferencias',
        blocks: [
          p(
            'Para operar el sitio y atender sus mensajes nos apoyamos en proveedores de hospedaje web, correo electrónico, mensajería y analítica, que tratan sus datos únicamente por cuenta de IMPPAT y conforme a nuestras instrucciones.',
          ),
          p(
            'IMPPAT no vende ni comparte sus datos personales con terceros para fines propios de ellos. Solo los transferiremos sin su consentimiento en los casos que la ley lo permite, como el cumplimiento de un requerimiento fundado y motivado de autoridad competente. En ese caso, entregaremos únicamente la información estrictamente requerida.',
          ),
        ],
      },
      {
        title: '5. Confidencialidad y seguridad',
        blocks: [
          p(
            'IMPPAT mantiene medidas de seguridad administrativas, físicas y técnicas para proteger sus datos personales contra daño, pérdida, alteración, destrucción o uso, acceso o tratamiento no autorizado.',
          ),
          p(
            'Todas las personas que intervienen en el tratamiento de sus datos están obligadas a guardar confidencialidad, obligación que subsiste aun después de terminar su relación con nuestra firma. Si ocurriera una vulneración de seguridad que afecte de forma significativa sus derechos, se lo informaremos sin demora.',
          ),
        ],
      },
      {
        title: '6. Conservación de los datos',
        blocks: [
          p(
            'Conservaremos sus datos solo durante el tiempo necesario para cumplir las finalidades de este aviso y las obligaciones legales aplicables. Después serán bloqueados y suprimidos de forma segura.',
          ),
        ],
      },
      {
        title: '7. Cómo limitar el uso o divulgación de sus datos',
        blocks: [
          p(
            `Puede pedirnos en cualquier momento que dejemos de enviarle comunicaciones informativas o invitaciones, ya sea con el enlace para darse de baja incluido en cada correo o escribiendo a ${EMAIL}. También puede configurar o retirar su consentimiento para las cookies analíticas desde el enlace "Configurar cookies" del pie de página.`,
          ),
        ],
      },
      {
        title: '8. Derechos ARCO y revocación del consentimiento',
        blocks: [
          p(
            'Usted tiene derecho a **acceder** a sus datos personales, **rectificarlos** si son inexactos o incompletos, **cancelarlos** cuando considere que no se requieren para alguna de las finalidades señaladas, y **oponerse** a su tratamiento para fines específicos. También puede revocar el consentimiento que nos haya otorgado.',
          ),
          p(`Para ejercer estos derechos, envíe su solicitud a ${EMAIL} con la siguiente información:`),
          ol(
            'Su nombre y el medio por el que desea recibir la respuesta.',
            'Una identificación oficial o, si actúa a través de un representante, el documento que acredite su representación.',
            'La descripción clara de los datos y del derecho que desea ejercer.',
            'En caso de rectificación, las modificaciones que solicita y, en su caso, los documentos que las respalden.',
          ),
          p(
            'Le comunicaremos nuestra respuesta en un plazo máximo de 20 días hábiles contados desde que recibamos su solicitud. Si resulta procedente, la haremos efectiva dentro de los 15 días hábiles siguientes. Estos plazos podrán ampliarse una sola vez por un periodo igual cuando las circunstancias lo justifiquen. El ejercicio de estos derechos es gratuito; solo podrán cobrarse, en su caso, los gastos de envío o reproducción.',
          ),
          p(
            'Si considera que su solicitud no fue atendida conforme a la ley, puede acudir ante la Secretaría Anticorrupción y Buen Gobierno, autoridad encargada de la protección de datos personales en posesión de los particulares.',
          ),
        ],
      },
      {
        title: '9. Cambios a este aviso',
        blocks: [
          p(
            `Cualquier cambio a este aviso de privacidad se publicará en ${SITE}, con la fecha de su última actualización.`,
          ),
        ],
      },
      {
        title: '10. Consentimiento',
        blocks: [
          p(
            'Al enviarnos sus datos a través del formulario, de WhatsApp o del correo electrónico, usted reconoce haber leído este aviso. Las finalidades que requieren su consentimiento solo se aplicarán si usted lo otorga expresamente.',
          ),
        ],
      },
    ],
  },

  // ───────────────────────── Términos y condiciones de uso
  {
    path: '/terminos-de-uso',
    label: 'Términos y condiciones de uso',
    chipLabel: 'Términos de uso',
    updatedAt: LEGAL_UPDATED_AT,
    sections: [
      {
        title: '1. Aceptación',
        blocks: [
          p(
            `El sitio ${SITE} es operado por Impulsa Patrimonial, Asesores Legales y Fiscales, S.C. (IMPPAT). Al navegar en él, usted acepta estos términos y condiciones. Si no está de acuerdo con ellos, le pedimos no utilizar el sitio.`,
          ),
        ],
      },
      {
        title: '2. Finalidad del sitio',
        blocks: [
          p(
            'El sitio tiene fines informativos. Su objetivo es dar a conocer a IMPPAT, sus servicios y contenido general sobre prevención de lavado de dinero y temas legales y fiscales.',
          ),
        ],
      },
      {
        title: '3. Sin relación profesional ni asesoría',
        blocks: [
          p(
            'El contenido del sitio no constituye asesoría legal, fiscal ni contable, y no sustituye el análisis de un caso concreto por un especialista.',
          ),
          p(
            'Navegar en el sitio, enviar el formulario de contacto o escribirnos por WhatsApp o correo electrónico no crea una relación profesional con IMPPAT. Esta relación solo existe cuando ambas partes la formalizan por escrito.',
          ),
        ],
      },
      {
        title: '4. Información que nos envíe',
        blocks: [
          p(
            'IMPPAT trata con confidencialidad toda la información que recibe desde el primer contacto. Aun así, le recomendamos no enviar documentos ni detalles de un asunto a través del formulario o de WhatsApp hasta que hayamos acordado una reunión, y no incluir datos personales sensibles ni datos financieros o patrimoniales.',
          ),
          p(`El tratamiento de sus datos personales se rige por nuestro ${PRIVACY}.`),
        ],
      },
      {
        title: '5. Uso permitido',
        blocks: [
          p('Usted se compromete a usar el sitio de forma lícita. No está permitido:'),
          ul(
            'Usar el sitio para fines ilícitos o que afecten derechos de terceros.',
            'Enviar información falsa o suplantar la identidad de otra persona.',
            'Intentar acceder sin autorización a los sistemas del sitio, alterar su funcionamiento o introducir programas maliciosos.',
            'Extraer de forma masiva o automatizada los contenidos del sitio.',
          ),
        ],
      },
      {
        title: '6. Propiedad intelectual',
        blocks: [
          p(
            'Los textos, artículos, guías, diseños, imágenes, logotipos y la marca IMPPAT son propiedad de IMPPAT o se usan con autorización de sus titulares, y están protegidos por la legislación mexicana en materia de derechos de autor y propiedad industrial.',
          ),
          p(
            'Puede compartir el contenido del sitio para fines personales o informativos, siempre que cite a IMPPAT como fuente e incluya un enlace al sitio. No está permitido reproducirlo, modificarlo ni utilizarlo con fines comerciales sin autorización previa y por escrito.',
          ),
        ],
      },
      {
        title: '7. Enlaces a otros sitios',
        blocks: [
          p(
            'El sitio puede incluir enlaces a páginas de autoridades, organismos o terceros. IMPPAT no controla esos sitios ni es responsable de su contenido, disponibilidad o políticas de privacidad.',
          ),
        ],
      },
      {
        title: '8. Disponibilidad y responsabilidad',
        blocks: [
          p(
            'IMPPAT procura que el sitio funcione de forma continua y que su información sea precisa y esté actualizada, pero no garantiza que esté libre de errores o interrupciones. IMPPAT no será responsable por decisiones tomadas con base únicamente en el contenido del sitio ni por daños derivados de su uso o de la imposibilidad de usarlo.',
          ),
        ],
      },
      {
        title: '9. Cambios a estos términos',
        blocks: [
          p(
            'IMPPAT puede modificar estos términos en cualquier momento. La versión vigente será la publicada en el sitio, con la fecha de su última actualización.',
          ),
        ],
      },
      {
        title: '10. Legislación aplicable y jurisdicción',
        blocks: [
          p(
            'Estos términos se rigen por las leyes de los Estados Unidos Mexicanos. Para su interpretación y cumplimiento, las partes se someten a los tribunales competentes de Morelia, Michoacán, y renuncian a cualquier otro fuero que pudiera corresponderles por razón de su domicilio presente o futuro.',
          ),
        ],
      },
      {
        title: '11. Contacto',
        blocks: [
          p(`Para cualquier duda sobre estos términos puede escribirnos a ${EMAIL} o llamarnos al ${PHONE}.`),
        ],
      },
    ],
  },

  // ───────────────────────── Política de cookies
  {
    path: '/politica-de-cookies',
    label: 'Política de cookies',
    chipLabel: 'Política de cookies',
    updatedAt: LEGAL_UPDATED_AT,
    configureCookies: true,
    sections: [
      {
        title: '1. Qué son las cookies',
        blocks: [
          p(
            'Las cookies son pequeños archivos que se guardan en su navegador cuando visita un sitio web. Permiten que el sitio funcione correctamente y que conozcamos, de forma estadística, cómo se utiliza.',
          ),
        ],
      },
      {
        title: '2. Cookies que utiliza este sitio',
        blocks: [
          ul(
            '**Cookies necesarias:** permiten el funcionamiento básico del sitio y guardan sus preferencias sobre cookies. No pueden desactivarse desde el banner.',
            '**Cookies analíticas:** nos ayudan a saber qué páginas se visitan, cuánto tiempo y desde qué tipo de dispositivo, para mejorar el sitio. Solo se activan si usted las acepta.',
          ),
          p('IMPPAT no utiliza cookies para mostrarle publicidad.'),
          {
            type: 'table',
            caption: 'Cookies y tecnologías similares que utiliza el sitio',
            head: ['Cookie', 'Proveedor', 'Tipo', 'Finalidad', 'Duración'],
            rows: [
              [
                'imppat-consent (almacenamiento local del navegador)',
                'Impulsa Patrimonial',
                'Necesaria',
                'Guardar sus preferencias sobre cookies',
                'Hasta que usted la elimine o cambie su elección',
              ],
              ['_ga', 'Google Analytics', 'Analítica', 'Distinguir visitantes de forma estadística', '2 años'],
              ['_ga_*', 'Google Analytics', 'Analítica', 'Mantener el estado de la sesión', '2 años'],
            ],
          },
        ],
      },
      {
        title: '3. Cómo administrar sus preferencias',
        blocks: [
          p(
            'Puede aceptar o rechazar las cookies analíticas en el banner que aparece en su primera visita, y cambiar su decisión en cualquier momento desde el enlace "Configurar cookies" del pie de página o con el botón al final de esta página. También puede eliminar o bloquear las cookies desde la configuración de su navegador; en ese caso, algunas funciones del sitio podrían no operar correctamente.',
          ),
        ],
      },
      {
        title: '4. Datos personales',
        blocks: [p(`La información obtenida mediante cookies se trata conforme a nuestro ${PRIVACY}.`)],
      },
      {
        title: '5. Cambios a esta política',
        blocks: [p('Cualquier cambio a esta política se publicará en el sitio, con la fecha de su última actualización.')],
      },
    ],
  },

  // ───────────────────────── Descargo de responsabilidad
  {
    path: '/descargo-de-responsabilidad',
    label: 'Descargo de responsabilidad',
    chipLabel: 'Descargo',
    updatedAt: LEGAL_UPDATED_AT,
    sections: [
      {
        blocks: [
          p(
            'El contenido de este sitio, incluidos los artículos, guías, publicaciones y materiales descargables, tiene fines exclusivamente informativos. No constituye asesoría legal, fiscal ni contable, ni sustituye el análisis de un caso concreto por un especialista.',
          ),
          p(
            'La normatividad en materia de prevención de lavado de dinero, fiscal y corporativa cambia con frecuencia. Cada contenido refleja las disposiciones vigentes a la fecha de su publicación, por lo que puede no reflejar reformas, criterios o disposiciones posteriores.',
          ),
          p(
            'Los casos y ejemplos que se presentan son ilustrativos o hipotéticos y no se refieren a clientes de IMPPAT. Los resultados obtenidos en asuntos anteriores no garantizan resultados en asuntos futuros.',
          ),
          p(
            'Las opiniones firmadas reflejan el criterio profesional de sus autores a la fecha de su publicación. La mención de autoridades, organismos, cámaras o instituciones no implica que respalden a IMPPAT o sus servicios.',
          ),
          p(
            'IMPPAT no se hace responsable por decisiones tomadas con base únicamente en el contenido de este sitio. Antes de actuar, le recomendamos consultar a un especialista que analice su situación particular.',
          ),
        ],
      },
    ],
  },
]

/** Versión corta del descargo para el final de cada artículo del blog. */
export const blogDisclaimer =
  'Este artículo tiene fines informativos y refleja la normatividad vigente a la fecha de su publicación. No constituye asesoría legal ni fiscal. Si desea analizar su caso, escríbanos.'

export const legalCopy = {
  docsLabel: 'Documentos',
  updatedPrefix: 'Última actualización:',
  clarificationsLabel: 'Aclaraciones',
  clarifications: [
    'Enviar el formulario de contacto o escribirnos no crea una relación profesional con IMPPAT.',
    'El contenido publicado en este sitio es informativo y no sustituye una asesoría particular.',
  ],
  configureCookiesButton: 'Configurar cookies',
  docsNavAria: 'Documentos legales',
} as const

export function getLegalDocument(pathname: string): LegalDocument | undefined {
  return legalDocuments.find((doc) => doc.path === pathname)
}
