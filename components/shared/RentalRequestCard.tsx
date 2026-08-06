import React from "react"
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  XCircle,
  User,
  ArrowRight,
  ExternalLink,
} from "lucide-react"
import Link from "next/link"
import { div } from "framer-motion/client"
import Image from "next/image"
import { IRentalRequest, RentRequestStatus } from "@/lib/types"

const STATUS_CONFIG: Record<
  RentRequestStatus,
  { label: string; style: string; icon: React.ElementType }
> = {
  APPROVED: {
    label: "Approved",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  REJECTED: {
    label: "Rejected",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
  PAYMENT_PENDING: {
    label: "Payment Pending",
    style: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    icon: Clock,
  },
  PENDING: {
    label: "Pending",
    style: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    icon: Clock,
  },
  CANCELLED: {
    label: "Rejected",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
  RELEASED: {
    label: "Approved",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  EXPIRED: {
    label: "Rejected",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },

  TERMINATED: {
    label: "Rejected",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
}

export const RentalRequestCard = ({ request }: { request: IRentalRequest }) => {
  const statusConfig =
    STATUS_CONFIG[request.rentRequestStatus] || STATUS_CONFIG.PENDING
  const StatusIcon = statusConfig.icon

  const tenantInitial = request.tenant?.name
    ? request.tenant.name.charAt(0).toUpperCase()
    : "T"
  const landlordInitial = request.landLord?.name
    ? request.landLord.name.charAt(0).toUpperCase()
    : "L"

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5">
      <div className="space-y-4">
        {/* Status Badge & Request ID */}
        <div className="flex items-center justify-between">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${statusConfig.style}`}
          >
            <StatusIcon className="h-3.5 w-3.5" />
            {statusConfig.label}
          </span>
          <span className="max-w-30 truncate font-mono text-[11px] text-slate-500">
            ID: #{request.id.slice(0, 8)}
          </span>
        </div>

        {/* Property Details Header */}
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-medium text-emerald-400">
            <Building2 className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">Property Listing</span>
          </div>
          <h3 className="line-clamp-1 text-base font-semibold text-white transition-colors group-hover:text-emerald-400">
            {request.property?.title || "Property Title"}
          </h3>
          <p className="line-clamp-2 text-xs leading-relaxed text-slate-400">
            {request.property?.description}
          </p>
          <div className="flex items-center gap-1 pt-1 text-xs text-slate-300">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-400" />
            <span className="truncate">
              {request.property?.location || "N/A"}
            </span>
          </div>
        </div>

        {/* Parties Involved Grid (Tenant -> Landlord) */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-white/5 p-3 text-xs">
          {/* Tenant Info */}
          <div className="space-y-1">
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Tenant
            </span>
            <div className="flex items-center gap-2">
              <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-slate-800">
                {request.tenant?.profilePhoto ? (
                  <Image
                    src={request.tenant.profilePhoto}
                    alt={request.tenant.name}
                    fill
                    sizes="28px"
                    className="object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-sky-500/10 text-xs font-bold text-sky-400">
                    {tenantInitial}
                  </div>
                )}
              </div>
              <span className="truncate font-medium text-slate-200">
                {request.tenant?.name || "Unknown Tenant"}
              </span>
            </div>
          </div>

          {/* Landlord Info */}
          <div className="space-y-1 border-l border-white/5 pl-2">
            <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
              Landlord
            </span>
            <div className="flex items-center gap-2">
              <div className="relative h-7 w-7 shrink-0 overflow-hidden rounded-lg border border-white/10 bg-slate-800">
                {request.landLord?.profilePhoto ? (
                  <img
                    src={request.landLord.profilePhoto}
                    alt={request.landLord.name}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center bg-emerald-500/10 text-xs font-bold text-emerald-400">
                    {landlordInitial}
                  </div>
                )}
              </div>
              <span className="truncate font-medium text-slate-200">
                {request.landLord?.name || "Unknown Landlord"}
              </span>
            </div>
          </div>
        </div>

        {/* Metadata Date Footer */}
        <div className="flex items-center justify-between border-t border-white/5 pt-1 text-[11px] text-slate-400">
          <span className="flex items-center gap-1.5">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-purple-400" />
            Requested
          </span>
          <span>
            {new Date(request.createdAt).toLocaleDateString("en-US", {
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </span>
        </div>
      </div>

      {/* Card Footer Actions */}
      <div className="mt-5 border-t border-white/10 pt-4">
        <Link
          href={`/admin/rental-requests/${request.id}`}
          className="flex items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 hover:text-slate-950"
        >
          <span>View Request Details</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}

export default RentalRequestCard
