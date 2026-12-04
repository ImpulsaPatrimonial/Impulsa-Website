import { useEffect } from 'react'

/**
 * Bloquea el scroll de la página mientras `locked` es true.
 * En iOS, `overflow: hidden` no basta: fija el body y restaura la posición al soltar.
 * Si la ruta cambió mientras estaba bloqueado (p. ej. navegación desde el menú),
 * sube al tope en lugar de restaurar el scrollY anterior.
 */
export function useBodyScrollLock(locked: boolean): void {
  useEffect(() => {
    if (!locked) return

    const { body, documentElement } = document
    const scrollY = window.scrollY
    const pathnameAtLock = window.location.pathname
    const previous = {
      overflow: body.style.overflow,
      position: body.style.position,
      top: body.style.top,
      left: body.style.left,
      right: body.style.right,
      width: body.style.width,
      htmlOverflow: documentElement.style.overflow,
    }

    body.style.overflow = 'hidden'
    body.style.position = 'fixed'
    body.style.top = `-${scrollY}px`
    body.style.left = '0'
    body.style.right = '0'
    body.style.width = '100%'
    documentElement.style.overflow = 'hidden'

    return () => {
      body.style.overflow = previous.overflow
      body.style.position = previous.position
      body.style.top = previous.top
      body.style.left = previous.left
      body.style.right = previous.right
      body.style.width = previous.width
      documentElement.style.overflow = previous.htmlOverflow

      const navigated = window.location.pathname !== pathnameAtLock
      window.scrollTo({
        top: navigated ? 0 : scrollY,
        left: 0,
        behavior: 'auto',
      })
    }
  }, [locked])
}
