import { Link, useSearchParams } from 'react-router-dom'

import { BlogEmptyState } from '@/components/blog/BlogEmptyState'
import { BlogPagination } from '@/components/blog/BlogPagination'
import { BlogSearch } from '@/components/blog/BlogSearch'
import { CategoryFilters } from '@/components/blog/CategoryFilters'
import { FeaturedPost } from '@/components/blog/FeaturedPost'
import {
  FeaturedPostSkeleton,
  PostCardSkeleton,
} from '@/components/blog/PostCardSkeleton'
import { TagCloud } from '@/components/blog/TagCloud'
import { MediaSection } from '@/components/media/MediaSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { PostCard } from '@/components/sections/PostCard'
import { Seo } from '@/components/sections/Seo'
import { blogListing } from '@/content/blog'
import { heroes } from '@/content/heroes'
import {
  useCategories,
  useFeaturedPost,
  usePosts,
  useTags,
} from '@/hooks/queries/usePosts'
import heroImage from '@/assets/images/hero-blog.jpg'

/** Páginas ≥ 2: 3 filas × 3. */
const PAGE_SIZE = 9
/** Página 1 con destacado: 2 filas × 3 en la rejilla. */
const FIRST_PAGE_SIZE = 6

export default function Blog() {
  const [params, setParams] = useSearchParams()
  const categoria = params.get('categoria')
  const q = params.get('q') ?? ''
  const etiqueta = params.get('etiqueta')
  const pagina = Math.max(1, Number(params.get('pagina') ?? '1') || 1)

  const { data: categories = [], isLoading: loadingCats } = useCategories()
  const { data: tags = [] } = useTags()
  const { data: featured, isLoading: loadingFeatured } = useFeaturedPost()

  // Listado “Todas” sin búsqueda/etiqueta: destacado aparte + paginación 6 / 9.
  const isDefaultListing = !categoria && !q && !etiqueta
  const showFeatured = isDefaultListing && pagina === 1
  const firstPageSize = isDefaultListing ? FIRST_PAGE_SIZE : PAGE_SIZE
  const skeletonCount =
    showFeatured || (isDefaultListing && pagina === 1)
      ? FIRST_PAGE_SIZE
      : PAGE_SIZE

  // DECISIÓN: en el listado por defecto el destacado se excluye de la rejilla
  // en todas las páginas (solo aparece como card grande en la página 1).
  const { data: postsPage, isLoading: loadingPosts, isError } = usePosts({
    categorySlug: categoria ?? undefined,
    q: q || undefined,
    tag: etiqueta ?? undefined,
    page: pagina,
    pageSize: PAGE_SIZE,
    firstPageSize,
    excludeFeatured: isDefaultListing,
  })

  const { badge, title, imageClassName, overlay } = heroes.blog

  function updateParams(next: {
    categoria?: string | null
    q?: string | null
    etiqueta?: string | null
    pagina?: number | null
  }) {
    const updated = new URLSearchParams(params)

    const apply = (key: string, value: string | null | undefined) => {
      if (value === undefined) return
      if (value === null || value === '') updated.delete(key)
      else updated.set(key, value)
    }

    apply('categoria', next.categoria)
    apply('q', next.q)
    apply('etiqueta', next.etiqueta)

    if (next.pagina !== undefined) {
      if (!next.pagina || next.pagina <= 1) updated.delete('pagina')
      else updated.set('pagina', String(next.pagina))
    }

    setParams(updated, { replace: false })
  }

  function buildPageHref(page: number): string {
    const next = new URLSearchParams(params)
    if (page <= 1) next.delete('pagina')
    else next.set('pagina', String(page))
    const qs = next.toString()
    return qs ? `/blog?${qs}` : '/blog'
  }

  const gridItems = postsPage?.items ?? []
  const total = postsPage?.total ?? 0
  const totalPages = postsPage?.totalPages ?? 0
  const isEmpty =
    !loadingPosts &&
    !isError &&
    total === 0 &&
    (!isDefaultListing || (!loadingFeatured && !featured))

  return (
    <>
      <Seo title="Blog" description={blogListing.intro} path="/blog" />
      <PageHero
        badge={badge}
        title={title}
        image={heroImage}
        imageClassName={imageClassName}
        overlay={overlay}
      />

      {/* Intro + buscador + filtros · padding 40 en base */}
      <section className="py-10 lg:pb-12 lg:pt-[72px]">
        <div className="wrap flex flex-col gap-5 lg:gap-7">
          <div className="flex flex-col gap-5 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-7">
            <Reveal
              index={0}
              as="p"
              className="m-0 max-w-[620px] text-base leading-[1.7] text-ink lg:font-serif lg:text-2xl lg:leading-[1.45] lg:text-navy"
            >
              {blogListing.intro}
            </Reveal>
            <Reveal index={1}>
              <BlogSearch
                value={q}
                onSearch={(query) =>
                  updateParams({ q: query || null, pagina: 1 })
                }
              />
            </Reveal>
          </div>
          {!loadingCats ? (
            <Reveal index={2}>
              <CategoryFilters
                categories={categories}
                activeSlug={categoria}
                onSelect={(slug) =>
                  updateParams({ categoria: slug, pagina: 1 })
                }
              />
            </Reveal>
          ) : (
            <div
              className="no-scrollbar -mr-5 flex gap-2 overflow-x-auto border-t border-line pt-4 md:mr-0"
              aria-hidden
            >
              {Array.from({ length: 4 }, (_, i) => (
                <div key={i} className="h-10 w-36 shrink-0 animate-pulse bg-tint" />
              ))}
            </div>
          )}
        </div>
      </section>

      {showFeatured ? (
        <section className="pb-12 lg:pb-[72px]">
          <div className="wrap">
            {loadingFeatured ? (
              <FeaturedPostSkeleton />
            ) : featured ? (
              <Reveal variant="card">
                <FeaturedPost post={featured} />
              </Reveal>
            ) : null}
          </div>
        </section>
      ) : null}

      <section className="pb-10 lg:pb-20">
        <div className="wrap">
          {isError ? (
            <p className="m-0 max-w-[620px] text-[17px] leading-[1.8] text-ink">
              {blogListing.loadError}{' '}
              <Link to="/contacto" className="font-semibold text-brand no-underline hover:text-navy">
                {blogListing.loadErrorLink}
              </Link>
            </p>
          ) : isEmpty ? (
            <Reveal>
              <BlogEmptyState
                onClear={() => {
                  setParams(new URLSearchParams(), { replace: false })
                }}
              />
            </Reveal>
          ) : (
            <div className="grid grid-cols-1 gap-y-10 gap-x-8 md:grid-cols-2 md:gap-y-12 lg:grid-cols-3">
              {loadingPosts
                ? Array.from({ length: skeletonCount }, (_, i) => (
                    <PostCardSkeleton key={i} />
                  ))
                : gridItems.map((post, i) => (
                    <Reveal key={post.id} variant="card" index={i}>
                      <PostCard
                        href={`/blog/${post.slug}`}
                        category={post.category?.name ?? ''}
                        title={post.title}
                        postType={post.postType}
                        publishedAt={post.publishedAt}
                        readingMinutes={post.readingMinutes}
                        image={post.coverImageUrl ?? undefined}
                        imageAlt={post.coverImageAlt ?? undefined}
                      />
                    </Reveal>
                  ))}
            </div>
          )}
        </div>
      </section>

      <section className="pb-[72px] lg:pb-[104px]">
        <div className="wrap flex flex-col gap-8 lg:gap-10">
          <Reveal index={0}>
            <BlogPagination
              page={pagina}
              totalPages={totalPages}
              buildHref={buildPageHref}
            />
          </Reveal>
          <Reveal index={1}>
            <TagCloud tags={tags} activeTag={etiqueta} />
          </Reveal>
        </div>
      </section>

      <MediaSection />

      <CtaSection title={blogListing.cta.title} text={blogListing.cta.text} />
    </>
  )
}
