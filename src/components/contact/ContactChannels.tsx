import { Link } from 'react-router-dom'

import { Label } from '@/components/sections/Label'
import { contactCopy } from '@/content/contact'
import { site } from '@/content/site'
import { getWhatsAppUrl, getWhatsAppUrlForService } from '@/lib/whatsapp'

type ContactChannelsProps = {
  serviceLabel?: string | null
}

export function ContactChannels({ serviceLabel }: ContactChannelsProps) {
  const whatsappHref = serviceLabel
    ? getWhatsAppUrlForService(serviceLabel)
    : getWhatsAppUrl()

  return (
    <aside className="flex w-full flex-col gap-3 md:gap-4 lg:max-w-[320px] lg:flex-[1_1_320px]">
      {/* md: 2 tarjetas en fila · lg: aside apilado. En base el WA es WhatsAppShortcut. */}
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 md:gap-4 lg:grid-cols-1">
        <a
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="hidden flex-col gap-2.5 bg-navy p-6 text-on-dark no-underline hover:text-on-dark md:flex lg:p-8"
        >
          <Label className="text-sky">{contactCopy.whatsappCard.label}</Label>
          <span className="font-serif text-2xl leading-[1.3] text-white">
            {contactCopy.whatsappCard.title}
          </span>
          <span className="text-[15px]">{contactCopy.whatsappCard.text}</span>
          <span className="mt-1 text-sm font-semibold text-white">
            {contactCopy.whatsappCard.cta}
          </span>
        </a>

        <div className="flex flex-col gap-2.5 border border-line p-6 lg:p-8">
          <Label>{contactCopy.nationalCard.label}</Label>
          <span className="text-[15px] md:hidden">
            {contactCopy.nationalCard.textCompact}
          </span>
          <span className="hidden text-[15px] md:inline">
            {contactCopy.nationalCard.text}
          </span>
          <a
            href={`mailto:${site.email}`}
            className="text-[15px] font-semibold text-brand no-underline [overflow-wrap:anywhere] hover:text-navy"
          >
            {site.email}
          </a>
          <a
            href={`tel:${site.phoneTel}`}
            className="text-[15px] font-semibold text-brand no-underline hover:text-navy"
          >
            {site.phoneDisplay}
          </a>
        </div>
      </div>

      <Link
        to="#cobertura"
        className="flex min-h-[52px] items-center justify-between border-b border-navy px-1 text-sm font-semibold tracking-[0.03em] text-navy no-underline hover:text-brand"
      >
        {contactCopy.coverageLink}{' '}
        <span aria-hidden="true">↓</span>
      </Link>
    </aside>
  )
}
