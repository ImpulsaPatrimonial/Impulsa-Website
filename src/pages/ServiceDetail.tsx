import { Link, useParams } from 'react-router-dom'

import { ActivitiesBridge } from '@/components/sections/ActivitiesBridge'
import { AppliesToSection } from '@/components/sections/AppliesToSection'
import { BlogSection } from '@/components/blog/BlogSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Label } from '@/components/sections/Label'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { Seo } from '@/components/sections/Seo'
import { SectionDivider } from '@/components/sections/SectionDivider'
import { ServiceCalendar } from '@/components/sections/ServiceCalendar'
import { ServiceFaq } from '@/components/sections/ServiceFaq'
import { ServiceOfferings } from '@/components/sections/ServiceOfferings'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import { flattenFaqBlocks, getServiceFaqBlocks } from '@/content/faqs'
import { heroes } from '@/content/heroes'
import { getServiceBySlug } from '@/content/services'
import { site } from '@/content/site'
import { absoluteUrl } from '@/lib/seo'
import NotFound from '@/pages/NotFound'
import heroPld from '@/assets/images/servicio-pld.jpg'
import heroPt from '@/assets/images/servicio-precios-transferencia.jpg'
import heroLegal from '@/assets/images/servicio-legal-corporativo.jpg'

const HERO_IMAGES: Record<string, string> = {
  'servicio-pld': heroPld,
  'servicio-precios-transferencia': heroPt,
  'servicio-legal-corporativo': heroLegal,
}

const HERO_META = {
  'prevencion-de-lavado-de-dinero': heroes.servicePld,
  'precios-de-transferencia': heroes.servicePt,
  'legal-corporativo': heroes.serviceLegal,
} as const

export default function ServiceDetail() {
  const { slug } = useParams<{ slug: string }>()
  const service = slug ? getServiceBySlug(slug) : undefined

  if (!service || !slug) return <NotFound />

  const path = `/servicios/${slug}`
  const contactHref = `/contacto?servicio=${slug}`
  const heroImage = HERO_IMAGES[service.heroImage]
  const heroMeta = HERO_META[slug as keyof typeof HERO_META]
  const faqBlocks = getServiceFaqBlocks(slug)
  const faqItems = flattenFaqBlocks(faqBlocks)

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: service.name,
      description: service.seoDescription,
      provider: {
        '@type': 'Organization',
        name: site.legalName,
      },
      areaServed: 'MX',
      url: absoluteUrl(path),
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Inicio',
          item: absoluteUrl('/'),
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Servicios',
          item: absoluteUrl('/servicios'),
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: service.name,
          item: absoluteUrl(path),
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqItems.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
  ]

  return (
    <>
      <Seo
        title={service.name}
        description={service.seoDescription}
        path={path}
        jsonLd={jsonLd}
      />
      <PageHero
        badge={service.badge}
        title={service.name}
        image={heroImage}
        imageClassName={heroMeta?.imageClassName}
        overlay={heroMeta?.overlay}
      />

      {/* Propuesta · texto | botones (docs/15 §6) */}
      <section className="py-12 md:py-16 lg:py-[88px]">
        <div className="wrap grid grid-cols-1 items-center gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:gap-16">
          <Reveal
            index={0}
            as="p"
            className="m-0 font-serif text-2xl leading-[1.4] text-navy lg:text-[30px] lg:leading-[1.4]"
          >
            {service.valueProposition}
          </Reveal>
          <Reveal index={1} className="btn-group w-full lg:w-auto">
            <Button asChild variant="primary" className="w-full lg:w-auto">
              <Link to={contactHref}>
                <ButtonLabel>{service.ctaButton}</ButtonLabel>
              </Link>
            </Button>
          </Reveal>
        </div>
      </section>

      <SectionDivider />

      <section className="section-y">
        <div className="wrap flex flex-col gap-12">
          <Reveal className="flex max-w-[760px] flex-col gap-[18px]">
            <Eyebrow>Entorno regulatorio</Eyebrow>
            <h2 className="h2-section">
              {service.regulatoryContext.title}
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-12 text-base leading-[1.85] text-ink md:grid-cols-2">
            {service.regulatoryContext.paragraphs.map((p, i) => (
              <Reveal key={p.slice(0, 48)} index={i} as="p" className="m-0">
                {p}
              </Reveal>
            ))}
          </div>
          {service.regulatoryContext.quote ? (
            <Reveal
              as="blockquote"
              className="m-0 max-w-[900px] border-l-2 border-brand py-2 pl-8 font-serif text-[22px] italic leading-[1.5] text-navy md:text-[26px]"
            >
              {service.regulatoryContext.quote}
            </Reveal>
          ) : null}
        </div>
      </section>

      <AppliesToSection data={service.appliesTo} video={service.whoVideo} />

      <ServiceOfferings
        phases={service.phases}
        offerings={service.services}
        title={service.servicesTitle}
      />

      {service.calendar ? (
        <ServiceCalendar stages={service.calendar} />
      ) : null}

      {/* Solo PLD (docs/18 §2; O5 oculta calendario/puente en PT y Legal). */}
      {slug === 'prevencion-de-lavado-de-dinero' ? (
        <ActivitiesBridge data={service.activitiesBridge} />
      ) : null}

      <ServiceFaq blocks={faqBlocks} />

      <section className="pb-28">
        <div className="wrap">
          <Reveal className="flex flex-col gap-3 bg-tint px-10 py-9">
            <Label className="text-navy">Marco normativo de referencia</Label>
            <p className="m-0 text-sm leading-[1.85] text-ink">
              {service.legalFramework}
            </p>
          </Reveal>
        </div>
      </section>

      <BlogSection
        title="Artículos relacionados"
        linkHref={`/blog?categoria=${encodeURIComponent(service.blogCategorySlug)}`}
        categorySlug={service.blogCategorySlug}
      />

      <CtaSection
        title={service.ctaTitle}
        text={service.ctaText}
        primaryLabel={service.ctaButton}
        primaryHref={contactHref}
      />
    </>
  )
}
