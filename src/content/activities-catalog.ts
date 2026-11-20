import type { ActivityCategory } from '@/content/activities-seed'

/** Copy del índice y del puente PLD (docs/18 §2–§4). No modifica activities.ts. */

/** Tres tarjetas del puente en PLD (docs/18 §2). `alternateSlugs` = slugs del seed. */
export const PLD_BRIDGE_TARGETS = [
  {
    slug: 'compraventa-de-inmuebles',
    alternateSlugs: ['inmuebles'],
    category: 'inmuebles' as ActivityCategory,
  },
  {
    slug: 'comercializacion-de-vehiculos',
    alternateSlugs: ['vehiculos'],
    category: 'bienes' as ActivityCategory,
  },
  {
    slug: 'activos-virtuales',
    alternateSlugs: ['activos-virtuales'],
    category: 'financieras' as ActivityCategory,
  },
] as const

export const PLD_BRIDGE_ACTIVITY_SLUGS = PLD_BRIDGE_TARGETS.map((t) => t.slug)

export const activitiesCatalog = {
  heroBadge: 'Prevención de Lavado de Dinero',
  heroTitle: 'Actividades vulnerables',
  heroText:
    'Consulte qué establece la ley para cada actividad: identificación de clientes, avisos, umbrales, plazos y sanciones.',
  introEyebrow: 'Catálogo',
  introTitle: 'Encuentre su actividad',
  introText:
    'La Ley Federal para la Prevención e Identificación de Operaciones con Recursos de Procedencia Ilícita señala las actividades que deben identificar a sus clientes.',
  searchPlaceholder: 'Buscar actividad…',
  emptyTitle: 'No encontramos esa actividad',
  emptyText:
    'Pruebe con otro término o cuéntenos a qué se dedica su empresa.',
  emptyLinkLabel: 'Contactar',
  emptyLinkHref: '/contacto',
  filterLabel: 'Filtrar actividades por categoría',
  allLabel: 'Todas',
  verTodas: 'Ver todas',
  pldEyebrow: 'Actividades vulnerables',
  pldTitle: 'Consulte su actividad vulnerable',
  seoDescription:
    'Consulte las obligaciones de identificación, avisos, umbrales, plazos y sanciones de cada actividad vulnerable en México.',
} as const

export const categoryQueryParam = 'categoria'

export function isActivityCategory(value: string): value is ActivityCategory {
  return (
    value === 'bienes' ||
    value === 'inmuebles' ||
    value === 'financieras' ||
    value === 'servicios'
  )
}

export function formatActivityCount(shown: number, total: number): string {
  if (shown === total) {
    return `${total} ${total === 1 ? 'actividad' : 'actividades'}`
  }
  return `${shown} de ${total} ${total === 1 ? 'actividad' : 'actividades'}`
}
