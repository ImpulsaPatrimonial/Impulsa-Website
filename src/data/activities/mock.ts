import { defaultObligations } from '@/content/activities'
import type { VulnerableActivity } from '@/types/activity'

const obligations = [...defaultObligations]

const placeholderThresholds = [
  {
    supuesto: '[Supuesto A — pendiente]',
    identificacion: '[UMA — pendiente]',
    aviso: '[UMA — pendiente]',
  },
  {
    supuesto: '[Supuesto B — pendiente]',
    identificacion: '[UMA — pendiente]',
    aviso: '[UMA — pendiente]',
  },
  {
    supuesto: '[Supuesto C — pendiente]',
    identificacion: '[UMA — pendiente]',
    aviso: '[UMA — pendiente]',
  },
]

const placeholderDeadlines = [
  {
    plazo: '[Plazo — pendiente]',
    tramite: '[Trámite — pendiente]',
  },
  {
    plazo: '[Plazo — pendiente]',
    tramite: '[Trámite — pendiente]',
  },
  {
    plazo: '[Plazo — pendiente]',
    tramite: '[Trámite — pendiente]',
  },
]

const placeholderSanctions = [
  {
    incumplimiento: '[Incumplimiento — pendiente]',
    sancion: '[Rango de sanción — pendiente]',
  },
  {
    incumplimiento: '[Incumplimiento — pendiente]',
    sancion: '[Rango de sanción — pendiente]',
  },
  {
    incumplimiento: '[Incumplimiento — pendiente]',
    sancion: '[Rango de sanción — pendiente]',
  },
]

const placeholderFaqs = [
  {
    q: '[Pregunta frecuente 1 — pendiente]',
    a: '[Respuesta pendiente. Aquí irá la explicación breve y clara correspondiente a esta actividad.]',
  },
  {
    q: '[Pregunta frecuente 2 — pendiente]',
    a: '[Respuesta pendiente. Aquí irá la explicación breve y clara correspondiente a esta actividad.]',
  },
  {
    q: '[Pregunta frecuente 3 — pendiente]',
    a: '[Respuesta pendiente. Aquí irá la explicación breve y clara correspondiente a esta actividad.]',
  },
]

const descriptionHtml = `<p>[Descripción pendiente. Aquí se explicará en qué consiste esta actividad vulnerable, quiénes la realizan y bajo qué supuestos se activan las obligaciones de la LFPIORPI.]</p>
<p>[Párrafo adicional pendiente con matices operativos, ejemplos frecuentes y alcance típico para esta actividad.]</p>`

function base(
  partial: Pick<
    VulnerableActivity,
    | 'id'
    | 'slug'
    | 'name'
    | 'heroImageUrl'
    | 'heroImageAlt'
    | 'heroImagePosition'
    | 'cardImageUrl'
    | 'sortOrder'
  > &
    Partial<Pick<VulnerableActivity, 'showInHomeCarousel'>>,
): VulnerableActivity {
  return {
    ...partial,
    summary:
      '[Resumen pendiente. Frase breve que describe la actividad y anticipa las obligaciones principales.]',
    bodyImageUrl: null,
    bodyImageAlt: null,
    cardImagePosition: 'center',
    descriptionHtml,
    obligations,
    thresholds: placeholderThresholds,
    deadlines: placeholderDeadlines,
    sanctions: placeholderSanctions,
    faqs: placeholderFaqs,
    showInHomeCarousel: partial.showInHomeCarousel ?? false,
    status: 'published',
    seoTitle: null,
    seoDescription: null,
    updatedAt: '2026-03-01T12:00:00.000Z',
  }
}

/**
 * Stand-in de vulnerable_activities publicados (docs/18 §3.3).
 * Las 5 con foto conservan los slugs ya enlazados en PLD/Inicio;
 * las 11 sin foto usan los slugs del seed.
 */
