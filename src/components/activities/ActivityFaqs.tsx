import { useState } from 'react'

import { ActivityBlock } from '@/components/activities/ActivityBlock'
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Reveal } from '@/components/motion/Reveal'
import { activityDetailUi } from '@/content/activities'
import { cn } from '@/lib/utils'
import type { ActivityFaq } from '@/types/activity'

type ActivityFaqsProps = {
  faqs: ActivityFaq[]
}

export function ActivityFaqs({ faqs }: ActivityFaqsProps) {
  const [open, setOpen] = useState<string | undefined>(undefined)

  if (faqs.length === 0) return null

  return (
    <ActivityBlock
      id="preguntas"
      title={activityDetailUi.sectionTitles.preguntas}
    >
      <Reveal index={1}>
        <Accordion
          type="single"
          collapsible
          value={open}
          onValueChange={setOpen}
          className="border-b border-line"
        >
          {faqs.map((faq, index) => {
            const value = `faq-${index}`
            const isOpen = open === value
            return (
              <AccordionItem
                key={faq.q}
                value={value}
                className="border-t border-line border-b-0"
              >
                <AccordionTrigger
                  className={cn(
                    'min-h-[60px] gap-4 py-3.5 text-left text-[15px] font-semibold leading-[1.45] text-navy hover:no-underline lg:py-5 [&_svg]:hidden',
                  )}
                >
                  <span className="flex-1 pr-4">{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl text-brand"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="pb-[18px] text-[15px] leading-[1.7] text-ink lg:pb-5 lg:leading-[1.8]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </Reveal>
    </ActivityBlock>
  )
}
