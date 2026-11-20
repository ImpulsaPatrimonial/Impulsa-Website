import { Reveal } from '@/components/motion/Reveal'
import { trustStrip } from '@/content/home'
import { cn } from '@/lib/utils'

export function TrustStrip() {
  return (
    <section>
      {/* Base 2+1 · md 1fr 1fr 1.6fr gap 24 · lg flex escritorio */}
      <div className="wrap grid grid-cols-2 gap-8 py-11 md:grid-cols-[1fr_1fr_1.6fr] md:gap-6 lg:flex lg:flex-wrap lg:gap-8">
        {trustStrip.map((item, i) => (
          <Reveal
            key={item.value}
            variant="card"
            index={i}
            className={cn(
              'flex min-w-0 flex-col gap-1 border-l border-line pl-[18px] lg:pl-6',
              item.wide ? 'col-span-2 md:col-span-1' : '',
              'lg:flex-[1_1_220px]',
              item.wide && 'lg:min-w-[220px] lg:flex-[1.7_1_400px]',
            )}
          >
            <span
              className={cn(
                'font-serif text-[32px] leading-[1.1] text-navy md:text-[36px] lg:text-[40px]',
                item.wide && 'lg:whitespace-nowrap',
              )}
            >
              {item.value}
            </span>
            <span className="text-sm text-muted">{item.label}</span>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
