// components/dashboard/StatusBadge.tsx
import { Badge } from "@/components/ui/badge"
import { RentRequestStatus, AvailabilityStatus } from "@/lib/types"

export const RequestStatusBadge = ({
  status,
}: {
  status: RentRequestStatus
}) => {
  const styles: Record<RentRequestStatus, string> = {
    APPROVED: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    PAYMENT_PENDING: "bg-amber-500/20 text-amber-400 border-amber-500/30",
    PENDING: "bg-sky-500/20 text-sky-400 border-sky-500/30",
    REJECTED: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    CANCELLED: "bg-slate-500/20 text-slate-400 border-slate-500/30",
    EXPIRED: "bg-zinc-500/20 text-zinc-400 border-zinc-500/30",
    RELEASED: "bg-indigo-500/20 text-indigo-400 border-indigo-500/30",
    TERMINATED: "bg-red-500/20 text-red-400 border-red-500/30",
  }

  return (
    <Badge className={styles[status] || "bg-slate-800 text-slate-300"}>
      {status.replace("_", " ")}
    </Badge>
  )
}

export const AvailabilityBadge = ({
  status,
}: {
  status: AvailabilityStatus
}) => {
  const styles: Record<AvailabilityStatus, string> = {
    Available: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    RENTED: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    PENDING: "bg-amber-500/20 text-amber-300 border-amber-500/30",
    WAITING: "bg-sky-500/20 text-sky-300 border-sky-500/30",
    UNAVAILABLE: "bg-slate-500/20 text-slate-300 border-slate-500/30",
  }

  return <Badge className={styles[status]}>{status}</Badge>
}
