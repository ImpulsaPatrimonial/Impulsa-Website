import { POST_TYPE_LABEL, type PostType } from '@/content/blog'
import { formatLongDate } from '@/lib/format-date'
import { cn } from '@/lib/utils'

type PostMetaProps = {
  postType: PostType
  publishedAt: string
  readingMinutes: number
  /** `onDark`: tipo en blanco (tarjeta con foto a sangre). */
  tone?: 'default' | 'onDark'
  className?: string
}

export function PostMeta({
  postType,
  publishedAt,
  readingMinutes,
  tone = 'default',
  className,
}: PostMetaProps) {
  const onDark = tone === 'onDark'

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 text-[13px] leading-none',
        className,
      )}
    >
      <strong
        className={cn(
          'font-semibold',
          onDark ? 'text-white' : 'text-navy',
        )}
      >
        {POST_TYPE_LABEL[postType]}
      </strong>
      <span
        aria-hidden="true"
        className={cn(
          'inline-block h-3 w-px shrink-0',
          onDark ? 'bg-white/45' : 'bg-navy/45',
        )}
      />
      <span className={onDark ? 'text-white/80' : 'text-muted'}>
        {formatLongDate(publishedAt)} · {readingMinutes} min de lectura
      </span>
    </span>
  )
}
