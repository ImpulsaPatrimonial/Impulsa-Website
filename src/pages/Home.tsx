import { Link } from 'react-router-dom'

import { HomeBlog } from '@/components/blog/HomeBlog'
import { Reveal } from '@/components/motion/Reveal'
import { ActivitiesCarousel } from '@/components/sections/ActivitiesCarousel'
import { ComplementCard } from '@/components/sections/ComplementCard'
import { CtaSection } from '@/components/sections/CtaSection'
import { DateRow } from '@/components/sections/DateRow'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { HomeHero } from '@/components/sections/HomeHero'
import { HomeVideo } from '@/components/sections/HomeVideo'
import { InstitutionalSection } from '@/components/sections/InstitutionalSection'
import { MethodologySteps } from '@/components/sections/MethodologySteps'
import { PhotoFrame } from '@/components/sections/PhotoFrame'
import { PracticeCard } from '@/components/sections/PracticeCard'
import { PracticeCardWide } from '@/components/sections/PracticeCardWide'
import { SectionHeader } from '@/components/sections/SectionHeader'
import { SectionLink } from '@/components/sections/SectionLink'
import { SectorsMarquee } from '@/components/sections/SectorsMarquee'
import { Seo } from '@/components/sections/Seo'
import { TrustStrip } from '@/components/sections/TrustStrip'
import { Button } from '@/components/ui/button'
import { ButtonLabel } from '@/components/ui/ButtonLabel'
import {
  activitiesSection,
  firmSection,
  homeCta,
  pldReformSection,
  practicesSection,
} from '@/content/home'
import { pldCalendar } from '@/content/pld-calendar'
import { practices } from '@/content/services'
import { site } from '@/content/site'
import { useCarouselActivities } from '@/hooks/queries/useActivities'
import { resolveActivityImage } from '@/lib/activity-images'
import firmaImg from '@/assets/images/inicio-la-firma.jpg'
import servicioPld from '@/assets/images/servicio-pld.jpg'
import servicioPt from '@/assets/images/servicio-precios-transferencia.jpg'
import servicioLegal from '@/assets/images/servicio-legal-corporativo.jpg'

const practiceImages = {
  'servicio-pld': servicioPld,
  'servicio-precios-transferencia': servicioPt,
  'servicio-legal-corporativo': servicioLegal,
} as const

