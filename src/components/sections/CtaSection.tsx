import { Link } from 'react-router-dom'

import { Reveal } from '@/components/motion/Reveal'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { getWhatsAppUrl } from '@/lib/whatsapp'
import { cn } from '@/lib/utils'

type CtaSectionProps = {
  title: string
  text: string
  primaryLabel?: string
  primaryHref?: string
  whatsappLabel?: string
  tone?: 'light' | 'dark'
}

export function CtaSection({
  title,
  text,
  primaryLabel = 'Solicitar asesoría',
  primaryHref = '/contacto',
  whatsappLabel = 'Escribir por WhatsApp',
  tone = 'dark',
}: CtaSectionProps) {
  const dark = tone === 'dark'

  return (
    <section
      className={cn(
        'section-y',
        dark
          ? 'relative overflow-hidden bg-navy-deep text-[#C9D6E4]'
          : 'bg-tint',
      )}
    >
      {dark ? <div className="column-lines" aria-hidden="true" /> : null}
      <div className="wrap relative z-[1] flex flex-col items-center text-center">
        <Reveal className="flex w-full max-w-[860px] flex-col items-center gap-6">
          <Eyebrow tone={dark ? 'dark' : 'light'}>Contacto</Eyebrow>
          <h2 className={cn('h2-section', dark && 'text-white')}>{title}</h2>
          <p
            className={cn(
              'lead m-0 max-w-[680px]',
              dark ? 'text-[#C9D6E4]' : 'text-ink',
            )}
          >
            {text}
          </p>
          <div className="btn-group mt-2 w-full justify-center sm:w-auto">
            <Button asChild variant={dark ? 'white' : 'primary'}>
              <Link to={primaryHref}>
                <ButtonLabel>{primaryLabel}</ButtonLabel>
              </Link>
            </Button>
            <Button asChild variant={dark ? 'ghostDark' : 'outline'}>
              <a href={getWhatsAppUrl()} target="_blank" rel="noreferrer">
                {whatsappLabel}
              </a>
            </Button>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
