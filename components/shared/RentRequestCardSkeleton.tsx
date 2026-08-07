export const RentalRequestCardSkeleton = () => {
  return (
    <div className="flex animate-pulse flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
      <div className="space-y-4">
        {/* Status Badge & Request ID Skeleton */}
        <div className="flex items-center justify-between">
          <div className="h-6 w-28 rounded-full bg-slate-800" />
          <div className="h-3 w-20 rounded bg-slate-800" />
        </div>

        {/* Property Details Header Skeleton */}
        <div className="space-y-2">
          {/* Subtitle / Category */}
          <div className="flex items-center gap-2">
            <div className="h-3.5 w-3.5 shrink-0 rounded bg-slate-800" />
            <div className="h-3 w-24 rounded bg-slate-800" />
          </div>

          {/* Title */}
          <div className="h-5 w-3/4 rounded-md bg-slate-800" />

          {/* Description (2 lines) */}
          <div className="space-y-1.5 pt-1">
            <div className="h-3 w-full rounded bg-slate-800/80" />
            <div className="h-3 w-4/5 rounded bg-slate-800/80" />
          </div>

          {/* Location */}
          <div className="flex items-center gap-1.5 pt-1">
            <div className="h-3.5 w-3.5 shrink-0 rounded bg-slate-800" />
            <div className="h-3 w-1/2 rounded bg-slate-800" />
          </div>
        </div>

        {/* Parties Involved Grid (Tenant / Landlord) Skeleton */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-white/5 p-3">
          {/* Tenant Info */}
          <div className="space-y-1.5">
            <div className="h-2.5 w-10 rounded bg-slate-800" />
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-slate-800" />
              <div className="h-3.5 w-16 rounded bg-slate-800" />
            </div>
          </div>

          {/* Landlord Info */}
          <div className="space-y-1.5 border-l border-white/5 pl-2">
            <div className="h-2.5 w-12 rounded bg-slate-800" />
            <div className="flex items-center gap-2">
              <div className="h-7 w-7 shrink-0 rounded-lg bg-slate-800" />
              <div className="h-3.5 w-16 rounded bg-slate-800" />
            </div>
          </div>
        </div>

        {/* Date Footer Skeleton */}
        <div className="flex items-center justify-between border-t border-white/5 pt-1">
          <div className="flex items-center gap-1.5">
            <div className="h-3.5 w-3.5 shrink-0 rounded bg-slate-800" />
            <div className="h-3 w-16 rounded bg-slate-800" />
          </div>
          <div className="h-3 w-20 rounded bg-slate-800" />
        </div>
      </div>

      {/* Card Action Button Skeleton */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <div className="h-9 w-full rounded-xl bg-slate-800" />
      </div>
    </div>
  )
}

export default function RentalRequestCardListSkeleton({
  count = 3,
}: {
  count?: number
}) {
  return (
    <div className="min-h-screen bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Skeleton */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-6 w-32 animate-pulse rounded-full bg-slate-800/80" />
            <div className="h-8 w-64 animate-pulse rounded-lg bg-slate-800" />
            <div className="h-4 w-80 animate-pulse rounded-md bg-slate-800/60" />
          </div>
          <div className="h-9 w-36 animate-pulse rounded-xl border border-white/10 bg-slate-900/60" />
        </div>

        {/* Filter Controls Bar Skeleton */}
        <div className="flex animate-pulse flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          <div className="h-10 flex-1 rounded-xl bg-slate-800/60" />
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-xl bg-slate-800/60" />
            <div className="h-10 w-32 rounded-xl bg-slate-800/60" />
          </div>
        </div>

        {/* Skeleton Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, index) => (
            <RentalRequestCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}

