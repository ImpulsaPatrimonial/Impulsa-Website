import { Eyebrow } from '@/components/sections/Eyebrow'
import { Reveal } from '@/components/motion/Reveal'
import type { ServiceCalendarStage } from '@/content/services'

type ServiceCalendarProps = {
  stages: ServiceCalendarStage[]
}

export function ServiceCalendar({ stages }: ServiceCalendarProps) {
  return (
    <section className="section-y bg-navy text-on-dark">
      <div className="wrap">
        <Reveal className="mb-8 grid grid-cols-1 items-end gap-6 lg:mb-12 lg:grid-cols-2 lg:gap-12">
          <div className="flex flex-col gap-[14px] lg:gap-[18px]">
            <Eyebrow tone="dark">Calendario de exigibilidad</Eyebrow>
            <h2 className="h2-section text-white">
              Aplicación gradual de las nuevas obligaciones
            </h2>
          </div>
          <p className="lead m-0">
            Cada proyecto considera la normativa vigente, las disposiciones
            transitorias y el calendario de exigibilidad, para distinguir las
            medidas ya obligatorias de aquellas que debe preparar para su futura
            entrada en vigor.
          </p>
        </Reveal>

        <div className="flex flex-col text-[15px]">
          {stages.map((stage, stageIndex) => (
            <div key={stage.stage}>
              <Reveal index={0}>
                <span
                  className={`block py-3.5 text-xs font-semibold uppercase tracking-label text-sky ${
                    stageIndex > 0 ? 'pt-7' : ''
                  }`}
                >
                  {stage.stage}
                </span>
              </Reveal>
              {stage.rows.map((row, index) => {
                const isLast =
                  stageIndex === stages.length - 1 &&
                  index === stage.rows.length - 1
                return (
                  <Reveal
                    key={`${row.date}-${index}`}
                    variant="card"
                    index={index}
                  >
                    <div
                      className={`grid grid-cols-1 gap-1 border-t border-[rgba(255,255,255,0.18)] py-3.5 md:grid-cols-[140px_1fr] md:gap-6 md:py-[18px] lg:grid-cols-[160px_1fr] ${
                        isLast ? 'border-b border-[rgba(255,255,255,0.18)]' : ''
                      }`}
                    >
                      <strong className="text-sm text-white md:text-[15px]">
                        {row.date}
                      </strong>
                      <span>{row.text}</span>
                    </div>
                  </Reveal>
                )
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
