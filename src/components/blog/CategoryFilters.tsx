import { blogListing } from '@/content/blog'
import type { BlogCategory } from '@/types/blog'
import { cn } from '@/lib/utils'

type CategoryFiltersProps = {
  categories: BlogCategory[]
  activeSlug?: string | null
  onSelect: (slug: string | null) => void
  className?: string
}

export function CategoryFilters({
  categories,
  activeSlug,
  onSelect,
  className,
}: CategoryFiltersProps) {
  const pills: Array<{ slug: string | null; label: string }> = [
    { slug: null, label: blogListing.allCategories },
    ...categories.map((c) => ({ slug: c.slug, label: c.name })),
  ]

  return (
    <div
      role="group"
      aria-label={blogListing.filtersAria}
      className={cn(
        'no-scrollbar -mr-5 flex gap-2 overflow-x-auto border-t border-line pt-4 md:mr-0 md:flex-wrap md:gap-2.5 md:overflow-visible md:pt-7',
        className,
      )}
    >
      {pills.map((pill) => {
        const pressed = (activeSlug ?? null) === pill.slug
        return (
          <button
            key={pill.slug ?? 'all'}
            type="button"
            aria-pressed={pressed}
            onClick={() => onSelect(pill.slug)}
            className={cn(
              'min-h-10 shrink-0 border px-3.5 text-[13px] font-medium transition-colors md:min-h-11 md:px-[18px] md:text-sm',
              pressed
                ? 'border-navy bg-navy text-white'
                : 'border-[#C9D6E4] bg-white text-navy hover:border-brand',
            )}
          >
            {pill.label}
          </button>
        )
      })}
      {/* Espacio final para que el último chip no quede pegado al borde */}
      <span className="w-1 shrink-0 md:hidden" aria-hidden="true" />
    </div>
  )
}
