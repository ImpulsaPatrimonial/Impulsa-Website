import whoPld from '@/assets/video/a-quien-pld.mp4'
import whoPldPoster from '@/assets/video/a-quien-pld-poster.jpg'
import whoPt from '@/assets/video/a-quien-precios-transferencia.mp4'
import whoPtPoster from '@/assets/video/a-quien-precios-transferencia-poster.jpg'
import whoLegal from '@/assets/video/a-quien-legal-corporativo.mp4'
import whoLegalPoster from '@/assets/video/a-quien-legal-corporativo-poster.jpg'

export type ServicePhase = {
  label: string
  range: string
  weight: number
}

export type ServiceOffering = {
  number: string
  title: string
  text: string
  note?: string
}

export type ServiceCalendarStage = {
  stage: string
  rows: Array<{ date: string; text: string }>
}

export type Service = {
  slug: string
  name: string
  shortName: string
  badge: string
  listingLabel: string
  /** Clave de imagen en assets (sin extensión). */
  heroImage: string
  heroPosition: string
  heroAlt: string
  cardImage: string
  cardPosition: string
  cardAlt: string
  /** Resumen corto para tarjetas (Inicio / Quiénes somos). */
  summary: string
  /** Texto corto del menú desplegable de Servicios (docs/16). */
  menuDescription: string
  /** Descripción del bloque en /servicios. */
  listingDescription: string
  valueProposition: string
  phases: ServicePhase[]
  highlights: [string, string, string, string]
  /** En /servicios: foto a la derecha (false) o izquierda (true). */
  photoFirst: boolean
  regulatoryContext: {
    title: string
    paragraphs: string[]
    quote?: string
  }
  appliesTo: {
    eyebrow: string
    title: string
    items: Array<{ title: string; text: string }>
  }
  /** Video de «¿A quién aplica?» (docs/17 §1). */
  whoVideo: {
    src: string
    poster: string
    /** min-height de escritorio para reservar alto (CLS). */
    minHeight: number
  }
  /** H2 de la sección de servicios especializados. */
  servicesTitle: string
  services: ServiceOffering[]
  calendar?: ServiceCalendarStage[]
  activitiesBridge?: {
    title: string
    text: string
    links: Array<{ name: string; slug: string }>
  }
  legalFramework: string
  ctaTitle: string
  ctaText: string
  ctaButton: string
  blogCategorySlug: string
  seoDescription: string
}

export const servicesListing = {
  introEyebrow: 'Nuestra práctica',
  intro:
    'Integramos el conocimiento contable y jurídico para identificar sus obligaciones, documentar su cumplimiento y defenderlo ante la autoridad. Cada proyecto parte del modelo de negocio y de las operaciones que su empresa efectivamente realiza.',
  knowService: 'Conocer el servicio',
  cta: {
    title: '¿No sabe qué servicio necesita?',
    text: 'Cuéntenos su actividad o giro y le orientamos sobre las obligaciones que le aplican. Atendemos en todo México en línea y con reuniones presenciales bajo cita.',
  },
  seoDescription:
    'Asesoría en Prevención de Lavado de Dinero, Precios de Transferencia, Legal Corporativo y soluciones fiscales, contables y de auditoría.',
} as const

export const complementarySection = {
  id: 'complementarios',
  eyebrow: 'Soluciones complementarias',
  title: 'Una atención integral para su empresa',
  text: 'Servicios que completan nuestras tres prácticas principales y que coordinamos con el mismo equipo.',
  items: [
    {
      title: 'Soluciones fiscales',
      text: 'Cumplimiento de obligaciones nacionales e internacionales, tratados para evitar la doble tributación y más.',
      image: 'complementarios-fiscales' as const,
      imagePosition: '40% center',
      imageAlt: 'Formato de declaración anual del SAT con pluma',
      icon: null,
    },
    {
      title: 'Litigio fiscal y defensa',
      text: 'Medios de defensa ante SAT, IMSS, INFONAVIT y acuerdos conclusivos ante PRODECON.',
      image: null,
      icon: 'Scale' as const,
    },
    {
      title: 'Soluciones contables',
      text: 'Contabilidad, nómina, declaraciones y regularización de la situación fiscal.',
      image: null,
      icon: 'Calculator' as const,
    },
    {
      title: 'Sector financiero',
      text: 'Cumplimiento regulatorio, control interno, administración de riesgos y trámites ante CNBV y CONDUSEF.',
      image: null,
      icon: 'Landmark' as const,
    },
    {
      title: 'Auditoría',
      text: 'Auditoría financiera, fiscal y de PLD, y due diligence en la compra o venta de negocios.',
      image: 'complementarios-auditoria' as const,
      imagePosition: 'center 45%',
      imageAlt: 'Profesionistas revisando reportes y gráficas financieras',
      icon: null,
    },
  ],
} as const

