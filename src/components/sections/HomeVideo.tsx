import { Link } from 'react-router-dom'

import { YouTubeLite } from '@/components/media/YouTubeLite'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import {
  formatVideoMinutes,
  HOME_VIDEO_TEXT,
  homeVideoSection,
  MEDIA_VIDEOS,
} from '@/content/media'

export function HomeVideo() {
  const video = MEDIA_VIDEOS[0]
  if (!video) return null

  const { eyebrow, ctaLabel, ctaHref } = homeVideoSection

  return (
    <section className="section-y bg-tint">
      <div className="wrap grid grid-cols-1 items-start gap-8 md:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] md:items-stretch md:gap-8 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
        {/* Eyebrow solo móvil (orden: eyebrow → video → texto); sin Reveal propio */}
        <div className="md:hidden">
          <Eyebrow>{eyebrow}</Eyebrow>
        </div>

        <Reveal
          index={0}
          className="flex w-full md:min-h-[200px] lg:min-h-[320px]"
        >
          <YouTubeLite
            video={video}
            className="aspect-video w-full md:aspect-auto md:h-full md:min-h-[200px] md:flex-1 lg:min-h-[320px]"
          />
        </Reveal>

        <Reveal
          index={1}
          className="flex flex-col items-start gap-[18px] md:justify-center md:gap-3.5 lg:gap-5"
        >
          <Eyebrow className="hidden md:inline-flex">{eyebrow}</Eyebrow>
          <h2 className="font-serif text-2xl font-medium leading-[1.25] text-navy md:text-[26px] md:leading-[1.2] lg:text-[34px] lg:leading-[1.2]">
            {video.title}
          </h2>
          {/* Párrafo: móvil y escritorio; oculto en tablet */}
          <p className="m-0 text-[15px] leading-[1.75] text-ink md:hidden lg:block lg:text-base lg:leading-[1.8]">
            {HOME_VIDEO_TEXT}
          </p>
          <span className="inline-flex flex-wrap items-center gap-2.5 text-[13px] leading-none text-muted">
            <strong className="font-semibold text-navy">{video.source}</strong>
            <span
              aria-hidden="true"
              className="inline-block h-3 w-px shrink-0 bg-navy/45"
            />
            <span>
              {video.date} · {formatVideoMinutes(video.duration)}
            </span>
          </span>
          <Button asChild variant="primary" className="mt-1.5 w-full sm:w-auto">
            <Link to={ctaHref}>
              <ButtonLabel>{ctaLabel}</ButtonLabel>
            </Link>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
