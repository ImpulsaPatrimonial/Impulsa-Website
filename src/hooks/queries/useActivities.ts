import { useQuery } from '@tanstack/react-query'

import {
  PLD_BRIDGE_ACTIVITY_SLUGS,
  PLD_BRIDGE_TARGETS,
} from '@/content/activities-catalog'
import { mockActivities } from '@/data/activities/mock'
import {
  reportUnmatchedActivities,
  resolveSeedCardFields,
} from '@/lib/activity-seed-fallback'
import { supabase } from '@/lib/supabase'
import type {
  ActivityCategory,
  ActivitySummary,
  VulnerableActivity,
} from '@/types/activity'

const STALE_MS = 5 * 60 * 1000
const LATENCY_MS = 300

const LIST_SELECT_BASE =
  'id, slug, name, summary, hero_image_url, hero_image_alt, card_image_url, body_image_url, body_image_alt, description_html, obligations, thresholds, deadlines, sanctions, faqs, show_in_home_carousel, sort_order, status, seo_title, seo_description, updated_at'

const LIST_SELECT_WITH_CARD =
  `${LIST_SELECT_BASE}, category, card_summary, card_icon` as const

type ActivityRow = {
  id: string
  slug: string
  name: string
  summary: string | null
  hero_image_url: string | null
  hero_image_alt: string | null
  card_image_url: string | null
  body_image_url: string | null
  body_image_alt: string | null
  description_html: string
  obligations: VulnerableActivity['obligations']
  thresholds: VulnerableActivity['thresholds']
  deadlines: VulnerableActivity['deadlines']
  sanctions: VulnerableActivity['sanctions']
  faqs: VulnerableActivity['faqs']
  show_in_home_carousel: boolean
  sort_order: number
  status: 'draft' | 'published'
  seo_title: string | null
  seo_description: string | null
  updated_at: string
  category?: string | null
  card_summary?: string | null
  card_icon?: string | null
}

async function withLatency<T>(value: T): Promise<T> {
  await new Promise((resolve) => setTimeout(resolve, LATENCY_MS))
  return value
}

function isMissingColumnError(message: string): boolean {
  const lower = message.toLowerCase()
  return (
    lower.includes('does not exist') ||
    lower.includes('column') ||
    lower.includes('42703')
  )
}

function mapRow(row: ActivityRow): VulnerableActivity {
  const category =
    row.category === 'bienes' ||
    row.category === 'inmuebles' ||
    row.category === 'financieras' ||
    row.category === 'servicios'
      ? (row.category as ActivityCategory)
      : null

  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    summary: row.summary ?? '',
    heroImageUrl: row.hero_image_url,
    heroImageAlt: row.hero_image_alt,
    heroImagePosition: 'center',
    cardImageUrl: row.card_image_url,
    bodyImageUrl: row.body_image_url,
    bodyImageAlt: row.body_image_alt,
    descriptionHtml: row.description_html,
    obligations: row.obligations ?? [],
    thresholds: row.thresholds ?? [],
    deadlines: row.deadlines ?? [],
    sanctions: row.sanctions ?? [],
    faqs: row.faqs ?? [],
    showInHomeCarousel: row.show_in_home_carousel,
    sortOrder: row.sort_order,
    status: row.status,
    seoTitle: row.seo_title,
    seoDescription: row.seo_description,
    updatedAt: row.updated_at,
    category,
    cardSummary: row.card_summary ?? null,
    cardIcon: row.card_icon ?? null,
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
    category: fields.category,
    cardSummary: fields.cardSummary || activity.summary,
    cardIcon: fields.cardIcon,
  }
}

function enrichList(activities: VulnerableActivity[]): ActivitySummary[] {
  reportUnmatchedActivities(activities)
  return activities.map(toSummary)
}

function publishedMock(): VulnerableActivity[] {
  return mockActivities
    .filter((a) => a.status === 'published')
    .sort((a, b) => a.sortOrder - b.sortOrder)
}

async function fetchFromSupabase(): Promise<VulnerableActivity[] | null> {
  const client = supabase
  if (!client) return null

  const run = async (select: string) =>
    client
      .from('vulnerable_activities')
      .select(select)
      .eq('status', 'published')
      .order('sort_order', { ascending: true })

  let { data, error } = await run(LIST_SELECT_WITH_CARD)

  if (error && isMissingColumnError(error.message)) {
    ;({ data, error } = await run(LIST_SELECT_BASE))
  }

  if (error || !data) {
    if (error) {
      console.warn(
        '[imppat] No se pudieron leer vulnerable_activities; se usa mock.',
        error.message,
      )
    }
    return null
  }

  return (data as unknown as ActivityRow[]).map(mapRow)
}

