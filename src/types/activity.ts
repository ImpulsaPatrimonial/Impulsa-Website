import type { ActivityCategory } from '@/content/activities-seed'

export type { ActivityCategory }

export type ActivityThreshold = {
  supuesto: string
  identificacion: string
  aviso: string
}

export type ActivityDeadline = {
  plazo: string
  tramite: string
}

export type ActivitySanction = {
  incumplimiento: string
  sancion: string
}

export type ActivityFaq = {
  q: string
  a: string
}

export type VulnerableActivity = {
  id: string
  slug: string
  name: string
  summary: string
  heroImageUrl: string | null
  heroImageAlt: string | null
  /** CSS object-position. Si la columna no viene, el mapeo usa center. */
  heroImagePosition: string
  cardImageUrl: string | null
  /** CSS object-position de la card y del carrusel. */
  cardImagePosition: string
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
  /** Categoría del índice; puede venir de Supabase o del seed de respaldo. */
  category?: ActivityCategory | null
  /** Resumen corto de tarjeta; prioriza DB y cae al seed. */
  cardSummary?: string | null
  /** Nombre de ícono lucide si no hay foto. */
  cardIcon?: string | null
}

export type ActivitySummary = {
  id: string
  slug: string
  name: string
  summary: string
  cardImageUrl: string | null
  sortOrder: number
  // DECISIÓN: alt y position opcionales para reutilizar el summary en cards y carrusel sin un fetch extra.
  heroImageAlt?: string | null
  heroImagePosition?: string
  cardImagePosition?: string
  category: ActivityCategory
  /** Texto de tarjeta (card_summary o resumen). */
  cardSummary: string
  cardIcon: string | null
}
