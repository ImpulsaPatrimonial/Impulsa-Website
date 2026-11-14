import { Button } from '@/components/ui/button'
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
    <section className="border-b border-line py-12 lg:py-20">
      <div className="wrap flex flex-col items-start justify-between gap-6 md:flex-row md:flex-wrap md:items-end md:gap-10">
        <p className="m-0 max-w-[720px] font-serif text-[22px] leading-[1.45] text-navy lg:text-[28px]">
          {summary}
        </p>
        <div className="btn-group w-full md:w-auto">
          <Button asChild variant="primary">
            <a href="#contacto">{activityDetailUi.evaluateLabel}</a>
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
        </div>
      </div>
    </section>
  )
}