async function loadPublished(): Promise<VulnerableActivity[]> {
  const remote = await fetchFromSupabase()
  if (remote) return remote
  return withLatency(publishedMock())
}

async function fetchActivities(): Promise<ActivitySummary[]> {
  const list = await loadPublished()
  return enrichList(list)
}

async function fetchActivity(
  slug: string,
): Promise<VulnerableActivity | null> {
  const client = supabase
  if (client) {
    const run = async (select: string) =>
      client
        .from('vulnerable_activities')
        .select(select)
        .eq('status', 'published')
        .eq('slug', slug)
        .maybeSingle()

    let { data, error } = await run(LIST_SELECT_WITH_CARD)
    if (error && isMissingColumnError(error.message)) {
      ;({ data, error } = await run(LIST_SELECT_BASE))
    }
    if (!error && data) {
      const activity = mapRow(data as unknown as ActivityRow)
      const fields = resolveSeedCardFields(activity)
      return {
        ...activity,
        category: fields.category,
        cardSummary: fields.cardSummary || activity.summary,
        cardIcon: fields.cardIcon,
      }
    }
  }

  const activity = publishedMock().find((a) => a.slug === slug) ?? null
  if (!activity) return withLatency(null)
  const fields = resolveSeedCardFields(activity)
  return withLatency({
    ...activity,
    category: fields.category,
    cardSummary: fields.cardSummary || activity.summary,
    cardIcon: fields.cardIcon,
  })
}

async function fetchCarouselActivities(): Promise<ActivitySummary[]> {
  const list = await loadPublished()
  return enrichList(list.filter((a) => a.showInHomeCarousel))
}

async function fetchOtherActivities(
  currentSlug: string,
  limit: number,
): Promise<ActivitySummary[]> {
  const list = await loadPublished()
  return enrichList(
    list.filter((a) => a.slug !== currentSlug).slice(0, limit),
  )
}

/** Resuelve las 3 del puente PLD; si falta el slug, toma otra publicada de la misma categoría. */
async function fetchPldBridgeActivities(): Promise<ActivitySummary[]> {
  const list = await loadPublished()
  const enriched = enrichList(list)
  const bySlug = new Map(enriched.map((a) => [a.slug, a]))
  const used = new Set<string>()
  const picked: ActivitySummary[] = []

  for (const target of PLD_BRIDGE_TARGETS) {
    let exact = bySlug.get(target.slug)
    if (!exact) {
      for (const alt of target.alternateSlugs) {
        exact = bySlug.get(alt)
        if (exact) break
      }
    }

    if (exact && !used.has(exact.id)) {
      used.add(exact.id)
      picked.push(exact)
      continue
    }

    const fallback = enriched.find(
      (a) => a.category === target.category && !used.has(a.id),
    )
    if (fallback) {
      console.warn(
        `[imppat] Puente PLD: no está «${target.slug}»; se usa «${fallback.slug}» (${fallback.name}) de la categoría «${target.category}».`,
      )
      used.add(fallback.id)
      picked.push(fallback)
    } else {
      console.warn(
        `[imppat] Puente PLD: no hay actividad publicada para «${target.slug}» ni en la categoría «${target.category}».`,
      )
    }
  }

  return picked
}

export function useActivities() {
  return useQuery({
    queryKey: ['activities'],
    queryFn: fetchActivities,
    staleTime: STALE_MS,
  })
}

export function useActivity(slug: string | undefined) {
  return useQuery({
    queryKey: ['activity', slug],
    queryFn: () => fetchActivity(slug!),
    enabled: Boolean(slug),
    staleTime: STALE_MS,
  })
}

export function useCarouselActivities() {
  return useQuery({
    queryKey: ['activities', 'carousel'],
    queryFn: fetchCarouselActivities,
    staleTime: STALE_MS,
  })
}

export function useOtherActivities(
  currentSlug: string | undefined,
  limit = 3,
) {
  return useQuery({
    queryKey: ['activities', 'other', currentSlug, limit],
    queryFn: () => fetchOtherActivities(currentSlug!, limit),
    enabled: Boolean(currentSlug),
    staleTime: STALE_MS,
  })
}

export function usePldBridgeActivities() {
  return useQuery({
    queryKey: ['activities', 'pld-bridge', ...PLD_BRIDGE_ACTIVITY_SLUGS],
    queryFn: fetchPldBridgeActivities,
    staleTime: STALE_MS,
  })
}
