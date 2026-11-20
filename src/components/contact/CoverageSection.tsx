import { Eyebrow } from '@/components/sections/Eyebrow'
import { Reveal } from '@/components/motion/Reveal'
import { contactCopy } from '@/content/contact'
import { site } from '@/content/site'
import mapImage from '@/assets/images/mapa-mexico.webp'

function capitalizeRegion(region: string): string {
  if (!region) return region
  return region.charAt(0).toUpperCase() + region.slice(1)
}

export function CoverageSection() {
  return (
    <section id="cobertura" className="section-y scroll-mt-[76px] bg-tint md:scroll-mt-[82px] lg:scroll-mt-[100px]">
      <div className="wrap">
        <Reveal className="mb-5 flex flex-col gap-5 lg:mb-14 lg:flex-row lg:flex-wrap lg:items-end lg:justify-between lg:gap-7">
          <div className="flex max-w-[640px] flex-col gap-3.5 lg:gap-[18px]">
            <Eyebrow>{contactCopy.coverage.eyebrow}</Eyebrow>
            <h2 className="h2-section">{contactCopy.coverage.title}</h2>
          </div>
          <div className="flex flex-col gap-2 text-[13px] lg:gap-2.5 lg:text-sm">
            <span className="flex items-center gap-2.5 lg:gap-3">
              <span
                aria-hidden="true"
                className="block size-3.5 shrink-0 rounded-full border-[3px] border-brand bg-white lg:size-4 lg:border-4"
              />
              {contactCopy.coverage.legendOffice}
            </span>
            <span className="flex items-center gap-2.5 lg:gap-3">
              <span
                aria-hidden="true"
                className="block size-3.5 shrink-0 bg-[#3F5878] lg:size-4"
              />
              {contactCopy.coverage.legendOnline}
            </span>
          </div>
        </Reveal>

        <Reveal index={1} className="relative mx-auto max-w-[940px]">
          <img
            src={mapImage}
            alt={contactCopy.coverage.mapAlt}
            className="block h-auto w-full"
            width={940}
            height={620}
            loading="lazy"
          />

          {site.offices.map((office) => (
            <div
              key={office.city}
              className="absolute h-0 w-0"
              style={{ left: office.map.left, top: office.map.top }}
            >
              <span className="mk" />
              {/* Etiquetas del mapa desde md */}
              <span
                aria-hidden="true"
                className="absolute hidden bg-white md:block"
                style={office.map.line}
              />
              <span
                className="ml hidden md:flex"
                style={office.map.label}
              >
                <strong>{office.city}</strong>
                <span>{contactCopy.coverage.markerSubLabel}</span>
              </span>
            </div>
          ))}
        </Reveal>

        {/* Lista móvil · ciudades + atención en línea (Movil-08) */}
        <Reveal
          index={2}
          as="ul"
          className="mt-5 list-none p-0 md:hidden"
        >
          {site.offices.map((office) => (
            <li
              key={`mobile-${office.city}`}
              className="flex flex-col gap-1 border-t border-line py-4"
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="font-serif text-xl text-navy">
                  {office.city}
                </span>
                <span className="shrink-0 text-xs font-semibold text-brand">
                  {contactCopy.coverage.markerSubLabel}
                </span>
              </div>
              <span className="text-sm text-ink">
                {capitalizeRegion(office.region)}.
              </span>
            </li>
          ))}
          <li className="flex flex-col gap-1 border-t border-line py-4">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-serif text-xl text-navy">
                {contactCopy.nationalCoverage.title}
              </span>
              <span className="shrink-0 text-xs font-semibold text-brand">
                {contactCopy.coverageOnlineBadge}
              </span>
            </div>
            <span className="text-sm text-ink">
              {contactCopy.coverageOnlineBlurb}
            </span>
          </li>
        </Reveal>

        {/* Cards escritorio · desde md */}
        <div className="mt-[72px] hidden gap-8 md:grid md:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(min(200px,100%),1fr))]">
          {site.offices.map((office, i) => (
            <Reveal key={`card-${office.city}`} variant="card" index={i}>
              <div className="flex flex-col gap-2.5">
                <span aria-hidden="true" className="block h-0.5 w-14 bg-brand" />
                <strong className="font-serif text-[21px] font-medium text-navy">
                  {office.city}
                </strong>
                <span className="text-sm">{office.blurb}</span>
              </div>
            </Reveal>
          ))}
          <Reveal variant="card" index={site.offices.length}>
            <div className="flex flex-col gap-2.5 bg-navy p-6 text-on-dark">
              <strong className="font-serif text-[21px] font-medium text-white">
                {contactCopy.nationalCoverage.title}
              </strong>
              <span className="text-sm">{contactCopy.nationalCoverage.text}</span>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
