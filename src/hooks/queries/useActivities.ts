import { useQuery } from '@tanstack/react-query'

import {
  getPublishedActivity,
  listCarouselActivities,
  listOtherActivities,
  listPublishedActivities,
} from '@/data/activities/remote'

const STALE_MS = 5 * 60 * 1000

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
