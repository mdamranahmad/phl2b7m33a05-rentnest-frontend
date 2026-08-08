"use client"

import { useState } from "react"
import {
  CreditCard,
  Calendar,
  AlertCircle,
  CheckCircle2,
  Clock,
  ArrowLeft,
  Download,
  ShieldCheck,
  ExternalLink,
  Hash,
} from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { toast } from "sonner"

import { Button, buttonVariants } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

export type PaymentStatus =
  "PAID" | "PENDING" | "OVERDUE" | "PROCESSING" | "COMPLETED"

export interface PaymentData {
  id: string
  transactionId?: string
  amount: string | number
  method?: string
  provider?: string
  status: PaymentStatus | string
  paidAt?: string | null
  createdAt: string
  updatedAt?: string
  rentalRequestId?: string
  customerId?: string
}

interface TenantPaymentCardProps {
  payment?: PaymentData
  onProcessPayment?: (
    paymentId: string
  ) => Promise<{ success: boolean; message: string }>
}

const formatCurrency = (val: string | number | undefined | null) => {
  const num = typeof val === "string" ? parseFloat(val) : val
  return typeof num === "number" && !isNaN(num) ? num.toFixed(2) : "0.00"
}

const formatDate = (dateStr?: string | null) => {
  if (!dateStr) return "N/A"
  return new Date(dateStr).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  })
}

const getPaymentStatusBadge = (rawStatus?: string) => {
  const status = rawStatus?.toUpperCase()
  if (status === "PAID" || status === "COMPLETED") {
    return (
      <Badge
        variant="outline"
        className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
      >
        <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
        Paid
      </Badge>
    )
  }
  if (status === "OVERDUE") {
    return (
      <Badge
        variant="outline"
        className="border-rose-500/30 bg-rose-500/10 text-rose-400"
      >
        <AlertCircle className="mr-1 h-3.5 w-3.5" />
        Overdue
      </Badge>
    )
  }
  if (status === "PROCESSING") {
    return (
      <Badge
        variant="outline"
        className="border-sky-500/30 bg-sky-500/10 text-sky-400"
      >
        <Clock className="mr-1 h-3.5 w-3.5 animate-spin" />
        Processing
      </Badge>
    )
  }
  return (
    <Badge
      variant="outline"
      className="border-amber-500/30 bg-amber-500/10 text-amber-400"
    >
      <Clock className="mr-1 h-3.5 w-3.5" />
      Payment Due
    </Badge>
  )
}

export default function TenantPaymentCard({
  payment,
  onProcessPayment,
}: TenantPaymentCardProps) {
  const [loading, setLoading] = useState(false)
  const router = useRouter()

  if (!payment) {
    return (
      <div className="flex min-h-[300px] items-center justify-center text-sm text-slate-400">
        No payment record found.
      </div>
    )
  }

  const isPaid = payment.status === "COMPLETED" || payment.status === "PAID"

  const handlePayment = async () => {
    if (isPaid || loading) return
    try {
      setLoading(true)
      if (onProcessPayment) {
        const result = await onProcessPayment(payment.id)
        if (result.success) {
          toast.success(result.message || "Payment processed successfully!")
          router.refresh()
        } else {
          toast.error(result.message || "Failed to process payment.")
        }
      }
    } catch (error) {
      console.error("Payment error:", error)
      toast.error("An error occurred while processing payment.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6 p-4 text-slate-100">
      {/* Header Actions */}
      <div className="flex items-center justify-between">
        <Link
          href="/dashboard/payments"
          className="inline-flex items-center text-xs font-medium text-slate-400 hover:text-slate-200"
        >
          <ArrowLeft className="mr-1.5 h-4 w-4" />
          Back to Payments
        </Link>

        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.info("Downloading invoice...")}
          className="border-white/10 bg-white/5 text-xs text-slate-300 hover:bg-white/10 hover:text-white"
        >
          <Download className="mr-1.5 h-3.5 w-3.5 text-emerald-400" />
          Invoice
        </Button>
      </div>

      {/* Primary Payment Card */}
      <Card className="border-white/10 bg-slate-900/60 text-slate-100 backdrop-blur-xl">
        <CardHeader className="flex flex-row items-start justify-between pb-4">
          <div className="space-y-1.5">
            <div className="flex items-center gap-2">
              {getPaymentStatusBadge(payment.status)}
              <span className="text-xs text-slate-400">
                {payment.provider || "STRIPE"} •{" "}
                {payment.method?.toUpperCase() || "CARD"}
              </span>
            </div>
            <CardTitle className="text-xl font-semibold text-white">
              Rental Payment
            </CardTitle>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 uppercase">Amount</span>
            <div className="text-2xl font-bold text-emerald-400">
              ${formatCurrency(payment.amount)}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-6">
          {/* Metadata Breakdown */}
          <div className="grid grid-cols-2 gap-4 rounded-xl border border-white/5 bg-white/5 p-4 text-xs">
            <div>
              <span className="text-slate-400">Created Date</span>
              <p className="mt-1 flex items-center gap-1 font-medium text-slate-200">
                <Calendar className="h-3.5 w-3.5 text-slate-400" />
                {formatDate(payment.createdAt)}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Paid Date</span>
              <p className="mt-1 font-medium text-slate-200">
                {payment.paidAt ? (
                  <span className="text-emerald-400">
                    {formatDate(payment.paidAt)}
                  </span>
                ) : (
                  "Unpaid"
                )}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Transaction ID</span>
              <p
                className="mt-1 truncate font-mono text-slate-300"
                title={payment.transactionId}
              >
                {payment.transactionId || "N/A"}
              </p>
            </div>
            <div>
              <span className="text-slate-400">Rental Request Ref</span>
              <p
                className="mt-1 truncate font-mono text-slate-300"
                title={payment.rentalRequestId}
              >
                {payment.rentalRequestId || "N/A"}
              </p>
            </div>
          </div>

          {/* Action Button */}
          {!isPaid && (
            <Button
              disabled={loading}
              onClick={handlePayment}
              className="w-full bg-emerald-500 py-5 text-sm font-semibold text-slate-950 hover:bg-emerald-400"
            >
              {loading ? (
                <Clock className="mr-2 h-4 w-4 animate-spin" />
              ) : (
                <CreditCard className="mr-2 h-4 w-4" />
              )}
              {loading
                ? "Processing..."
                : `Pay $${formatCurrency(payment.amount)} Now`}
            </Button>
          )}

          <Separator className="bg-white/10" />

          {/* Link to Full Record Page */}
          <div className="flex items-center justify-between text-xs text-slate-400">
            <span className="flex items-center gap-1 font-mono">
              <Hash className="h-3.5 w-3.5 text-slate-500" />
              ID: {payment.id.slice(0, 8)}...
            </span>
            <Link
              href={`/payment/${payment.id}`}
              className={buttonVariants({
                variant: "ghost",
                size: "sm",
                className:
                  "h-8 text-xs text-emerald-400 hover:bg-emerald-500/10 hover:text-emerald-300",
              })}
            >
              Full Record <ExternalLink className="ml-1 h-3 w-3" />
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Security Footer */}
      <div className="flex items-center justify-center gap-2 text-xs text-slate-400">
        <ShieldCheck className="h-4 w-4 text-emerald-400" />
        <span>
          Encrypted and processed securely via {payment.provider || "Stripe"}
        </span>
      </div>
    </div>
  )
}
