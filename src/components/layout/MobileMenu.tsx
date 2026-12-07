import { useState, type ReactNode } from 'react'
import * as Dialog from '@radix-ui/react-dialog'
import { Mail, Menu, X } from 'lucide-react'
import { Link, NavLink } from 'react-router-dom'

import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { services } from '@/content/services'
import { site } from '@/content/site'
import { useBodyScrollLock } from '@/hooks/useBodyScrollLock'
import { useReducedMotion } from '@/hooks/useReducedMotion'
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
  const reducedMotion = useReducedMotion()
  useBodyScrollLock(open)

  const social = [
    {
      label: 'Instagram',
      href: site.social.instagram,
      Icon: InstagramIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: site.social.linkedin,
      Icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'WhatsApp',
      href: getWhatsAppUrl(),
      Icon: WhatsAppIcon,
      external: true,
    },
    {
      label: 'Correo',
      href: `mailto:${site.email}`,
      Icon: Mail,
      external: false,
    },
  ] as const

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        setOpen(next)
        if (next) setServicesOpen(true)
      }}
    >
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
          className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-navy text-[#D5DEE9] data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:slide-in-from-top-2 data-[state=open]:duration-300 data-[state=open]:ease-out data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:slide-out-to-top-2 data-[state=closed]:duration-250 data-[state=closed]:ease-in motion-reduce:animate-none lg:hidden"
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
              className="grid h-11 w-11 place-items-center text-white"
            >
              <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
            </Dialog.Close>
          </div>

          <nav
            aria-label="Principal"
            className="wrap flex flex-1 flex-col pt-4"
          >
            <MenuLink to="/">Inicio</MenuLink>
            <MenuLink to="/quienes-somos">Quiénes somos</MenuLink>

            <div className="border-b border-white/[.14]">
              <button
                type="button"
                aria-expanded={servicesOpen}
                aria-controls="mobile-services"
                onClick={() => setServicesOpen((value) => !value)}
                className="flex min-h-[60px] w-full items-center justify-between bg-transparent p-0 text-left font-serif text-[26px] leading-tight text-white"
              >
                Servicios
                <span
                  className="relative h-[18px] w-[18px] shrink-0"
                  aria-hidden="true"
                >
                  <span className="absolute left-0 top-1/2 h-[1.5px] w-[18px] -translate-y-1/2 bg-white" />
                  <span
                    className={cn(
                      'absolute left-0 top-1/2 h-[1.5px] w-[18px] -translate-y-1/2 bg-white',
                      !reducedMotion &&
                        'transition-[transform,opacity] duration-300 ease-ui',
                      servicesOpen
                        ? 'rotate-180 opacity-0'
                        : 'rotate-90 opacity-100',
                    )}
                  />
                </span>
              </button>
              <div
                id="mobile-services"
                className={cn(
                  'grid',
                  !reducedMotion &&
                    'transition-[grid-template-rows] duration-[350ms] ease-ui',
                  servicesOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
                )}
              >
                <div className="min-h-0 overflow-hidden">
                  <div className="flex flex-col gap-1 pb-3.5">
                    {services.map((service) => (
                      <Dialog.Close asChild key={service.slug}>
                        <NavLink
                          to={`/servicios/${service.slug}`}
                          className={({ isActive }) =>
                            cn(
                              'border-l-2 border-sky py-2.5 pl-3.5 text-[15px] text-[#D5DEE9] no-underline',
                              isActive && 'text-white',
                            )
                          }
                        >
                          {service.name}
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
              </div>
            </div>

            <MenuLink to="/actividades-vulnerables">
              Actividades vulnerables
            </MenuLink>
            <MenuLink to="/blog">Blog</MenuLink>

            <div className="mt-auto flex flex-col gap-5 pb-[calc(28px+env(safe-area-inset-bottom))] pt-8">
              <Dialog.Close asChild>
                <Link
                  to="/contacto"
                  className="flex min-h-[48px] items-center justify-center gap-2.5 bg-white text-sm font-semibold tracking-[.04em] text-navy no-underline"
                >
                  <ButtonLabel>Contactar</ButtonLabel>
                </Link>
              </Dialog.Close>
              <div className="flex items-center justify-center gap-3">
                {social.map(({ label, href, Icon, external }) => (
                  <a
                    key={label}
                    href={href}
                    {...(external
                      ? { target: '_blank', rel: 'noopener noreferrer' }
                      : {})}
                    aria-label={label}
                    className="flex size-12 items-center justify-center border border-white/30 text-white"
                  >
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </nav>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  )
}
