import { Link } from 'react-router-dom'

import { ExpertiseCard } from '@/components/about/ExpertiseCard'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { activityDetailUi } from '@/content/activities'
import { activitiesCatalog } from '@/content/activities-catalog'
import { resolveActivityImage } from '@/lib/activity-images'
import type { ActivitySummary } from '@/types/activity'

type OtherActivitiesProps = {
  activities: ActivitySummary[]
}

function objectPosition(position?: string): string {
  if (!position) return 'center'
  return position
}

export function OtherActivities({ activities }: OtherActivitiesProps) {
  if (activities.length === 0) return null

  return (
    <section className="section-y bg-tint">
      <div className="wrap">
        <Reveal className="mb-8 flex flex-col gap-4 md:mb-12 md:flex-row md:flex-wrap md:items-end md:justify-between md:gap-6">
          <div className="flex flex-col gap-[18px]">
            <Eyebrow>{activityDetailUi.otherEyebrow}</Eyebrow>
            <h2 className="h2-section">{activityDetailUi.otherTitle}</h2>
          </div>
          <div className="w-full shrink-0 md:w-auto">
            <Button asChild variant="primary" className="w-full md:w-auto">
              <Link to="/actividades-vulnerables">
                <ButtonLabel>{activitiesCatalog.verTodas}</ButtonLabel>
              </Link>
            </Button>
          </div>
        </Reveal>
        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {activities.map((activity, i) => {
            const image = resolveActivityImage(activity.cardImageUrl)
            return (
              <Reveal key={activity.id} variant="card" index={i}>
                <ExpertiseCard
                  title={activity.name}
                  description={activity.cardSummary || activity.summary}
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
      </div>
    </section>
  )
}
