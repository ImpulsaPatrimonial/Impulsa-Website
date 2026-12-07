import { ChevronRight } from 'lucide-react'
import { Link } from 'react-router-dom'

import { resolveActivityIcon } from '@/lib/activity-icons'
import { resolveActivityImage } from '@/lib/activity-images'
import { cn } from '@/lib/utils'
import type { ActivitySummary } from '@/types/activity'

type ActivityListRowProps = {
  activity: ActivitySummary
  className?: string
}

export function ActivityListRow({ activity, className }: ActivityListRowProps) {
  const image = resolveActivityImage(activity.cardImageUrl)
  const Icon = resolveActivityIcon(activity.cardIcon)

  return (
    <Link
      to={`/actividades-vulnerables/${activity.slug}`}
      className={cn(
        'grid min-h-[76px] grid-cols-[56px_minmax(0,1fr)_18px] items-center gap-3.5 border-t border-line py-2.5 text-navy no-underline active:bg-tint',
        className,
      )}
    >
      {image ? (
        <img
          src={image}
          alt=""
          width={56}
          height={56}
          loading="lazy"
          className="size-14 object-cover"
          style={{
            objectPosition: activity.heroImagePosition ?? 'center',
          }}
        />
      ) : (
        <span
          aria-hidden="true"
          className="relative flex size-14 items-center justify-center overflow-hidden bg-[linear-gradient(140deg,#2C5283_0%,#16325B_55%,#0E2342_100%)] before:absolute before:inset-0 before:bg-[repeating-linear-gradient(115deg,rgba(255,255,255,.035)_0_2px,transparent_2px_22px)]"
        >
          <Icon
            width={26}
            height={26}
            strokeWidth={1.2}
            className="relative text-sky/70"
          />
        </span>
      )}
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-snug text-navy">
          {activity.name}
        </span>
        <span className="mt-0.5 block truncate text-[13px] leading-snug text-muted">
          {activity.cardSummary}
        </span>
      </span>
      <ChevronRight
        width={18}
        height={18}
        strokeWidth={2}
        className="text-brand"
        aria-hidden="true"
      />
    </Link>
  )
}
