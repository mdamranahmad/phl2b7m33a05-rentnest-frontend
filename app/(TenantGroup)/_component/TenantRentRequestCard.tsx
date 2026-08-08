"use client"

import React, { useTransition } from "react"
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  XCircle,
  ExternalLink,
  Trash2,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import Image from "next/image"
import { usePathname, useRouter } from "next/navigation"
import { toast } from "sonner" // or 'react-hot-toast'
import { IRentalRequest, RentRequestStatus } from "@/lib/types"

// Import your actual server action here
// import { deleteRentalRequestAction } from "@/app/actions/rental-requests"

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

interface TenantRentRequestCardProps {
  request: IRentalRequest
  // Option to pass the action directly as a prop if preferred
  onDeleteAction?: (id: string) => Promise<{ success: boolean; message?: string }>
}

export const TenantRentRequestCard = ({
  request,
  onDeleteAction,
}: TenantRentRequestCardProps) => {
  const pathname = usePathname()
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // Check if current route matches /rentals or sub-routes like /rentals/123
  const isRentalRoute = pathname?.startsWith("/rentals")

  const statusConfig =
    STATUS_CONFIG[request.rentRequestStatus] || STATUS_CONFIG.PENDING
  const StatusIcon = statusConfig.icon

  const tenantInitial = request.tenant?.name
    ? request.tenant.name.charAt(0).toUpperCase()
    : "T"
  const landlordInitial = request.landLord?.name
    ? request.landLord.name.charAt(0).toUpperCase()
    : "L"

  const handleDelete = () => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this rental request?"
    )
    if (!confirmed) return

    startTransition(async () => {
      try {
        const res = onDeleteAction
          ? await onDeleteAction(request.id)
          : { success: true } // Fallback handler if passed as prop

        if (res?.success) {
          toast.success(res.message || "Rental request deleted successfully")
          // Redirect user back to the main requests listing page
          router.push("/rentals")
          router.refresh()
        } else {
          toast.error(res?.message || "Failed to delete rental request")
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while deleting"
        )
      }
    })
  }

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
                  <Image
                    src={request.landLord.profilePhoto}
                    alt={request.landLord.name}
                    fill
                    sizes="28px"
                    className="object-cover"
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
      <div className="mt-5 flex items-center gap-2 border-t border-white/10 pt-4">
        <Link
          href={`/rentals/${request.id}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 hover:text-slate-950"
        >
          <span>View Request Details</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>

        {/* Delete Request Button (Rendered conditionally if pathname starts with /rentals) */}
        {isRentalRoute && (
          <button
            type="button"
            onClick={handleDelete}
            disabled={isPending}
            className="flex items-center justify-center rounded-xl border border-rose-500/30 bg-rose-500/10 p-2.5 text-rose-400 transition-colors hover:bg-rose-500 hover:text-white disabled:opacity-50"
            title="Delete Rental Request"
          >
            {isPending ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Trash2 className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </div>
  )
}

export default TenantRentRequestCard