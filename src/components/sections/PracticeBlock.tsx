import { Link } from 'react-router-dom'

import { Label } from '@/components/sections/Label'
import { PhaseBar } from '@/components/sections/PhaseBar'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { cn } from '@/lib/utils'
import { servicesListing, type Service } from '@/content/services'

type PracticeBlockProps = {
  service: Service
  imageSrc: string
}

export function PracticeBlock({ service, imageSrc }: PracticeBlockProps) {
  const text = (
    <div className="flex flex-col gap-3.5 p-6 md:gap-[18px] md:p-8 lg:p-12">
      <Label>{service.listingLabel}</Label>
      <h2 className="text-[28px] leading-[1.15] md:text-[30px] lg:text-[38px]">
        {service.name}
      </h2>
      <p className="m-0 text-[15px] leading-[1.7] text-ink">
        {service.listingDescription}
      </p>
      <PhaseBar phases={service.phases} tiles />
      <ul className="m-0 flex list-disc flex-col gap-2 pl-[18px] text-[15px] text-ink md:gap-1.5 md:pl-5">
        {service.highlights.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <div className="btn-group mt-1.5">
        <Button asChild variant="primary">
          <Link to={`/servicios/${service.slug}`}>
            <ButtonLabel>{servicesListing.knowService}</ButtonLabel>
          </Link>
        </Button>
      </div>
    </div>
  )

  const photo = (
    <div className="relative aspect-[16/10] h-full min-h-0 overflow-hidden md:aspect-auto md:min-h-full lg:min-h-[420px]">
      <img
        src={imageSrc}
        alt={service.cardAlt}
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: service.cardPosition }}
        width={800}
        height={420}
        loading="lazy"
      />
    </div>
  )

  return (
    <article className="grid grid-cols-1 border border-line md:grid-cols-2 md:items-stretch">
      {/* Base: foto siempre arriba; md+ respeta photoFirst y llena el alto de la card */}
      <div
        className={cn(
          'min-h-0 md:h-full',
          service.photoFirst ? 'md:order-1' : 'order-first md:order-2',
        )}
      >
        {photo}
      </div>
      <div
        className={cn(service.photoFirst ? 'md:order-2' : 'md:order-1')}
      >
        {text}
      </div>
    </article>
  )
}
