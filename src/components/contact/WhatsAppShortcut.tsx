import { WhatsAppIcon } from '@/components/icons/BrandIcons'
import { contactCopy } from '@/content/contact'
import { getWhatsAppUrl, getWhatsAppUrlForService } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

type WhatsAppShortcutProps = {
  serviceLabel?: string | null
  className?: string
}

/** Atajo WhatsApp · solo &lt; md · docs/09 §5 · Movil-08 */
export function WhatsAppShortcut({
  serviceLabel,
  className,
}: WhatsAppShortcutProps) {
  const href = serviceLabel
    ? getWhatsAppUrlForService(serviceLabel)
    : getWhatsAppUrl()

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={cn(
        'flex min-h-11 items-center gap-3.5 bg-navy px-4 py-3.5 text-white no-underline md:hidden',
        className,
      )}
    >
      <span
        aria-hidden="true"
        className="flex size-10 shrink-0 items-center justify-center border border-white/30"
      >
        <WhatsAppIcon className="size-6" strokeWidth={1.8} />
      </span>
      <span className="flex min-w-0 flex-1 flex-col leading-[1.35]">
        <span className="text-[15px] font-semibold text-white">
          {contactCopy.whatsappShortcut.title}
        </span>
        <span className="text-[13px] text-[#D5DEE9]">
          {contactCopy.whatsappShortcut.subtitle}
        </span>
      </span>
      <span className="shrink-0 text-sm font-semibold text-white">
        {contactCopy.whatsappShortcut.cta}
      </span>
    </a>
  )
}
