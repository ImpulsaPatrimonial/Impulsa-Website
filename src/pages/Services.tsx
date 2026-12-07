import { ComplementBento } from '@/components/sections/ComplementBento'
import { CtaSection } from '@/components/sections/CtaSection'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { MethodologySteps } from '@/components/sections/MethodologySteps'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { PracticeBlock } from '@/components/sections/PracticeBlock'
import { SectorsMarquee } from '@/components/sections/SectorsMarquee'
import { Seo } from '@/components/sections/Seo'
import { heroes } from '@/content/heroes'
import { services, servicesListing } from '@/content/services'
import heroImage from '@/assets/images/hero-servicios.jpg'
import servicioPld from '@/assets/images/servicio-pld.jpg'
import servicioPt from '@/assets/images/servicio-precios-transferencia.jpg'
import servicioLegal from '@/assets/images/servicio-legal-corporativo.jpg'

const IMAGES: Record<string, string> = {
  'servicio-pld': servicioPld,
  'servicio-precios-transferencia': servicioPt,
  'servicio-legal-corporativo': servicioLegal,
}

export default function Services() {
  const { badge, title, imageClassName, overlay } = heroes.services

  return (
    <>
      <Seo
        title="Servicios"
        description={servicesListing.seoDescription}
        path="/servicios"
      />
      <PageHero
        badge={badge}
        title={title}
        image={heroImage}
        imageClassName={imageClassName}
        overlay={overlay}
      />

      {/* Intro · padding 56 base; texto 17; lg conserva composición */}
      <section className="py-14 lg:pb-[72px] lg:pt-[104px]">
        <div className="wrap grid grid-cols-1 items-start gap-4 lg:grid-cols-2 lg:gap-[72px]">
          <Reveal index={0}>
            <Eyebrow className="lg:pt-3">{servicesListing.introEyebrow}</Eyebrow>
          </Reveal>
          <Reveal index={1} as="p" className="m-0 text-[17px] leading-[1.75] text-navy lg:font-serif lg:text-[28px] lg:leading-[1.45]">
            {servicesListing.intro}
          </Reveal>
        </div>
      </section>

      <section className="pb-[72px] lg:pb-28">
        <div className="wrap flex flex-col gap-5 lg:gap-8">
          {services.map((service, i) => (
            <Reveal key={service.slug} variant="card" index={i}>
              <PracticeBlock
                service={service}
                imageSrc={IMAGES[service.cardImage] ?? ''}
              />
            </Reveal>
          ))}
        </div>
      </section>

      <ComplementBento />

      <MethodologySteps />
      <SectorsMarquee />

      <CtaSection
        title={servicesListing.cta.title}
        text={servicesListing.cta.text}
      />
    </>
  )
}
