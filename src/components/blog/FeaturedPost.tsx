import { Link } from 'react-router-dom'

import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import { Label } from '@/components/sections/Label'
import { blogListing } from '@/content/blog'
import { formatPostMeta } from '@/lib/format-date'
import type { BlogPostSummary } from '@/types/blog'

type FeaturedPostProps = {
  post: BlogPostSummary
}

export function FeaturedPost({ post }: FeaturedPostProps) {
  const categoryName = post.category?.name ?? ''

  return (
    <Link
      to={`/blog/${post.slug}`}
      className="grid grid-cols-1 bg-tint text-ink no-underline md:grid-cols-2"
    >
      <span className="relative block aspect-[16/10] md:aspect-auto md:min-h-[400px]">
        {post.coverImageUrl ? (
          <img
            src={post.coverImageUrl}
            alt={post.coverImageAlt ?? ''}
            className="absolute inset-0 h-full w-full object-cover"
            width={800}
            height={400}
            loading="lazy"
          />
        ) : (
          <ImagePlaceholder className="absolute inset-0 h-full w-full" />
        )}
      </span>
      <span className="flex flex-col justify-center gap-3 p-6 md:gap-[18px] md:p-12">
        <Label>
          {blogListing.featuredPrefix}
          {categoryName ? ` · ${categoryName}` : ''}
        </Label>
        <span className="font-serif text-2xl leading-[1.25] text-navy md:text-[36px] md:leading-[1.2]">
          {post.title}
        </span>
        <span className="text-[15px] leading-[1.7] md:text-base md:leading-[1.75]">
          {post.excerpt}
        </span>
        <span className="text-[13px] text-muted md:text-[13px]">
          {formatPostMeta(
            post.authorName,
            post.publishedAt,
            post.readingMinutes,
          )}
        </span>
      </span>
    </Link>
  )
}