/** Resumen para la card navy de Inicio. */
export const complementarySummary = {
  label: complementarySection.eyebrow,
  title: complementarySection.title,
  items:
    'Soluciones fiscales · Litigio fiscal y defensa · Soluciones contables · Auditoría',
  linkLabel: 'Ver servicios complementarios',
  href: '/servicios#complementarios',
} as const

export const services: Service[] = [
  {
    slug: 'prevencion-de-lavado-de-dinero',
    name: 'Prevención de Lavado de Dinero',
    shortName: 'PLD',
    badge: '01',
    listingLabel: '01',
    heroImage: 'servicio-pld',
    heroPosition: 'center 42%',
    heroAlt: 'Abogado trabajando junto a una estatuilla de la justicia',
    cardImage: 'servicio-pld',
    cardPosition: '85% center',
    cardAlt: 'Abogado trabajando junto a una estatuilla de la justicia',
    summary:
      'Diagnóstico, implementación y defensa para personas físicas y morales que realizan actividades vulnerables, conforme a la reforma 2025 y las Reglas de Carácter General 2026.',
    menuDescription: 'Actividades vulnerables y sector financiero',
    listingDescription:
      'Asesoría especializada para personas físicas y morales que realizan actividades vulnerables en México, conforme a la reforma a la LFPIORPI de 2025 y las Reglas de Carácter General de 2026.',
    valueProposition:
      'Asesoría especializada para personas físicas y morales que realizan actividades vulnerables en México.',
    phases: [
      { label: 'Diagnóstico', range: '01 · 11', weight: 2 },
      { label: 'Implementación', range: '02–07', weight: 5 },
      { label: 'Formación', range: '08', weight: 1.4 },
      { label: 'Evaluación y defensa', range: '09–10', weight: 2 },
    ],
    highlights: [
      'Diagnóstico regulatorio y determinación de obligaciones',
      'Manual de políticas, avisos, informes y monitoreo de operaciones',
      'Capacitación especializada para el personal responsable',
      'Auditoría, visitas de verificación y autorregularización espontánea',
    ],
    photoFirst: false,
    regulatoryContext: {
      title: 'Una respuesta al entorno regulatorio',
      paragraphs: [
        'Las actividades vulnerables pueden ser utilizadas para introducir recursos de procedencia ilícita en operaciones aparentemente legítimas. Por esa razón, la legislación mexicana establece obligaciones de identificación, conocimiento de clientes, conservación de información y presentación de avisos, entre otras medidas destinadas a detectar y prevenir riesgos.',
        'El marco jurídico evolucionó con la reforma de 2025 a la Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita y con las Reglas de Carácter General de 2026, que profundizan la evaluación de riesgos, el conocimiento de clientes y beneficiarios controladores, los controles internos, la capacitación y la revisión del cumplimiento.',
      ],
      quote:
        'El objetivo es que cada sujeto obligado conozca qué debe cumplir, cómo acreditarlo y qué medidas conviene adoptar para reducir contingencias administrativas y fortalecer la trazabilidad de sus operaciones.',
    },
    appliesTo: {
      eyebrow: 'A quién acompañamos',
      title: '¿A quién aplica?',
      items: [
        {
          title: 'Personas físicas y morales con actividades vulnerables',
          text: 'Quienes realizan alguna de las actividades del artículo 17 de la Ley y superan los umbrales aplicables.',
        },
        {
          title: 'Agencias aduanales, fideicomisos y otras figuras jurídicas',
          text: 'Que deberán darse de baja y de alta con el nuevo formato oficial a partir de febrero de 2027.',
        },
        {
          title: 'Entidades del sector financiero',
          text: 'Auditoría e informe anual, programa de capacitación, manuales y sistemas tecnológicos.',
        },
        {
          title: 'Consejos de administración y alta dirección.',
          text: 'Para quienes necesitan conocer los riesgos de lavado de dinero de su organización, definir quién se encarga de atenderlos y supervisar que se cumplan las medidas acordadas.',
        },
      ],
    },
    whoVideo: {
      src: whoPld,
      poster: whoPldPoster,
      minHeight: 436,
    },
    servicesTitle: 'Del diagnóstico a la defensa',
    services: [
      {
        number: '01',
        title: 'Diagnóstico regulatorio y determinación de obligaciones',
        text: 'Analizamos sus operaciones y su modelo de negocio para determinar si se actualiza alguna actividad vulnerable del artículo 17, así como los umbrales y obligaciones aplicables.',
      },
      {
        number: '02',
        title: 'Alta, actualización y regularización ante la autoridad',
        text: 'Asesoramos en el alta y registro, la actualización de datos y la regularización de obligaciones ante las autoridades competentes.',
      },
      {
        number: '03',
        title: 'Identificación y conocimiento de clientes y usuarios',
        text: 'Diseñamos políticas, formatos y expedientes de identificación, incluida la información del beneficiario controlador.',
      },
      {
        number: '04',
        title: 'Enfoque basado en riesgos',
        text: 'Metodologías para identificar, evaluar, clasificar y mitigar riesgos de clientes, productos, operaciones y canales.',
      },
      {
        number: '05',
        title: 'Manual de políticas internas y procedimientos',
        text: 'Elaboramos o actualizamos manuales adaptados a su actividad, su estructura y las disposiciones vigentes.',
      },
      {
        number: '06',
        title: 'Avisos, informes y monitoreo de operaciones',
        text: 'Identificamos operaciones sujetas a aviso, controlamos plazos y diseñamos procesos para prevenir omisiones y presentaciones extemporáneas.',
      },
      {
        number: '07',
        title: 'Medidas internas de control y mecanismos automatizados',
        text: 'Definimos controles y flujos de autorización, y asesoramos los requerimientos funcionales de los mecanismos automatizados.',
      },
      {
        number: '08',
        title: 'Capacitación especializada',
        text: 'Sesiones para responsables de cumplimiento, directivos y personal operativo, conforme a las necesidades de cada organización.',
      },
      {
        number: '09',
        title: 'Auditoría y evaluación de cumplimiento',
        text: 'Revisiones independientes del grado de cumplimiento y de la eficacia de los controles, con hallazgos y recomendaciones.',
      },
      {
        number: '10',
        title: 'Visitas de verificación y defensa administrativa',
        text: 'Preparación y atención de visitas y requerimientos, y defensa frente a resoluciones y sanciones.',
      },
      {
        number: '11',
        title: 'Autorregularización espontánea',
        text: 'Regularizamos obligaciones omitidas antes del inicio de las facultades de verificación, para acceder a la abstención de sanción.',
        note: 'Art. 55 de la Ley · Art. 55 Bis del Reglamento',
      },
    ],
    calendar: [
      {
        stage: 'Etapa I · Estructural',
        rows: [
          {
            date: '30 nov 2026',
            text: 'Entrada en vigor general de las Reglas: personas políticamente expuestas, contenido mínimo del manual, mecanismos de prevención, auditoría y activos virtuales.',
          },
        ],
      },
      {
        stage: 'Etapa II · Operativa',
        rows: [
          {
            date: 'Ene–dic 2027',
            text: 'Primer periodo anual de capacitación.',
          },
          {
            date: '1 feb 2027',
            text: 'Nuevo formato oficial de alta y registro; baja y nueva alta para agencias aduanales y figuras como el fideicomiso.',
          },
          {
            date: '1 mar 2027',
            text: 'Evaluación con enfoque basado en riesgo, clasificación de clientes y beneficiario controlador en operaciones nuevas.',
          },
        ],
      },
      {
        stage: 'Etapa III · Tecnológica y de verificación',
        rows: [
          {
            date: '30 may 2027',
            text: 'Activos virtuales: actualización de la información del artículo 10 Bis.',
          },
          {
            date: '1 jun 2027',
            text: 'Mecanismos automatizados y nuevos formatos electrónicos de avisos e informes.',
          },
          {
            date: '30 jul 2027',
            text: 'Sistema de notificaciones electrónicas.',
          },
          {
            date: '30 ago 2027',
            text: 'Consulta de Personas Políticamente Expuestas en “Consulta PEP 2.0”.',
          },
          {
            date: 'Ene–dic 2028',
            text: 'Primer periodo de revisión de auditoría.',
          },
          {
            date: '30 mar 2029',
            text: 'Entrega del primer dictamen de auditoría.',
          },
        ],
      },
    ],
    activitiesBridge: {
      title: 'Consulte su actividad vulnerable',
      text: 'Obligaciones, umbrales, plazos y sanciones explicados por actividad.',
      links: [
        { name: 'Compraventa de inmuebles', slug: 'compraventa-de-inmuebles' },
        {
          name: 'Comercialización de vehículos',
          slug: 'comercializacion-de-vehiculos',
        },
        { name: 'Activos virtuales', slug: 'activos-virtuales' },
      ],
    },
    legalFramework:
      'Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita, artículos 17 y 18, con reforma publicada en el Diario Oficial de la Federación el 16 de julio de 2025; Reglamento de dicha Ley, modificado el 27 de marzo de 2026; Reglas de Carácter General modificadas mediante Acuerdo 115/2026, publicado el 7 de agosto de 2026; y resoluciones que modifican los formatos oficiales de alta y registro y de avisos e informes, publicadas el 24 de septiembre de 2026. Las obligaciones particulares se determinan para cada actividad y operación.',
    ctaTitle: 'Conversemos sobre las obligaciones de su actividad',
    ctaText:
      'Le ayudamos a identificar qué debe cumplir, cómo acreditarlo y en qué plazos. Atendemos en todo México en línea y con reuniones presenciales bajo cita.',
    ctaButton: 'Solicitar asesoría en PLD',
    blogCategorySlug: 'prevencion-de-lavado-de-dinero',
    seoDescription:
      'Asesoría en Prevención de Lavado de Dinero para actividades vulnerables: diagnóstico, implementación, capacitación, auditoría y defensa.',
  },
  // PENDIENTE VALIDAR: textos propuestos (portafolios 2026). Sin calendario ni puente a actividades.
  {
    slug: 'precios-de-transferencia',
    name: 'Precios de Transferencia',
    shortName: 'PT',
    badge: '02',
    listingLabel: '02',
    heroImage: 'servicio-precios-transferencia',
    heroPosition: 'center 60%',
    heroAlt: 'Reportes financieros, libreta y calculadora sobre un escritorio',
    cardImage: 'servicio-precios-transferencia',
    cardPosition: 'center 60%',
    cardAlt: 'Reportes financieros, libreta y calculadora sobre un escritorio',
    summary:
      'Identificación, documentación y defensa de operaciones con partes relacionadas en México y el extranjero, conforme a la Ley del ISR y las Directrices de la OCDE.',
    menuDescription: 'Operaciones con partes relacionadas',
    listingDescription:
      'Asesoría especializada para empresas que celebran operaciones con partes relacionadas en México y en el extranjero, conforme a la Ley del ISR y las Directrices de la OCDE.',
    // PENDIENTE VALIDAR: textos propuestos.
    valueProposition:
      'Asesoría especializada para empresas con operaciones con partes relacionadas en México y el extranjero.',
    phases: [
      { label: 'Diagnóstico', range: '01–02', weight: 2 },
      { label: 'Documentación', range: '03–06', weight: 4 },
      { label: 'Planeación', range: '07–08', weight: 2 },
      { label: 'Revisión y defensa', range: '09–11', weight: 3 },
    ],
    highlights: [
      'Estudio de precios de transferencia y análisis funcional',
      'Declaraciones informativas maestra, local y país por país',
      'Anexos del dictamen fiscal y de la ISSIF',
      'Resoluciones anticipadas (APA) y acuerdos conclusivos',
    ],
    photoFirst: true,
    // PENDIENTE VALIDAR: textos propuestos.
    regulatoryContext: {
      title: 'Operaciones con partes relacionadas a valor de mercado',
      paragraphs: [
        'Las operaciones entre empresas de un mismo grupo —venta de bienes, prestación de servicios, préstamos, regalías o uso de intangibles— deben pactarse con los precios y montos que habrían utilizado partes independientes en operaciones comparables. Es el principio de plena competencia que establece la Ley del Impuesto sobre la Renta.',
        'La LISR, el Código Fiscal de la Federación y las Directrices de la OCDE definen las obligaciones de documentación, las declaraciones informativas y los métodos aplicables. La autoridad revisa estas operaciones con detalle en auditorías, dictámenes y en la información de los grupos multinacionales.',
      ],
      quote:
        'El objetivo es que su empresa documente sus operaciones con partes relacionadas con soporte técnico suficiente, cumpla en tiempo sus declaraciones y reduzca el riesgo de ajustes y contingencias.',
    },
    // PENDIENTE VALIDAR: textos propuestos.
    appliesTo: {
      eyebrow: 'A quién acompañamos',
      title: '¿A quién aplica?',
      items: [
        {
          title: 'Empresas con partes relacionadas en el extranjero',
          text: 'Que deben determinar sus ingresos y deducciones considerando los precios que habrían pactado partes independientes.',
        },
        {
          title: 'Empresas con operaciones entre partes relacionadas en México',
          text: 'Que deben documentar y soportar el valor de mercado de esas operaciones.',
        },
        {
          title: 'Grupos empresariales multinacionales',
          text: 'Que, según su caso, deben presentar las declaraciones informativas maestra, local y país por país.',
        },
        {
          title: 'Contribuyentes que dictaminan o presentan la ISSIF',
          text: 'Que reportan sus operaciones con partes relacionadas en los anexos correspondientes.',
        },
      ],
    },
    whoVideo: {
      src: whoPt,
      poster: whoPtPoster,
      minHeight: 464,
    },
    servicesTitle: 'Del diagnóstico a la defensa',
    // PENDIENTE VALIDAR: textos propuestos.
    services: [
      {
        number: '01',
        title: 'Identificación de partes relacionadas',
        text: 'Determinamos qué personas y empresas califican como partes relacionadas y qué operaciones realiza su empresa con ellas.',
      },
      {
        number: '02',
        title: 'Análisis funcional y de riesgos',
        text: 'Documentamos las funciones, los activos y los riesgos de cada parte para caracterizar correctamente cada operación.',
      },
      {
        number: '03',
        title: 'Estudio de precios de transferencia',
        text: 'Elaboramos el estudio que soporta que sus operaciones se pactaron como entre partes independientes, con el método y los comparables aplicables.',
      },
      {
        number: '04',
        title: 'Declaración informativa de operaciones con partes relacionadas',
        text: 'Preparamos y presentamos la declaración informativa de las operaciones celebradas con partes relacionadas.',
      },
      {
        number: '05',
        title: 'Declaraciones maestra, local y país por país',
        text: 'Determinamos si su grupo está obligado y preparamos la información que se presenta a la autoridad.',
      },
      {
        number: '06',
        title: 'Anexos del dictamen fiscal e ISSIF',
        text: 'Integramos la información de operaciones con partes relacionadas en los anexos del dictamen fiscal y de la ISSIF.',
      },
      {
        number: '07',
        title: 'Reestructuraciones corporativas',
        text: 'Analizamos los efectos en precios de transferencia de los cambios en funciones, activos o riesgos dentro del grupo.',
      },
      {
        number: '08',
        title: 'Ajustes de precios de transferencia',
        text: 'Evaluamos y documentamos los ajustes necesarios para que los resultados queden dentro del rango de mercado.',
      },
      {
        number: '09',
        title: 'Atención de requerimientos y revisiones',
        text: 'Preparamos la información y acompañamos a su empresa en requerimientos, revisiones y auditorías de la autoridad.',
      },
      {
        number: '10',
        title: 'Medios de defensa y acuerdos conclusivos',
        text: 'Diseñamos la estrategia de defensa, incluidos los acuerdos conclusivos ante la PRODECON.',
      },
      {
        number: '11',
        title: 'Resoluciones anticipadas (APA)',
        text: 'Gestionamos la solicitud de resolución sobre la metodología para determinar los precios de operaciones futuras con partes relacionadas.',
        note: 'Art. 34-A del CFF',
      },
    ],
    // PENDIENTE VALIDAR: textos propuestos.
    legalFramework:
      'Ley del Impuesto sobre la Renta, artículos 76, 76-A, 179 y 180; Código Fiscal de la Federación, incluido el artículo 34-A sobre resoluciones anticipadas; y Directrices de la OCDE en materia de precios de transferencia, en la medida en que sean congruentes con la legislación mexicana. Las obligaciones particulares se determinan para cada contribuyente y operación.',
    ctaTitle: 'Conversemos sobre sus operaciones con partes relacionadas',
    ctaText:
      'Le ayudamos a documentar sus operaciones, cumplir sus declaraciones y prepararse ante una revisión. Atendemos en todo México en línea y con reuniones presenciales bajo cita.',
    ctaButton: 'Solicitar asesoría en PT',
    blogCategorySlug: 'precios-de-transferencia',
    seoDescription:
      'Asesoría en Precios de Transferencia: documentación, declaraciones y defensa de operaciones con partes relacionadas.',
  },
  // PENDIENTE VALIDAR: textos propuestos (portafolios 2026). Sin concurso mercantil (docs/17 §4). Sin calendario ni puente a actividades.
  {
    slug: 'legal-corporativo',
    name: 'Legal Corporativo',
    shortName: 'Legal Corporativo',
    badge: '03',
    listingLabel: '03',
    heroImage: 'servicio-legal-corporativo',
    heroPosition: 'center 55%',
    heroAlt: 'Sala de consejo con vista a la ciudad',
    cardImage: 'servicio-legal-corporativo',
    cardPosition: '58% center',
    cardAlt: 'Sala de consejo con vista a la ciudad',
    summary: 'Constitución, operación y reorganización de su empresa en México.',
    menuDescription:
      'Constitución, operación y reorganización de empresas',
    listingDescription:
      'Soluciones jurídicas para la constitución, operación y reorganización de su empresa en México, en coordinación con sus áreas fiscal y contable.',
    // PENDIENTE VALIDAR: textos propuestos.
    valueProposition:
      'Asesoría legal para constituir, operar y reorganizar empresas en México con certeza jurídica.',
    phases: [
      { label: 'Gobierno corporativo', range: '01–04', weight: 4 },
      { label: 'Operación', range: '05–06', weight: 2 },
      { label: 'Reorganización', range: '07–09', weight: 3 },
      { label: 'Cumplimiento', range: '10', weight: 1.6 },
    ],
    highlights: [
      'Constitución de sociedades, asambleas y sesiones de consejo',
      'Libros corporativos y beneficiario controlador',
      'Contratos de negocios, poderes y representación legal',
      'Fusión, escisión, reestructuración y due diligence',
    ],
    photoFirst: false,
    // PENDIENTE VALIDAR: textos propuestos.
    regulatoryContext: {
      title: 'Certeza jurídica en cada etapa de su empresa',
      paragraphs: [
        'La vida de una sociedad está regulada desde su constitución: estatutos, asambleas, órganos de administración, libros corporativos, poderes y contratos deben cumplir con la Ley General de Sociedades Mercantiles y el Código de Comercio.',
        'A estas obligaciones se suman la identificación del beneficiario controlador prevista en el Código Fiscal de la Federación, la protección de datos personales y, cuando la empresa se reorganiza o concluye operaciones, los procedimientos de fusión, escisión, disolución o liquidación.',
      ],
      quote:
        'El objetivo es que su empresa tenga su documentación corporativa en orden, tome decisiones con respaldo legal y pueda crecer o reorganizarse sin contingencias.',
    },
    // PENDIENTE VALIDAR: textos propuestos.
    appliesTo: {
      eyebrow: 'A quién acompañamos',
      title: '¿A quién aplica?',
      items: [
        {
          title: 'Empresas que inician operaciones en México',
          text: 'Constitución de sociedades, estatutos, poderes y registros iniciales, incluidas empresas con socios extranjeros.',
        },
        {
          title: 'Sociedades en operación',
          text: 'Asambleas, sesiones de consejo, libros corporativos, contratos y representación legal.',
        },
        {
          title: 'Grupos corporativos que se reorganizan',
          text: 'Fusiones, escisiones y reestructuras para ordenar su operación y su estructura accionaria.',
        },
        {
          title: 'Empresas que concluyen operaciones',
          text: 'Disolución y liquidación de la sociedad.',
        },
      ],
    },
    whoVideo: {
      src: whoLegal,
      poster: whoLegalPoster,
      minHeight: 383,
    },
    servicesTitle: 'De la constitución a la reorganización',
    // PENDIENTE VALIDAR: textos propuestos. Sin concurso mercantil.
    services: [
      {
        number: '01',
        title: 'Constitución de sociedades',
        text: 'Definimos con usted el tipo de sociedad, redactamos los estatutos y acompañamos su constitución e inscripciones.',
      },
      {
        number: '02',
        title: 'Asambleas y sesiones de consejo',
        text: 'Preparamos convocatorias, actas y resoluciones de asambleas de socios o accionistas y de sesiones del consejo.',
      },
      {
        number: '03',
        title: 'Libros corporativos',
        text: 'Integramos y actualizamos los libros de actas, de registro de socios o accionistas y de variaciones de capital.',
      },
      {
        number: '04',
        title: 'Beneficiario controlador',
        text: 'Identificamos a los beneficiarios controladores e integramos y conservamos la información que exige la ley.',
      },
      {
        number: '05',
        title: 'Contratos de negocios',
        text: 'Redactamos y revisamos contratos comerciales, de prestación de servicios, de confidencialidad y entre empresas del grupo.',
      },
      {
        number: '06',
        title: 'Poderes y representación legal',
        text: 'Estructuramos los poderes y las facultades de sus representantes conforme a las necesidades de la operación.',
      },
      {
        number: '07',
        title: 'Fusión y escisión',
        text: 'Planeamos y ejecutamos fusiones y escisiones, con los acuerdos, publicaciones y registros correspondientes.',
      },
      {
        number: '08',
        title: 'Reestructuración corporativa',
        text: 'Reordenamos la estructura accionaria y operativa del grupo con su análisis legal.',
      },
      {
        number: '09',
        title: 'Disolución y liquidación',
        text: 'Acompañamos el cierre ordenado de sociedades, desde el acuerdo de disolución hasta la liquidación.',
      },
      {
        number: '10',
        title: 'Due diligence y compliance',
        text: 'Revisamos la situación legal de su empresa o de una adquisición e implementamos un programa de cumplimiento a su medida.',
        note: 'Cumplimiento',
      },
    ],
    // PENDIENTE VALIDAR: textos propuestos. Sin Ley de Concursos Mercantiles.
    legalFramework:
      'Ley General de Sociedades Mercantiles; Código de Comercio; Código Fiscal de la Federación, en lo relativo al beneficiario controlador; y Ley Federal de Protección de Datos Personales en Posesión de los Particulares. Las obligaciones particulares se determinan para cada sociedad y operación.',
    ctaTitle: 'Conversemos sobre la estructura de su empresa',
    ctaText:
      'Le ayudamos a constituir, ordenar o reorganizar su empresa con certeza jurídica. Atendemos en todo México en línea y con reuniones presenciales bajo cita.',
    ctaButton: 'Solicitar asesoría legal',
    blogCategorySlug: 'legal-corporativo',
    seoDescription:
      'Asesoría en Legal Corporativo: constitución, gobierno corporativo, contratos, reorganización y cumplimiento.',
  },
]

export function getServiceBySlug(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug)
}

/** Compatibilidad con Inicio / PracticeCard. */
export type PracticeSummary = {
  slug: string
  label: string
  title: string
  description: string
  image: string
  imagePosition: string
  imageAlt: string
  href: string
}

export const practices: PracticeSummary[] = services.map((s) => ({
  slug: s.slug,
  label: s.listingLabel,
  title: s.name,
  description: s.summary,
  image: s.cardImage,
  // En Inicio las cards usan posiciones del diseño de tarjetas (PLD center 40 %).
  // DECISIÓN: Inicio mantiene object-position de tarjeta compacta; /servicios usa cardPosition del bloque.
  imagePosition:
    s.slug === 'prevencion-de-lavado-de-dinero' ? 'center 40%' : s.cardPosition,
  imageAlt: s.cardAlt,
  href: `/servicios/${s.slug}`,
}))
