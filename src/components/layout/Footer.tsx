import type { ReactNode } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'

import {
  InstagramIcon,
  LinkedInIcon,
  WhatsAppIcon,
} from '@/components/icons/BrandIcons'
import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import {
  footerServiceLinks,
  footerSiteLinks,
  legalLinks,
  site,
} from '@/content/site'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import logoWhite from '@/assets/brand/logo-horizontal-blanco.png'

function ContactRow({
  icon,
  label,
  children,
}: {
  icon: ReactNode
  label: string
  children: ReactNode
}) {
  return (
    <div className="grid grid-cols-[24px_1fr] items-center gap-x-3.5 gap-y-1">
      <span className="text-sky [&>svg]:h-[22px] [&>svg]:w-[22px]">{icon}</span>
      <span className="text-[13px] tracking-[.02em] text-[#B9C6D6]">{label}</span>
      <div className="col-start-2 flex flex-col gap-1 text-base font-medium leading-normal text-white">
        {children}
      </div>
    </div>
  )
}

function FooterContactMobile() {
  return (
    <div className="flex flex-col gap-6 md:hidden">
      <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-white">
        Contacto
      </p>
      <ContactRow icon={<MapPin strokeWidth={1.6} />} label="Ubicación">
        {site.offices.map((office) => (
          <span key={office.city}>{office.city}</span>
        ))}
        <span className="mt-1 text-sm font-medium text-sky">
          {site.onlineCoverage}
        </span>
      </ContactRow>
      <ContactRow
        icon={<Phone strokeWidth={1.6} />}
        label="Número telefónico"
      >
        <a
          href={`tel:${site.phoneTel}`}
          className="-my-2.5 flex min-h-[44px] items-center text-white no-underline"
        >
          {site.phoneDisplay}
        </a>
      </ContactRow>
      <ContactRow icon={<Mail strokeWidth={1.6} />} label="Email">
        <a
          href={`mailto:${site.email}`}
          className="-my-2.5 flex min-h-[44px] items-center break-all text-white no-underline"
        >
          {site.email}
        </a>
      </ContactRow>
    </div>
  )
}

function FooterSocialMobile() {
  const social = [
    {
      label: 'Instagram',
      href: site.social.instagram,
      Icon: InstagramIcon,
    },
    {
      label: 'LinkedIn',
      href: site.social.linkedin,
      Icon: LinkedInIcon,
    },
    {
      label: 'WhatsApp',
      href: getWhatsAppUrl(),
      Icon: WhatsAppIcon,
    },
  ] as const

  return (
    <div className="mt-1 flex flex-col items-center gap-4 text-center md:hidden">
      <p className="text-[11px] font-semibold uppercase tracking-[.18em] text-white">
        Síguenos:
      </p>
      <div className="flex justify-center gap-3">
        {social.map(({ label, href, Icon }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={label}
            className="grid h-12 w-12 place-items-center border border-white/30 text-white"
          >
            <Icon className="h-5 w-5" />
          </a>
        ))}
      </div>
    </div>
  )
}

