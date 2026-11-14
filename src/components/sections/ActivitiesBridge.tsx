import { Link } from 'react-router-dom'

import { TextLink } from '@/components/sections/TextLink'
import type { Service } from '@/content/services'

type ActivitiesBridgeProps = {
  data: NonNullable<Service['activitiesBridge']>
}

export function ActivitiesBridge({ data }: ActivitiesBridgeProps) {
  return (
    <section className="pb-14 pt-12 md:pt-28">
      <div className="wrap">
        <div className="grid grid-cols-1 items-start gap-3.5 border border-line p-6 md:grid-cols-2 md:items-center md:gap-8 md:p-11">
          <div className="flex flex-col gap-2.5">
            <h3 className="m-0 text-2xl leading-[1.25] md:text-[28px]">
              {data.title}
            </h3>
            <span className="text-[15px] text-ink">{data.text}</span>
          </div>
          {/* Base: filas 48 px; md: chips en 2 col */}
          <div className="flex flex-col md:flex-row md:flex-wrap md:gap-2.5">
            {data.links.map((link) => (
              <Link
                key={link.slug}
                to={`/actividades-vulnerables/${link.slug}`}
                className="flex min-h-12 items-center justify-between gap-3 border-t border-line text-[15px] font-semibold text-navy no-underline hover:text-brand md:inline-flex md:min-h-11 md:border md:border-[#C9D6E4] md:px-[18px] md:text-sm md:font-medium md:hover:border-brand"
              >
                <span>{link.name}</span>
                <span aria-hidden="true" className="text-brand md:hidden">
                  →
                </span>
              </Link>
            ))}
            <TextLink
              to="/actividades-vulnerables"
              className="mt-2 min-h-12 md:mt-0 md:min-h-11 md:border md:border-dashed md:border-brand md:px-[18px] md:hover:bg-tint"
            >
              Ver todas
            </TextLink>
          </div>
        </div>
      </div>
    </section>
  )
}
