import { activityCategories, type ActivityCategory } from '@/content/activities-seed'
import { activitiesCatalog } from '@/content/activities-catalog'
import { cn } from '@/lib/utils'

type ActivityCategoryChipsProps = {
  selected: ActivityCategory | 'all'
  counts: Record<ActivityCategory | 'all', number>
  onSelect: (next: ActivityCategory | 'all') => void
  /** Fila horizontal con scroll (móvil/tablet). */
  scrollable?: boolean
  className?: string
}

export function ActivityCategoryChips({
  selected,
  counts,
  onSelect,
  scrollable = false,
  className,
}: ActivityCategoryChipsProps) {
  const options: { id: ActivityCategory | 'all'; label: string }[] = [
    { id: 'all', label: activitiesCatalog.allLabel },
    ...activityCategories,
  ]

  return (
    <div
      role="group"
      aria-label={activitiesCatalog.filterLabel}
      className={cn(
        scrollable
          ? 'no-scrollbar flex gap-2.5 overflow-x-auto'
          : 'flex flex-wrap items-center gap-2.5',
        className,
      )}
    >
      {options.map((option) => {
        const pressed = selected === option.id
        const count = counts[option.id]
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={pressed}
            onClick={() => {
              if (pressed && option.id !== 'all') onSelect('all')
              else onSelect(option.id)
            }}
            className={cn(
              'inline-flex shrink-0 items-center gap-2.5 border px-[18px] font-medium transition-colors duration-300 ease-ui',
              scrollable
                ? 'min-h-10 whitespace-nowrap bg-tint px-3.5 text-[13px] font-medium'
                : 'min-h-11 border-[#C9D6E4] bg-white text-sm text-navy hover:border-brand hover:text-brand',
              pressed
                ? 'border-navy bg-navy text-white hover:border-navy hover:text-white'
                : scrollable
                  ? 'border-transparent text-navy'
                  : null,
            )}
          >
            {option.label}
            <span
              className={cn(
                'font-mono text-xs font-normal',
                pressed ? 'text-sky' : 'text-muted',
              )}
            >
              {count}
            </span>
          </button>
        )
      })}
    </div>
  )
}
