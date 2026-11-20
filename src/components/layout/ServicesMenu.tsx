import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown } from 'lucide-react'
import { Link, useLocation } from 'react-router-dom'

import { Eyebrow } from '@/components/sections/Eyebrow'
import { ArrowSwap, Roll } from '@/components/ui/motion-parts'
import { services } from '@/content/services'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import menuServicios from '@/assets/images/menu-servicios.jpg'

type ServicesMenuProps = {
  scrolled: boolean
  linkClassName: (active: boolean) => string
}

export function ServicesMenu({ linkClassName }: ServicesMenuProps) {
  const panelId = useId()
  const { pathname, hash } = useLocation()
  const reducedMotion = useReducedMotion()
  const [open, setOpen] = useState(false)
  const [headerEl, setHeaderEl] = useState<HTMLElement | null>(null)
  const rootRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const enterTimer = useRef(0)
  const leaveTimer = useRef(0)

  const active =
    pathname === '/servicios' || pathname.startsWith('/servicios/')
  const triggerClass = linkClassName(active)

  const clearTimers = () => {
    window.clearTimeout(enterTimer.current)
    window.clearTimeout(leaveTimer.current)
  }

  const openSoon = (delay = 120) => {
    clearTimers()
    enterTimer.current = window.setTimeout(() => setOpen(true), delay)
  }

  const closeSoon = (delay = 200) => {
    clearTimers()
    leaveTimer.current = window.setTimeout(() => setOpen(false), delay)
  }

  useLayoutEffect(() => {
    setHeaderEl(rootRef.current?.closest('header') ?? null)
  }, [])

  useEffect(() => {
    setOpen(false)
  }, [pathname, hash])

  useEffect(() => {
    if (!open) return

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false)
        triggerRef.current?.focus()
      }
    }

    const onPointerDown = (event: MouseEvent) => {
      const target = event.target as Node
      if (
        !rootRef.current?.contains(target) &&
        !panelRef.current?.contains(target)
      ) {
        setOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('mousedown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('mousedown', onPointerDown)
    }
  }, [open])

  useEffect(() => () => clearTimers(), [])

  const panel = (
    <div
      ref={panelRef}
      id={panelId}
      role="region"
      aria-label="Servicios"
      aria-hidden={!open}
      // Capa sobre el header: no empuja el flujo (sin CLS) ni participa en Reveal
      className={cn(
        'absolute inset-x-0 top-full z-[60] pt-3',
        open
          ? 'visible translate-y-0 opacity-100'
          : 'invisible pointer-events-none -translate-y-2 opacity-0',
        !reducedMotion &&
          'transition-[opacity,transform] duration-300 ease-ui',
      )}
      onMouseEnter={() => openSoon(0)}
      onMouseLeave={() => closeSoon(200)}
    >
      {/* Puente invisible entre disparador y panel */}
      <div aria-hidden="true" className="absolute inset-x-0 -top-3 h-[46px]" />
      <div className="wrap">
        <div className="grid grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)] gap-12 border border-line bg-white p-10 text-left shadow-[0_24px_60px_rgba(12,28,52,.14)]">
          <div className="flex flex-col gap-[22px]">
            <Eyebrow>Áreas de práctica</Eyebrow>
            <Link
              to="/servicios"
              className="ix-host group inline-flex items-center gap-3.5 self-start font-serif text-[30px] leading-[1.2] text-navy no-underline transition-colors duration-[350ms] ease-ui hover:text-brand focus-visible:text-brand"
              onClick={() => setOpen(false)}
            >
              <Roll>
                <span className="leading-9">Explora nuestros servicios</span>
              </Roll>
              <ArrowSwap dir="right" className="h-5 w-5" />
            </Link>
            <div className="flex flex-col gap-2.5">
              {services.map((service) => {
                const href = `/servicios/${service.slug}`
                const current = pathname === href
                return (
                  <Link
                    key={service.slug}
                    to={href}
                    aria-current={current ? 'page' : undefined}
                    className={cn(
                      'group flex flex-col gap-1.5 border-l-2 border-brand px-[22px] py-[18px] no-underline transition-colors duration-[300ms] ease-ui',
                      'hover:bg-tint focus-visible:bg-tint',
                      current && 'bg-tint',
                    )}
                    onClick={() => setOpen(false)}
                  >
                    <span className="font-serif text-[21px] font-normal leading-[1.25] text-navy transition-colors duration-[300ms] ease-ui group-hover:text-brand group-focus-visible:text-brand">
                      {service.name}
                    </span>
                    <span className="text-sm leading-[1.6] text-muted">
                      {service.menuDescription}
                    </span>
                  </Link>
                )
              })}
            </div>
          </div>
          <div className="relative min-h-[340px] overflow-hidden bg-navy">
            <img
              src={menuServicios}
              alt="Asesor revisando un documento con una clienta"
              className="absolute inset-0 h-full w-full object-cover object-[38%_center]"
              width={640}
              height={420}
            />
          </div>
        </div>
      </div>
    </div>
  )

  return (
    <div
      ref={rootRef}
      className="relative"
      onMouseEnter={() => openSoon(120)}
      onMouseLeave={() => closeSoon(200)}
    >
      <div
        className={cn(
          triggerClass,
          'nav-underline inline-flex items-center gap-1.5',
        )}
        aria-current={active ? 'page' : undefined}
      >
        <Link
          to="/servicios"
          className="bg-transparent p-0 text-inherit no-underline"
          aria-current={active ? 'page' : undefined}
          onKeyDown={(event) => {
            if (event.key === 'ArrowDown') {
              event.preventDefault()
              setOpen(true)
            }
          }}
        >
          Servicios
        </Link>
        <button
          ref={triggerRef}
          type="button"
          className="inline-flex cursor-pointer bg-transparent p-0 text-inherit"
          aria-expanded={open}
          aria-controls={panelId}
          aria-label={
            open ? 'Cerrar menú de servicios' : 'Abrir menú de servicios'
          }
          onClick={() => setOpen((value) => !value)}
          onKeyDown={(event) => {
            if (
              event.key === 'ArrowDown' ||
              event.key === 'Enter' ||
              event.key === ' '
            ) {
              event.preventDefault()
              setOpen(true)
            }
          }}
        >
          <ChevronDown
            className={cn(
              'h-3 w-3',
              !reducedMotion &&
                'transition-transform duration-[350ms] ease-ui',
              open && 'rotate-180',
            )}
            strokeWidth={2.2}
            aria-hidden="true"
          />
        </button>
      </div>

      {headerEl ? createPortal(panel, headerEl) : null}
    </div>
  )
}
