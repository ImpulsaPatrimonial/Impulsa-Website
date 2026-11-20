import type { ReactNode } from 'react'

import { cn } from '@/lib/utils'

const Diag = () => (
  <svg
    viewBox="0 0 24 24"
    width="14"
    height="14"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    aria-hidden="true"
  >
    <path d="M7 17L17 7M9 7h8v8" />
  </svg>
)
const Right = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path d="M4 12h15M13 6l6 6-6 6" />
  </svg>
)
export const ArrowDown = () => (
  <svg
    viewBox="0 0 24 24"
    width="16"
    height="16"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    aria-hidden="true"
  >
    <path d="M12 4v15M6 13l6 6 6-6" />
  </svg>
)
export const ArrowRight = Right

export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="roll">
      <span>{children}</span>
      <span aria-hidden="true">{children}</span>
    </span>
  )
}

export function ArrowSwap({
  dir = 'diag',
  className,
}: {
  dir?: 'diag' | 'right'
  className?: string
}) {
  const size = dir === 'diag' ? 'h-3.5 w-3.5' : 'h-4 w-4'
  return (
    <span
      className={cn('arrow-swap', size, className)}
      data-dir={dir}
      aria-hidden="true"
    >
      {dir === 'diag' ? (
        <>
          <Diag />
          <Diag />
        </>
      ) : (
        <>
          <Right />
          <Right />
        </>
      )}
    </span>
  )
}
