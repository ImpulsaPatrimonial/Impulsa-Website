import { useMemo } from 'react'
import { Link, useParams } from 'react-router-dom'

import { ArticleBody } from '@/components/blog/ArticleBody'
import { ArticleToc } from '@/components/blog/ArticleToc'
import { PostCardSkeleton } from '@/components/blog/PostCardSkeleton'
import { ShareButtons } from '@/components/blog/ShareButtons'
import { CardScroller } from '@/components/sections/CardScroller'
import { CtaSection } from '@/components/sections/CtaSection'
import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import { Label } from '@/components/sections/Label'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { PostCard } from '@/components/sections/PostCard'
import { SectionHeader } from '@/components/sections/SectionHeader'
import { Seo } from '@/components/sections/Seo'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { blogArticle } from '@/content/blog'
import { heroes } from '@/content/heroes'
import { site } from '@/content/site'
import { processArticleHtml } from '@/lib/article-html'
import { formatLongDate } from '@/lib/format-date'
import { absoluteUrl } from '@/lib/seo'
import { usePost, useRelatedPosts } from '@/hooks/queries/usePosts'
import NotFound from '@/pages/NotFound'
import heroImage from '@/assets/images/hero-blog.jpg'

export default function BlogPost() {
  const { slug } = useParams<{ slug: string }>()
  const { data: post, isLoading, isError } = usePost(slug)
  const { data: related = [], isLoading: loadingRelated } = useRelatedPosts(
    post ?? null,
    3,
  )

  const processed = useMemo(
    () => (post ? processArticleHtml(post.contentHtml) : null),
    [post],
  )

  if (!isLoading && (isError || !post)) {
    return <NotFound />
  }

  if (isLoading || !post || !processed) {
    return (
      <>
        <Seo title="Artículo" path={`/blog/${slug ?? ''}`} />
        <PageHero
          badge="Blog"
          title="…"
          image={heroImage}
          imageClassName={heroes.blogPost.imageClassName}
          overlay={heroes.blogPost.overlay}
          titleClassName="text-[30px] md:text-[40px] lg:text-[52px] xl:text-[52px]"
        />
        <section className="wrap py-20">
          <div className="flex flex-col gap-6">
            <div className="h-8 w-3/4 animate-pulse bg-tint" />
            <div className="h-4 w-1/2 animate-pulse bg-tint" />
            <div className="aspect-video animate-pulse bg-tint" />
          </div>
        </section>
      </>
    )
  }

  const path = `/blog/${post.slug}`
  const description = post.seoDescription ?? post.excerpt
  const seoTitle = post.seoTitle ?? post.title
  const categoryHref = post.category
    ? `/blog?categoria=${encodeURIComponent(post.category.slug)}`
    : '/blog'

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: post.title,
      description,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: {
        '@type': 'Person',
        name: post.authorName,
      },
      publisher: {
        '@type': 'Organization',
        name: site.legalName,
      },
      mainEntityOfPage: absoluteUrl(path),
      image: post.coverImageUrl
        ? absoluteUrl(post.coverImageUrl)
        : absoluteUrl('/og-default.png'),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: absoluteUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: absoluteUrl('/blog'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: post.title,
          item: absoluteUrl(path),
        },
      ],
    },
  ]

  return (
    <>
      <Seo
        title={seoTitle}
        description={description}
        path={path}
        type="article"
        publishedTime={post.publishedAt}
        modifiedTime={post.updatedAt}
        authorName={post.authorName}
        image={post.coverImageUrl ?? undefined}
        jsonLd={jsonLd}
      />

      <PageHero
        badge={post.category?.name ?? 'Blog'}
        badgeHref={categoryHref}
        title={post.title}
        image={heroImage}
        imageClassName={heroes.blogPost.imageClassName}
        overlay={heroes.blogPost.overlay}
        titleClassName="text-[30px] md:text-[40px] lg:text-[52px] xl:text-[52px]"
      />

      {/* Entradilla + autor; compartir en fila bajo lg */}
      <section className="py-10 lg:pb-12 lg:pt-[72px]">
        <div className="mx-auto flex max-w-[940px] flex-col gap-6 px-5 md:px-8 lg:gap-7">
          <Reveal
            index={0}
            as="p"
            className="m-0 font-serif text-xl leading-[1.5] text-navy lg:text-[26px]"
          >
            {post.excerpt}
          </Reveal>
          <Reveal
            index={1}
            className="flex flex-wrap items-center gap-3 border-y border-line py-[18px] text-[13px] text-muted lg:gap-4 lg:text-sm"
          >
            {/* DECISIÓN: avatar circular explícito (rounded-full) como en el HTML. */}
            <ImagePlaceholder className="size-11 shrink-0 rounded-full lg:size-12" />
            <span className="leading-[1.5]">
              <strong className="text-sm text-navy lg:text-[15px]">
                {post.authorName}
              </strong>
              <br />
              {post.authorRole} · {formatLongDate(post.publishedAt)} ·{' '}
              {post.readingMinutes} min
            </span>
          </Reveal>
          <Reveal
            index={2}
            className="flex flex-wrap items-center gap-2 lg:hidden"
          >
            <Label className="mr-1.5">{blogArticle.shareLabel}</Label>
            <ShareButtons title={post.title} path={path} />
          </Reveal>
        </div>
      </section>

      <section className="pb-7 lg:pb-[72px]">
        <div className="wrap">
          <Reveal className="relative aspect-video w-full overflow-hidden">
            {post.coverImageUrl ? (
              <img
                src={post.coverImageUrl}
                alt={post.coverImageAlt ?? ''}
                className="absolute inset-0 h-full w-full object-cover"
                width={1140}
                height={640}
              />
            ) : (
              <ImagePlaceholder className="absolute inset-0 h-full w-full" />
            )}
          </Reveal>
        </div>
      </section>

      <section className="pb-16 lg:pb-24">
        <div className="wrap flex flex-col items-start gap-0 lg:flex-row lg:flex-wrap lg:gap-[72px]">
          <ArticleToc
            items={processed.toc}
            title={post.title}
            path={path}
          />
          <Reveal>
            <ArticleBody
              post={post}
              beforeHtml={processed.beforeHtml}
              afterHtml={processed.afterHtml}
            />
          </Reveal>
        </div>
      </section>

      {/* DECISIÓN: relacionados a mano (no BlogSection) para excluir el actual vía useRelatedPosts. */}
      <section className="section-y">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow={blogArticle.relatedEyebrow}
              title={blogArticle.relatedTitle}
              className="mb-8 lg:mb-12"
              action={
                <Button asChild variant="primary" className="w-full md:w-auto">
                  <Link to="/blog">
                    <ButtonLabel>{blogArticle.relatedLink}</ButtonLabel>
                  </Link>
                </Button>
              }
            />
          </Reveal>
          <CardScroller label={blogArticle.relatedTitle}>
            {loadingRelated
              ? Array.from({ length: 3 }, (_, i) => (
                  <PostCardSkeleton key={i} />
                ))
              : related.map((item, i) => (
                  <Reveal key={item.id} variant="card" index={i}>
                    <PostCard
                      href={`/blog/${item.slug}`}
                      category={item.category?.name ?? ''}
                      title={item.title}
                      postType={item.postType}
                      publishedAt={item.publishedAt}
                      readingMinutes={item.readingMinutes}
                      image={item.coverImageUrl ?? undefined}
                      imageAlt={item.coverImageAlt ?? undefined}
                    />
                  </Reveal>
                ))}
          </CardScroller>
        </div>
      </section>

      <CtaSection title={blogArticle.cta.title} text={blogArticle.cta.text} />
    </>
  )
}
