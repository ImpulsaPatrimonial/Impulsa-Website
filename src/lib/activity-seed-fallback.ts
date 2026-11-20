import {
  activitySeed,
  type ActivityCategory,
} from '@/content/activities-seed'
import { normalizeSearch } from '@/lib/slugify'

export type SeedCardFields = {
  category: ActivityCategory
  cardSummary: string
  cardIcon: string | null
}

type SeedMatchable = {
  slug: string
  name: string
}

function findSeedMatch(activity: SeedMatchable) {
  const bySlug = activitySeed.find((s) => s.slug === activity.slug)
  if (bySlug) return bySlug

  const needle = normalizeSearch(activity.name)
  return (
    activitySeed.find((s) => normalizeSearch(s.name) === needle) ?? null
  )
}

/** Campos de tarjeta desde la base, o respaldo por slug / nombre normalizado. */
export function resolveSeedCardFields(
  activity: SeedMatchable & {
    category?: ActivityCategory | null
    cardSummary?: string | null
    cardIcon?: string | null
  },
): SeedCardFields & { matched: boolean } {
  const seed = findSeedMatch(activity)
  const category =
    activity.category ?? seed?.category ?? ('servicios' as ActivityCategory)
  const cardSummary =
    (activity.cardSummary && activity.cardSummary.trim()) ||
    seed?.cardSummary ||
    ''
  const cardIcon =
    (activity.cardIcon && activity.cardIcon.trim()) || seed?.icon || null

  return {
    category,
    cardSummary,
    cardIcon,
    matched: Boolean(seed),
  }
}

export function reportUnmatchedActivities(
  activities: SeedMatchable[],
): SeedMatchable[] {
  const unmatched = activities.filter((a) => !findSeedMatch(a))
  if (unmatched.length > 0) {
    console.warn(
      '[imppat] Actividades sin pareja en activities-seed.ts:',
      unmatched.map((a) => `${a.slug} (${a.name})`),
    )
  }
  return unmatched
}
