import { Children, useEffect, useRef, useState, type ReactNode } from 'react'

import { cn } from '@/lib/utils'

type CardScrollerProps = {
  children: ReactNode
  label: string
}

export function CardScroller({ children, label }: CardScrollerProps) {
  const ref = useRef<HTMLDivElement>(null)
  const items = Children.toArray(children)
  const [active, setActive] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const onScroll = () => {
      const first = el.firstElementChild as HTMLElement | null
      if (!first) return
      const step = first.offsetWidth + 16
      setActive(Math.min(items.length - 1, Math.round(el.scrollLeft / step)))
    }
    el.addEventListener('scroll', onScroll, { passive: true })
    return () => el.removeEventListener('scroll', onScroll)
  }, [items.length])

  return (
    <div>
      <div
        ref={ref}
        role="list"
        aria-label={label}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3 lg:gap-8"
      >
        {items.map((child, i) => (
          <div
            key={i}
            role="listitem"
            className="w-[85%] shrink-0 snap-start md:w-auto"
          >
            {child}
          </div>
        ))}
      </div>
      {items.length > 1 ? (
        <div aria-hidden="true" className="mt-5 flex gap-1.5 md:hidden">
          {items.map((_, i) => (
            <span
              key={i}
              className={cn(
                'h-0.5 w-7 transition-colors',
                i === active ? 'bg-navy' : 'bg-line',
              )}
            />
          ))}
        </div>
      ) : null}
    </div>
  )
}
