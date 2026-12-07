import { useQuery } from '@tanstack/react-query'

import {
  PLD_BRIDGE_ACTIVITY_SLUGS,
  PLD_BRIDGE_TARGETS,
} from '@/content/activities-catalog'
import type { ActivitySummary } from '@/types/activity'
import {
  getPublishedActivity,
  listCarouselActivities,
  listOtherActivities,
  listPublishedActivities,
} from '@/data/activities/remote'

const STALE_MS = 5 * 60 * 1000

async function fetchPldBridgeActivities() {
  const list = await listPublishedActivities()
  const bySlug = new Map(list.map((activity) => [activity.slug, activity]))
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

    const fallback = list.find(
      (activity) => activity.category === target.category && !used.has(activity.id),
    )
    if (fallback) {
      used.add(fallback.id)
      picked.push(fallback)
    }
  }

  return picked
}

export function useActivities() {
  return useQuery({
    queryKey: ['activities'],
    queryFn: listPublishedActivities,
    staleTime: STALE_MS,
  })
}

export function useActivity(slug: string | undefined) {
  return useQuery({
    queryKey: ['activity', slug],
    queryFn: () => getPublishedActivity(slug!),
    enabled: Boolean(slug),
    staleTime: STALE_MS,
  })
}

export function useCarouselActivities() {
  return useQuery({
    queryKey: ['activities', 'carousel'],
    queryFn: listCarouselActivities,
    staleTime: STALE_MS,
  })
}

export function useOtherActivities(
  currentSlug: string | undefined,
  limit = 3,
) {
  return useQuery({
    queryKey: ['activities', 'other', currentSlug, limit],
    queryFn: () => listOtherActivities(currentSlug!, limit),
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
