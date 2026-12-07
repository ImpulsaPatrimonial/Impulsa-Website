import type { LucideIcon } from 'lucide-react'
import { Link } from 'react-router-dom'

import { CardLink } from '@/components/sections/CardLink'
import { Label } from '@/components/sections/Label'
import { aboutSpecialization } from '@/content/about'
import { resolveActivityIcon } from '@/lib/activity-icons'
import { cn } from '@/lib/utils'

type ExpertiseCardProps = {
  /** Número opcional (p. ej. "01"); omitir en actividades vulnerables. */
  number?: string
  title: string
  description: string
  href: string
  image?: string | null
  imageAlt?: string
  /** CSS object-position, p. ej. "92% center". */
  objectPosition?: string
  linkLabel?: string
  /** Nombre de ícono lucide o componente; solo si no hay foto. */
  icon?: string | LucideIcon | null
  /** Catálogo: 440 / título 24 / padding 28. Default: Especialización. */
  size?: 'default' | 'catalog'
  className?: string
}

/** Tarjeta con foto a sangre (docs/14 §4; sin número en docs/15 §4 / docs/18). */
export function ExpertiseCard({
  number,
  title,
  description,
  href,
  image,
  imageAlt = '',
  objectPosition = 'center',
  linkLabel = aboutSpecialization.linkLabel,
  icon,
  size = 'default',
  className,
}: ExpertiseCardProps) {
  const hasImage = Boolean(image)
  const Icon =
    typeof icon === 'string' || icon == null
      ? resolveActivityIcon(typeof icon === 'string' ? icon : null)
      : icon

  return (
    <Link
      to={href}
      className={cn(
        'group ix-host relative isolate flex flex-col justify-end overflow-hidden bg-navy text-white no-underline',
        size === 'catalog'
          ? 'min-h-[440px]'
          : 'min-h-[440px] lg:min-h-[540px]',
        className,
      )}
    >
      {hasImage ? (
        <img
          src={image!}
          alt={imageAlt}
          className="absolute inset-0 -z-[3] h-full w-full object-cover transition-transform duration-[800ms] ease-ui group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
          style={{ objectPosition }}
          width={640}
          height={540}
          loading="lazy"
        />
      ) : (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-[3] flex items-start justify-center bg-[linear-gradient(140deg,#2C5283_0%,#16325B_55%,#0E2342_100%)] pt-24 transition-transform duration-[800ms] ease-ui before:absolute before:inset-0 before:bg-[repeating-linear-gradient(115deg,rgba(255,255,255,.035)_0_2px,transparent_2px_22px)] group-hover:scale-105 group-focus-visible:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100 motion-reduce:group-focus-visible:scale-100"
        >
          <Icon
            width={64}
            height={64}
            strokeWidth={1.2}
            className="relative text-sky/70"
            aria-hidden="true"
          />
        </span>
      )}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-[2] bg-[linear-gradient(180deg,rgba(12,28,52,.5)_0%,rgba(12,28,52,0)_22%,rgba(12,28,52,0)_40%,rgba(12,28,52,.9)_100%)]"
      />
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-[1] bg-[rgba(12,28,52,.38)] opacity-0 transition-opacity duration-500 ease-ui group-hover:opacity-100 group-focus-visible:opacity-100"
      />
      {number ? (
        <Label
          className={cn(
            'absolute text-[15px] tracking-[.16em] text-sky',
            size === 'catalog' ? 'left-7 top-6' : 'left-8 top-7',
          )}
        >
          {number}
        </Label>
      ) : null}
      <span
        className={cn(
          'flex flex-col',
          size === 'catalog' ? 'p-7' : 'p-6 lg:p-8',
        )}
      >
        <span
          className={cn(
            'font-serif leading-[1.2] transition-colors duration-[450ms] ease-ui group-hover:text-sky group-focus-visible:text-sky',
            size === 'catalog' ? 'text-2xl' : 'text-2xl lg:text-[28px]',
          )}
        >
          {title}
        </span>
        <span className="grid grid-rows-[1fr] opacity-100 transition-[grid-template-rows,opacity] duration-[550ms] ease-ui [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:grid-rows-[1fr] [@media(hover:hover)]:group-hover:opacity-100 [@media(hover:hover)]:group-focus-visible:grid-rows-[1fr] [@media(hover:hover)]:group-focus-visible:opacity-100">
          <span className="flex min-h-0 flex-col items-start overflow-hidden">
            <span className="mt-3.5 min-h-[calc(1.7em*3)] text-[15px] leading-[1.7] text-[#D5DEE9]">
              {description}
            </span>
            <CardLink tone="light" className="mt-[18px]">
              {linkLabel}
            </CardLink>
          </span>
        </span>
      </span>
    </Link>
  )
}
