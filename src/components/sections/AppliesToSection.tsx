import { Eyebrow } from '@/components/sections/Eyebrow'
import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import type { Service } from '@/content/services'

type AppliesToSectionProps = {
  data: Service['appliesTo']
}

export function AppliesToSection({ data }: AppliesToSectionProps) {
  return (
    <section className="section-y bg-tint">
      <div className="wrap grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12 lg:gap-16">
        <div className="flex flex-col gap-[14px] lg:gap-[18px]">
          <Eyebrow>{data.eyebrow}</Eyebrow>
          <h2 className="text-[30px] leading-[1.15] md:text-[40px]">
            {data.title}
          </h2>
          <div className="relative mt-1 aspect-[4/3] overflow-hidden lg:mt-3 lg:aspect-auto lg:h-[280px]">
            {data.image ? (
              <img
                src={data.image}
                alt={data.imageAlt ?? ''}
                className="absolute inset-0 h-full w-full object-cover"
                width={640}
                height={280}
                loading="lazy"
              />
            ) : (
              <ImagePlaceholder
                className="absolute inset-0 h-full w-full"
                label={data.imageAlt}
              />
            )}
          </div>
        </div>

        <div className="flex flex-col">
          {data.items.map((item, index) => {
            const n = String(index + 1).padStart(2, '0')
            const isLast = index === data.items.length - 1
            return (
              <div
                key={item.title}
                className={`grid grid-cols-[32px_1fr] gap-3 border-t border-[#C9D6E4] py-[18px] lg:gap-4 lg:py-6 ${
                  isLast ? 'border-b border-[#C9D6E4]' : ''
                }`}
              >
                <span className="font-serif text-xl text-brand lg:text-[22px]">
                  {n}
                </span>
                <span className="text-[15px] leading-[1.7] text-ink lg:text-base">
                  <strong className="text-navy">{item.title}</strong>
                  <br />
                  {item.text}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
