import { ActivityBlock } from '@/components/activities/ActivityBlock'
import { Reveal } from '@/components/motion/Reveal'
import { activityDetailUi } from '@/content/activities'

type ActivityObligationsProps = {
  obligations: string[]
}

export function ActivityObligations({ obligations }: ActivityObligationsProps) {
  if (obligations.length === 0) return null

  return (
    <ActivityBlock
      id="obligaciones"
      title={activityDetailUi.sectionTitles.obligaciones}
    >
      <div className="grid grid-cols-1 gap-2.5 md:grid-cols-2 md:gap-3">
        {obligations.map((text, index) => (
          <Reveal key={text} variant="card" index={index}>
            <div className="flex gap-3.5 border border-line p-4 text-[15px] text-navy md:p-5">
              <b className="font-serif text-lg font-normal leading-[1.3] text-brand md:text-xl md:leading-[1.2]">
                {String(index + 1).padStart(2, '0')}
              </b>
              <span className="leading-[1.5]">{text}</span>
            </div>
          </Reveal>
        ))}
      </div>
    </ActivityBlock>
  )
}
