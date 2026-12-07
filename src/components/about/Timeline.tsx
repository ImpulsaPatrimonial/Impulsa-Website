import { useEffect, useRef, useState, type ReactNode } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import type { TimelineItem } from '@/content/about'

type TimelineProps = {
  items: readonly TimelineItem[]
  className?: string
}

function withEmphasis(
  text: string,
  emphasized?: readonly string[],
): ReactNode {
  if (!emphasized || emphasized.length === 0) return text

  const parts: ReactNode[] = []
  let remaining = text
  let key = 0

  for (const phrase of emphasized) {
    const index = remaining.indexOf(phrase)
    if (index === -1) continue
    if (index > 0) parts.push(remaining.slice(0, index))
    parts.push(<em key={key}>{phrase}</em>)
    key += 1
    remaining = remaining.slice(index + phrase.length)
  }
  if (remaining) parts.push(remaining)
  return parts.length > 0 ? parts : text
}

/** Línea de tiempo animada de Trayectoria (docs/14 §3). */
export function Timeline({ items, className }: TimelineProps) {
  const rootRef = useRef<HTMLOListElement>(null)
  const reducedMotion = useReducedMotion()
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    if (reducedMotion || !rootRef.current) return

    const node = rootRef.current
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setPlaying(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [reducedMotion])

  return (
    <ol
      ref={rootRef}
      className={cn('tl', playing && 'is-playing', className)}
      aria-label="Hitos de la trayectoria"
    >
      {items.map((item, index) => {
        const isLast = index === items.length - 1
        return (
          <li key={`${item.year}-${index}`}>
            <span className="tl-r" aria-hidden="true">
              <span className={cn('tl-d', `d${index}`)} />
              {!isLast ? (
                <span className="tl-l">
                  <span className={cn('tl-f', `f${index}`)} />
                </span>
              ) : null}
            </span>
            <span className={cn('tl-y', `t${index}`)}>{item.year}</span>
            <span className={cn('tl-t', `t${index}`)}>
              {withEmphasis(
                item.text,
                'emphasized' in item ? item.emphasized : undefined,
              )}
            </span>
          </li>
        )
      })}
    </ol>
  )
}
