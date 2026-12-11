import { Reveal } from '@/components/motion/Reveal'
import { useHeroBgReveal } from '@/components/motion/useHeroBgReveal'
import { activitiesCatalog } from '@/content/activities-catalog'
import heroDesktopJpg from '@/assets/images/hero-actividades-escritorio.jpg'
import heroDesktopWebp from '@/assets/images/hero-actividades-escritorio.webp'
import heroMobileJpg from '@/assets/images/hero-actividades-movil.jpg'
import heroMobileWebp from '@/assets/images/hero-actividades-movil.webp'

// Hero fijo: una sola imagen con el mosaico de 5 actividades (3 en móvil y tablet).
// No depende de las actividades capturadas en el admin.
export function ActivitiesCatalogHero() {
  const bgReveal = useHeroBgReveal()

  return (
    <section className="relative flex min-h-[520px] items-end overflow-hidden bg-navy-deep text-white md:min-h-[560px]">
      <picture>
        <source media="(min-width: 1024px)" type="image/webp" srcSet={heroDesktopWebp} />
        <source media="(min-width: 1024px)" srcSet={heroDesktopJpg} />
        <source type="image/webp" srcSet={heroMobileWebp} />
        <img
          src={heroMobileJpg}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 h-full w-full object-cover ${bgReveal}`}
          width={900}
          height={1200}
          decoding="async"
        />
      </picture>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(12,28,52,.8)_0%,rgba(12,28,52,.5)_40%,rgba(12,28,52,.93)_100%)]"
      />

      <div className="wrap relative z-[1] flex w-full flex-col gap-5 pb-12 pt-[140px] md:pb-16 md:pt-[180px]">
        <div className="flex max-w-[820px] flex-col gap-5">
          <Reveal variant="hero" index={0}>
            <span className="hero-badge">
              <span aria-hidden="true" className="size-1.5 bg-sky" />
              {activitiesCatalog.heroBadge}
            </span>
          </Reveal>
          <Reveal
            variant="hero"
            index={1}
            as="h1"
            className="font-serif text-[40px] font-normal leading-[1.08] tracking-[-0.01em] text-white md:text-[56px]"
          >
            {activitiesCatalog.heroTitle}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
