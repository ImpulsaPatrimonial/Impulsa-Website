import { Link } from 'react-router-dom'

import { Reveal } from '@/components/motion/Reveal'
import { useHeroBgReveal } from '@/components/motion/useHeroBgReveal'
import { ImagePlaceholder } from '@/components/sections/ImagePlaceholder'
import { pageHeroOverlay } from '@/content/heroes'
import { cn } from '@/lib/utils'

type Breadcrumb = {
  label: string
  href?: string
}

type PageHeroProps = {
  title: string
  badge?: string
  badgeHref?: string
  image?: string
  /** Clases completas de encuadre, p. ej. object-[90%_center] lg:object-[center_35%] */
  imageClassName?: string
  overlay?: string
  breadcrumbs?: Breadcrumb[]
  /** Actividad: migas 12 px debajo del H1 (docs/09 · Movil-05). */
  breadcrumbsBelowTitle?: boolean
  className?: string
  /** Artículo y legales: text-[30px] md:text-[40px] */
  titleClassName?: string
}

function BreadcrumbsNav({
  breadcrumbs,
  className,
}: {
  breadcrumbs: Breadcrumb[]
  className?: string
}) {
  return (
    <nav
      aria-label="Miga de pan"
      className={cn('text-[rgba(255,255,255,0.70)]', className)}
    >
      <ol className="flex flex-wrap items-center gap-2">
        {breadcrumbs.map((crumb, index) => (
          <li
            key={`${crumb.label}-${index}`}
            className="flex items-center gap-2"
          >
            {index > 0 ? <span aria-hidden="true">/</span> : null}
            {crumb.href ? (
              <Link
                to={crumb.href}
                className="text-[rgba(255,255,255,0.80)] no-underline hover:text-white"
              >
                {crumb.label}
              </Link>
            ) : (
              <span className="text-white">{crumb.label}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export function PageHero({
  title,
  badge,
  badgeHref,
  image,
  imageClassName = 'object-center',
  overlay = pageHeroOverlay(),
  breadcrumbs,
  breadcrumbsBelowTitle = false,
  className,
  titleClassName,
}: PageHeroProps) {
  const hasCrumbs = Boolean(breadcrumbs && breadcrumbs.length > 0)
  const crumbsAbove = hasCrumbs && !breadcrumbsBelowTitle
  const bgReveal = useHeroBgReveal()
  const badgeIndex = crumbsAbove ? 1 : 0
  const titleIndex = badgeIndex + (badge ? 1 : 0)
  const crumbsBelowIndex = titleIndex + 1

  return (
    <section
      className={cn(
        'hero-page relative flex items-end overflow-hidden bg-navy-deep text-white',
        className,
      )}
    >
      {image ? (
        <img
          src={image}
          alt=""
          className={cn(
            'absolute inset-0 h-full w-full object-cover',
            imageClassName,
            bgReveal,
          )}
          width={1920}
          height={1080}
        />
      ) : (
        <ImagePlaceholder
          className={cn('absolute inset-0 h-full w-full', bgReveal)}
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{ background: overlay }}
      />

      <div className="wrap relative z-[1] flex w-full flex-col justify-end gap-3.5 pb-10 pt-[120px] lg:gap-5 lg:pb-16 lg:pt-[180px]">
        <div className="flex max-w-[900px] flex-col gap-3.5 lg:gap-5">
          {crumbsAbove ? (
            <Reveal variant="hero" index={0}>
              <BreadcrumbsNav
                breadcrumbs={breadcrumbs!}
                className="text-sm"
              />
            </Reveal>
          ) : null}

          {badge ? (
            <Reveal variant="hero" index={badgeIndex}>
              {badgeHref ? (
                <Link to={badgeHref} className="hero-badge no-underline">
                  <span aria-hidden="true" className="size-1.5 bg-sky" />
                  {badge}
                </Link>
              ) : (
                <span className="hero-badge">
                  <span aria-hidden="true" className="size-1.5 bg-sky" />
                  {badge}
                </span>
              )}
            </Reveal>
          ) : null}

          <Reveal
            variant="hero"
            index={titleIndex}
            as="h1"
            className={cn('h1-page text-white', titleClassName)}
          >
            {title}
          </Reveal>

          {hasCrumbs && breadcrumbsBelowTitle ? (
            <Reveal variant="hero" index={crumbsBelowIndex}>
              <BreadcrumbsNav
                breadcrumbs={breadcrumbs!}
                className="text-xs"
              />
            </Reveal>
          ) : null}
        </div>
      </div>
    </section>
  )
}
