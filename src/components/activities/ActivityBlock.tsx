import { Reveal } from '@/components/motion/Reveal'
import { cn } from '@/lib/utils'

type ActivityBlockProps = {
  id: string
  title: string
  first?: boolean
  children: React.ReactNode
  className?: string
}

export function ActivityBlock({
  id,
  title,
  first = false,
  children,
  className,
}: ActivityBlockProps) {
  return (
    <div
      id={id}
      className={cn(
        'flex scroll-mt-[136px] flex-col gap-4 py-10 md:scroll-mt-[142px] md:gap-[18px] md:py-12 lg:scroll-mt-[110px]',
        first ? 'border-t-0 pt-0' : 'border-t border-line',
        className,
      )}
    >
      <Reveal>
        <h2 className="text-[26px] leading-[1.2] lg:text-[32px]">{title}</h2>
      </Reveal>
      {children}
    </div>
  )
}
