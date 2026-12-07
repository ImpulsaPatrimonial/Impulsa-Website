import { Link } from 'react-router-dom'

import { PostMeta } from '@/components/blog/PostMeta'
import { CardLink } from '@/components/sections/CardLink'
import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import { Label } from '@/components/sections/Label'
import { blogSectionDefaults, type PostType } from '@/content/blog'
import { cn } from '@/lib/utils'

type PostCardProps = {
  href: string
  category: string
  title: string
  postType: PostType
  publishedAt: string
  readingMinutes: number
  image?: string
  imageAlt?: string
  className?: string
}

export function PostCard({
  href,
  category,
  title,
  postType,
  publishedAt,
  readingMinutes,
  image,
  imageAlt,
  className,
}: PostCardProps) {
  return (
    <Link
      to={href}
      className={cn(
        'ix-host group flex flex-col gap-2.5 text-ink no-underline md:gap-3.5',
        className,
      )}
    >
      <span className="relative block aspect-[16/10] overflow-hidden lg:aspect-auto lg:h-[230px]">
        {image ? (
          <img
            src={image}
            alt={imageAlt ?? ''}
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-600 group-hover:scale-[1.03]"
            width={640}
            height={460}
            loading="lazy"
          />
        ) : (
          <ImagePlaceholder className="absolute inset-0 h-full w-full" />
        )}
      </span>
      <Label>{category}</Label>
      <span className="font-serif text-[21px] leading-[1.3] text-navy transition-colors group-hover:text-brand md:text-2xl">
        {title}
      </span>
      <PostMeta
        postType={postType}
        publishedAt={publishedAt}
        readingMinutes={readingMinutes}
      />
      <CardLink>{blogSectionDefaults.readLabel}</CardLink>
    </Link>
  )
}
