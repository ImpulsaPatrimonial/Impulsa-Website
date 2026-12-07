import { useId, useState } from 'react'

import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Label } from '@/components/sections/Label'
import type { FaqBlock } from '@/content/faqs'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'

type ServiceFaqProps = {
  blocks: FaqBlock[]
}

export function ServiceFaq({ blocks }: ServiceFaqProps) {
  const baseId = useId()
  const reducedMotion = useReducedMotion()
  // Primera pregunta de la sección abierta al cargar (docs/17 §3).
  const [openId, setOpenId] = useState(`${baseId}-0-0`)

  if (blocks.length === 0) return null

  return (
    <section
      id="faq"
      className="scroll-mt-[76px] pb-28 pt-14 md:scroll-mt-[82px] lg:scroll-mt-[100px]"
    >
      <div className="wrap grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-16">
        {/* Sticky fuera del Reveal para que transform no lo rompa */}
        <div className="lg:sticky lg:top-[120px]">
          <Reveal className="flex flex-col gap-[14px] lg:gap-[18px]">
            <Eyebrow>Preguntas frecuentes</Eyebrow>
            <h2 className="text-[30px] leading-[1.15] md:text-[40px]">
              Lo que más nos preguntan
            </h2>
          </Reveal>
        </div>

        <div className="flex flex-col border-b border-line">
          {blocks.map((block, blockIndex) => (
            <Reveal key={block.block} index={blockIndex}>
              <Label
                className={cn(
                  'block pb-2.5 pt-9',
                  blockIndex === 0
                    ? 'pt-0'
                    : 'border-t border-line',
                )}
              >
                {block.block}
              </Label>
              {block.items.map((item, itemIndex) => {
                const id = `${baseId}-${blockIndex}-${itemIndex}`
                const panelId = `${id}-panel`
                const open = openId === id
                return (
                  <div key={item.q}>
                    <button
                      type="button"
                      id={id}
                      aria-expanded={open}
                      aria-controls={panelId}
                      onClick={() => setOpenId(open ? '' : id)}
                      className="flex min-h-[60px] w-full items-center justify-between gap-4 border-t border-line bg-transparent py-3.5 text-left font-semibold text-navy lg:min-h-[68px] lg:py-[18px] lg:text-[17px] lg:font-semibold"
                    >
                      <span className="flex-1 pr-4 text-[15px] leading-[1.45] lg:text-[17px]">
                        {item.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className="shrink-0 text-xl font-normal text-brand lg:text-2xl"
                      >
                        {open ? '−' : '+'}
                      </span>
                    </button>
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={id}
                      className={cn(
                        'grid',
                        !reducedMotion &&
                          'transition-[grid-template-rows] duration-[350ms] ease-ui',
                        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                      )}
                    >
                      <div className="min-h-0 overflow-hidden">
                        <p className="m-0 max-w-[620px] whitespace-pre-line pb-[18px] text-[15px] leading-[1.7] text-ink lg:pb-[22px] lg:leading-[1.8]">
                          {item.a}
                        </p>
                      </div>
                    </div>
                  </div>
                )
              })}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
