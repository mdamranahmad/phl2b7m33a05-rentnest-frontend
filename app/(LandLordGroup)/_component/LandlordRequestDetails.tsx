"use client"

import React, { useTransition } from "react"
import Link from "next/link"
import Image from "next/image"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import {
  Building2,
  Calendar,
  CheckCircle2,
  Clock,
  CreditCard,
  ExternalLink,
  Mail,
  MapPin,
  XCircle,
  AlertCircle,
  Loader2,
  Check,
  X,
} from "lucide-react"
import { onUpdateRentRequestStatusAction } from "../_action/onUpdateRentRequestStatusAction"

export type TrRentRequestStatus =
  | "PENDING"
  | "APPROVED"
  | "REJECTEDED"
  | "PAYMENT_PENDING"
  | "CANCELLED"
  | "RELEASED"
  | "EXPIRED"
  | "TERMINATED"

export interface TrIUserSummary {
  id: string
  name: string
  email?: string
  profilePhoto?: string | null
}

export interface TrIPropertySummary {
  id?: string
  title: string
  description?: string
  location: string
  price?: number
}

export interface TrIPayment {
  id?: string
  title?: string
  amount: number
  date?: string
  status?: string
}

export interface TrIRentalRequest {
  id: string
  rentRequestStatus: TrRentRequestStatus | string
  propertyId: string
  tenantId: string
  landLordId: string
  createdAt: string
  updatedAt: string

  landLord?: TrIUserSummary
  tenant?: TrIUserSummary
  property?: TrIPropertySummary
  payments?: TrIPayment[]
}

export interface UpdateStatusPayload {
  rentRequestStatus: "APPROVED" | "REJECTED" | string
}

const STATUS_CONFIG: Record<
  TrRentRequestStatus | string,
  { label: string; style: string; icon: React.ElementType }
