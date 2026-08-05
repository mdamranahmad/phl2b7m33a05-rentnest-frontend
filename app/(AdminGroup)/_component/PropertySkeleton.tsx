// components/properties/PropertySkeleton.tsx
import React from "react"

export function PropertyCardSkeleton() {
  return (
    <div className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-0 shadow-xl backdrop-blur-xl animate-pulse">
      {/* Image Skeleton */}
      <div className="relative h-48 w-full bg-slate-800/60">
        <div className="absolute left-3 top-3 h-6 w-20 rounded-full bg-slate-700/50" />
        <div className="absolute right-3 top-3 h-6 w-16 rounded-full bg-slate-700/50" />
        <div className="absolute bottom-3 left-3 h-7 w-28 rounded-lg bg-slate-700/60" />
      </div>

      {/* Content Skeleton */}
      <div className="flex flex-1 flex-col justify-between p-5 space-y-4">
        <div className="space-y-3">
          {/* Title & Location */}
          <div className="space-y-2">
            <div className="h-5 w-3/4 rounded-md bg-slate-800" />
            <div className="h-3 w-1/2 rounded-md bg-slate-800/60" />
          </div>

          {/* Description Lines */}
          <div className="space-y-1.5 pt-1">
            <div className="h-3 w-full rounded-md bg-slate-800/40" />
            <div className="h-3 w-4/5 rounded-md bg-slate-800/40" />
          </div>

          {/* Amenities Badges */}
          <div className="flex gap-1.5 pt-2">
            <div className="h-5 w-12 rounded-md bg-slate-800/50" />
            <div className="h-5 w-16 rounded-md bg-slate-800/50" />
            <div className="h-5 w-14 rounded-md bg-slate-800/50" />
          </div>
        </div>

        {/* Card Footer */}
        <div className="border-t border-white/10 pt-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="h-6 w-6 rounded-full bg-slate-800" />
              <div className="h-3 w-20 rounded-md bg-slate-800/60" />
            </div>
            <div className="flex gap-2">
              <div className="h-3 w-16 rounded-md bg-slate-800/60" />
            </div>
          </div>
          {/* Button Skeleton */}
          <div className="h-9 w-full rounded-xl bg-slate-800/60" />
        </div>
      </div>
    </div>
  )
}

export default function PropertySkeletonList({ count = 6 }: { count?: number }) {
  return (
    <div className="min-h-screen bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Skeleton */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-2">
            <div className="h-6 w-32 rounded-full bg-slate-800/80 animate-pulse" />
            <div className="h-8 w-64 rounded-lg bg-slate-800 animate-pulse" />
            <div className="h-4 w-80 rounded-md bg-slate-800/60 animate-pulse" />
          </div>
          <div className="h-9 w-36 rounded-xl bg-slate-900/60 border border-white/10 animate-pulse" />
        </div>

        {/* Filter Controls Bar Skeleton */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between animate-pulse">
          <div className="h-10 flex-1 rounded-xl bg-slate-800/60" />
          <div className="flex gap-3">
            <div className="h-10 w-32 rounded-xl bg-slate-800/60" />
            <div className="h-10 w-32 rounded-xl bg-slate-800/60" />
          </div>
        </div>

        {/* Skeleton Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: count }).map((_, index) => (
            <PropertyCardSkeleton key={index} />
          ))}
        </div>
      </div>
    </div>
  )
}