export default function Home() {
  const [pld, pt, legal] = practices
  const { data: carouselActivities = [] } = useCarouselActivities()
  const carouselSlides = carouselActivities
    .map((activity) => {
      const image = resolveActivityImage(activity.cardImageUrl)
      if (!image) return null
      const position = activity.cardImagePosition ?? activity.heroImagePosition
      const imageClassName =
        position === '45% center'
          ? 'object-[45%_center]'
          : position === 'center 55%'
            ? 'object-[center_55%]'
            : 'object-center'
      return {
        slug: activity.slug,
        name: activity.name,
        image,
        imageAlt: activity.heroImageAlt ?? activity.name,
        imageClassName,
      }
    })
    .filter((slide): slide is NonNullable<typeof slide> => slide !== null)

  return (
    <>
      <Seo title={site.name} path="/" />
      <HomeHero />
      <TrustStrip />

      {/* La firma */}
      <section className="py-[120px]">
        <div className="wrap grid grid-cols-1 items-center gap-12 md:grid-cols-2 md:gap-16 lg:gap-[88px]">
          <Reveal index={0}>
            <PhotoFrame offset="bottom-right">
              <div className="relative aspect-[4/5] lg:aspect-auto lg:h-[560px]">
                <img
                  src={firmaImg}
                  alt={firmSection.imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-[45%_center]"
                  width={800}
                  height={560}
                  loading="lazy"
                />
              </div>
            </PhotoFrame>
          </Reveal>
          <Reveal
            index={1}
            className="flex max-w-[520px] flex-col gap-[26px]"
          >
            <Eyebrow>{firmSection.eyebrow}</Eyebrow>
            <h2 className="h2-section">{firmSection.title}</h2>
            <p className="lead m-0 text-ink">{firmSection.text}</p>
            <SectionLink to={firmSection.linkHref}>
              {firmSection.linkLabel}
            </SectionLink>
          </Reveal>
        </div>
      </section>

      {/* Áreas de especialización */}
      <section className="section-y bg-tint">
        <div className="wrap">
          <Reveal>
            <SectionHeader
              eyebrow={practicesSection.eyebrow}
              title={practicesSection.title}
              className="mb-12"
              action={
                <Button asChild variant="primary" className="w-full md:w-auto">
                  <Link to={practicesSection.linkHref}>
                    <ButtonLabel>{practicesSection.linkLabel}</ButtonLabel>
                  </Link>
                </Button>
              }
            />
          </Reveal>
          {pld && pt ? (
            <div className="grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
              <Reveal variant="card" index={0} className="h-full">
                <PracticeCard
                  href={pld.href}
                  label={pld.label}
                  title={pld.title}
                  description={pld.description}
                  image={practiceImages[pld.image as keyof typeof practiceImages]}
                  imageAlt={pld.imageAlt}
                  imageClassName="object-[70%_center]"
                />
              </Reveal>
              <Reveal variant="card" index={1} className="h-full">
                <PracticeCard
                  href={pt.href}
                  label={pt.label}
                  title={pt.title}
                  description={pt.description}
                  image={practiceImages[pt.image as keyof typeof practiceImages]}
                  imageAlt={pt.imageAlt}
                  imageClassName="object-[center_65%]"
                />
              </Reveal>
            </div>
          ) : null}
          {legal ? (
            <div className="mt-7 grid grid-cols-1 items-stretch gap-7 md:grid-cols-2">
              <Reveal variant="card" index={2} className="h-full">
                <PracticeCardWide
                  href={legal.href}
                  label={legal.label}
                  title={legal.title}
                  description={legal.description}
                  image={
                    practiceImages[legal.image as keyof typeof practiceImages]
                  }
                  imageAlt={legal.imageAlt}
                  imageClassName="object-[60%_center]"
                />
              </Reveal>
              <Reveal variant="card" index={3} className="h-full">
                <ComplementCard />
              </Reveal>
            </div>
          ) : null}
        </div>
      </section>

      {/* Reforma PLD */}
      <section className="section-y bg-navy text-on-dark">
        <div className="wrap grid grid-cols-1 items-start gap-[72px] lg:grid-cols-2">
          <Reveal className="flex flex-col gap-[22px]" index={0}>
            <Eyebrow tone="dark">{pldReformSection.eyebrow}</Eyebrow>
            <h2 className="h2-section text-white">
              {pldReformSection.title}
            </h2>
            <p className="lead m-0">{pldReformSection.text}</p>
            <div>
              <Button asChild variant="white">
                <Link to={pldReformSection.ctaHref}>
                  <ButtonLabel>{pldReformSection.ctaLabel}</ButtonLabel>
                </Link>
              </Button>
            </div>
          </Reveal>
          <div className="flex flex-col">
            {pldCalendar.map((row, index) => (
              <Reveal key={row.date} variant="card" index={index}>
                <DateRow
                  date={row.date}
                  text={row.text}
                  isLast={index === pldCalendar.length - 1}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Actividades vulnerables */}
      <section className="section-y bg-tint">
        <div className="wrap grid grid-cols-1 items-center gap-[88px] lg:grid-cols-2">
          <Reveal className="flex max-w-[500px] flex-col gap-7" index={0}>
            <Eyebrow>{activitiesSection.eyebrow}</Eyebrow>
            <h2 className="h2-section xl:text-[52px]">
              {activitiesSection.title}
            </h2>
            <p className="lead m-0 text-ink">{activitiesSection.text}</p>
            <SectionLink to={activitiesSection.linkHref}>
              {activitiesSection.linkLabel}
            </SectionLink>
          </Reveal>
          <Reveal index={1}>
            <ActivitiesCarousel slides={carouselSlides} />
          </Reveal>
        </div>
      </section>

      <MethodologySteps />
      <SectorsMarquee />
      <InstitutionalSection />

      <HomeBlog />
      <HomeVideo />

      <CtaSection tone="dark" title={homeCta.title} text={homeCta.text} />
    </>
  )
}
