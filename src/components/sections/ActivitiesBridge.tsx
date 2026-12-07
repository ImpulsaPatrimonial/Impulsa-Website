import { useLayoutEffect, useRef } from 'react'
import { Link } from 'react-router-dom'

import { ExpertiseCard } from '@/components/about/ExpertiseCard'
import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { activitiesCatalog } from '@/content/activities-catalog'
import { usePldBridgeActivities } from '@/hooks/queries/useActivities'
import { resolveActivityImage } from '@/lib/activity-images'
import type { Service } from '@/content/services'

type ActivitiesBridgeProps = {
  /** Título/texto opcionales del servicio; el puente se muestra siempre en PLD. */
  data?: Service['activitiesBridge']
}

function objectPosition(position?: string): string {
  if (!position) return 'center'
  return position
}

export function ActivitiesBridge({ data }: ActivitiesBridgeProps) {
  const { data: activities = [], isLoading } = usePldBridgeActivities()
  const scrollerRef = useRef<HTMLDivElement>(null)

  const title = data?.title || activitiesCatalog.pldTitle

  useLayoutEffect(() => {
    const el = scrollerRef.current
    if (!el) return
    el.scrollLeft = 0
  }, [activities])

  return (
    <section className="section-y">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6">
          <div className="flex max-w-[720px] flex-col gap-[18px]">
            <Eyebrow>{activitiesCatalog.pldEyebrow}</Eyebrow>
            <h2 className="h2-section">{title}</h2>
          </div>
          <div className="w-full shrink-0 md:w-auto">
            <Button asChild variant="primary" className="w-full md:w-auto">
              <Link to="/actividades-vulnerables">
                <ButtonLabel>{activitiesCatalog.verTodas}</ButtonLabel>
              </Link>
            </Button>
          </div>
        </Reveal>

        {/*
          Móvil: dentro del .wrap (mismo origen que el botón). Solo sangra a la
          derecha (-mr-5) para el scroll; la 1ª tarjeta hereda el padding del wrap.
        */}
        {isLoading ? (
          <div
            className="-mr-5 flex gap-4 overflow-x-auto pr-5 md:hidden"
            aria-hidden
          >
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className="h-[420px] w-[298px] shrink-0 animate-pulse bg-tint"
              />
            ))}
          </div>
        ) : (
          <div
            ref={scrollerRef}
            role="list"
            aria-label={title}
            className="no-scrollbar -mr-5 flex snap-x snap-mandatory gap-4 overflow-x-auto pr-5 md:hidden"
          >
            {activities.map((activity, index) => {
              const image = resolveActivityImage(activity.cardImageUrl)
              return (
                <div
                  key={activity.id}
                  role="listitem"
                  className="h-[420px] w-[298px] shrink-0 snap-start"
                >
                  <Reveal variant="card" index={index} className="h-full">
                    <ExpertiseCard
                      className="h-full min-h-[420px]"
                      title={activity.name}
                      description={activity.cardSummary}
                      href={`/actividades-vulnerables/${activity.slug}`}
                      image={image}
                      imageAlt={activity.heroImageAlt ?? activity.name}
                      objectPosition={objectPosition(
                        activity.heroImagePosition,
                      )}
                      icon={activity.cardIcon}
                    />
                  </Reveal>
                </div>
              )
            })}
          </div>
        )}

        {isLoading ? (
          <div className="hidden gap-7 md:grid md:grid-cols-3" aria-hidden>
            {Array.from({ length: 3 }, (_, i) => (
              <div
                key={i}
                className="min-h-[440px] animate-pulse bg-tint lg:min-h-[540px]"
              />
            ))}
          </div>
        ) : (
          <div className="hidden gap-7 md:grid md:grid-cols-3">
            {activities.map((activity, i) => {
              const image = resolveActivityImage(activity.cardImageUrl)
              return (
                <Reveal key={activity.id} variant="card" index={i}>
                  <ExpertiseCard
                    title={activity.name}
                    description={activity.cardSummary}
                    href={`/actividades-vulnerables/${activity.slug}`}
                    image={image}
                    imageAlt={activity.heroImageAlt ?? activity.name}
                    objectPosition={objectPosition(activity.heroImagePosition)}
                    icon={activity.cardIcon}
                  />
                </Reveal>
              )
            })}
          </div>
        )}
      </div>
    </section>
  )
}
