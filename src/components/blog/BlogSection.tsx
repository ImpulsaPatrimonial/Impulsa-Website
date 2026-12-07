import { Link } from 'react-router-dom'

import { CardScroller } from '@/components/sections/CardScroller'
import { PostCard } from '@/components/sections/PostCard'
import { SectionHeader } from '@/components/sections/SectionHeader'
import { PostCardSkeleton } from '@/components/blog/PostCardSkeleton'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { blogListing, blogSectionDefaults } from '@/content/blog'
import { usePosts } from '@/hooks/queries/usePosts'

type BlogSectionProps = {
  eyebrow?: string
  title?: string
  linkLabel?: string
  linkHref?: string
  /** Si se indica, filtra por categoría; si no, toma los más recientes. */
  categorySlug?: string
  limit?: number
  className?: string
}

export function BlogSection({
  eyebrow = blogSectionDefaults.eyebrow,
  title = blogSectionDefaults.title,
  linkLabel = blogSectionDefaults.linkLabel,
  linkHref = blogSectionDefaults.linkHref,
  categorySlug,
  limit = 3,
  className,
}: BlogSectionProps) {
  const { data, isLoading, isError } = usePosts({
    categorySlug,
    page: 1,
    pageSize: limit,
  })

  const posts = data?.items ?? []

  return (
    <section className={className ?? 'section-y'}>
      <div className="wrap">
        <Reveal>
          <SectionHeader
            eyebrow={eyebrow}
            title={title}
            className="mb-12"
            action={
              <Button asChild variant="primary" className="w-full md:w-auto">
                <Link to={linkHref}>
                  <ButtonLabel>{linkLabel}</ButtonLabel>
                </Link>
              </Button>
            }
          />
        </Reveal>
        <CardScroller label="Artículos del blog">
          {isError ? (
            <p className="m-0 text-[17px] leading-[1.8] text-ink">
              {blogListing.loadError}{' '}
              <Link to="/contacto" className="font-semibold text-brand no-underline hover:text-navy">
                {blogListing.loadErrorLink}
              </Link>
            </p>
          ) : isLoading ? (
            Array.from({ length: limit }, (_, i) => (
              <Reveal key={i} variant="card" index={i}>
                <PostCardSkeleton />
              </Reveal>
            ))
          ) : (
            posts.map((post, i) => (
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
            ))
          )}
        </CardScroller>
      </div>
    </section>
  )
}