function FooterBottomMobile() {
  return (
    <div className="mt-12 flex flex-col items-center gap-1.5 border-t border-white/[.16] pt-5 text-center text-xs text-[#B9C6D6] md:hidden">
      <Link
        to="/aviso-de-privacidad"
        className="flex min-h-[44px] items-center text-[13px] font-semibold tracking-[.03em] text-white no-underline"
      >
        Información legal
      </Link>
      <p>
        © 2026 {site.name} · Diseñado por{' '}
        <a
          href={site.designer.url}
          target="_blank"
          rel="noreferrer"
          className="font-semibold text-white no-underline"
        >
          {site.designer.name}
        </a>
      </p>
    </div>
  )
}

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative overflow-hidden bg-navy-deep text-sm text-footer-ink">
      {/* Escritorio: capa de color + patrón. Móvil/tablet: navy-deep sólido. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(14,35,66,0.985),rgba(12,28,52,0.97)),repeating-linear-gradient(115deg,rgba(255,255,255,0.05)_0_2px,transparent_2px_24px),linear-gradient(125deg,#3A6496,#0E2342)] lg:block"
      />

      <div className="wrap relative z-[1] pb-8 pt-16 md:pb-10 md:pt-[104px]">
        <div className="flex flex-col gap-10 lg:flex-row lg:flex-wrap lg:justify-between lg:gap-16">
          <Reveal className="flex w-full flex-col items-start gap-[30px] lg:max-w-[440px] lg:flex-[1_1_340px]">
            <img
              src={logoWhite}
              alt={`${site.name} · ${site.tagline}`}
              className="block h-11 w-auto lg:h-[60px]"
              width={320}
              height={60}
            />
            <p className="m-0 font-serif text-2xl leading-[1.3] text-white lg:text-[30px]">
              {site.footerPhrase}
            </p>
            <Button asChild variant="white" className="w-full sm:w-auto">
              <Link to="/contacto">
                <ButtonLabel>Agendar asesoría</ButtonLabel>
              </Link>
            </Button>
          </Reveal>

          <Reveal
            variant="card"
            index={1}
            className="grid w-full grid-cols-1 gap-10 md:grid-cols-2 md:gap-x-14 md:gap-y-12 lg:max-w-[600px] lg:flex-[1_1_520px]"
          >
            <div className="flex flex-col gap-11">
              <div className="flex flex-col gap-3">
                <span className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Sitio
                </span>
                {footerSiteLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                ))}
              </div>
              <div className="flex flex-col gap-3">
                <span className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Servicios
                </span>
                {footerServiceLinks.map((link) => (
                  <Link key={link.href} to={link.href} className="footer-link">
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <div className="hidden flex-col gap-11 md:flex">
              <div className="flex flex-col gap-3">
                <span className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Oficinas
                </span>
                {site.offices.map((office) => (
                  <span key={office.city}>{office.city}</span>
                ))}
                <span className="footer-divider mt-1.5 pt-3 text-white">
                  {site.onlineCoverage}
                </span>
              </div>

              <div className="flex flex-col gap-3">
                <span className="mb-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-white">
                  Contacto
                </span>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noreferrer"
                  className="footer-link"
                >
                  {site.phoneDisplay}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="footer-link"
                  style={{ overflowWrap: 'anywhere' }}
                >
                  {site.email}
                </a>
                <div className="mt-2 flex gap-2.5">
                  <a
                    href={site.social.instagram}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Instagram de ${site.name}`}
                    className="footer-social flex size-11 items-center justify-center"
                  >
                    <InstagramIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={site.social.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`LinkedIn de ${site.name}`}
                    className="footer-social flex size-11 items-center justify-center"
                  >
                    <LinkedInIcon className="h-[18px] w-[18px]" />
                  </a>
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`WhatsApp de ${site.name}`}
                    className="footer-social flex size-11 items-center justify-center"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                  </a>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal variant="card" index={2} className="md:hidden">
            <FooterContactMobile />
          </Reveal>
          <Reveal variant="card" index={3} className="md:hidden">
            <FooterSocialMobile />
          </Reveal>
        </div>

        <Reveal index={4}>
          <FooterBottomMobile />
        </Reveal>

        <Reveal
          index={5}
          className="footer-bottom mt-12 hidden pt-6 text-[13px] md:block lg:mt-20"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:flex-wrap lg:items-center lg:justify-between">
            <span>
              © {year} {site.name} · Diseñado por{' '}
              <a
                href={site.designer.url}
                target="_blank"
                rel="noreferrer"
                className="font-semibold text-white no-underline"
              >
                {site.designer.name}
              </a>
            </span>
            <span className="grid grid-cols-2 gap-x-6 gap-y-2 sm:grid-cols-4 lg:flex lg:flex-wrap lg:gap-6">
              {legalLinks.map((link) => (
                <Link key={link.href} to={link.href} className="footer-link">
                  {link.label}
                </Link>
              ))}
            </span>
          </div>
        </Reveal>
      </div>
    </footer>
  )
}
