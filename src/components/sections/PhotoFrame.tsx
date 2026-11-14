import { cn } from '@/lib/utils'

type PhotoFrameProps = {
  children: React.ReactNode
  offset?: 'bottom-right' | 'bottom-left'
  className?: string
}

export function PhotoFrame({
  children,
  offset = 'bottom-right',
  className,
}: PhotoFrameProps) {
  return (
    <div
      className={cn(
        'relative',
        offset === 'bottom-right'
          ? 'pb-4 pr-4 md:pb-5 md:pr-5 lg:pb-7 lg:pr-7'
          : 'pb-4 pl-4 md:pb-5 md:pl-5 lg:pb-7 lg:pl-7',
        className,
      )}
    >
      <div
        aria-hidden="true"
        className={cn(
          'absolute bottom-0 border border-tint-3 bg-tint top-4 md:top-5 lg:top-7',
          offset === 'bottom-right'
            ? 'left-4 right-0 md:left-5 lg:left-7'
            : 'left-0 right-4 md:right-5 lg:right-7',
        )}
      />
      <div className="relative z-[1] overflow-hidden">{children}</div>
    </div>
  )
}
