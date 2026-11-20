import { Eyebrow } from '@/components/sections/Eyebrow'
import { PhaseBar } from '@/components/sections/PhaseBar'
import { Reveal } from '@/components/motion/Reveal'
import type { Service } from '@/content/services'
import { cn } from '@/lib/utils'

type ServiceOfferingsProps = {
  phases: Service['phases']
  offerings: Service['services']
  title: string
}

export function ServiceOfferings({
  phases,
  offerings,
  title,
}: ServiceOfferingsProps) {
  return (
    <section className="section-y">
      <div className="wrap">
        <Reveal className="mb-9 flex max-w-[760px] flex-col gap-[18px]">
          <Eyebrow>Servicios especializados</Eyebrow>
          <h2 className="h2-section">{title}</h2>
        </Reveal>

        <Reveal index={1}>
          <PhaseBar
            phases={phases}
            showRange
            proportional
            className="mb-14"
          />
        </Reveal>

        <div className="grid grid-cols-1 gap-y-0 md:grid-cols-2 md:gap-x-12 md:gap-y-11 xl:grid-cols-3">
          {offerings.map((item, i) => (
            <Reveal key={item.number} variant="card" index={i}>
              <div
                className={cn(
                  'flex flex-col gap-1.5 border-t border-line py-5 md:gap-2.5 md:border-0 md:py-0',
                  item.note &&
                    'border-t-2 border-brand bg-tint px-6 pb-[26px] pt-[22px] md:border-t-2',
                )}
              >
                <b className="font-serif text-[22px] font-normal leading-none text-brand lg:text-lg">
                  {item.note ? `${item.number} · ${item.note}` : item.number}
                </b>
                <strong className="font-sans text-base font-semibold leading-[1.4] text-navy">
                  {item.title}
                </strong>
                <span className="text-[15px] leading-[1.65] text-ink md:leading-[1.75]">
                  {item.text}
                </span>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
