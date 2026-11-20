import { useMemo, useState } from 'react'

import { YouTubeLite } from '@/components/media/YouTubeLite'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import {
  blogMediaSection,
  MEDIA_VIDEOS,
  type MediaVideo,
} from '@/content/media'

function ActiveMeta({ video }: { video: MediaVideo }) {
  return (
    <span className="inline-flex flex-wrap items-center gap-2.5 text-[13px] leading-none text-muted">
      <strong className="font-semibold text-navy">{video.source}</strong>
      <span
        aria-hidden="true"
        className="inline-block h-3 w-px shrink-0 bg-navy/45"
      />
      <span>{video.date}</span>
    </span>
  )
}

function ListRow({
  video,
  onSelect,
}: {
  video: MediaVideo
  onSelect: (id: string) => void
}) {
  return (
    <button
      type="button"
      onClick={() => onSelect(video.id)}
      className="group grid w-full grid-cols-[140px_minmax(0,1fr)] items-center gap-4 text-left text-ink lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-6"
      aria-label={`Reproducir: ${video.title}`}
    >
      {/* DECISIÓN: play xs en &lt; lg y sm en escritorio (dos miniaturas, mismo asset). */}
      <span className="relative block lg:hidden">
        <YouTubeLite video={video} size="xs" preview className="pointer-events-none" />
      </span>
      <span className="relative hidden lg:block">
        <YouTubeLite video={video} size="sm" preview className="pointer-events-none" />
      </span>
      <span className="flex flex-col gap-1.5 lg:gap-2.5">
        <span className="font-serif text-[17px] leading-[1.3] text-navy lg:text-[21px]">
          {video.title}
        </span>
        <span className="text-xs text-muted lg:text-[13px]">
          <strong className="font-semibold text-navy">{video.source}</strong>
          {' · '}
          {video.date}
        </span>
      </span>
    </button>
  )
}

export function MediaSection() {
  const initial = MEDIA_VIDEOS[0]
  const [activeId, setActiveId] = useState(initial?.id ?? '')
  const [autoplay, setAutoplay] = useState(false)

  const active = useMemo(
    () => MEDIA_VIDEOS.find((v) => v.id === activeId) ?? initial,
    [activeId, initial],
  )
  const others = useMemo(
    () => MEDIA_VIDEOS.filter((v) => v.id !== active?.id),
    [active?.id],
  )

  if (!active) return null

  const { eyebrow, title, lead } = blogMediaSection

  const select = (id: string) => {
    setActiveId(id)
    setAutoplay(true)
  }

  return (
    <section
      id="medios"
      className="scroll-mt-[76px] bg-white pb-[72px] pt-2 md:scroll-mt-[82px] lg:scroll-mt-[100px] lg:pb-[112px]"
    >
      <div className="wrap">
        <Reveal className="mb-10 flex flex-col gap-4 md:mb-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6 lg:mb-14">
          <div className="flex max-w-[640px] flex-col gap-[18px]">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 className="h2-section">{title}</h2>
          </div>
          <p className="lead m-0 max-w-[440px] text-ink">{lead}</p>
        </Reveal>

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12">
          <Reveal index={0} className="flex flex-col gap-4 md:gap-5">
            <YouTubeLite key={active.id} video={active} autoplay={autoplay} />
            <span className="font-serif text-[21px] leading-[1.3] text-navy lg:text-[28px] lg:leading-[1.25]">
              {active.title}
            </span>
            <ActiveMeta video={active} />
          </Reveal>

          <div className="flex flex-col gap-5 lg:gap-9">
            {others.map((video, i) => (
              <Reveal key={video.id} variant="card" index={i}>
                <ListRow video={video} onSelect={select} />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