export const mockActivities: VulnerableActivity[] = [
  base({
    id: 'act-1',
    slug: 'compraventa-de-inmuebles',
    name: 'Compraventa de inmuebles',
    heroImageUrl: 'av-compraventa-inmuebles.jpg',
    heroImageAlt: 'Asesora inmobiliaria con carpeta, planos y llaves',
    heroImagePosition: 'center',
    cardImageUrl: 'av-compraventa-inmuebles.jpg',
    sortOrder: 5,
    showInHomeCarousel: true,
  }),
  base({
    id: 'act-2',
    slug: 'comercializacion-de-vehiculos',
    name: 'Comercialización de vehículos',
    heroImageUrl: 'av-comercializacion-vehiculos.jpg',
    heroImageAlt: 'Apretón de manos frente a un automóvil en agencia',
    heroImagePosition: 'center 55%',
    cardImageUrl: 'av-comercializacion-vehiculos.jpg',
    sortOrder: 3,
    showInHomeCarousel: true,
  }),
  base({
    id: 'act-3',
    slug: 'joyeria-y-metales-preciosos',
    name: 'Joyería y metales preciosos',
    heroImageUrl: 'av-joyeria-metales.jpg',
    heroImageAlt: 'Anillos con piedras preciosas en vitrina',
    heroImagePosition: '45% center',
    cardImageUrl: 'av-joyeria-metales.jpg',
    sortOrder: 1,
    showInHomeCarousel: true,
  }),
  base({
    id: 'act-4',
    slug: 'activos-virtuales',
    name: 'Activos virtuales',
    heroImageUrl: 'av-activos-virtuales.jpg',
    heroImageAlt: 'Monedas de criptoactivos frente a una gráfica de operaciones',
    heroImagePosition: 'center',
    cardImageUrl: 'av-activos-virtuales.jpg',
    sortOrder: 11,
    showInHomeCarousel: true,
  }),
  base({
    id: 'act-5',
    slug: 'juegos-con-apuesta-y-sorteos',
    name: 'Juegos con apuesta y sorteos',
    heroImageUrl: 'av-juegos-apuestas.jpg',
    heroImageAlt: 'Mesa de ruleta con fichas de apuesta',
    heroImagePosition: 'center',
    cardImageUrl: 'av-juegos-apuestas.jpg',
    sortOrder: 12,
    showInHomeCarousel: true,
  }),
  base({
    id: 'act-6',
    slug: 'obras-de-arte',
    name: 'Obras de arte',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 2,
  }),
  base({
    id: 'act-7',
    slug: 'blindaje',
    name: 'Blindaje',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 4,
  }),
  base({
    id: 'act-8',
    slug: 'arrendamiento',
    name: 'Arrendamiento de inmuebles',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 6,
  }),
  base({
    id: 'act-9',
    slug: 'tarjetas',
    name: 'Tarjetas, vales y monederos',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 7,
  }),
  base({
    id: 'act-10',
    slug: 'cheques-de-viajero',
    name: 'Cheques de viajero',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 8,
  }),
  base({
    id: 'act-11',
    slug: 'prestamos',
    name: 'Préstamos y créditos',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 9,
  }),
  base({
    id: 'act-12',
    slug: 'traslado-de-valores',
    name: 'Traslado y custodia de valores',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 10,
  }),
  base({
    id: 'act-13',
    slug: 'servicios-profesionales',
    name: 'Servicios profesionales',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 13,
  }),
  base({
    id: 'act-14',
    slug: 'fe-publica',
    name: 'Fe pública',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 14,
  }),
  base({
    id: 'act-15',
    slug: 'donativos',
    name: 'Donativos',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 15,
  }),
  base({
    id: 'act-16',
    slug: 'comercio-exterior',
    name: 'Comercio exterior',
    heroImageUrl: null,
    heroImageAlt: null,
    heroImagePosition: 'center',
    cardImageUrl: null,
    sortOrder: 16,
  }),
]
