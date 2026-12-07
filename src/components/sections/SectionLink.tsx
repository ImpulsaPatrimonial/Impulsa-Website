import { Link } from 'react-router-dom'

import { ArrowDown, ArrowRight } from '@/components/ui/motion-parts'

type SectionLinkProps = {
  to: string
  children: string
  tone?: 'dark' | 'light'
  icon?: 'right' | 'down'
  external?: boolean
  className?: string
}

export function SectionLink({
  to,
  children,
  tone = 'dark',
  icon = 'right',
  external,
  className,
}: SectionLinkProps) {
  const inner = (
    <>
      {children}
      {icon === 'down' ? <ArrowDown /> : <ArrowRight />}
    </>
  )
  const common = {
    className: ['link-section', 'self-start', className].filter(Boolean).join(' '),
    'data-tone': tone,
    'data-icon': icon,
  } as const

  return external ? (
    <a href={to} target="_blank" rel="noopener noreferrer" {...common}>
      {inner}
    </a>
  ) : (
    <Link to={to} {...common}>
      {inner}
    </Link>
  )
}
