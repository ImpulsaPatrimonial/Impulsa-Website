import { ExpertiseCard } from '@/components/about/ExpertiseCard'
import { Timeline } from '@/components/about/Timeline'
import { AboutPrinciples } from '@/components/sections/AboutPrinciples'
import { AboutStats } from '@/components/sections/AboutStats'
import { BlogSection } from '@/components/blog/BlogSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { InstitutionalSection } from '@/components/sections/InstitutionalSection'
import { MethodologySteps } from '@/components/sections/MethodologySteps'
import { Reveal } from '@/components/motion/Reveal'
import { PageHero } from '@/components/sections/PageHero'
import { SectorsMarquee } from '@/components/sections/SectorsMarquee'
import { Seo } from '@/components/sections/Seo'
import {
  aboutCta,
  aboutEventsBlog,
  aboutFirm,
  aboutSeo,
  aboutSpecialization,
  aboutTrajectory,
} from '@/content/about'
import { heroes } from '@/content/heroes'
import heroImage from '@/assets/images/servicio-legal-corporativo.jpg'
import firmaImg from '@/assets/images/nosotros-la-firma.jpg'
import trayectoriaImg from '@/assets/images/nosotros-trayectoria.jpg'
import servicioPld from '@/assets/images/servicio-pld.jpg'
import servicioPt from '@/assets/images/servicio-precios-transferencia.jpg'
import servicioLegal from '@/assets/images/servicio-legal-corporativo.jpg'

const specializationImages = {
  'servicio-pld': servicioPld,
  'servicio-precios-transferencia': servicioPt,
  'servicio-legal-corporativo': servicioLegal,
} as const

export default function About() {
  const { badge, title, imageClassName, overlay } = heroes.about

  return (
    <>
      <Seo
        title={aboutSeo.title}
        description={aboutSeo.description}
        path="/quienes-somos"
      />
      <PageHero
        badge={badge}
        title={title}
        image={heroImage}
        imageClassName={imageClassName}
        overlay={overlay}
      />

      {/* La firma · base: título → foto → párrafos → cifras; lg: 2 col */}
      <section className="py-[72px] md:py-[88px] lg:py-[120px]">
        <div className="wrap about-firm">
          <Reveal className="about-firm-eyebrow" index={0}>
            <Eyebrow>{aboutFirm.eyebrow}</Eyebrow>
          </Reveal>
          <Reveal
            as="h2"
            className="about-firm-title h2-section xl:text-[52px]"
            index={1}
          >
            {aboutFirm.title}
          </Reveal>
          <Reveal
            className="about-firm-photo relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[440px]"
            index={2}
          >
            <img
              src={firmaImg}
              alt={aboutFirm.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[42%_center]"
              width={640}
              height={440}
              loading="lazy"
            />
          </Reveal>
          <div className="about-firm-body">
            <Reveal index={3}>
              <div className="lead mt-0 flex flex-col gap-[18px] text-ink lg:mt-9 lg:gap-5">
                {aboutFirm.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)} className="m-0">
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>
            <AboutStats />
          </div>
        </div>
      </section>

      <AboutPrinciples />

      {/* Trayectoria */}
      <section className="section-y">
        <div className="wrap grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:items-stretch lg:gap-[72px]">
          <div className="flex flex-col gap-[14px] lg:gap-[22px]">
            <Reveal index={0}>
              <div className="flex flex-col gap-[14px] lg:gap-[22px]">
                <Eyebrow>{aboutTrajectory.eyebrow}</Eyebrow>
                <h2 className="h2-section">{aboutTrajectory.title}</h2>
              </div>
            </Reveal>
            <Reveal
              index={1}
              className="relative mt-3 aspect-[4/3] overflow-hidden lg:mt-3 lg:aspect-auto lg:min-h-[340px] lg:flex-1 lg:-mb-8"
            >
              <img
                src={trayectoriaImg}
                alt={aboutTrajectory.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-[center_65%]"
                width={800}
                height={340}
                loading="lazy"
              />
            </Reveal>
          </div>
          <Reveal className="lg:pt-1.5">
            <Timeline items={aboutTrajectory.items} />
          </Reveal>
        </div>
      </section>

      {/* Especialización · 1 col base, 3 col desde md */}
      <section className="section-y">
        <div className="wrap">
          <Reveal className="mb-6 flex flex-col gap-[14px] lg:mb-12 lg:gap-[18px]">
            <Eyebrow>{aboutSpecialization.eyebrow}</Eyebrow>
            <h2 className="h2-section">{aboutSpecialization.title}</h2>
          </Reveal>
          <div className="grid grid-cols-1 gap-7 md:grid-cols-3">
            {aboutSpecialization.cards.map((card, i) => (
              <Reveal key={card.href} variant="card" index={i}>
                <ExpertiseCard
                  number={card.number}
                  title={card.title}
                  description={card.description}
                  href={card.href}
                  image={
                    specializationImages[
                      card.image as keyof typeof specializationImages
                    ]
                  }
                  imageAlt={card.imageAlt}
                  objectPosition={card.objectPosition}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <MethodologySteps />
      <SectorsMarquee />
      <InstitutionalSection />

      <BlogSection
        eyebrow={aboutEventsBlog.eyebrow}
        title={aboutEventsBlog.title}
        linkLabel={aboutEventsBlog.linkLabel}
        linkHref={aboutEventsBlog.linkHref}
        categorySlug={aboutEventsBlog.categorySlug}
      />

      <CtaSection tone="dark" title={aboutCta.title} text={aboutCta.text} />
    </>
  )
}
