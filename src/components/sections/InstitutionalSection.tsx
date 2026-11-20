import { Link } from 'react-router-dom'

import { Reveal } from '@/components/motion/Reveal'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Label } from '@/components/sections/Label'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { affiliationLogos } from '@/content/affiliations'
import {
  institutionalContent,
  type InstitutionalContent,
  type InstitutionalCta,
  type InstitutionalColumn,
} from '@/content/institutional'
import { useReducedMotion } from '@/hooks/useReducedMotion'
import { cn } from '@/lib/utils'
import credenciales from '@/assets/images/inicio-credenciales.jpg'

const CARD_OVERLAY =
  'linear-gradient(180deg, rgba(12,28,52,.05) 20%, rgba(12,28,52,.9) 100%), linear-gradient(90deg, rgba(12,28,52,.6) 0%, rgba(12,28,52,0) 70%)'

type InstitutionalSectionProps = {
  content?: InstitutionalContent
  /** Sustituye el CTA del contenido; `null` lo oculta. */
  cta?: InstitutionalCta | null
}

function ColumnBody({ column }: { column: InstitutionalColumn }) {
  return (
    <span className="text-[15px] leading-[1.6] text-white">
      {column.emphasized ? (
        <>
          Coautoría de <em>{column.emphasized[0]}</em> (2026) y{' '}
          <em>{column.emphasized[1]}</em> (2025)
        </>
      ) : (
        column.text
      )}
    </span>
  )
}

function AffiliationsMarquee() {
  const reducedMotion = useReducedMotion()
  /**
   * Bucle seamless: exactamente 2 mitades idénticas + translateX(-50%).
   * En móvil un solo ciclo de 4 logos (~176 px) es más estrecho que el viewport,
   * así que cada mitad lleva 2 ciclos para que haya recorrido real y no se vea lenta.
   */
  const half = [...affiliationLogos, ...affiliationLogos]
  const track = reducedMotion ? [...affiliationLogos] : [...half, ...half]
  const halfLen = half.length

  return (
    <div className="group flex h-[88px] items-center overflow-hidden bg-white md:h-[104px] lg:h-[132px]">
      <div className="flex-1 overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_10%,#000_90%,transparent)]">
        <div
          className={cn(
            'flex w-max items-center',
            !reducedMotion &&
              'animate-affiliations group-hover:[animation-play-state:paused]',
          )}
        >
          {track.map((logo, index) => {
            const isDuplicate = index >= halfLen
            return (
              <img
                key={`${logo.alt}-${index}`}
                src={logo.src}
                alt={isDuplicate ? '' : logo.alt}
                aria-hidden={isDuplicate ? true : undefined}
                className="mr-11 block w-auto flex-none md:mr-14 lg:mr-[72px] [height:calc(var(--lh)*0.68)] md:[height:calc(var(--lh)*0.8)] lg:[height:var(--lh)]"
                style={{ ['--lh' as string]: `${logo.height}px` }}
                loading="lazy"
              />
            )
          })}
        </div>
      </div>
    </div>
  )
}

function AffiliationsRow({ data }: { data: InstitutionalContent }) {
  return (
    <div className="mt-5 grid grid-cols-1 gap-3 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-4 lg:grid-cols-[minmax(260px,1fr)_minmax(0,2fr)] lg:gap-5">
      <div className="flex flex-col justify-center gap-1.5 bg-tint px-5 py-5 md:px-5 md:py-5 lg:px-8 lg:py-7">
        <Label>{data.affiliationsLabel}</Label>
        <span className="text-sm text-navy md:hidden lg:inline lg:text-[15px]">
          {data.affiliationsText}
        </span>
        <span className="hidden text-sm text-navy md:inline lg:hidden">
          {data.affiliationsTextTablet}
        </span>
      </div>
      <AffiliationsMarquee />
    </div>
  )
}

export function InstitutionalSection({
  content = institutionalContent,
  cta,
}: InstitutionalSectionProps) {
  const data = content
  const resolvedCta =
    cta === null
      ? null
      : (cta ?? { label: data.ctaLabel, href: data.ctaHref })

  return (
    <section className="section-y">
      <div className="wrap">
        <Reveal className="mb-11 flex flex-wrap items-end justify-between gap-6">
          <div className="flex max-w-[760px] flex-col gap-[18px]">
            <Eyebrow>{data.eyebrow}</Eyebrow>
            <h2 className="h2-section">{data.title}</h2>
          </div>
          {resolvedCta ? (
            <div className="w-full shrink-0 md:w-auto md:self-end">
              <Button asChild variant="primary" className="w-full md:w-auto">
                <Link to={resolvedCta.href}>
                  <ButtonLabel>{resolvedCta.label}</ButtonLabel>
                </Link>
              </Button>
            </div>
          ) : null}
        </Reveal>

        {/* Base / md: foto + bloque navy apilados */}
        <Reveal className="lg:hidden">
          <div className="relative aspect-[4/3] overflow-hidden md:aspect-[16/9]">
            <img
              src={credenciales}
              alt={data.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
              width={1400}
              height={580}
              loading="lazy"
            />
          </div>
          <div className="flex flex-col gap-7 bg-navy p-8 text-on-dark md:p-10">
            <p className="m-0 text-lg leading-[1.7] text-white">
              {data.leadBeforeBreak}{' '}
              <br className="hidden lg:inline" />
              {data.leadAfterBreak}
            </p>
            <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
              {data.columns.map((column) => (
                <div
                  key={column.label}
                  className="flex flex-col gap-2 border-t border-[rgba(255,255,255,0.3)] pt-[18px]"
                >
                  <Label className="text-sky">{column.label}</Label>
                  <ColumnBody column={column} />
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* lg+: overlay de escritorio */}
        <Reveal className="hidden lg:block" index={1}>
          <div className="relative flex min-h-[580px] items-end overflow-hidden text-on-dark">
            <div className="absolute inset-0">
              <img
                src={credenciales}
                alt={data.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-[center_28%]"
                width={1400}
                height={580}
                loading="lazy"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0"
              style={{ background: CARD_OVERLAY }}
            />
            <div className="relative flex w-full flex-col gap-7 p-14">
              <p className="m-0 max-w-[620px] text-lg leading-[1.7] text-white">
                {data.leadBeforeBreak}
                <br />
                {data.leadAfterBreak}
              </p>
              <div className="mt-1.5 grid grid-cols-3 gap-7">
                {data.columns.map((column) => (
                  <div
                    key={column.label}
                    className="flex flex-col gap-2 border-t border-[rgba(255,255,255,0.3)] pt-[18px]"
                  >
                    <Label className="text-sky">{column.label}</Label>
                    <ColumnBody column={column} />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Reveal>

        {/* Tarjeta + cintilla entran como un solo block (sin Reveal por logo) */}
        <Reveal>
          <AffiliationsRow data={data} />
        </Reveal>
      </div>
    </section>
  )
}