> = {
  APPROVED: {
    label: "Approved",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  REJECTEDED: {
    label: "REJECTEDed",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
  PAYMENT_PENDING: {
    label: "Payment Pending",
    style: "bg-amber-500/15 text-amber-400 border-amber-500/30",
    icon: Clock,
  },
  PENDING: {
    label: "Pending Review",
    style: "bg-sky-500/15 text-sky-400 border-sky-500/30",
    icon: Clock,
  },
  CANCELLED: {
    label: "Cancelled",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
  RELEASED: {
    label: "Released",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: CheckCircle2,
  },
  EXPIRED: {
    label: "Expired",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
  TERMINATED: {
    label: "Terminated",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: XCircle,
  },
}

interface RentalRequestDetailsProps {
  request: TrIRentalRequest
  onDeleteAction?: (
    id: string
  ) => Promise<{ success: boolean; message?: string }>
  onPaymentAction?: (
    requestId: string
  ) => Promise<{ success: boolean; checkoutUrl?: string; message?: string }>
  onUpdateStatusAction?: (
    requestId: string,
    payload: UpdateStatusPayload
  ) => Promise<{ success: boolean; message?: string }>
}

export const LandlordRequestDetails: React.FC<RentalRequestDetailsProps> = ({
  request,
  onUpdateStatusAction,
}) => {
  const router = useRouter()
  const [isUpdatingStatus, startStatusTransition] = useTransition()
  const [activeAction, setActiveAction] = React.useState<
    "APPROVED" | "REJECTED" | null
  >(null)

  // Status checks
  const isPendingReview =
    request.rentRequestStatus === "PENDING" ||
    request.rentRequestStatus === "PENDING_REVIEW"

  const statusConfig =
    STATUS_CONFIG[request.rentRequestStatus] || STATUS_CONFIG.PENDING
  const StatusIcon = statusConfig.icon

  const tenantInitial = request.tenant?.name
    ? request.tenant.name.charAt(0).toUpperCase()
    : "T"
  const landlordInitial = request.landLord?.name
    ? request.landLord.name.charAt(0).toUpperCase()
    : "L"

  // Handle Server Fetch Action for Status Updates
  const handleUpdateStatus = (targetStatus: "APPROVED" | "REJECTED") => {
    setActiveAction(targetStatus)
    startStatusTransition(async () => {
      try {
        const payload: UpdateStatusPayload = { rentRequestStatus: targetStatus }

        // Execute server action if provided
        const res = onUpdateRentRequestStatusAction
          ? await onUpdateRentRequestStatusAction(request.id, payload)
          : { success: false, message: "Server action not provided." }

        if (res?.success) {
          toast.success(
            res.message ||
              `Rental request successfully ${targetStatus.toLowerCase()}`
          )
          // Refresh server component data and page state
          router.refresh()
        } else {
          toast.error(res?.message || `Failed to update rental request status.`)
        }
      } catch (error) {
        toast.error(
          error instanceof Error
            ? error.message
            : "An unexpected error occurred while updating status."
        )
      } finally {
        setActiveAction(null)
      }
    })
  }

  return (
    <div className="space-y-6 text-slate-100">
      {/* Top Banner / Status Overview */}
      <div className="overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-2xl backdrop-blur-xl">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="font-mono text-xs text-slate-400">
                Request ID: #{request.id}
              </span>
            </div>
            <h1 className="text-xl font-bold text-white md:text-2xl">
              {request.property?.title || "Rental Application"}
            </h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span
              className={`inline-flex items-center gap-2 self-start rounded-full border px-4 py-1.5 text-xs font-semibold sm:self-center ${statusConfig.style}`}
            >
              <StatusIcon className="h-4 w-4 shrink-0" />
              {statusConfig.label}
            </span>

            {/* Approve / REJECTED Actions */}
            {isPendingReview && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleUpdateStatus("APPROVED")}
                  disabled={isUpdatingStatus}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-500/40 bg-emerald-500/20 px-4 py-2 text-xs font-semibold text-emerald-300 transition-all hover:bg-emerald-500 hover:text-slate-950 focus:ring-2 focus:ring-emerald-500/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isUpdatingStatus && activeAction === "APPROVED" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <Check className="h-4 w-4" />
                  )}
                  <span>Approve Request</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleUpdateStatus("REJECTED")}
                  disabled={isUpdatingStatus}
                  className="inline-flex items-center gap-1.5 rounded-xl border border-rose-500/40 bg-rose-500/20 px-4 py-2 text-xs font-semibold text-rose-300 transition-all hover:bg-rose-500 hover:text-white focus:ring-2 focus:ring-rose-500/50 focus:outline-none disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {isUpdatingStatus && activeAction === "REJECTED" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : (
                    <X className="h-4 w-4" />
                  )}
                  <span>Reject Request</span>
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid gap-6 md:grid-cols-3">
        {/* Main Content (2 Columns) */}
        <div className="space-y-6 md:col-span-2">
          {/* Property Card */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center justify-between border-b border-white/5 pb-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <Building2 className="h-5 w-5" />
                <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
                  Property Information
                </h2>
              </div>
              <Link
                href={`/properties/${request.propertyId}`}
                className="flex items-center gap-1.5 text-xs font-medium text-emerald-400 transition-colors hover:text-emerald-300"
              >
                <span>View Property</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </Link>
            </div>

            {request.property ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-1">
                  <span className="text-xs text-slate-400">Title</span>
                  <p className="font-semibold text-slate-100">
                    {request.property.title}
                  </p>
                </div>

                {request.property.price !== undefined && (
                  <div className="space-y-1">
                    <span className="text-xs text-slate-400">Monthly Rent</span>
                    <p className="text-lg font-bold text-emerald-400">
                      ${request.property.price}
                      <span className="text-xs font-normal text-slate-400">
                        {" "}
                        / mo
                      </span>
                    </p>
                  </div>
                )}

                <div className="space-y-1 sm:col-span-2">
                  <span className="text-xs text-slate-400">Location</span>
                  <p className="flex items-center gap-1.5 text-xs text-slate-300">
                    <MapPin className="h-3.5 w-3.5 shrink-0 text-rose-400" />
                    {request.property.location || "N/A"}
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-2 rounded-xl border border-white/5 bg-white/5 p-4">
                <div className="flex items-center gap-2 text-xs text-amber-400">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>Property payload details pending expansion.</span>
                </div>
                <div className="font-mono text-xs text-slate-400">
                  Property ID: {request.propertyId}
                </div>
              </div>
            )}
          </div>

          {/* Payment Transactions */}
          <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/60 p-6 shadow-xl backdrop-blur-xl">
            <div className="flex items-center gap-2 border-b border-white/5 pb-3 text-emerald-400">
              <CreditCard className="h-5 w-5" />
              <h2 className="text-sm font-semibold tracking-wider text-white uppercase">
                Payment Activity
              </h2>
            </div>

            {request.payments && request.payments.length > 0 ? (
              <div className="divide-y divide-white/5">
                {request.payments.map((payment: TrIPayment, index: number) => (
                  <div
                    key={payment.id || index}
                    className="flex items-center justify-between py-3 text-xs"
                  >
                    <div>
                      <p className="font-medium text-slate-200">
                        {payment.title || "Rent Payment"}
                      </p>
                      <p className="text-[11px] text-slate-400">
                        {payment.date
                          ? new Date(payment.date).toLocaleDateString()
                          : "N/A"}
                      </p>
                    </div>
                    <span className="font-mono text-sm font-semibold text-emerald-400">
                      +${payment.amount}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-white/5 bg-white/5 p-6 text-center text-xs text-slate-400">
                No payment activity recorded yet.
              </div>
            )}
          </div>
        </div>

        {/* Sidebar Info (1 Column) */}
        <div className="space-y-6">
          {/* Tenant Box */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Tenant
            </span>

            {request.tenant ? (
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-sky-500/10 font-bold text-sky-400">
                  {request.tenant.profilePhoto ? (
                    <Image
                      src={request.tenant.profilePhoto}
                      alt={request.tenant.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    tenantInitial
                  )}
                </div>
                <div className="space-y-0.5 overflow-hidden">
                  <p className="truncate text-xs font-semibold text-slate-200">
                    {request.tenant.name}
                  </p>
                  {request.tenant.email && (
                    <p className="flex items-center gap-1 truncate text-[11px] text-slate-400">
                      <Mail className="h-3 w-3 shrink-0" />
                      {request.tenant.email}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-1 rounded-xl border border-white/5 bg-white/5 p-3 text-xs">
                <span className="text-[11px] text-slate-400">Tenant ID</span>
                <p className="truncate font-mono text-[11px] text-slate-300">
                  {request.tenantId}
                </p>
              </div>
            )}
          </div>

          {/* Landlord Box */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl">
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Landlord
            </span>

            {request.landLord ? (
              <div className="flex items-center gap-3">
                <div className="relative flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-white/10 bg-emerald-500/10 font-bold text-emerald-400">
                  {request.landLord.profilePhoto ? (
                    <Image
                      src={request.landLord.profilePhoto}
                      alt={request.landLord.name}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    landlordInitial
                  )}
                </div>
                <div className="space-y-0.5 overflow-hidden">
                  <p className="truncate text-xs font-semibold text-slate-200">
                    {request.landLord.name}
                  </p>
                  {request.landLord.email && (
                    <p className="flex items-center gap-1 truncate text-[11px] text-slate-400">
                      <Mail className="h-3 w-3 shrink-0" />
                      {request.landLord.email}
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="space-y-1 rounded-xl border border-white/5 bg-white/5 p-3 text-xs">
                <span className="text-[11px] text-slate-400">Landlord ID</span>
                <p className="truncate font-mono text-[11px] text-slate-300">
                  {request.landLordId}
                </p>
              </div>
            )}
          </div>

          {/* Dates Metadata */}
          <div className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/60 p-5 text-xs shadow-xl backdrop-blur-xl">
            <span className="text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
              Timeline
            </span>

            <div className="flex items-center justify-between border-b border-white/5 pb-2 text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Calendar className="h-3.5 w-3.5 text-purple-400" />
                Created
              </span>
              <span>
                {new Date(request.createdAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>

            <div className="flex items-center justify-between text-slate-300">
              <span className="flex items-center gap-1.5 text-slate-400">
                <Clock className="h-3.5 w-3.5 text-sky-400" />
                Updated
              </span>
              <span>
                {new Date(request.updatedAt).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LandlordRequestDetails
