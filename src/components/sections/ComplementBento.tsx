import { Calculator, Landmark, Scale, type LucideIcon } from 'lucide-react'

import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { complementarySection } from '@/content/services'
import fiscales from '@/assets/images/complementarios-fiscales.jpg'
import auditoria from '@/assets/images/complementarios-auditoria.jpg'

const ICONS: Record<string, LucideIcon> = {
  Scale,
  Calculator,
  Landmark,
}

const IMAGES = {
  'complementarios-fiscales': fiscales,
  'complementarios-auditoria': auditoria,
} as const

const PHOTO_OVERLAY =
  'linear-gradient(180deg, rgba(12,28,52,0.72) 0%, rgba(12,28,52,0.30) 42%, rgba(12,28,52,0.90) 100%)'

export function ComplementBento() {
  const data = complementarySection

  return (
    <section
      id={data.id}
      className="section-y scroll-mt-[76px] bg-navy text-[#C9D6E4] md:scroll-mt-[82px] lg:scroll-mt-[100px]"
    >
      <div className="wrap">
        <Reveal className="mb-8 flex flex-col gap-3.5 lg:mb-14 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-6">
          <div className="flex max-w-[620px] flex-col gap-[14px] lg:gap-[18px]">
            <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
            <h2 className="h2-section text-white">{data.title}</h2>
          </div>
          <p className="lead m-0 max-w-[440px] text-[#C9D6E4]">{data.text}</p>
        </Reveal>

        <div className="complement-bento">
          {data.items.map((item, i) => {
            if (item.image) {
              const src = IMAGES[item.image]
              return (
                <Reveal
                  key={item.title}
                  variant="card"
                  index={i}
                  className="complement-card complement-card-photo"
                >
                  <img
                    src={src}
                    alt={item.imageAlt ?? ''}
                    className="absolute inset-0 h-full w-full object-cover"
                    style={{ objectPosition: item.imagePosition }}
                    width={600}
                    height={400}
                    loading="lazy"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0"
                    style={{ background: PHOTO_OVERLAY }}
                  />
                  <h3 className="relative z-[1] m-0 font-serif text-2xl font-medium leading-[1.2] text-white lg:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="relative z-[1] m-0 max-w-[440px] text-[15px] leading-[1.7] text-[#E3EAF2] lg:leading-[1.75]">
                    {item.text}
                  </p>
                </Reveal>
              )
            }

            const Icon = item.icon ? ICONS[item.icon] : null
            return (
              <Reveal
                key={item.title}
                variant="card"
                index={i}
                className="complement-card"
              >
                {Icon ? (
                  <span
                    className="flex size-14 items-center justify-center bg-[rgba(255,255,255,0.10)] text-white"
                    aria-hidden="true"
                  >
                    <Icon className="size-6" strokeWidth={1.6} />
                  </span>
                ) : null}
                <div className="flex flex-col gap-3">
                  <h3 className="m-0 font-serif text-2xl font-medium leading-[1.2] text-white lg:text-[28px]">
                    {item.title}
                  </h3>
                  <p className="m-0 max-w-[440px] text-[15px] leading-[1.7] text-[#C9D6E4] lg:leading-[1.75]">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
