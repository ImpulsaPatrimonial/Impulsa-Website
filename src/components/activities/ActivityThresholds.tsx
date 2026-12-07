import { ActivityBlock } from '@/components/activities/ActivityBlock'
import { Reveal } from '@/components/motion/Reveal'
import { activityDetailUi } from '@/content/activities'
import type { ActivityThreshold } from '@/types/activity'

type ActivityThresholdsProps = {
  thresholds: ActivityThreshold[]
}

export function ActivityThresholds({ thresholds }: ActivityThresholdsProps) {
  if (thresholds.length === 0) return null

  return (
    <ActivityBlock id="umbrales" title={activityDetailUi.sectionTitles.umbrales}>
      {/* Base: tarjeta por supuesto; md+: tabla sin min-w forzado en base */}
      <div className="flex flex-col gap-3 md:hidden">
        {thresholds.map((row, index) => (
          <Reveal key={`${row.supuesto}-${index}`} variant="card" index={index}>
            <div className="flex flex-col gap-2.5 bg-tint p-[18px]">
              <strong className="text-[15px] font-semibold text-navy">
                {row.supuesto}
              </strong>
              <div className="flex items-baseline justify-between gap-3 border-t border-line pt-2.5 text-sm">
                <span>Umbral de identificación</span>
                <b className="font-semibold text-navy">{row.identificacion}</b>
              </div>
              <div className="flex items-baseline justify-between gap-3 text-sm">
                <span>Umbral de aviso</span>
                <b className="font-semibold text-navy">{row.aviso}</b>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal index={1} className="hidden overflow-x-auto border border-line md:block">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr>
              <th className="bg-tint px-[18px] py-4 text-[13px] font-semibold tracking-[0.04em] text-navy">
                Supuesto
              </th>
              <th className="bg-tint px-[18px] py-4 text-[13px] font-semibold tracking-[0.04em] text-navy">
                Umbral de identificación
              </th>
              <th className="bg-tint px-[18px] py-4 text-[13px] font-semibold tracking-[0.04em] text-navy">
                Umbral de aviso
              </th>
            </tr>
          </thead>
          <tbody>
            {thresholds.map((row, index) => {
              const isLast = index === thresholds.length - 1
              return (
                <tr key={`${row.supuesto}-${index}`}>
                  <td
                    className={`px-[18px] py-4 text-[15px] ${isLast ? '' : 'border-b border-line'}`}
                  >
                    {row.supuesto}
                  </td>
                  <td
                    className={`px-[18px] py-4 text-[15px] ${isLast ? '' : 'border-b border-line'}`}
                  >
                    {row.identificacion}
                  </td>
                  <td
                    className={`px-[18px] py-4 text-[15px] ${isLast ? '' : 'border-b border-line'}`}
                  >
                    {row.aviso}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </Reveal>
      <Reveal index={2} as="span" className="text-[13px] text-muted">
        {activityDetailUi.thresholdsNote}
      </Reveal>
    </ActivityBlock>
  )
}
