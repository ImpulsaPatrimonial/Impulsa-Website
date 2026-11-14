import { AboutCredentials } from '@/components/sections/AboutCredentials'
import { AboutPrinciples } from '@/components/sections/AboutPrinciples'
import { AboutStats } from '@/components/sections/AboutStats'
import { BlogSection } from '@/components/blog/BlogSection'
import { CtaSection } from '@/components/sections/CtaSection'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { MethodologySteps } from '@/components/sections/MethodologySteps'
import { PageHero } from '@/components/sections/PageHero'
import { SectorsMarquee } from '@/components/sections/SectorsMarquee'
import { Seo } from '@/components/sections/Seo'
import { SpecializationCard } from '@/components/sections/SpecializationCard'
import { TimelineRow } from '@/components/sections/TimelineRow'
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
          <Eyebrow className="about-firm-eyebrow">
            {aboutFirm.eyebrow}
          </Eyebrow>
          <h2 className="about-firm-title h2-section xl:text-[52px]">
            {aboutFirm.title}
          </h2>
          <div className="about-firm-photo relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[440px]">
            <img
              src={firmaImg}
              alt={aboutFirm.imageAlt}
              className="absolute inset-0 h-full w-full object-cover object-[42%_center]"
              width={640}
              height={440}
              loading="lazy"
            />
          </div>
          <div className="about-firm-body">
            <div className="lead mt-0 flex flex-col gap-[18px] text-ink lg:mt-9 lg:gap-5">
              {aboutFirm.paragraphs.map((paragraph) => (
                <p key={paragraph.slice(0, 32)} className="m-0">
                  {paragraph}
                </p>
              ))}
            </div>
            <AboutStats />
          </div>
        </div>
      </section>

      <AboutPrinciples />

      {/* Trayectoria */}
      <section className="section-y">
        <div className="wrap grid grid-cols-1 items-start gap-6 lg:grid-cols-2 lg:gap-[72px]">
          <div className="flex flex-col gap-[14px] lg:gap-[22px]">
            <Eyebrow>{aboutTrajectory.eyebrow}</Eyebrow>
            <h2 className="h2-section">{aboutTrajectory.title}</h2>
            <div className="relative mt-3 aspect-[4/3] overflow-hidden lg:mt-3 lg:aspect-auto lg:h-[340px]">
              <img
                src={trayectoriaImg}
                alt={aboutTrajectory.imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-[center_65%]"
                width={800}
                height={340}
                loading="lazy"
              />
            </div>
          </div>
          <div className="flex flex-col">
            {aboutTrajectory.items.map((item, index) => (
              <TimelineRow
                key={item.year}
                year={item.year}
                text={item.text}
                emphasized={
                  'emphasized' in item ? item.emphasized : undefined
                }
                isLast={index === aboutTrajectory.items.length - 1}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Especialización · 1 col base, 3 col desde md */}
      <section className="section-y">
        <div className="wrap">
          <div className="mb-6 flex flex-col gap-[14px] lg:mb-12 lg:gap-[18px]">
            <Eyebrow>{aboutSpecialization.eyebrow}</Eyebrow>
            <h2 className="h2-section">{aboutSpecialization.title}</h2>
          </div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3 md:gap-7">
            {aboutSpecialization.cards.map((card) => (
              <SpecializationCard
                key={card.href}
                number={card.number}
                title={card.title}
                description={card.description}
                href={card.href}
              />
            ))}
          </div>
        </div>
      </section>

      <MethodologySteps />
      <AboutCredentials />
      <SectorsMarquee />

      <BlogSection
        eyebrow={aboutEventsBlog.eyebrow}
        title={aboutEventsBlog.title}
        linkLabel={aboutEventsBlog.linkLabel}
        linkHref={aboutEventsBlog.linkHref}
        categorySlug={aboutEventsBlog.categorySlug}
      />

      <CtaSection title={aboutCta.title} text={aboutCta.text} />
    </>
  )
}
