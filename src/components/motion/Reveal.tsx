import {
  useEffect,
  useRef,
  useState,
  type ElementType,
  type ReactNode,
  type CSSProperties,
  type TransitionEvent,
  type Ref,
} from 'react'

import { observeReveal, prefersReducedMotion } from '@/lib/reveal'

type Variant = 'block' | 'card' | 'hero' | 'nav'

type Props = {
  as?: ElementType
  variant?: Variant
  /** Orden dentro de su grupo: retraso = index × 80 ms (hero: +160 ms) */
  index?: number
  /** true: se anima al montar (hero, navbar); false: al entrar en pantalla */
  onMount?: boolean
  className?: string
  style?: CSSProperties
  children: ReactNode
} & Record<string, unknown>

export function Reveal({
  as: As = 'div',
  variant = 'block',
  index = 0,
  onMount,
  className = '',
  style,
  children,
  ...rest
}: Props) {
  const ref = useRef<HTMLElement>(null)
  const [phase, setPhase] = useState<'idle' | 'in' | 'done'>(() =>
    prefersReducedMotion() ? 'done' : 'idle',
  )

  useEffect(() => {
    if (phase !== 'idle' || !ref.current) return
    const go = () => requestAnimationFrame(() => setPhase('in'))
    if (onMount ?? (variant === 'hero' || variant === 'nav')) {
      const id = requestAnimationFrame(go)
      return () => cancelAnimationFrame(id)
    }
    return observeReveal(ref.current, go)
  }, [phase, onMount, variant])

  const delay = Math.min(index, 6) * 80 + (variant === 'hero' ? 160 : 0)
  const cls =
    phase === 'done' ? className : `rv ${phase === 'in' ? 'is-in' : ''} ${className}`

  return (
    <As
      ref={ref as Ref<HTMLElement>}
      className={cls.trim()}
      data-rv={phase === 'done' ? undefined : variant}
      style={
        phase === 'done'
          ? style
          : ({ ...style, '--rd': `${delay}ms` } as CSSProperties)
      }
      onTransitionEnd={(e: TransitionEvent<HTMLElement>) => {
        if (
          e.target === ref.current &&
          e.propertyName === 'transform' &&
          phase === 'in'
        ) {
          setPhase('done')
        }
      }}
      {...rest}
    >
      {children}
    </As>
  )
}
