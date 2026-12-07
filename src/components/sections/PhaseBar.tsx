import type { ServicePhase } from '@/content/services'
import { cn } from '@/lib/utils'

const TONES = [
  'bg-tint-2 text-navy',
  'bg-tint-3 text-navy',
  'bg-brand text-white',
  'bg-navy text-white',
] as const

type PhaseBarProps = {
  phases: ServicePhase[]
  /** Muestra el rango (01–02) encima del label. */
  showRange?: boolean
  /** En detalle: weights proporcionales. */
  proportional?: boolean
  /**
   * Listado /servicios: rejilla 2 × 2 (docs/16 §4).
   * En base se mantiene la lista de Movil-03.
   */
  tiles?: boolean
  className?: string
}

function PhaseTiles({
  phases,
  className,
}: {
  phases: ServicePhase[]
  className?: string
}) {
  return (
    <div
      className={cn('hidden grid-cols-2 gap-1 md:grid', className)}
      role="list"
      aria-label="Fases del servicio"
    >
      {phases.map((phase, index) => (
        <span
          key={phase.label}
          role="listitem"
          className={cn(
            'flex min-w-0 flex-col gap-0.5 px-3.5 py-2.5 text-xs font-semibold leading-[1.3]',
            TONES[index] ?? TONES[0],
          )}
        >
          <small className="text-[11px] font-semibold tracking-[0.08em] opacity-[.85]">
            {phase.range}
          </small>
          <span className="break-words hyphens-auto">{phase.label}</span>
        </span>
      ))}
    </div>
  )
}

function PhaseList({
  phases,
  className,
}: {
  phases: ServicePhase[]
  className?: string
}) {
  return (
    <ul
      className={cn('flex flex-col md:hidden', className)}
      aria-label="Fases del servicio"
    >
      {phases.map((phase) => (
        <li
          key={phase.label}
          className="flex items-center gap-3 border-t border-line py-2.5 text-[13px]"
        >
          <span className="size-2.5 shrink-0 bg-brand" aria-hidden="true" />
          <span className="flex-1 font-semibold text-navy">{phase.label}</span>
          <span className="text-muted">{phase.range}</span>
        </li>
      ))}
    </ul>
  )
}

export function PhaseBar({
  phases,
  showRange = false,
  proportional = false,
  tiles = false,
  className,
}: PhaseBarProps) {
  if (tiles) {
    return (
      <>
        <PhaseTiles phases={phases} className={className} />
        <PhaseList phases={phases} className={className} />
      </>
    )
  }

  const columns = proportional
    ? phases.map((p) => `${p.weight}fr`).join(' ')
    : `repeat(${phases.length}, minmax(0, 1fr))`

  return (
    <>
      {/* md+: barra proporcional / columnas */}
      <div
        className={cn('hidden gap-1 md:grid', className)}
        style={{ gridTemplateColumns: columns }}
        role="list"
        aria-label="Fases del servicio"
      >
        {phases.map((phase, index) => (
          <span
            key={phase.label}
            role="listitem"
            className={cn(
              'flex min-w-0 flex-col gap-0.5 px-2.5 py-2.5 text-[10px] font-semibold uppercase leading-[1.25] tracking-[0.02em] lg:px-3 lg:text-[11px] lg:leading-[1.3]',
              TONES[index] ?? TONES[0],
            )}
          >
            {showRange ? (
              <small className="text-[10px] font-semibold tracking-[0.08em] opacity-90 lg:text-[11px]">
                {phase.range}
              </small>
            ) : null}
            <span className="break-words hyphens-auto">{phase.label}</span>
          </span>
        ))}
      </div>

      <PhaseList phases={phases} className={className} />
    </>
  )
}
