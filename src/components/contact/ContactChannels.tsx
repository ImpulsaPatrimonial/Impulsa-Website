import { Label } from '@/components/sections/Label'
import { Reveal } from '@/components/motion/Reveal'
import { SectionLink } from '@/components/sections/SectionLink'
import { ArrowRight } from '@/components/ui/motion-parts'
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
        <Reveal
          variant="card"
          index={0}
          as="a"
          href={whatsappHref}
          target="_blank"
          rel="noreferrer"
          className="group ix-host hidden flex-col gap-2.5 bg-navy p-6 text-white no-underline hover:text-white md:flex lg:p-8"
        >
          <Label className="text-sky">{contactCopy.whatsappCard.label}</Label>
          <span className="font-serif text-2xl leading-[1.3] text-white">
            {contactCopy.whatsappCard.title}
          </span>
          <span className="text-[15px] text-on-dark transition-colors duration-300 group-hover:text-on-dark">
            {contactCopy.whatsappCard.text}
          </span>
          {/* Misma apariencia que SectionLink (subrayado + flecha); span porque la card ya es el enlace. */}
          <span
            className="link-section mt-1 self-start"
            data-tone="light"
            data-icon="right"
          >
            {contactCopy.whatsappCard.cta}
            <ArrowRight />
          </span>
        </Reveal>

        <Reveal
          variant="card"
          index={1}
          className="flex flex-col gap-2.5 border border-line p-6 lg:p-8"
        >
          <Label>{contactCopy.nationalCard.label}</Label>
          <span className="text-sm md:hidden">
            {contactCopy.nationalCard.textCompact}
          </span>
          <span className="hidden text-sm md:inline">
            {contactCopy.nationalCard.text}
          </span>
          <a
            href={`mailto:${site.email}`}
            className="whitespace-nowrap text-sm font-semibold text-brand no-underline hover:text-navy"
          >
            {site.email}
          </a>
          <a
            href={`tel:${site.phoneTel}`}
            className="text-sm font-semibold text-brand no-underline hover:text-navy"
          >
            {site.phoneDisplay}
          </a>
        </Reveal>
      </div>

      <Reveal index={2}>
        <SectionLink to="#cobertura" icon="down">
          {contactCopy.coverageLink}
        </SectionLink>
      </Reveal>
    </aside>
  )
}
