import { useEffect, useRef, useState } from 'react'

import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

type AppliesToVideoProps = {
  src: string
  poster: string
  /** Alto mínimo de escritorio (reserva CLS; se estira con la lista). */
  minHeight: number
  className?: string
}

function prefersSaveData() {
  if (typeof navigator === 'undefined' || !('connection' in navigator)) {
    return false
  }
  return Boolean(
    (navigator as Navigator & { connection?: { saveData?: boolean } })
      .connection?.saveData,
  )
}

export function AppliesToVideo({
  src,
  poster,
  minHeight,
  className,
}: AppliesToVideoProps) {
  const reducedMotion = useReducedMotion()
  const posterOnly = reducedMotion || prefersSaveData()
  const containerRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const [loadSrc, setLoadSrc] = useState(false)

  useEffect(() => {
    if (posterOnly) return
    const node = containerRef.current
    if (!node || !('IntersectionObserver' in window)) {
      setLoadSrc(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        if (entry.isIntersecting) setLoadSrc(true)

        const video = videoRef.current
        if (!video || !video.getAttribute('src')) return
        if (entry.isIntersecting) {
          void video.play().catch(() => {
            // Autoplay bloqueado: se queda el póster.
          })
        } else {
          video.pause()
        }
      },
      { rootMargin: '200px 0px', threshold: 0.01 },
    )

    observer.observe(node)
    return () => observer.disconnect()
  }, [posterOnly])

  useEffect(() => {
    if (posterOnly || !loadSrc) return
    const video = videoRef.current
    if (!video) return
    if (video.getAttribute('src') !== src) {
      video.src = src
      video.load()
    }
    video.muted = true
    video.defaultMuted = true
    void video.play().catch(() => {})
  }, [loadSrc, posterOnly, src])

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative mt-1 overflow-hidden bg-navy-deep',
        // Reserva de alto desde el inicio (sin CLS): 4:3 / 4:5 / min-height escritorio
        'aspect-[4/3] md:aspect-[4/5] lg:aspect-auto lg:h-full lg:min-h-[var(--who-min)]',
        className,
      )}
      style={{ ['--who-min' as string]: `${minHeight}px` }}
    >
      {posterOnly ? (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
          width={960}
          height={minHeight}
          loading="lazy"
        />
      ) : (
        <video
          ref={videoRef}
          poster={poster}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  )
}
