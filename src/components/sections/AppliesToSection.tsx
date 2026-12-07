import { Eyebrow } from '@/components/sections/Eyebrow'
import { AppliesToVideo } from '@/components/sections/AppliesToVideo'
import { Reveal } from '@/components/motion/Reveal'
import type { Service } from '@/content/services'

type AppliesToSectionProps = {
  data: Service['appliesTo']
  video: Service['whoVideo']
}

export function AppliesToSection({ data, video }: AppliesToSectionProps) {
  return (
    <section className="section-y bg-tint">
      <div className="wrap grid grid-cols-1 items-start gap-8 md:grid-cols-2 md:gap-12 lg:items-stretch lg:gap-16">
        <div className="flex flex-col gap-[14px] lg:gap-[18px]">
          <Reveal index={0} className="flex flex-col gap-[14px] lg:gap-[18px]">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 className="text-[30px] leading-[1.15] md:text-[40px]">
              {data.title}
            </h2>
          </Reveal>
          <Reveal index={1} className="min-h-0 lg:mt-3 lg:flex lg:flex-1 lg:flex-col">
            <AppliesToVideo
              src={video.src}
              poster={video.poster}
              minHeight={video.minHeight}
              className="lg:mt-0 lg:flex-1"
            />
          </Reveal>
        </div>

        <div className="flex flex-col lg:justify-center">
          {data.items.map((item, index) => {
            const n = String(index + 1).padStart(2, '0')
            const isLast = index === data.items.length - 1
            return (
              <Reveal key={item.title} variant="card" index={index}>
                <div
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
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
