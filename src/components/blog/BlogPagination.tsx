import { Link } from 'react-router-dom'

import { blogListing } from '@/content/blog'
import { cn } from '@/lib/utils'

type BlogPaginationProps = {
  page: number
  totalPages: number
  buildHref: (page: number) => string
}

export function BlogPagination({
  page,
  totalPages,
  buildHref,
}: BlogPaginationProps) {
  if (totalPages <= 1) return null

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1)
  const prevDisabled = page <= 1
  const nextDisabled = page >= totalPages

  return (
    <nav aria-label={blogListing.paginationAria}>
      {/* Base: compacta ← Anterior · Página X de Y · Siguiente → */}
      <div className="flex items-center justify-between gap-2 md:hidden">
        {prevDisabled ? (
          <span className="inline-flex min-h-11 items-center whitespace-nowrap border border-line px-3 text-[13px] font-semibold text-navy opacity-40">
            {blogListing.prevPage}
          </span>
        ) : (
          <Link
            to={buildHref(page - 1)}
            className="inline-flex min-h-11 items-center whitespace-nowrap border border-line px-3 text-[13px] font-semibold text-navy no-underline hover:border-brand hover:text-brand"
          >
            {blogListing.prevPage}
          </Link>
        )}
        <span className="whitespace-nowrap text-[13px] text-navy">
          Página {page} de {totalPages}
        </span>
        {nextDisabled ? (
          <span className="inline-flex min-h-11 items-center whitespace-nowrap border border-line px-3 text-[13px] font-semibold text-navy opacity-40">
            {blogListing.nextPage}
          </span>
        ) : (
          <Link
            to={buildHref(page + 1)}
            className="inline-flex min-h-11 items-center whitespace-nowrap border border-line px-3 text-[13px] font-semibold text-navy no-underline hover:border-brand hover:text-brand"
          >
            {blogListing.nextPage}
          </Link>
        )}
      </div>

      {/* md+: numérica */}
      <div className="hidden flex-wrap justify-center gap-2 md:flex">
        {pages.map((n) => {
          const current = n === page
          return (
            <Link
              key={n}
              to={buildHref(n)}
              aria-current={current ? 'page' : undefined}
              className={cn(
                'flex min-h-[46px] min-w-[46px] items-center justify-center text-sm font-semibold no-underline',
                current
                  ? 'bg-navy text-white'
                  : 'border border-line text-navy hover:border-brand hover:text-brand',
              )}
            >
              {n}
            </Link>
          )
        })}
        {page < totalPages ? (
          <Link
            to={buildHref(page + 1)}
            className="flex min-h-[46px] items-center border border-line px-[18px] text-sm font-semibold text-navy no-underline hover:border-brand hover:text-brand"
          >
            {blogListing.nextPage}
          </Link>
        ) : null}
      </div>
    </nav>
  )
}
