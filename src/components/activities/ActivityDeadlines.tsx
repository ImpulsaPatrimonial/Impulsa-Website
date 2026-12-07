import { ActivityBlock } from '@/components/activities/ActivityBlock'
import { Reveal } from '@/components/motion/Reveal'
import { activityDetailUi } from '@/content/activities'
import type { ActivityDeadline } from '@/types/activity'

type ActivityDeadlinesProps = {
  deadlines: ActivityDeadline[]
}

export function ActivityDeadlines({ deadlines }: ActivityDeadlinesProps) {
  if (deadlines.length === 0) return null

  return (
    <ActivityBlock id="plazos" title={activityDetailUi.sectionTitles.plazos}>
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
        {deadlines.map((item, index) => (
          <Reveal key={`${item.plazo}-${index}`} variant="card" index={index}>
            <div className="flex flex-col gap-1 border border-line p-4 md:gap-1.5 md:border-0 md:bg-tint md:p-6">
              <span className="font-serif text-base font-semibold text-navy md:text-[28px] md:font-normal">
                {item.plazo}
              </span>
              <span className="text-sm">{item.tramite}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </ActivityBlock>
  )
}
