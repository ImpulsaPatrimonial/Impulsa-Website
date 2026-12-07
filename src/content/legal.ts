export type LegalSection = {
  title: string
  paragraphs: string[]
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

/** Textos legales pendientes del despacho — marcadores `[pendiente]`. */
export const legalDocuments: LegalDocument[] = [
  {
    path: '/aviso-de-privacidad',
    label: 'Aviso de privacidad',
    chipLabel: 'Aviso de privacidad',
    updatedAt: '[Fecha]',
    sections: [
      {
        title: '1. [Sección]',
        paragraphs: [
          '[pendiente] Identidad y domicilio del responsable del tratamiento de datos personales.',
          '[pendiente] Datos personales que se recaban a través de este sitio y del formulario de contacto.',
        ],
      },
      {
        title: '2. [Sección]',
        paragraphs: [
          '[pendiente] Finalidades del tratamiento y bases legales aplicables.',
          '[pendiente] Transferencias de datos, en su caso, y medidas de seguridad.',
        ],
      },
      {
        title: '3. [Sección]',
        paragraphs: [
          '[pendiente] Derechos ARCO y medios para ejercerlos.',
          '[pendiente] Cambios a este aviso y vigencia.',
        ],
      },
    ],
  },
  {
    path: '/terminos-de-uso',
    label: 'Términos de uso',
    chipLabel: 'Términos de uso',
    updatedAt: '[Fecha]',
    sections: [
      {
        title: '1. [Sección]',
        paragraphs: [
          '[pendiente] Aceptación de los términos al acceder o utilizar este sitio.',
          '[pendiente] Uso permitido de los contenidos y restricciones.',
        ],
      },
      {
        title: '2. [Sección]',
        paragraphs: [
          '[pendiente] Propiedad intelectual de textos, marcas e imágenes.',
          '[pendiente] Limitación de responsabilidad por el uso de la información publicada.',
        ],
      },
      {
        title: '3. [Sección]',
        paragraphs: [
          '[pendiente] Enlaces a terceros y disponibilidad del sitio.',
          '[pendiente] Ley aplicable y jurisdicción.',
        ],
      },
    ],
  },
  {
    path: '/politica-de-cookies',
    label: 'Política de cookies',
    chipLabel: 'Política de cookies',
    updatedAt: '[Fecha]',
    configureCookies: true,
    sections: [
      {
        title: '1. [Sección]',
        paragraphs: [
          '[pendiente] Qué son las cookies y tecnologías similares usadas en este sitio.',
          '[pendiente] Cookies propias necesarias para el funcionamiento básico.',
        ],
      },
      {
        title: '2. [Sección]',
        paragraphs: [
          '[pendiente] Cookies de analítica (Google Analytics) y finalidad de medición.',
          '[pendiente] Cómo gestionar o retirar su consentimiento en cualquier momento.',
        ],
      },
      {
        title: '3. [Sección]',
        paragraphs: [
          '[pendiente] Conservación de la preferencia de consentimiento y actualización de esta política.',
        ],
      },
    ],
  },
  {
    path: '/descargo-de-responsabilidad',
    label: 'Descargo de responsabilidad jurídica',
    chipLabel: 'Descargo',
    updatedAt: '[Fecha]',
    sections: [
      {
        title: '1. [Sección]',
        paragraphs: [
          '[pendiente] El contenido de este sitio es de carácter informativo y general.',
          '[pendiente] No constituye asesoría legal, fiscal ni contable particular.',
        ],
      },
      {
        title: '2. [Sección]',
        paragraphs: [
          '[pendiente] Impulsa Patrimonial no asume responsabilidad por decisiones tomadas con base exclusiva en este contenido.',
          '[pendiente] Recomendamos obtener una asesoría adaptada a su caso concreto.',
        ],
      },
      {
        title: '3. [Sección]',
        paragraphs: [
          '[pendiente] Vigencia del descargo y contacto para consultas.',
        ],
      },
    ],
  },
]

export const legalCopy = {
  docsLabel: 'Documentos',
  updatedPrefix: 'Última actualización:',
  clarificationsLabel: 'Aclaraciones',
  clarifications: [
    'El envío del formulario de contacto no crea una relación abogado-cliente.',
    'El contenido publicado en este sitio es informativo y no sustituye una asesoría particular.',
  ],
  configureCookiesButton: 'Configurar cookies',
  docsNavAria: 'Documentos legales',
} as const

export function getLegalDocument(pathname: string): LegalDocument | undefined {
  return legalDocuments.find((doc) => doc.path === pathname)
}
