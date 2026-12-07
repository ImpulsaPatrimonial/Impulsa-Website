import { Link } from 'react-router-dom'

import { CardLink } from '@/components/sections/CardLink'
import { Label } from '@/components/sections/Label'
import { complementarySummary } from '@/content/services'
import { cn } from '@/lib/utils'

type ComplementCardProps = {
  className?: string
}

export function ComplementCard({ className }: ComplementCardProps) {
  return (
    <Link
      to={complementarySummary.href}
      className={cn(
        'ix-host group flex h-full flex-col justify-between gap-5 bg-navy p-6 text-white no-underline lg:p-8',
        className,
      )}
    >
      <span className="flex flex-col gap-3">
        <Label className="text-sky">{complementarySummary.label}</Label>
        <span className="font-serif text-[26px] leading-[1.25] text-white transition-colors duration-[350ms] ease-ui group-hover:text-white">
          {complementarySummary.title}
        </span>
        <span className="text-[15px] leading-[1.9] text-white/90 transition-colors duration-[350ms] ease-ui group-hover:text-white">
          {complementarySummary.items}
        </span>
      </span>
      <CardLink tone="light" className="mt-auto">
        {complementarySummary.linkLabel}
      </CardLink>
    </Link>
  )
}
