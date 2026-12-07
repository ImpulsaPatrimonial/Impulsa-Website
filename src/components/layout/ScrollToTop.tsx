import { useEffect, useLayoutEffect } from 'react'
import { useLocation } from 'react-router-dom'

const NAV_OFFSET = 100

function jumpToTop() {
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' })
}

/**
 * Sube al tope en cada ruta (sin hash) y desactiva la restauración nativa del
 * navegador. El salto es instantáneo (behavior: auto) para no animar la página
 * anterior antes de pintar la nueva.
 */
export function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual'
    }
  }, [])

  // Antes del paint: evita ver la página anterior desplazarse hacia arriba.
  useLayoutEffect(() => {
    if (hash) return
    jumpToTop()
  }, [pathname, hash])

  useEffect(() => {
    if (!hash) return

    const id = hash.replace('#', '')
    let attempts = 0
    let timer = 0

    const tryScroll = () => {
      const el = document.getElementById(id)
      if (!el) return false
      const top = el.getBoundingClientRect().top + window.scrollY - NAV_OFFSET
      window.scrollTo({ top, left: 0, behavior: 'smooth' })
      return true
    }

    if (tryScroll()) return

    timer = window.setInterval(() => {
      attempts += 1
      if (tryScroll() || attempts >= 40) {
        window.clearInterval(timer)
      }
    }, 50)

    return () => window.clearInterval(timer)
  }, [pathname, hash])

  return null
}
