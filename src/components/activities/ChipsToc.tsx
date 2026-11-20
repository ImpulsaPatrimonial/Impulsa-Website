import { useEffect, useRef, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

export type TocSection = { id: string; label: string }

type ChipsTocProps = {
  sections: TocSection[]
}

/**
 * Índice en chips sticky bajo el navbar (docs/11 §10).
 * Visible solo por debajo de lg; el aside de ActivityToc cubre lg+.
 * top = alto del navbar con scroll (60 / 66).
 */
export function ChipsToc({ sections }: ChipsTocProps) {
  const [active, setActive] = useState(sections[0]?.id)
  const barRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (sections.length === 0) return

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries
          .filter((e) => e.isIntersecting)
          .sort(
            (a, b) => a.boundingClientRect.top - b.boundingClientRect.top,
          )[0]
        if (hit) setActive(hit.target.id)
      },
      { rootMargin: '-140px 0px -55% 0px' },
    )

    for (const s of sections) {
      const el = document.getElementById(s.id)
      if (el) io.observe(el)
    }
    return () => io.disconnect()
  }, [sections])

  useEffect(() => {
    const bar = barRef.current
    const chip = bar?.querySelector<HTMLElement>(`[data-id="${active}"]`)
    if (!bar || !chip) return
    bar.scrollTo({
      left: chip.offsetLeft - (bar.clientWidth - chip.offsetWidth) / 2,
      behavior: reduce ? 'auto' : 'smooth',
    })
  }, [active, reduce])

  if (sections.length === 0) return null

  return (
    <nav
      aria-label="Contenido de la página"
      className="sticky top-[60px] z-30 border-y border-line bg-white/95 backdrop-blur md:top-[66px] lg:hidden"
    >
      <div
        ref={barRef}
        className="wrap no-scrollbar relative flex gap-2 overflow-x-auto !py-2.5"
      >
        {sections.map((s) => (
          <a
            key={s.id}
            href={`#${s.id}`}
            data-id={s.id}
            aria-current={active === s.id ? 'true' : undefined}
            className={cn(
              'ix-host inline-flex min-h-10 shrink-0 items-center whitespace-nowrap px-3.5 text-[13px] no-underline',
              active === s.id
                ? 'bg-navy font-semibold text-white'
                : 'bg-tint font-medium text-navy',
            )}
          >
            {s.label}
          </a>
        ))}
      </div>
    </nav>
  )
}
