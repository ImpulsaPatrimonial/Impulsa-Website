import { cn } from '@/lib/utils'

type PostCardSkeletonProps = {
  className?: string
}

export function PostCardSkeleton({ className }: PostCardSkeletonProps) {
  return (
    <div
      className={cn('flex flex-col gap-2.5 md:gap-3.5', className)}
      aria-hidden="true"
    >
      <div className="aspect-[16/10] w-full animate-pulse bg-tint lg:aspect-auto lg:h-[230px]" />
      <div className="h-3 w-40 animate-pulse bg-tint" />
      <div className="h-7 w-full animate-pulse bg-tint" />
      <div className="h-7 w-4/5 animate-pulse bg-tint" />
      <div className="h-3 w-48 animate-pulse bg-tint" />
    </div>
  )
}

/** Skeleton de fila lateral del blog de Inicio (escritorio). */
export function HomeBlogSideSkeleton() {
  return (
    <div
      className="grid grid-cols-[112px_minmax(0,1fr)] gap-4 md:grid-cols-1 md:gap-3 lg:grid-cols-[220px_minmax(0,1fr)] lg:gap-7"
      aria-hidden="true"
    >
      <div className="aspect-square animate-pulse bg-tint md:aspect-[16/10] lg:aspect-auto lg:min-h-[254px]" />
      <div className="flex flex-col gap-2.5">
        <div className="h-3 w-28 animate-pulse bg-tint" />
        <div className="h-6 w-full animate-pulse bg-tint" />
        <div className="h-6 w-4/5 animate-pulse bg-tint" />
        <div className="hidden h-10 w-full animate-pulse bg-tint md:block" />
        <div className="h-3 w-40 animate-pulse bg-tint" />
      </div>
    </div>
  )
}

export function FeaturedPostSkeleton() {
  return (
    <div
      className="grid grid-cols-1 bg-tint md:grid-cols-2"
      aria-hidden="true"
    >
      <div className="aspect-[16/10] animate-pulse bg-[#E2E8F0] md:aspect-auto md:min-h-[400px]" />
      <div className="flex flex-col justify-center gap-3 p-6 md:gap-4 md:p-12">
        <div className="h-3 w-48 animate-pulse bg-[#E2E8F0]" />
        <div className="h-8 w-full animate-pulse bg-[#E2E8F0]" />
        <div className="h-8 w-5/6 animate-pulse bg-[#E2E8F0]" />
        <div className="h-14 w-full animate-pulse bg-[#E2E8F0]" />
        <div className="h-3 w-56 animate-pulse bg-[#E2E8F0]" />
      </div>
    </div>
  )
}
