import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'

import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

export function WhatsAppFab() {
  const { pathname } = useLocation()
  const [blocked, setBlocked] = useState(false)

  useEffect(() => {
    const visible = new Set<Element>()
    const io = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target)
        else visible.delete(entry.target)
      }
      setBlocked(visible.size > 0)
    })

    const observeAll = () => {
      io.disconnect()
      visible.clear()
      const targets = document.querySelectorAll('[data-hide-fab]')
      targets.forEach((el) => io.observe(el))
      if (targets.length === 0) setBlocked(false)
    }

    let frame = 0
    const mo = new MutationObserver(() => {
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(observeAll)
    })
    frame = requestAnimationFrame(observeAll)
    mo.observe(document.body, { childList: true, subtree: true })

    return () => {
      cancelAnimationFrame(frame)
      mo.disconnect()
      io.disconnect()
    }
  }, [pathname])

  if (pathname === '/contacto') return null

  return (
    <a
      href={getWhatsAppUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Escribir por WhatsApp"
      aria-hidden={blocked || undefined}
      tabIndex={blocked ? -1 : undefined}
      className={cn(
        'bottom-safe fixed right-5 z-40 grid h-14 w-14 place-items-center bg-navy text-white',
        'shadow-[0_10px_28px_rgba(12,28,52,0.28)] transition-[opacity,transform] duration-300 motion-reduce:transition-none',
        'lg:hidden',
        blocked ? 'pointer-events-none translate-y-2 opacity-0' : 'opacity-100',
      )}
    >
      <WhatsAppIcon className="h-6 w-6" strokeWidth={1.8} />
    </a>
  )
}
