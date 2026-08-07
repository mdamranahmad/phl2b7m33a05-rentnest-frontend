// app/properties/[id]/loading.tsx (or components/property/PropertyDetailsSkeleton.tsx)

import { Skeleton } from "@/components/ui/skeleton"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export default function PropertyDetailsSkeleton() {
  return (
    <div className="min-h-screen bg-slate-950 p-4 lg:p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        
        {/* Top Navigation Skeleton */}
        <div className="flex items-center justify-between">
          <Skeleton className="h-9 w-36 bg-slate-800/80 rounded-xl" />
          <div className="flex items-center gap-2">
            <Skeleton className="h-9 w-9 bg-slate-800/80 rounded-xl" />
            <Skeleton className="h-9 w-9 bg-slate-800/80 rounded-xl" />
          </div>
        </div>

        {/* Hero Gallery Skeleton */}
        <Card className="relative overflow-hidden border-white/10 bg-slate-900/50 backdrop-blur-xl">
          <div className="grid h-95 grid-cols-1 gap-2 md:grid-cols-3">
            <Skeleton className="h-full w-full bg-slate-800/70 md:col-span-2" />
            <div className="hidden grid-rows-2 gap-2 md:grid">
              <Skeleton className="h-full w-full bg-slate-800/50" />
              <Skeleton className="h-full w-full bg-slate-800/50" />
            </div>
          </div>
          {/* Badge Skeleton Overlay */}
          <div className="absolute top-4 left-4">
            <Skeleton className="h-6 w-32 rounded-full bg-slate-800/90" />
          </div>
        </Card>

        {/* Main Grid Content Skeleton */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          
          {/* Left Column: Property Metadata */}
          <div className="space-y-6 lg:col-span-2">
            
            {/* Title & Location */}
            <div className="space-y-3">
              <Skeleton className="h-5 w-24 bg-slate-800/80 rounded-md" />
              <Skeleton className="h-9 w-3/4 bg-slate-800/90 rounded-lg" />
              <Skeleton className="h-4 w-1/3 bg-slate-800/60 rounded-md" />
            </div>

            {/* Price Box Skeleton */}
            <Card className="border-white/10 bg-white/5">
              <CardContent className="flex items-baseline justify-between p-6">
                <div className="space-y-2">
                  <Skeleton className="h-3 w-20 bg-slate-800/80" />
                  <Skeleton className="h-8 w-32 bg-slate-800/90" />
                </div>
                <div className="space-y-2 flex flex-col items-end">
                  <Skeleton className="h-3 w-16 bg-slate-800/80" />
                  <Skeleton className="h-4 w-24 bg-slate-800/70" />
                </div>
              </CardContent>
            </Card>

            {/* About / Description Skeleton */}
            <Card className="border-white/10 bg-slate-900/40 backdrop-blur-xl">
              <CardHeader>
                <Skeleton className="h-5 w-40 bg-slate-800/90" />
              </CardHeader>
              <CardContent className="space-y-2">
                <Skeleton className="h-4 w-full bg-slate-800/70" />
                <Skeleton className="h-4 w-11/12 bg-slate-800/60" />
                <Skeleton className="h-4 w-4/5 bg-slate-800/50" />
              </CardContent>
            </Card>

            {/* Amenities Skeleton */}
            <Card className="border-white/10 bg-slate-900/40 backdrop-blur-xl">
              <CardHeader>
                <Skeleton className="h-5 w-48 bg-slate-800/90" />
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, idx) => (
                    <Skeleton key={idx} className="h-11 w-full bg-slate-800/60 rounded-xl" />
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Column: Rental Actions Sidebar Skeleton */}
          <div className="space-y-6">
            <Card className="border-white/10 bg-slate-900/60 backdrop-blur-xl">
              <CardHeader>
                <Skeleton className="h-5 w-32 bg-slate-800/90" />
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Alert/Status Placeholder */}
                <Skeleton className="h-12 w-full bg-slate-800/60 rounded-xl" />

                {/* Primary Action Button */}
                <Skeleton className="h-10 w-full bg-slate-800/90 rounded-xl" />

                <Separator className="bg-white/10 my-4" />

                {/* Info Items */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-20 bg-slate-800/70" />
                    <Skeleton className="h-3 w-24 bg-slate-800/70" />
                  </div>
                  <div className="flex items-center justify-between">
                    <Skeleton className="h-3 w-20 bg-slate-800/70" />
                    <Skeleton className="h-3 w-24 bg-slate-800/70" />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Verification Badge Skeleton */}
            <Card className="border-white/10 bg-white/5">
              <CardContent className="flex items-center gap-3 p-4">
                <Skeleton className="h-10 w-10 shrink-0 rounded-xl bg-slate-800/80" />
                <div className="space-y-1.5 flex-1">
                  <Skeleton className="h-3.5 w-36 bg-slate-800/90" />
                  <Skeleton className="h-3 w-48 bg-slate-800/60" />
                </div>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  )
}