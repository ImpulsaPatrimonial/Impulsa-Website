import { useState } from 'react'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { cn } from '@/lib/utils'

type ServiceFaqProps = {
  faqs: Array<{ q: string; a: string }>
}

export function ServiceFaq({ faqs }: ServiceFaqProps) {
  const [open, setOpen] = useState<string | undefined>(undefined)

  return (
    <section id="faq" className="scroll-mt-[100px] pb-28 pt-14">
      <div className="wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
        <div className="flex flex-col gap-[14px] lg:gap-[18px]">
          <Eyebrow>Preguntas frecuentes</Eyebrow>
          <h2 className="text-[30px] leading-[1.15] md:text-[40px]">
            Lo que más nos preguntan
          </h2>
        </div>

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
                    'min-h-[60px] gap-4 py-3.5 text-left text-[15px] font-semibold text-navy hover:no-underline lg:py-[22px] lg:text-[17px] lg:font-medium [&_svg]:hidden',
                  )}
                >
                  <span className="flex-1 pr-4 leading-[1.45]">{faq.q}</span>
                  <span
                    aria-hidden="true"
                    className="shrink-0 text-xl font-normal text-brand lg:text-2xl"
                  >
                    {isOpen ? '−' : '+'}
                  </span>
                </AccordionTrigger>
                <AccordionContent className="max-w-[620px] pb-[18px] text-[15px] leading-[1.7] text-ink lg:pb-[22px] lg:leading-[1.8]">
                  {faq.a}
                </AccordionContent>
              </AccordionItem>
            )
          })}
        </Accordion>
      </div>
    </section>
  )
}
