import { Link } from 'react-router-dom'

import { CardLink } from '@/components/sections/CardLink'
import { Label } from '@/components/sections/Label'
import { cn } from '@/lib/utils'

type PracticeCardWideProps = {
  href: string
  label: string
  title: string
  description: string
  image: string
  imageAlt: string
  /** Clases completas de encuadre (docs/11 §4). */
  imageClassName?: string
  className?: string
}

export function PracticeCardWide({
  href,
  label,
  title,
  description,
  image,
  imageAlt,
  imageClassName = 'object-center',
  className,
}: PracticeCardWideProps) {
  return (
    <Link
      to={href}
      className={cn(
        'ix-host group grid h-full grid-cols-1 border border-line bg-white text-ink no-underline sm:grid-cols-2',
        className,
      )}
    >
      <span className="relative block min-h-[200px] overflow-hidden md:min-h-[220px]">
        <img
          src={image}
          alt={imageAlt}
          className={cn(
            'absolute inset-0 h-full w-full object-cover transition-transform duration-600 group-hover:scale-[1.03]',
            imageClassName,
          )}
          width={800}
          height={440}
          loading="lazy"
        />
      </span>
      <span className="flex h-full flex-col gap-3 p-6 lg:p-8">
        <Label>{label}</Label>
        <span className="font-serif text-[26px] leading-[1.2] text-navy transition-colors group-hover:text-brand">
          {title}
        </span>
        <span className="text-[15px] leading-[1.7]">{description}</span>
        <CardLink className="mt-auto">Conocer el servicio</CardLink>
      </span>
    </Link>
  )
}
