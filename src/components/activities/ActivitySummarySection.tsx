import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { activityDetailUi } from '@/content/activities'
import { getWhatsAppUrlForActivity } from '@/lib/whatsapp'

type ActivitySummarySectionProps = {
  summary: string
  activityName: string
}

export function ActivitySummarySection({
  summary,
  activityName,
}: ActivitySummarySectionProps) {
  return (
    <section className="py-12 lg:py-20">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:flex-wrap md:items-end md:gap-10">
        <Reveal
          index={0}
          as="p"
          className="m-0 max-w-[720px] font-serif text-[22px] leading-[1.45] text-navy lg:text-[28px]"
        >
          {summary}
        </Reveal>
        <Reveal index={1} className="btn-group w-full md:w-auto">
          <Button asChild variant="primary">
            <a href="#contacto">
              <ButtonLabel>{activityDetailUi.evaluateLabel}</ButtonLabel>
            </a>
          </Button>
          <Button asChild variant="outline">
            <a
              href={getWhatsAppUrlForActivity(activityName)}
              target="_blank"
              rel="noreferrer"
            >
              {activityDetailUi.whatsappLabel}
            </a>
          </Button>
        </Reveal>
      </div>
    </section>
  )
}
