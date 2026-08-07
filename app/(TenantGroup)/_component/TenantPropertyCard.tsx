import { AvailabilityStatus, IProperty } from "@/lib/types"
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Clock,
  ExternalLink,
  Hourglass,
  Loader2,
  MapPin,
  MessageSquare,
  User,
  XCircle,
} from "lucide-react"

import { useState } from "react"
// import { useRouter } from "next/navigation"
import Link from "next/link"

const FALLBACK_IMAGE =
  "https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&w=800&q=80"

const STATUS_CONFIG: Record<
  AvailabilityStatus,
  { label: string; style: string; icon: React.ElementType }
> = {
  Available: {
    label: "Available",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  PENDING: {
    label: "Pending",
    style: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    icon: Clock,
  },
  WAITING: {
    label: "Waiting",
    style: "bg-purple-500/15 text-purple-400 border-purple-500/30",
    icon: Hourglass,
  },
  RENTED: {
    label: "Rented",
    style: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    icon: AlertCircle,
  },
  UNAVAILABLE: {
    label: "Unavailable",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
}

export const TenantPropertyCard = ({ property }: { property: IProperty }) => {
  const status = STATUS_CONFIG[property.isAvailable] || STATUS_CONFIG.Available
  const StatusIcon = status.icon
  // const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  return (
    <div
      key={property.id}
      className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5"
    >
      {/* Thumbnail / Image Container */}
      <div className="relative isolate h-48 w-full overflow-hidden rounded-t-2xl bg-slate-950">
        <img
          src={property.thumbnail || FALLBACK_IMAGE}
          alt={property.title}
          className="h-full w-full transform-gpu object-cover transition-transform duration-500 will-change-transform group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-0 -top-1 -bottom-1 bg-linear-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex items-center gap-2">
          <span
            className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md ${status.style}`}
          >
            <StatusIcon className="h-3 w-3" />
            {status.label}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-slate-950/80 px-2.5 py-1 text-[11px] font-semibold text-slate-200 backdrop-blur-md">
            <Building2 className="h-3 w-3 text-emerald-400" />
            {property.category ? property.category.categoryType : "House"}
          </span>
        </div>

        {/* Price Overlay */}
        <div className="absolute bottom-3 left-3 flex items-baseline gap-1">
          <span className="text-2xl font-extrabold text-white">
            ${property.price.toLocaleString()}
          </span>
          <span className="text-xs text-slate-300">/ month</span>
        </div>
      </div>

      {/* Card Content */}
      <div className="flex flex-1 flex-col justify-between p-5">
        <div className="space-y-3">
          <div>
            <h3 className="line-clamp-1 text-base font-semibold text-white transition-colors group-hover:text-emerald-400">
              {property.title}
            </h3>
            <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
              <span>{property.location}</span>
            </p>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
            {property.description}
          </p>

          {/* Amenities Pills */}
          {property.amenities && property.amenities.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {property.amenities.slice(0, 3).map((amenity, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/5 bg-white/5 px-2 py-0.5 text-[10px] text-slate-300"
                >
                  {amenity}
                </span>
              ))}
              {property.amenities.length > 3 && (
                <span className="rounded-md border border-white/5 bg-white/5 px-1.5 py-0.5 text-[10px] text-slate-400">
                  +{property.amenities.length - 3} more
                </span>
              )}
            </div>
          )}
        </div>

        {/* Card Footer Info */}
        <div className="mt-5 border-t border-white/10 pt-4">
          <div className="flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <div className="flex h-6 w-6 items-center justify-center rounded-full border border-white/20 bg-slate-800 text-[10px] font-bold text-white">
                {property.landLord?.name
                  ? property.landLord.name.charAt(0).toUpperCase()
                  : "L"}
              </div>
              <span className="max-w-25 truncate text-slate-300">
                {property.landLord?.name || "Landlord"}
              </span>
            </div>

            <div className="flex items-center gap-3 text-[11px]">
              <span className="flex items-center gap-1 text-slate-400">
                <User className="h-3 w-3 text-emerald-400" />
                {property._count?.rentalRequests ?? 0} Requests
              </span>
              <span className="flex items-center gap-1 text-slate-400">
                <MessageSquare className="h-3 w-3 text-sky-400" />
                {property._count?.reviews ?? 0} Reviews
              </span>
            </div>
          </div>

          <Link
            href={`/properties/${property.id}`}
            onClick={() => setIsLoading(true)}
            className={`mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 hover:text-slate-950 ${
              isLoading ? "pointer-events-none opacity-80" : ""
            }`}
          >
            <span>{isLoading ? "Loading..." : "View Details"}</span>
            {isLoading ? (
              <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
            ) : (
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            )}
          </Link>
        </div>
      </div>
    </div>
  )
}

export default TenantPropertyCard
