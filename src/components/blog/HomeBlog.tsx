import { Link } from 'react-router-dom'

import { PostMeta } from '@/components/blog/PostMeta'
import { HomeBlogSideSkeleton } from '@/components/blog/PostCardSkeleton'
import { Reveal } from '@/components/motion/Reveal'
import { CardLink } from '@/components/sections/CardLink'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import { Label } from '@/components/sections/Label'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { blogSectionDefaults } from '@/content/blog'
import { useLatestPosts } from '@/hooks/queries/usePosts'
import type { BlogPostSummary } from '@/types/blog'
import { cn } from '@/lib/utils'

const FEAT_OVERLAY =
  'linear-gradient(180deg, rgba(12,28,52,.05) 20%, rgba(12,28,52,.55) 55%, rgba(12,28,52,.94) 100%)'

function Cover({
  post,
  className,
  imgClassName,
}: {
  post: BlogPostSummary
  className?: string
  imgClassName?: string
}) {
  return (
    <span className={cn('relative block overflow-hidden bg-navy', className)}>
      {post.coverImageUrl ? (
        <img
          src={post.coverImageUrl}
          alt={post.coverImageAlt ?? ''}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-ui group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100',
            imgClassName,
          )}
          width={800}
          height={540}
          loading="lazy"
        />
      ) : (
        <ImagePlaceholder className="absolute inset-0 h-full w-full" />
      )}
    </span>
  )
}

function FeaturedCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="ix-host group relative flex min-h-[440px] items-end overflow-hidden bg-navy text-white no-underline md:min-h-[460px] lg:min-h-[540px]"
    >
      <Cover post={post} className="absolute inset-0" />
      <span
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: FEAT_OVERLAY }}
      />
      <span className="relative z-[1] flex w-full flex-col items-start gap-3.5 p-6 md:p-8 lg:p-10">
        <Label className="text-sky">{post.category?.name ?? ''}</Label>
        <span className="max-w-[540px] font-serif text-2xl leading-[1.2] text-white md:text-[28px] lg:text-[32px]">
          {post.title}
        </span>
        <PostMeta
          postType={post.postType}
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
          tone="onDark"
        />
        <CardLink tone="light" className="mt-1">
          {blogSectionDefaults.readLabel}
        </CardLink>
      </span>
    </Link>
  )
}

/** Filas compactas · solo &lt; md */
function CompactSideCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="ix-host group grid grid-cols-[112px_minmax(0,1fr)] items-start gap-4 text-ink no-underline"
    >
      <Cover post={post} className="aspect-square" />
      <span className="flex flex-col items-start gap-1.5">
        <Label className="text-[10px]">{post.category?.name ?? ''}</Label>
        <span className="line-clamp-3 font-serif text-lg leading-[1.3] text-navy">
          {post.title}
        </span>
        <PostMeta
          postType={post.postType}
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
        />
      </span>
    </Link>
  )
}

/** Tablet: foto 16:10 arriba · md hasta lg */
function TabletSideCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="ix-host group flex flex-col gap-3 text-ink no-underline"
    >
      <Cover post={post} className="aspect-[16/10]" />
      <Label>{post.category?.name ?? ''}</Label>
      <span className="line-clamp-3 font-serif text-[21px] leading-[1.25] text-navy">
        {post.title}
      </span>
      <PostMeta
        postType={post.postType}
        publishedAt={post.publishedAt}
        readingMinutes={post.readingMinutes}
      />
      <CardLink>{blogSectionDefaults.readLabel}</CardLink>
    </Link>
  )
}

/** Escritorio: foto 220 + copy · lg+ */
function DesktopSideCard({ post }: { post: BlogPostSummary }) {
  return (
    <Link
      to={`/blog/${post.slug}`}
      className="ix-host group grid flex-1 grid-cols-[220px_minmax(0,1fr)] gap-7 text-ink no-underline"
    >
      <Cover post={post} className="min-h-[254px]" />
      <span className="flex flex-col items-start justify-center gap-2.5">
        <Label>{post.category?.name ?? ''}</Label>
        <span className="line-clamp-3 font-serif text-2xl leading-[1.25] text-navy">
          {post.title}
        </span>
        <span className="line-clamp-2 text-[15px] leading-[1.65] text-muted">
          {post.excerpt}
        </span>
        <PostMeta
          postType={post.postType}
          publishedAt={post.publishedAt}
          readingMinutes={post.readingMinutes}
        />
        <CardLink>{blogSectionDefaults.readLabel}</CardLink>
      </span>
    </Link>
  )
}

export function HomeBlog() {
  const { data: posts = [], isLoading } = useLatestPosts(3)

  if (!isLoading && posts.length === 0) return null

  const [featured, ...side] = posts
  const {
    eyebrow,
    title,
    linkLabel,
    linkHref,
  } = blogSectionDefaults

  return (
    <section className="section-y">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6 lg:mb-12">
          <div className="flex max-w-[720px] flex-col gap-[18px]">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="h2-section">{title}</h2>
          </div>
          <div className="w-full shrink-0 md:w-auto">
            <Button asChild variant="primary" className="w-full md:w-auto">
              <Link to={linkHref}>
                <ButtonLabel>{linkLabel}</ButtonLabel>
              </Link>
            </Button>
          </div>
        </Reveal>

        {isLoading || !featured ? (
          <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-8">
            <div
              className="min-h-[440px] animate-pulse bg-tint md:min-h-[460px] lg:min-h-[540px]"
              aria-hidden="true"
            />
            <div className="flex flex-col gap-5 md:grid md:grid-cols-2 md:gap-7 lg:flex lg:flex-col lg:gap-8">
              <HomeBlogSideSkeleton />
              <HomeBlogSideSkeleton />
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-7 md:gap-7 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,1fr)] lg:gap-8">
            <Reveal variant="card" index={0}>
              <FeaturedCard post={featured} />
            </Reveal>

            {side.length > 0 ? (
              <>
                {/* Móvil */}
                <div className="flex flex-col gap-5 md:hidden">
                  {side.map((post, i) => (
                    <Reveal key={post.id} variant="card" index={i + 1}>
                      <CompactSideCard post={post} />
                    </Reveal>
                  ))}
                </div>

                {/* Tablet */}
                <div className="hidden grid-cols-2 gap-7 md:grid lg:hidden">
                  {side.map((post, i) => (
                    <Reveal key={post.id} variant="card" index={i + 1}>
                      <TabletSideCard post={post} />
                    </Reveal>
                  ))}
                </div>

                {/* Escritorio */}
                <div className="hidden flex-col gap-8 lg:flex">
                  {side.map((post, i) => (
                    <Reveal key={post.id} variant="card" index={i + 1}>
                      <DesktopSideCard post={post} />
                    </Reveal>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        )}
      </div>
    </section>
  )
}
