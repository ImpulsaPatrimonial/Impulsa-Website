import { useQuery } from '@tanstack/react-query'

import {
  getFeaturedPost,
  getPublishedPost,
  listCategories,
  listPublishedPosts,
  listRelatedPosts,
  listTags,
} from '@/data/blog/remote'
import type {
  BlogPost,
  BlogPostSummary,
  Paginated,
  PostFilters,
} from '@/types/blog'

const STALE_MS = 5 * 60 * 1000

function totalPagesFor(
  total: number,
  pageSize: number,
  firstPageSize: number,
): number {
  if (total <= 0) return 0
  if (total <= firstPageSize) return 1
  return 1 + Math.ceil((total - firstPageSize) / pageSize)
}

function paginate<T>(
  items: T[],
  page: number,
  pageSize: number,
  firstPageSize = pageSize,
): Paginated<T> {
  const safePage = Math.max(1, page)
  const first = firstPageSize
  const rest = pageSize
  const totalPages = totalPagesFor(items.length, rest, first)
  const start = safePage === 1 ? 0 : first + (safePage - 2) * rest
  const size = safePage === 1 ? first : rest

  return {
    items: items.slice(start, start + size),
    total: items.length,
    page: safePage,
    pageSize: size,
    totalPages,
  }
}

async function fetchPosts(
  filters: PostFilters = {},
): Promise<Paginated<BlogPostSummary>> {
  const page = filters.page ?? 1
  const pageSize = filters.pageSize ?? 9
  const firstPageSize = filters.firstPageSize ?? pageSize
  const posts = await listPublishedPosts(filters)
  return paginate(posts, page, pageSize, firstPageSize)
}

async function fetchLatestPosts(limit: number): Promise<BlogPostSummary[]> {
  const posts = await listPublishedPosts({})
  return posts.slice(0, limit)
}

export function usePosts(filters: PostFilters = {}) {
  return useQuery({
    queryKey: ['posts', filters],
    queryFn: () => fetchPosts(filters),
    staleTime: STALE_MS,
  })
}

export function usePost(slug: string | undefined) {
  return useQuery({
    queryKey: ['post', slug],
    queryFn: () => getPublishedPost(slug!),
    enabled: Boolean(slug),
    staleTime: STALE_MS,
  })
}

export function useFeaturedPost() {
  return useQuery({
    queryKey: ['posts', 'featured'],
    queryFn: getFeaturedPost,
    staleTime: STALE_MS,
  })
}

export function useCategories() {
  return useQuery({
    queryKey: ['blog-categories'],
    queryFn: listCategories,
    staleTime: STALE_MS,
  })
}

export function useTags() {
  return useQuery({
    queryKey: ['blog-tags'],
    queryFn: listTags,
    staleTime: STALE_MS,
  })
}

export function useRelatedPosts(
  post: Pick<BlogPost, 'id' | 'category'> | null | undefined,
  limit = 3,
) {
  return useQuery({
    queryKey: ['posts', 'related', post?.id, limit],
    queryFn: () => listRelatedPosts(post!, limit),
    enabled: Boolean(post?.id),
    staleTime: STALE_MS,
  })
}

/** Publicados más recientes por `published_at` desc. */
export function useLatestPosts(limit: number) {
  return useQuery({
    queryKey: ['posts', 'latest', limit],
    queryFn: () => fetchLatestPosts(limit),
    staleTime: STALE_MS,
  })
}
