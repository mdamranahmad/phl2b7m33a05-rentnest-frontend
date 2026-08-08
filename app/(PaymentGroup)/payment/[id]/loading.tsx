import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent } from "@/components/ui/card"

export default function TenantPaymentDetailsLoading() {
  return (
    <div className="relative min-h-screen bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      {/* Background Radial Light Skeleton Effect */}
      <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-full -translate-x-1/2 bg-gradient-to-b from-emerald-500/5 via-transparent to-transparent blur-3xl" />

      <div className="relative z-10 mx-auto max-w-3xl space-y-6">
        {/* Top Actions Bar Skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-36 rounded-md bg-slate-800/60" />
          <Skeleton className="h-9 w-32 rounded-md bg-slate-800/60" />
        </div>

        {/* Main Card Skeleton */}
        <Card className="relative overflow-hidden border-white/10 bg-slate-900/60 shadow-2xl backdrop-blur-2xl">
          {/* Top Bar Skeleton */}
          <div className="h-1.5 w-full bg-slate-800" />

          <CardContent className="p-6 md:p-8">
            {/* Header Skeleton */}
            <div className="flex flex-col items-center justify-between border-b border-white/10 pb-6 text-center md:flex-row md:text-left">
              <div className="space-y-2.5">
                {/* Badges */}
                <div className="flex items-center justify-center gap-2 md:justify-start">
                  <Skeleton className="h-6 w-24 rounded-full bg-slate-800/80" />
                  <Skeleton className="h-6 w-28 rounded-full bg-slate-800/80" />
                </div>
                {/* Title */}
                <Skeleton className="mx-auto h-7 w-48 bg-slate-800 md:mx-0" />
                {/* Paid Date */}
                <Skeleton className="mx-auto h-4 w-36 bg-slate-800/60 md:mx-0" />
              </div>

              {/* Amount Box */}
              <div className="mt-4 flex flex-col items-center space-y-1.5 md:mt-0 md:items-end">
                <Skeleton className="h-3 w-28 bg-slate-800/60" />
                <Skeleton className="h-9 w-24 bg-slate-800" />
              </div>
            </div>

            {/* Tabs List Skeleton */}
            <div className="mt-6 space-y-6">
              <div className="grid w-full grid-cols-3 gap-1 rounded-lg border border-white/10 bg-white/5 p-1">
                <Skeleton className="h-8 w-full bg-slate-800/80" />
                <Skeleton className="h-8 w-full bg-slate-800/40" />
                <Skeleton className="h-8 w-full bg-slate-800/40" />
              </div>

              {/* Tab Content Skeleton (Overview Tab Mockup) */}
              <div className="space-y-4">
                {/* Gateway Reference Block */}
                <div className="space-y-2.5 rounded-xl border border-white/5 bg-white/[0.02] p-4">
                  <Skeleton className="h-3 w-32 bg-slate-800/60" />
                  <div className="flex items-center justify-between rounded-lg border border-white/10 bg-slate-950/80 p-3">
                    <div className="flex items-center gap-2.5">
                      <Skeleton className="h-4 w-4 rounded-full bg-slate-800" />
                      <Skeleton className="h-4 w-48 bg-slate-800 sm:w-80" />
                    </div>
                    <Skeleton className="h-7 w-12 rounded bg-slate-800/60" />
                  </div>
                </div>

                {/* Grid Info Boxes */}
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div className="space-y-2 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                    <Skeleton className="h-3 w-20 bg-slate-800/60" />
                    <div className="flex items-center justify-between">
                      <Skeleton className="h-4 w-32 bg-slate-800" />
                      <Skeleton className="h-6 w-6 rounded bg-slate-800/60" />
                    </div>
                  </div>

                  <div className="space-y-2 rounded-xl border border-white/5 bg-white/[0.02] p-3.5">
                    <Skeleton className="h-3 w-20 bg-slate-800/60" />
                    <Skeleton className="h-4 w-36 bg-slate-800" />
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
