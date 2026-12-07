import { Search } from 'lucide-react'
import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'

import { ExpertiseCard } from '@/components/about/ExpertiseCard'
import { ActivitiesCatalogHero } from '@/components/activities/ActivitiesCatalogHero'
import { ActivityCategoryChips } from '@/components/activities/ActivityCategoryChips'
import { ActivityListRow } from '@/components/activities/ActivityListRow'
import { Reveal } from '@/components/motion/Reveal'
import { CtaSection } from '@/components/sections/CtaSection'
import { Eyebrow } from '@/components/sections/Eyebrow'
import { Label } from '@/components/sections/Label'
import { Seo } from '@/components/sections/Seo'
import { activityCategories, type ActivityCategory } from '@/content/activities-seed'
import {
  activitiesCatalog,
  categoryQueryParam,
  formatActivityCount,
  isActivityCategory,
} from '@/content/activities-catalog'
import { activitiesListing, activityDetailUi } from '@/content/activities'
import { useActivities } from '@/hooks/queries/useActivities'
import { resolveActivityImage } from '@/lib/activity-images'
import { normalizeSearch } from '@/lib/slugify'
import type { ActivitySummary } from '@/types/activity'

function objectPosition(position?: string): string {
  if (!position) return 'center'
  return position
}

function countByCategory(list: ActivitySummary[]) {
  const counts: Record<ActivityCategory | 'all', number> = {
    all: list.length,
    bienes: 0,
    inmuebles: 0,
    financieras: 0,
    servicios: 0,
  }
  for (const activity of list) {
    counts[activity.category] += 1
  }
  return counts
}

function CatalogCard({
  activity,
  index,
}: {
  activity: ActivitySummary
  index: number
}) {
  const image = resolveActivityImage(activity.cardImageUrl)
  return (
    <Reveal variant="card" index={index}>
      <ExpertiseCard
        size="catalog"
        title={activity.name}
        description={activity.cardSummary}
        href={`/actividades-vulnerables/${activity.slug}`}
        image={image}
        imageAlt={activity.heroImageAlt ?? activity.name}
        objectPosition={objectPosition(activity.heroImagePosition)}
        icon={activity.cardIcon}
      />
    </Reveal>
  )
}

