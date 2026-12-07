export const defaultObligations = [
  'Identificar a sus clientes y usuarios e integrar sus expedientes.',
  'Conocer e identificar al beneficiario controlador.',
  'Presentar avisos en los plazos y formatos oficiales.',
  'Conservar la información y documentación soporte.',
  'Contar con manual de cumplimiento y enfoque basado en riesgos.',
  'Capacitar al personal y someterse a auditoría.',
] as const

export const activitiesListing = {
  introEyebrow: 'Prevención de Lavado de Dinero',
  intro:
    'La ley establece obligaciones de identificación de clientes, presentación de avisos y conservación de información para cada actividad. Consulte qué le aplica: umbrales, plazos y sanciones.',
  cta: {
    title: '¿No encuentra su actividad?',
    text: 'Cuéntenos a qué se dedica su empresa y le confirmamos si es una actividad vulnerable y qué obligaciones le aplican.',
  },
  seoDescription:
    'Consulte las obligaciones de identificación, avisos, umbrales, plazos y sanciones de cada actividad vulnerable en México.',
  empty: 'Aún no hay actividades publicadas.',
  loadError: 'No pudimos cargar las actividades en este momento.',
  loadErrorLink: 'Escríbanos',
} as const

export const activityDetailUi = {
  tocLabel: 'En esta página',
  evaluateLabel: 'Evaluar mi caso',
  whatsappLabel: 'WhatsApp',
  thresholdsNote:
    'Montos expresados en Unidades de Medida y Actualización (UMA) vigentes.',
  sanctionsNoteBefore: 'Si detecta omisiones, la ',
  sanctionsNoteLink: 'autorregularización espontánea',
  sanctionsNoteAfter:
    ' permite corregirlas antes de una visita de verificación.',
  sanctionsLinkHref: '/servicios/prevencion-de-lavado-de-dinero',
  contactTitle: '¿Realiza esta actividad?',
  contactText:
    'Le ayudamos a identificar y cumplir sus obligaciones. Atendemos en todo México.',
  contactFormLabel: 'Ir al formulario',
  otherEyebrow: 'Actividades vulnerables',
  otherTitle: 'Otras actividades vulnerables',
  cta: {
    title: '¿Realiza alguna actividad vulnerable?',
    text: 'Le ayudamos a identificar sus obligaciones, presentar sus avisos y prepararse para una visita de verificación. Atendemos en todo México en línea y con reuniones presenciales bajo cita.',
  },
  sectionTitles: {
    descripcion: 'Descripción de la actividad',
    obligaciones: 'Obligaciones aplicables',
    umbrales: 'Umbrales',
    plazos: 'Plazos',
    sanciones: 'Sanciones',
    preguntas: 'Preguntas frecuentes',
    contacto: 'Contacto',
  },
} as const
