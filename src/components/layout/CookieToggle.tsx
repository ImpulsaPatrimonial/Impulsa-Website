import { cn } from '@/lib/utils'

type CookieToggleProps = {
  id: string
  checked: boolean
  disabled?: boolean
  onCheckedChange?: (checked: boolean) => void
  labelledBy: string
}

/** Interruptor accesible sin dependencia nueva (no hay @radix-ui/react-switch). */
export function CookieToggle({
  id,
  checked,
  disabled,
  onCheckedChange,
  labelledBy,
}: CookieToggleProps) {
  return (
    <button
      id={id}
      type="button"
      role="switch"
      aria-checked={checked}
      aria-labelledby={labelledBy}
      disabled={disabled}
      onClick={() => {
        if (disabled || !onCheckedChange) return
        onCheckedChange(!checked)
      }}
      className={cn(
        'relative h-7 w-12 shrink-0 border transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand',
        checked ? 'border-navy bg-navy' : 'border-line bg-tint',
        disabled && 'cursor-not-allowed opacity-70',
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          'absolute top-0.5 size-5 bg-white transition-[left]',
          checked ? 'left-[22px]' : 'left-0.5',
        )}
      />
    </button>
  )
}