export default function Activities() {
  const { data: activities = [], isLoading, isError } = useActivities()
  const [searchParams, setSearchParams] = useSearchParams()
  const [query, setQuery] = useState('')

  const selected = useMemo((): ActivityCategory | 'all' => {
    const raw = searchParams.get(categoryQueryParam)
    if (raw && isActivityCategory(raw)) return raw
    return 'all'
  }, [searchParams])

  const counts = useMemo(() => countByCategory(activities), [activities])

  const mosaic = useMemo(
    () => activities.filter((a) => Boolean(resolveActivityImage(a.cardImageUrl))),
    [activities],
  )

  const filtered = useMemo(() => {
    const needle = normalizeSearch(query)
    return activities.filter((activity) => {
      if (selected !== 'all' && activity.category !== selected) return false
      if (!needle) return true
      return (
        normalizeSearch(activity.name).includes(needle) ||
        normalizeSearch(activity.cardSummary).includes(needle)
      )
    })
  }, [activities, selected, query])

  const setCategory = (next: ActivityCategory | 'all') => {
    const params = new URLSearchParams(searchParams)
    if (next === 'all') params.delete(categoryQueryParam)
    else params.set(categoryQueryParam, next)
    setSearchParams(params, { replace: true })
  }

  const countText = formatActivityCount(filtered.length, activities.length)

  return (
    <>
      <Seo
        title="Actividades vulnerables"
        description={activitiesCatalog.seoDescription}
        path="/actividades-vulnerables"
      />

      {isLoading ? (
        <div
          className="min-h-[520px] animate-pulse bg-navy-deep md:min-h-[560px]"
          aria-hidden
        />
      ) : (
        <ActivitiesCatalogHero mosaic={mosaic} />
      )}

      <section id="catalogo" className="section-y">
        <div className="wrap">
          {/* Encabezado: móvil compacto / escritorio 2 col */}
          <Reveal className="mb-8 flex flex-col gap-[18px] md:mb-12 md:grid md:grid-cols-2 md:items-end md:gap-16">
            <div className="flex flex-col gap-[18px]">
              <Eyebrow>{activitiesCatalog.introEyebrow}</Eyebrow>
              <h2 className="h2-section">{activitiesCatalog.introTitle}</h2>
              <p className="m-0 text-[15px] leading-[1.7] text-ink md:hidden">
                {activitiesCatalog.introText}
              </p>
            </div>
            <p className="m-0 hidden max-w-[560px] text-[17px] leading-[1.8] text-ink md:block">
              {activitiesCatalog.introText}
            </p>
          </Reveal>

          {/* Buscador solo móvil */}
          <div className="mb-5 md:hidden">
            <label className="sr-only" htmlFor="actividad-buscar">
              {activitiesCatalog.searchPlaceholder}
            </label>
            <div className="relative">
              <Search
                width={18}
                height={18}
                strokeWidth={1.8}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-muted"
                aria-hidden="true"
              />
              <input
                id="actividad-buscar"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={activitiesCatalog.searchPlaceholder}
                className="h-[50px] w-full border border-[#C9D6E4] bg-white pl-11 pr-4 text-base text-navy outline-none placeholder:text-muted focus-visible:border-brand focus-visible:ring-2 focus-visible:ring-sky"
              />
            </div>
          </div>

          {/* Chips sticky móvil */}
          <div className="sticky top-16 z-20 -mx-5 mb-4 border-b border-line bg-white px-5 py-3 md:hidden">
            {isLoading ? (
              <div className="flex gap-2.5" aria-hidden>
                {Array.from({ length: 4 }, (_, i) => (
                  <div key={i} className="h-10 w-28 animate-pulse bg-tint" />
                ))}
              </div>
            ) : (
              <ActivityCategoryChips
                selected={selected}
                counts={counts}
                onSelect={setCategory}
                scrollable
              />
            )}
          </div>

          {/* Chips tablet (scroll) y escritorio (wrap + contador) */}
          <div className="mb-6 hidden md:mb-8 md:block">
            {isLoading ? (
              <div className="flex gap-2.5" aria-hidden>
                {Array.from({ length: 5 }, (_, i) => (
                  <div key={i} className="h-11 w-36 animate-pulse bg-tint" />
                ))}
              </div>
            ) : (
              <>
                <div className="lg:hidden">
                  <ActivityCategoryChips
                    selected={selected}
                    counts={counts}
                    onSelect={setCategory}
                    scrollable
                  />
                  <p
                    className="mt-4 font-mono text-xs uppercase tracking-[.06em] text-muted"
                    aria-live="polite"
                  >
                    {countText}
                  </p>
                </div>
                <div className="hidden items-center gap-2.5 lg:flex">
                  <ActivityCategoryChips
                    selected={selected}
                    counts={counts}
                    onSelect={setCategory}
                  />
                  <span
                    className="ml-auto shrink-0 font-mono text-xs uppercase tracking-[.06em] text-muted"
                    aria-live="polite"
                  >
                    {countText}
                  </span>
                </div>
              </>
            )}
          </div>

          <p
            className="mb-4 font-mono text-xs uppercase tracking-[.06em] text-muted md:hidden"
            aria-live="polite"
          >
            {isLoading ? '…' : countText}
          </p>

          {isLoading ? (
            <>
              <div
                className="grid grid-cols-1 gap-4 md:hidden"
                aria-hidden
              >
                {Array.from({ length: 6 }, (_, i) => (
                  <div key={i} className="h-[76px] animate-pulse bg-tint" />
                ))}
              </div>
              <div
                className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                aria-hidden
              >
                {Array.from({ length: 8 }, (_, i) => (
                  <div
                    key={i}
                    className="min-h-[440px] animate-pulse bg-tint"
                  />
                ))}
              </div>
            </>
          ) : filtered.length === 0 ? (
            <div className="bg-tint px-6 py-10">
              <p className="m-0 font-serif text-2xl text-navy">
                {activitiesCatalog.emptyTitle}
              </p>
              <p className="mt-3 m-0 text-[15px] leading-[1.7] text-ink">
                {activitiesCatalog.emptyText}
              </p>
              <Link
                to={activitiesCatalog.emptyLinkHref}
                className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold tracking-btn text-brand no-underline hover:text-navy"
              >
                {activitiesCatalog.emptyLinkLabel}
              </Link>
            </div>
          ) : isError ? (
            <p className="m-0 max-w-[620px] text-[17px] leading-[1.8] text-ink">
              {activitiesListing.loadError}{' '}
              <Link
                to="/contacto"
                className="font-semibold text-brand no-underline hover:text-navy"
              >
                {activitiesListing.loadErrorLink}
              </Link>
            </p>
          ) : activities.length === 0 ? (
            <p className="m-0 max-w-[620px] text-[17px] leading-[1.8] text-ink">
              {activitiesListing.empty}
            </p>
          ) : (
            <>
              {/* Lista móvil agrupada */}
              <div className="md:hidden">
                {activityCategories.map((cat) => {
                  const rows = filtered.filter((a) => a.category === cat.id)
                  if (rows.length === 0) return null
                  return (
                    <div key={cat.id} className="mb-8">
                      <div className="mb-1 flex items-center justify-between gap-3">
                        <Label>{cat.label}</Label>
                        <span className="font-mono text-xs text-muted">
                          {rows.length}
                        </span>
                      </div>
                      <div>
                        {rows.map((activity, i) => (
                          <Reveal key={activity.id} variant="card" index={i}>
                            <ActivityListRow activity={activity} />
                          </Reveal>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Rejilla tablet / escritorio */}
              <div className="hidden gap-6 md:grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {filtered.map((activity, i) => (
                  <CatalogCard
                    key={activity.id}
                    activity={activity}
                    index={i}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      </section>

      <CtaSection
        title={activityDetailUi.cta.title}
        text={activityDetailUi.cta.text}
      />
    </>
  )
}
