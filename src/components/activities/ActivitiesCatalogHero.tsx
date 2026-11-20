import { Reveal } from '@/components/motion/Reveal'
import { activitiesCatalog } from '@/content/activities-catalog'
import { resolveActivityImage } from '@/lib/activity-images'
import type { ActivitySummary } from '@/types/activity'

type ActivitiesCatalogHeroProps = {
  mosaic: ActivitySummary[]
}

function objectPosition(position?: string): string {
  if (!position) return 'center'
  return position
}

export function ActivitiesCatalogHero({ mosaic }: ActivitiesCatalogHeroProps) {
  const mobileTiles = mosaic.slice(0, 3)
  const desktopTiles = mosaic.slice(0, 5)

  return (
    <section className="relative flex min-h-[520px] items-end overflow-hidden bg-navy-deep text-white md:min-h-[560px]">
      <div
        aria-hidden="true"
        className="absolute inset-0 grid grid-cols-3 gap-[2px] bg-navy-deep lg:hidden"
      >
        {mobileTiles.map((activity) => {
          const src = resolveActivityImage(activity.cardImageUrl)
          if (!src) return <div key={activity.id} className="bg-navy" />
          return (
            <img
              key={activity.id}
              src={src}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: objectPosition(activity.heroImagePosition) }}
              width={400}
              height={560}
            />
          )
        })}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden grid-cols-5 gap-[2px] bg-navy-deep lg:grid"
      >
        {desktopTiles.map((activity) => {
          const src = resolveActivityImage(activity.cardImageUrl)
          if (!src) return <div key={activity.id} className="bg-navy" />
          return (
            <img
              key={activity.id}
              src={src}
              alt=""
              className="h-full w-full object-cover"
              style={{ objectPosition: objectPosition(activity.heroImagePosition) }}
              width={400}
              height={560}
            />
          )
        })}
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,.8)_0%,rgba(12,28,52,.5)_40%,rgba(12,28,52,.93)_100%)]"
      />

      <div className="wrap relative z-[1] flex w-full flex-col gap-5 pb-12 pt-[140px] md:pb-16 md:pt-[180px]">
        <div className="flex max-w-[820px] flex-col gap-5">
          <Reveal variant="hero" index={0}>
            <span className="hero-badge">
              <span aria-hidden="true" className="size-1.5 bg-sky" />
              {activitiesCatalog.heroBadge}
            </span>
          </Reveal>
          <Reveal
            variant="hero"
            index={1}
            as="h1"
            className="font-serif text-[40px] font-normal leading-[1.08] tracking-[-0.01em] text-white md:text-[56px]"
          >
            {activitiesCatalog.heroTitle}
          </Reveal>
          <Reveal variant="hero" index={2}>
            <p className="m-0 max-w-[640px] text-lg leading-[1.7] text-on-dark">
              {activitiesCatalog.heroText}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
