import { useEffect, useState } from 'react'

import { prefersReducedMotion } from '@/lib/reveal'

/** Imagen/video de fondo del hero: zoom de 1.12 a 1 al cargar */
export function useHeroBgReveal() {
  const [on, setOn] = useState(prefersReducedMotion())
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => setOn(true)),
    )
    return () => cancelAnimationFrame(id)
  }, [])
  return `rv-bg ${on ? 'is-in' : ''}`
}
