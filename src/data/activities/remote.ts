import type { ActivityCategory } from '@/content/activities-seed'
import {
  asRecord,
  bool,
  num,
  objectPosition,
  str,
  strArray,
  strOrNull,
} from '@/data/coerce'
import { resolveSeedCardFields } from '@/lib/activity-seed-fallback'
import { getSupabase } from '@/lib/supabase'
import type {
  ActivityDeadline,
  ActivityFaq,
  ActivitySanction,
  ActivitySummary,
  ActivityThreshold,
  VulnerableActivity,
} from '@/types/activity'

function mapThresholds(value: unknown): ActivityThreshold[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    const row = asRecord(item)
    if (!row) return []
    return [
      {
        supuesto: str(row.supuesto),
        identificacion: str(row.identificacion),
        aviso: str(row.aviso),
      },
    ]
  })
}

function mapDeadlines(value: unknown): ActivityDeadline[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    const row = asRecord(item)
    if (!row) return []
    return [{ plazo: str(row.plazo), tramite: str(row.tramite) }]
  })
}

function mapSanctions(value: unknown): ActivitySanction[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    const row = asRecord(item)
    if (!row) return []
    return [{ incumplimiento: str(row.incumplimiento), sancion: str(row.sancion) }]
  })
}

function mapFaqs(value: unknown): ActivityFaq[] {
  if (!Array.isArray(value)) return []
  return value.flatMap((item) => {
    const row = asRecord(item)
    if (!row) return []
    return [{ q: str(row.q), a: str(row.a) }]
  })
}

function mapActivityCategory(value: unknown): ActivityCategory | null {
  if (
    value === 'bienes' ||
    value === 'inmuebles' ||
    value === 'financieras' ||
    value === 'servicios'
  ) {
    return value
  }
  return null
}

function mapStatus(value: unknown): VulnerableActivity['status'] {
  if (value === 'draft' || value === 'published') return value
  return 'draft'
}

export function mapActivity(value: unknown): VulnerableActivity | null {
  const row = asRecord(value)
  if (!row) return null
  const id = strOrNull(row.id)
  const slug = strOrNull(row.slug)
  const name = strOrNull(row.name)
  if (!id || !slug || !name) return null

  return {
    id,
    slug,
    name,
    summary: str(row.summary),
    heroImageUrl: strOrNull(row.hero_image_url),
    heroImageAlt: strOrNull(row.hero_image_alt),
    heroImagePosition: objectPosition(row.hero_image_position),
    cardImageUrl: strOrNull(row.card_image_url),
    cardImagePosition: objectPosition(row.card_image_position),
    bodyImageUrl: strOrNull(row.body_image_url),
    bodyImageAlt: strOrNull(row.body_image_alt),
    descriptionHtml: str(row.description_html),
    obligations: strArray(row.obligations),
    thresholds: mapThresholds(row.thresholds),
    deadlines: mapDeadlines(row.deadlines),
    sanctions: mapSanctions(row.sanctions),
    faqs: mapFaqs(row.faqs),
    showInHomeCarousel: bool(row.show_in_home_carousel),
    sortOrder: num(row.sort_order),
    status: mapStatus(row.status),
    seoTitle: strOrNull(row.seo_title),
    seoDescription: strOrNull(row.seo_description),
    updatedAt: str(row.updated_at),
    category: mapActivityCategory(row.category),
    cardSummary: strOrNull(row.card_summary),
    cardIcon: strOrNull(row.card_icon),
  }
}

function toSummary(activity: VulnerableActivity): ActivitySummary {
  const fields = resolveSeedCardFields({
    slug: activity.slug,
    name: activity.name,
    category: activity.category,
    cardSummary: activity.cardSummary,
    cardIcon: activity.cardIcon,
  })

  return {
    id: activity.id,
    slug: activity.slug,
    name: activity.name,
    summary: activity.summary,
    cardImageUrl: activity.cardImageUrl,
    sortOrder: activity.sortOrder,
    heroImageAlt: activity.heroImageAlt,
    heroImagePosition: activity.heroImagePosition,
    cardImagePosition: activity.cardImagePosition,
    category: fields.category,
    cardSummary: fields.cardSummary || activity.summary,
    cardIcon: fields.cardIcon,
  }
}

async function fetchPublished(): Promise<VulnerableActivity[]> {
  const client = getSupabase()
  const { data, error } = await client
    .from('vulnerable_activities')
    .select('*')
    .eq('status', 'published')
    .order('sort_order', { ascending: true })

  if (error) throw new Error(error.message)

  return (Array.isArray(data) ? data : [])
    .map((row) => mapActivity(row))
    .filter((activity): activity is VulnerableActivity => activity !== null)
}

export async function listPublishedActivities(): Promise<ActivitySummary[]> {
  const activities = await fetchPublished()
  return activities.map(toSummary)
}

export async function getPublishedActivity(
  slug: string,
): Promise<VulnerableActivity | null> {
  const client = getSupabase()
  const { data, error } = await client
    .from('vulnerable_activities')
    .select('*')
    .eq('slug', slug)
    .eq('status', 'published')
    .maybeSingle()

  if (error) throw new Error(error.message)
  return mapActivity(data)
}

export async function listCarouselActivities(): Promise<ActivitySummary[]> {
  const activities = await fetchPublished()
  return activities.filter((activity) => activity.showInHomeCarousel).map(toSummary)
}

export async function listOtherActivities(
  currentSlug: string,
  limit: number,
): Promise<ActivitySummary[]> {
  const activities = await fetchPublished()
  return activities
    .filter((activity) => activity.slug !== currentSlug)
    .slice(0, limit)
    .map(toSummary)
}
