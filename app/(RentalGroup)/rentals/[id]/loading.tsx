"use client"

import React from "react"

export const RentalRequestDetailsSkeleton: React.FC = () => {
  return (
    <div className="animate-pulse space-y-6">
      {/* Top Banner / Status Overview Skeleton */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            {/* Request ID line */}
            <div className="h-3 w-32 rounded bg-slate-800" />
            {/* Title / Property Name */}
            <div className="h-7 w-64 rounded-lg bg-slate-800 md:w-80" />
          </div>

          {/* Status Badge */}
          <div className="h-8 w-32 self-start rounded-full bg-slate-800 sm:self-center" />
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content (2 Columns) */}
        <div className="space-y-6 md:col-span-2">
          {/* Property Card Skeleton */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2">
                <div className="h-5 w-5 rounded bg-slate-800" />
                <div className="h-4 w-40 rounded bg-slate-800" />
              </div>
              <div className="h-4 w-24 rounded bg-slate-800" />
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="h-3 w-12 rounded bg-slate-800" />
                <div className="h-5 w-48 rounded bg-slate-800" />
              </div>

              <div className="space-y-2">
                <div className="h-3 w-20 rounded bg-slate-800" />
                <div className="h-6 w-24 rounded bg-slate-800" />
              </div>

              <div className="space-y-2 sm:col-span-2">
                <div className="h-3 w-16 rounded bg-slate-800" />
                <div className="h-4 w-full rounded bg-slate-800" />
              </div>
            </div>
          </div>

          {/* Payment Transactions Skeleton */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3">
              <div className="h-5 w-5 rounded bg-slate-800" />
              <div className="h-4 w-36 rounded bg-slate-800" />
            </div>

            <div className="divide-y divide-white/5">
              {[1, 2].map((item) => (
                <div
                  key={item}
                  className="flex items-center justify-between py-3"
                >
                  <div className="space-y-1.5">
                    <div className="h-4 w-28 rounded bg-slate-800" />
                    <div className="h-3 w-20 rounded bg-slate-800" />
                  </div>
                  <div className="h-5 w-16 rounded bg-slate-800" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Info (1 Column) */}
        <div className="space-y-6">
          {/* Tenant Box Skeleton */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
            <div className="h-3 w-16 rounded bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-28 rounded bg-slate-800" />
                <div className="h-3 w-36 rounded bg-slate-800" />
              </div>
            </div>
          </div>

          {/* Landlord Box Skeleton */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
            <div className="h-3 w-20 rounded bg-slate-800" />

            <div className="flex items-center gap-3">
              <div className="h-10 w-10 shrink-0 rounded-xl bg-slate-800" />
              <div className="flex-1 space-y-2">
                <div className="h-4 w-28 rounded bg-slate-800" />
                <div className="h-3 w-36 rounded bg-slate-800" />
              </div>
            </div>
          </div>

          {/* Dates Metadata Skeleton */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
            <div className="h-3 w-16 rounded bg-slate-800" />

            <div className="flex items-center justify-between border-b border-white/5 pb-2">
              <div className="h-3 w-16 rounded bg-slate-800" />
              <div className="h-3 w-24 rounded bg-slate-800" />
            </div>

            <div className="flex items-center justify-between">
              <div className="h-3 w-16 rounded bg-slate-800" />
              <div className="h-3 w-24 rounded bg-slate-800" />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RentalRequestDetailsSkeleton
