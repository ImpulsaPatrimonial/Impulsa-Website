import { useState, type ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { ArrowUpRight, Menu, Minus, Plus, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import { mainNav, site } from '@/content/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'
import logoWhite from '@/assets/brand/logo-horizontal-blanco.png'

type MobileMenuProps = {
  scrolled: boolean
}

const rowClass =
  'flex min-h-[60px] items-center justify-between border-b border-white/[.14] font-serif text-[26px] leading-tight text-white no-underline'

function MenuLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Dialog.Close asChild>
      <NavLink to={to} end className={rowClass}>
        {children}
      </NavLink>
    </Dialog.Close>
  )
}

export function MobileMenu({ scrolled }: MobileMenuProps) {
  const [open, setOpen] = useState(false)
  const [servicesOpen, setServicesOpen] = useState(true)

  const servicesItem = mainNav.find((item) => item.children)
  const services = servicesItem?.children ?? []

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger asChild>
        <button
          type="button"
          aria-label="Abrir menú"
          className={cn(
            'grid h-11 w-11 place-items-center lg:hidden',
            scrolled ? 'nav-mobile-trigger-dark' : 'nav-mobile-trigger-light',
          )}
        >
          <Menu className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-[#D5DEE9] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 motion-reduce:animate-none lg:hidden"
        >
          <Dialog.Title className="sr-only">Menú principal</Dialog.Title>

          <div className="wrap flex h-16 shrink-0 items-center justify-between">
            <img
              src={logoWhite}
              alt={`${site.name} · ${site.tagline}`}
              className="h-8 w-auto"
              width={180}
              height={32}
            />
            <Dialog.Close
              aria-label="Cerrar menú"
              className="grid h-11 w-11 place-items-center border border-white/30 text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <nav aria-label="Principal" className="wrap flex flex-1 flex-col pt-4">
            <MenuLink to="/">Inicio</MenuLink>
            <MenuLink to="/quienes-somos">Quiénes somos</MenuLink>

            <div className="border-b border-white/[.14] pb-3.5">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
                onClick={() => setServicesOpen((v) => !v)}
                className="flex min-h-[60px] w-full items-center justify-between font-serif text-[26px] leading-tight text-white"
              >
                Servicios
                {servicesOpen ? (
                  <Minus className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Plus className="h-5 w-5" aria-hidden="true" />
                )}
              </button>
              <div
                id="mobile-services"
                hidden={!servicesOpen}
                className="flex flex-col gap-1"
              >
                {services.map((s) => (
                  <Dialog.Close asChild key={s.href}>
                    <NavLink
                      to={s.href}
                      className={({ isActive }) =>
                        cn(
                          'border-l-2 py-2.5 pl-3.5 text-[15px] text-[#D5DEE9] no-underline',
                          isActive
                            ? 'border-sky text-white'
                            : 'border-white/20',
                        )
                      }
                    >
                      {s.label}
                    </NavLink>
                  </Dialog.Close>
                ))}
                <Dialog.Close asChild>
                  <Link
                    to="/servicios"
                    className="mt-2 inline-flex min-h-[44px] items-center gap-2 pl-4 text-sm font-semibold tracking-[.03em] text-sky no-underline"
                  >
                    Ver todos los servicios{' '}
                    <span aria-hidden="true">→</span>
                  </Link>
                </Dialog.Close>
              </div>
            </div>

            <MenuLink to="/actividades-vulnerables">
              Actividades vulnerables
            </MenuLink>
            <MenuLink to="/blog">Blog</MenuLink>

            <div className="mt-auto flex flex-col gap-2.5 pb-[calc(28px+env(safe-area-inset-bottom))] pt-8">
              <Dialog.Close asChild>
                <Link
                  to="/contacto"
                  className="flex min-h-[48px] items-center justify-center gap-2.5 bg-white text-sm font-semibold tracking-[.04em] text-navy no-underline"
                >
                  Contactar
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              </Dialog.Close>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[48px] items-center justify-center border border-white/[.55] bg-white/[.06] text-sm font-semibold tracking-[.04em] text-white no-underline"
              >
                WhatsApp
              </a>
              <p className="mt-1.5 text-[13px]">
                {site.phoneDisplay} · {site.email}
              </p>
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
