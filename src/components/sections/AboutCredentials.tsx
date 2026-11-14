import { Eyebrow } from '@/components/sections/Eyebrow'
import { Label } from '@/components/sections/Label'
import { aboutCredentials } from '@/content/about'
import { site } from '@/content/site'
import logoCoparmex from '@/assets/logos/logo-coparmex.png'
import logoImcp from '@/assets/logos/logo-imcp.png'

/**
 * Participación institucional de Quiénes somos.
 * DECISIÓN: componente aislado para reemplazarlo fácilmente cuando se
 * confirme el rediseño a perfil de la socia (docs/03 §2 nota).
 * R3: en base cifras 3 col + logos 2 col; lg conserva la fila de 4.
 */
function AffiliationLogos({
  coparmexAlt,
  imcpAlt,
}: {
  coparmexAlt: string
  imcpAlt: string
}) {
  return (
    <>
      <span className="flex h-16 flex-1 items-center justify-center bg-white px-4">
        <img
          src={logoCoparmex}
          alt={coparmexAlt}
          className="h-7 w-auto max-w-full"
          width={120}
          height={28}
          loading="lazy"
        />
      </span>
      <span className="flex h-16 flex-1 items-center justify-center bg-white px-4">
        <img
          src={logoImcp}
          alt={imcpAlt}
          className="h-[38px] w-auto max-w-full"
          width={120}
          height={38}
          loading="lazy"
        />
      </span>
    </>
  )
}

export function AboutCredentials() {
  const data = aboutCredentials

  return (
    <section className="section-y bg-navy text-on-dark">
      <div className="wrap flex flex-col gap-8 lg:gap-16">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-2 lg:gap-[72px]">
          <div className="flex flex-col gap-[14px] lg:gap-[22px]">
            <Eyebrow tone="dark">{data.eyebrow}</Eyebrow>
            <h2 className="text-[26px] leading-[1.2] text-white md:text-[40px]">
              {data.title}
            </h2>
            <p className="lead m-0">{data.lead}</p>
          </div>

          <div className="flex flex-col">
            {data.items.map((item, index) => (
              <div
                key={item.label}
                className={`flex flex-col gap-1.5 border-t border-[rgba(255,255,255,0.18)] py-[18px] lg:py-6 ${
                  index === data.items.length - 1
                    ? 'border-b border-[rgba(255,255,255,0.18)]'
                    : ''
                }`}
              >
                <Label className="text-sky">{item.label}</Label>
                <span className="font-serif text-[19px] leading-[1.4] text-white lg:text-[21px]">
                  {'emphasized' in item && item.emphasized ? (
                    <>
                      <em>{item.emphasized[0]}</em> (2026) y{' '}
                      <em>{item.emphasized[1]}</em> (2025)
                    </>
                  ) : (
                    item.text
                  )}
                </span>
              </div>
            ))}
            <a
              href={site.sociaLinkedIn}
              target="_blank"
              rel="noreferrer"
              className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-semibold tracking-[0.03em] text-white no-underline hover:text-sky lg:mt-5"
            >
              {data.linkedInLabel}{' '}
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>

        <div className="border-t border-[rgba(255,255,255,0.18)] pt-7 lg:pt-12">
          {/* Base: cifras 3 col; lg: 4 col con logos en la última celda */}
          <div className="grid grid-cols-3 gap-3 lg:grid-cols-4 lg:gap-6">
            {data.bottomStats.map((stat) => (
              <div key={stat.label} className="flex flex-col gap-1.5">
                <span className="font-serif text-[32px] leading-none text-white lg:text-[44px]">
                  {stat.value}
                </span>
                <span className="text-xs lg:text-sm">{stat.label}</span>
              </div>
            ))}
            <div className="hidden items-center gap-3 lg:flex">
              <AffiliationLogos
                coparmexAlt={data.logos.coparmexAlt}
                imcpAlt={data.logos.imcpAlt}
              />
            </div>
          </div>
          <div className="mt-6 grid grid-cols-2 gap-3 lg:hidden">
            <AffiliationLogos
              coparmexAlt={data.logos.coparmexAlt}
              imcpAlt={data.logos.imcpAlt}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
