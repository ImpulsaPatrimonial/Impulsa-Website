import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

import { CardLink } from '@/components/sections/CardLink'
import { Eyebrow } from '@/components/sections/Eyebrow'
import {
  methodologyIntro,
  methodologySteps,
  type MethodStep,
} from '@/content/methodology'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

const TONE_BG: Record<MethodStep['tone'], string> = {
  tint: 'bg-tint text-ink',
  'tint-2': 'bg-tint-2 text-ink',
  'tint-3': 'bg-tint-3 text-[#2A3441]',
  navy: 'bg-navy text-on-dark',
}

const NUMBER_COLOR: Record<MethodStep['tone'], string> = {
  tint: 'text-brand',
  'tint-2': 'text-brand',
  'tint-3': 'text-navy',
  navy: 'text-sky',
}

type MethodologyStepsProps = {
  className?: string
}

export function MethodologySteps({ className }: MethodologyStepsProps) {
  const reducedMotion = useReducedMotion()
  // Estado "in" en React (docs/04 §6): animación escalonada de altura solo en lg+.
  const [inAnim, setInAnim] = useState(false)
  const [mobileInView, setMobileInView] = useState(false)
  const gridRef = useRef<HTMLDivElement>(null)
  const timerRef = useRef<number>(0)

  useEffect(() => {
    if (reducedMotion) {
      setMobileInView(true)
      return
    }

    const el = gridRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setMobileInView(true)
      return
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setMobileInView(true)
          observer.disconnect()
        }
      },
      { threshold: 0.2 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [reducedMotion])

  useEffect(() => {
    if (reducedMotion) {
      setInAnim(true)
      return
    }

    const el = gridRef.current
    if (!el || !('IntersectionObserver' in window)) {
      setInAnim(true)
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio >= 0.35) {
            if (!timerRef.current) {
              timerRef.current = window.setTimeout(() => {
                timerRef.current = 0
                setInAnim(true)
              }, 1500)
            }
          } else if (!entry.isIntersecting) {
            if (timerRef.current) {
              window.clearTimeout(timerRef.current)
              timerRef.current = 0
            }
            setInAnim(false)
          }
        })
      },
      { threshold: [0, 0.35] },
    )

    observer.observe(el)
    return () => {
      observer.disconnect()
      if (timerRef.current) window.clearTimeout(timerRef.current)
    }
  }, [reducedMotion])

  return (
    <section className={cn('pb-[120px] pt-[88px]', className)}>
      <div className="wrap">
        <div className="relative">
          <div className="mb-10 flex flex-col gap-[18px] max-lg:static lg:absolute lg:left-0 lg:top-0 lg:z-[1] lg:mb-0 lg:w-[calc(50%-10px)]">
            <Eyebrow>{methodologyIntro.eyebrow}</Eyebrow>
            <h2 className="h2-section">{methodologyIntro.title}</h2>
            <p className="lead m-0 max-w-[480px] text-ink">
              {methodologyIntro.description}
            </p>
          </div>

          <div
            ref={gridRef}
            className={cn(
              'met grid grid-cols-1 items-end gap-5 md:grid-cols-2 lg:min-h-[712px] lg:grid-cols-4',
              inAnim && 'met-in',
            )}
          >
            {methodologySteps.map((step, i) => (
              <div
                key={step.number}
                className={cn(
                  'mc flex flex-col justify-between gap-5 overflow-hidden p-8',
                  step.linkLabel && step.linkHref && 'ix-host',
                  TONE_BG[step.tone],
                  'max-lg:transition-[opacity,transform] max-lg:duration-500 max-lg:ease-out motion-reduce:max-lg:transition-none',
                  !reducedMotion &&
                    !mobileInView &&
                    'max-lg:translate-y-3 max-lg:opacity-0',
                  (reducedMotion || mobileInView) &&
                    'max-lg:translate-y-0 max-lg:opacity-100',
                )}
                style={
                  reducedMotion
                    ? undefined
                    : { transitionDelay: `${i * 120}ms` }
                }
              >
                <span
                  className={cn(
                    'font-serif text-[56px] leading-none',
                    NUMBER_COLOR[step.tone],
                  )}
                >
                  {step.number}
                </span>
                <div className="mcx flex flex-col gap-2.5">
                  <strong
                    className={cn(
                      step.tone === 'navy'
                        ? 'text-xl text-white'
                        : 'text-lg text-navy',
                    )}
                  >
                    {step.title}
                  </strong>
                  <span className="text-[15px] leading-[1.7]">{step.text}</span>
                  {step.linkLabel && step.linkHref ? (
                    <Link
                      to={step.linkHref}
                      className="ix-host mt-2 self-start no-underline"
                    >
                      <CardLink tone="light">{step.linkLabel}</CardLink>
                    </Link>
                  ) : null}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
