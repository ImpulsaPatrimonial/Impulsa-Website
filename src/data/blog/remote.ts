import { asRecord, bool, num, str, strArray, strOrNull } from '@/data/coerce'
import { normalizeSearch } from '@/lib/slugify'
import { getSupabase } from '@/lib/supabase'
import type { BlogCategory, BlogPost, BlogPostSummary, PostFilters } from '@/types/blog'

const CATEGORY_COLUMNS = 'id, slug, name, sort_order'
const LIST_COLUMNS = [
  'id',
  'slug',
  'title',
  'excerpt',
  'cover_image_url',
  'cover_image_alt',
  'tags',
  'post_type',
  'author_name',
  'author_role',
  'reading_minutes',
  'featured',
  'status',
  'published_at',
  'seo_title',
  'seo_description',
  'updated_at',
].join(', ')

type ListFilters = Pick<
  PostFilters,
  'categorySlug' | 'q' | 'tag' | 'excludeIds' | 'excludeFeatured'
>

function publishedCutoff(): string {
  return new Date().toISOString()
}

function mapCategory(value: unknown): BlogCategory | null {
  if (Array.isArray(value)) return mapCategory(value[0])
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
    sortOrder: num(row.sort_order),
  }
}

function mapPostType(value: unknown): BlogPost['postType'] {
  if (
    value === 'articulo' ||
    value === 'noticia' ||
    value === 'guia' ||
    value === 'evento'
  ) {
    return value
  }
  return 'articulo'
}

function mapStatus(value: unknown): BlogPost['status'] {
  if (value === 'draft' || value === 'published' || value === 'scheduled') {
    return value
  }
  return 'draft'
}

function mapPost(value: unknown, withBody: boolean): BlogPost | null {
  const row = asRecord(value)
  if (!row) return null
  const id = strOrNull(row.id)
  const slug = strOrNull(row.slug)
  const title = strOrNull(row.title)
  if (!id || !slug || !title) return null

  return {
    id,
    slug,
    title,
    excerpt: str(row.excerpt),
    contentHtml: withBody ? str(row.content_html) : '',
    coverImageUrl: strOrNull(row.cover_image_url),
    coverImageAlt: strOrNull(row.cover_image_alt),
    category: mapCategory(row.blog_categories),
    tags: strArray(row.tags),
    postType: mapPostType(row.post_type),
    authorName: str(row.author_name),
    authorRole: str(row.author_role),
    authorBio: str(row.author_bio),
    readingMinutes: num(row.reading_minutes),
    featured: bool(row.featured),
    status: mapStatus(row.status),
    publishedAt: str(row.published_at),
    seoTitle: strOrNull(row.seo_title),
    seoDescription: strOrNull(row.seo_description),
    updatedAt: str(row.updated_at),
  }
}

function toSummary(post: BlogPost): BlogPostSummary {
  return {
    id: post.id,
    slug: post.slug,
    title: post.title,
    excerpt: post.excerpt,
    coverImageUrl: post.coverImageUrl,
    coverImageAlt: post.coverImageAlt,
    category: post.category,
    tags: post.tags,
    postType: post.postType,
    authorName: post.authorName,
    authorRole: post.authorRole,
    readingMinutes: post.readingMinutes,
    featured: post.featured,
    status: post.status,
    publishedAt: post.publishedAt,
    seoTitle: post.seoTitle,
    seoDescription: post.seoDescription,
    updatedAt: post.updatedAt,
  }
}

function matchesQuery(post: Pick<BlogPost, 'title' | 'excerpt'>, q: string): boolean {
  const needle = normalizeSearch(q)
  if (!needle) return true
  return (
    normalizeSearch(post.title).includes(needle) ||
    normalizeSearch(post.excerpt).includes(needle)
  )
}

async function fetchPostRows(filters: ListFilters = {}): Promise<BlogPost[]> {
  const client = getSupabase()
  const categoryEmbed = filters.categorySlug
    ? `blog_categories!inner(${CATEGORY_COLUMNS})`
    : `blog_categories(${CATEGORY_COLUMNS})`

  let query = client
    .from('blog_posts')
    .select(`${LIST_COLUMNS}, ${categoryEmbed}`)
    .eq('status', 'published')
    .lte('published_at', publishedCutoff())
    .order('published_at', { ascending: false })

  if (filters.categorySlug) {
    query = query.eq('blog_categories.slug', filters.categorySlug)
  }
  if (filters.tag) {
    query = query.contains('tags', [filters.tag])
  }
  if (filters.excludeFeatured) {
    query = query.eq('featured', false)
  }
  if (filters.excludeIds && filters.excludeIds.length > 0) {
    query = query.not('id', 'in', `(${filters.excludeIds.join(',')})`)
  }

  const { data, error } = await query
  if (error) throw new Error(error.message)

  return (Array.isArray(data) ? data : [])
    .map((row) => mapPost(row, false))
    .filter((post): post is BlogPost => post !== null)
    .filter((post) => (filters.q ? matchesQuery(post, filters.q) : true))
}

export async function listPublishedPosts(
  filters: ListFilters = {},
): Promise<BlogPostSummary[]> {
  const posts = await fetchPostRows(filters)
  return posts.map(toSummary)
}

export async function getPublishedPost(slug: string): Promise<BlogPost | null> {
  const client = getSupabase()
  const { data, error } = await client
    .from('blog_posts')
    .select(`*, blog_categories(${CATEGORY_COLUMNS})`)
    .eq('slug', slug)
    .eq('status', 'published')
    .lte('published_at', publishedCutoff())
    .maybeSingle()

  if (error) throw new Error(error.message)
  return mapPost(data, true)
}

export async function getFeaturedPost(): Promise<BlogPostSummary | null> {
  const posts = await listPublishedPosts({})
  const featured = posts.find((post) => post.featured) ?? null
  return featured
}

export async function listCategories(): Promise<BlogCategory[]> {
  const client = getSupabase()
  const { data, error } = await client
    .from('blog_categories')
    .select(CATEGORY_COLUMNS)
    .order('sort_order', { ascending: true })

  if (error) throw new Error(error.message)

  return (Array.isArray(data) ? data : [])
    .map((row) => mapCategory(row))
    .filter((category): category is BlogCategory => category !== null)
}

export async function listTags(): Promise<string[]> {
  const client = getSupabase()
  const { data, error } = await client
    .from('blog_posts')
    .select('tags')
    .eq('status', 'published')
    .lte('published_at', publishedCutoff())

  if (error) throw new Error(error.message)

  const set = new Set<string>()
  for (const row of Array.isArray(data) ? data : []) {
    const record = asRecord(row)
    for (const tag of strArray(record?.tags)) set.add(tag)
  }
  return [...set].sort((a, b) => a.localeCompare(b, 'es'))
}

export async function listRelatedPosts(
  post: Pick<BlogPost, 'id' | 'category'>,
  limit = 3,
): Promise<BlogPostSummary[]> {
  const sameCategory = post.category
    ? await listPublishedPosts({ categorySlug: post.category.slug })
    : []
  const primary = sameCategory.filter((item) => item.id !== post.id)
  if (primary.length >= limit) return primary.slice(0, limit)

  const rest = await listPublishedPosts({})
  const used = new Set([post.id, ...primary.map((item) => item.id)])
  const others = rest.filter((item) => !used.has(item.id))
  return [...primary, ...others].slice(0, limit)
}
