import { useState } from 'react'

import type { MediaVideo } from '@/content/media'
import { cn } from '@/lib/utils'

type YouTubeLiteProps = {
  video: MediaVideo
  size?: 'lg' | 'sm' | 'xs'
  /** Al montar, carga el iframe con autoplay (p. ej. al elegir otra fila). */
  autoplay?: boolean
  /**
   * Solo miniatura (sin clic ni iframe). Para filas de la lista de Medios,
   * donde el clic lo maneja el botón contenedor.
   */
  preview?: boolean
  className?: string
}

const PLAY = {
  lg: 'h-[72px] w-[72px]',
  sm: 'h-[52px] w-[52px]',
  xs: 'h-10 w-10',
} as const

function Thumb({
  video,
  size,
  interactive,
  onPlay,
}: {
  video: MediaVideo
  size: 'lg' | 'sm' | 'xs'
  interactive: boolean
  onPlay?: () => void
}) {
  const body = (
    <>
      <img
        src={video.thumb}
        alt=""
        loading="lazy"
        width={1280}
        height={720}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-[800ms] ease-ui group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,0)_50%,rgba(12,28,52,.55)_100%)]"
      />
      <span
        className={cn(
          'absolute left-1/2 top-1/2 z-[1] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center bg-white text-navy transition-[transform,background-color,color] duration-[400ms] ease-ui group-hover:scale-[1.08] group-hover:bg-navy group-hover:text-white motion-reduce:transition-none motion-reduce:group-hover:scale-100',
          PLAY[size],
        )}
      >
        <svg
          viewBox="0 0 24 24"
          className={size === 'xs' ? 'h-4 w-4' : 'h-[22px] w-[22px]'}
          aria-hidden="true"
        >
          <path d="M8 5.5v13l11-6.5z" fill="currentColor" />
        </svg>
      </span>
      <span
        className={cn(
          'absolute z-[1] bg-[rgba(12,28,52,.85)] px-2 py-[3px] text-xs font-semibold tracking-[.04em] text-white',
          size === 'xs'
            ? 'bottom-1.5 right-1.5 text-[10px]'
            : 'bottom-3 right-3.5',
        )}
      >
        {video.duration}
      </span>
    </>
  )

  if (!interactive) {
    return <span className="absolute inset-0 block">{body}</span>
  }

  return (
    <button
      type="button"
      onClick={onPlay}
      className="absolute inset-0 h-full w-full"
      aria-label={`Reproducir video: ${video.title}`}
    >
      {body}
    </button>
  )
}

export function YouTubeLite({
  video,
  size = 'lg',
  autoplay = false,
  preview = false,
  className,
}: YouTubeLiteProps) {
  const [on, setOn] = useState(autoplay && !preview)

  return (
    <div
      className={cn(
        'group relative aspect-video overflow-hidden bg-navy-deep',
        className,
      )}
    >
      {on && !preview ? (
        <iframe
          className="absolute inset-0 h-full w-full"
          src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&rel=0&modestbranding=1`}
          title={video.title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <Thumb
          video={video}
          size={size}
          interactive={!preview}
          onPlay={() => setOn(true)}
        />
      )}
    </div>
  )
}
