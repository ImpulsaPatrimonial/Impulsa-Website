import { Roll, ArrowSwap } from '@/components/ui/motion-parts'
import { cn } from '@/lib/utils'

type CardLinkProps = {
  children: string
  tone?: 'dark' | 'light'
  as?: 'span' | 'div'
  className?: string
}

export function CardLink({
  children,
  tone = 'dark',
  as: As = 'span',
  className,
}: CardLinkProps) {
  return (
    <As
      className={cn('link-card ix-host self-start', className)}
      data-tone={tone}
    >
      <Roll>{children}</Roll>
      <ArrowSwap dir="right" />
    </As>
  )
}
