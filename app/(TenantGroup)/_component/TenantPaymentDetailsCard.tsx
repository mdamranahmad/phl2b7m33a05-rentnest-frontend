"use client"

import { useState } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  CheckCircle2,
  Copy,
  Check,
  ShieldCheck,
  Printer,
  ExternalLink,
  Receipt,
  BadgeCheck,
  Clock,
  AlertCircle,
} from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TooltipProvider } from "@/components/ui/tooltip"
import { IPaymentDetails } from "@/lib/types"

export default function TenantPaymentDetails({
  payment,
}: {
  payment: IPaymentDetails
}) {
  const [copiedKey, setCopiedKey] = useState<string | null>(null)

  const handleCopy = (text: string, key: string) => {
    if (!text) return
    navigator.clipboard.writeText(text)
    setCopiedKey(key)
    setTimeout(() => setCopiedKey(null), 2000)
  }

  const formatDate = (isoStr?: string) => {
    if (!isoStr) return "N/A"
    try {
      return new Date(isoStr).toLocaleString("en-US", {
        dateStyle: "medium",
        timeStyle: "short",
      })
    } catch {
      return "Invalid Date"
    }
  }

  const formatCurrency = (val?: string | number) => {
    if (val === undefined || val === null) return "0.00"
    const num = typeof val === "string" ? parseFloat(val) : val
    return isNaN(num) ? "0.00" : num.toFixed(2)
  }

  const getStatusBadge = (status?: string) => {
    const formattedStatus = status?.toUpperCase() || "UNKNOWN"
    switch (formattedStatus) {
      case "COMPLETED":
      case "PAID":
      case "SUCCESS":
        return (
          <Badge
            variant="outline"
            className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400 print:border-emerald-700 print:bg-emerald-50 print:text-emerald-800"
          >
            <CheckCircle2 className="mr-1 h-3.5 w-3.5" />
            {formattedStatus}
          </Badge>
        )
      case "PENDING":
      case "PROCESSING":
        return (
          <Badge
            variant="outline"
            className="border-amber-500/30 bg-amber-500/10 text-amber-400 print:border-amber-700 print:bg-amber-50 print:text-amber-800"
          >
            <Clock className="mr-1 h-3.5 w-3.5" />
            {formattedStatus}
          </Badge>
        )
      default:
        return (
          <Badge
            variant="outline"
            className="border-rose-500/30 bg-rose-500/10 text-rose-400 print:border-rose-700 print:bg-rose-50 print:text-rose-800"
          >
            <AlertCircle className="mr-1 h-3.5 w-3.5" />
            {formattedStatus}
          </Badge>
        )
    }
  }

  return (
    <TooltipProvider>
      <div className="relative min-h-screen bg-slate-950 p-4 font-sans text-slate-100 lg:p-8 print:min-h-0 print:bg-white print:p-0 print:text-slate-900">
        {/* Background Glow */}
        <div className="pointer-events-none absolute top-0 left-1/2 h-96 w-full -translate-x-1/2 bg-gradient-to-b from-emerald-500/10 via-transparent to-transparent blur-3xl print:hidden" />

        <div className="relative z-10 mx-auto max-w-3xl space-y-6 print:max-w-none print:space-y-4">
          {/* Top Actions Bar */}
          <div className="flex items-center justify-between print:hidden">
            <Link href="/payment">
              <Button
                variant="ghost"
                size="sm"
                className="text-slate-300 transition-colors hover:bg-white/10 hover:text-white"
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Payments Overview
              </Button>
            </Link>

            <Button
              variant="outline"
              size="sm"
              onClick={() => window.print()}
              className="border-white/20 bg-white/10 text-slate-200 hover:bg-white/20 hover:text-white"
            >
              <Printer className="mr-2 h-4 w-4 text-emerald-400" />
              Print Voucher
            </Button>
          </div>

          {/* Main Card */}
          <Card className="relative overflow-hidden border-white/10 bg-slate-900/80 shadow-2xl backdrop-blur-2xl print:border-slate-300 print:bg-white print:shadow-none">
            {/* Top Accent Line */}
            <div className="h-1.5 w-full bg-gradient-to-r from-emerald-500 via-teal-400 to-cyan-500 print:bg-slate-800" />

            <CardContent className="p-6 md:p-8">
              {/* Receipt Header */}
              <div className="flex flex-col items-center justify-between border-b border-white/10 pb-6 text-center md:flex-row md:text-left print:border-slate-200">
                <div className="space-y-2">
                  <div className="flex flex-wrap items-center justify-center gap-2 md:justify-start">
                    {getStatusBadge(payment?.status)}
                    <Badge
                      variant="outline"
                      className="border-white/15 bg-white/5 text-slate-300 print:border-slate-300 print:bg-slate-100 print:text-slate-700"
                    >
                      {payment?.provider || "N/A"} •{" "}
                      {(payment?.method || "N/A").toUpperCase()}
                    </Badge>
                  </div>
                  <h1 className="text-2xl font-bold tracking-tight text-white md:text-3xl print:text-slate-900">
                    Payment Voucher
                  </h1>
                  <p className="text-xs text-slate-400 print:text-slate-600">
                    Paid on {formatDate(payment?.paidAt)}
                  </p>
                </div>

                <div className="mt-4 md:mt-0 md:text-right">
                  <span className="text-[11px] font-semibold tracking-wider text-slate-400 uppercase print:text-slate-600">
                    Amount Paid
                  </span>
                  <div className="text-3xl font-black text-emerald-400 print:text-slate-900">
                    ${formatCurrency(payment?.amount)}
                  </div>
                </div>
              </div>

              {/* Modern High-Contrast Toggle Bar */}
              <Tabs defaultValue="overview" className="mt-6 space-y-6">
                <div className="flex justify-center print:hidden">
                  <TabsList className="inline-flex h-10 items-center justify-center rounded-full border border-white/15 bg-slate-950 p-1 text-slate-300 backdrop-blur-md">
                    <TabsTrigger
                      value="overview"
                      className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-300 transition-all hover:text-white data-[state=active]:bg-emerald-500 data-[state=active]:font-semibold data-[state=active]:text-slate-950 data-[state=active]:shadow-md"
                    >
                      Overview
                    </TabsTrigger>
                    <TabsTrigger
                      value="rental"
                      className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-300 transition-all hover:text-white data-[state=active]:bg-emerald-500 data-[state=active]:font-semibold data-[state=active]:text-slate-950 data-[state=active]:shadow-md"
                    >
                      Rental Link
                    </TabsTrigger>
                    <TabsTrigger
                      value="security"
                      className="rounded-full px-4 py-1.5 text-xs font-medium text-slate-300 transition-all hover:text-white data-[state=active]:bg-emerald-500 data-[state=active]:font-semibold data-[state=active]:text-slate-950 data-[state=active]:shadow-md"
                    >
                      Entities & Audit
                    </TabsTrigger>
                  </TabsList>
                </div>

                {/* TAB 1: OVERVIEW */}
                <TabsContent
                  value="overview"
                  className="w-full min-w-0 space-y-4 print:block"
                >
                  {/* Gateway Reference Box */}
                  <div className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3.5 sm:p-4 print:border-slate-200 print:bg-slate-50">
                    <p className="text-xs font-semibold tracking-wider text-slate-400 uppercase print:text-slate-600">
                      Gateway Reference
                    </p>

                    <div className="mt-2 flex w-full min-w-0 items-center justify-between gap-2 overflow-hidden rounded-lg border border-white/10 bg-slate-950 p-2.5 sm:p-3 print:border-slate-300 print:bg-white">
                      <div className="flex min-w-0 flex-1 items-center gap-2">
                        <Receipt className="h-4 w-4 shrink-0 text-emerald-400 print:text-slate-700" />
                        <code className="min-w-0 flex-1 truncate font-mono text-xs break-all text-slate-100 print:text-slate-900">
                          {payment?.transactionId || "N/A"}
                        </code>
                      </div>

                      {payment?.transactionId && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() =>
                            handleCopy(payment.transactionId, "tx")
                          }
                          className="h-7 shrink-0 px-2 text-xs text-slate-300 hover:bg-white/10 hover:text-white print:hidden"
                        >
                          {copiedKey === "tx" ? (
                            <Check className="h-3.5 w-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="h-3.5 w-3.5" />
                          )}
                        </Button>
                      )}
                    </div>
                  </div>

                  {/* Payment Info Grid */}
                  <div className="grid w-full min-w-0 grid-cols-1 gap-3 sm:grid-cols-2">
                    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3.5 print:border-slate-200 print:bg-slate-50">
                      <span className="text-[11px] text-slate-400 print:text-slate-600">
                        Payment ID
                      </span>
                      <div className="mt-1 flex w-full min-w-0 items-center justify-between gap-2">
                        <code className="min-w-0 flex-1 truncate font-mono text-xs text-slate-200 print:text-slate-900">
                          {payment?.id || "N/A"}
                        </code>
                        {payment?.id && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0 text-slate-300 hover:bg-white/10 hover:text-white print:hidden"
                            onClick={() => handleCopy(payment.id, "pid")}
                          >
                            {copiedKey === "pid" ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="w-full min-w-0 overflow-hidden rounded-xl border border-white/10 bg-white/[0.03] p-3.5 print:border-slate-200 print:bg-slate-50">
                      <span className="text-[11px] text-slate-400 print:text-slate-600">
                        Created At
                      </span>
                      <p className="mt-1 truncate font-mono text-xs font-medium text-slate-100 print:text-slate-900">
                        {formatDate(payment?.createdAt)}
                      </p>
                    </div>
                  </div>
                </TabsContent>

                {/* TAB 2: RENTAL LINK */}
                <TabsContent value="rental" className="space-y-4 print:block">
                  <div className="space-y-3 rounded-xl border border-white/10 bg-white/[0.03] p-4 print:border-slate-200 print:bg-slate-50">
                    <div className="flex items-center justify-between">
                      <span className="text-xs text-slate-400 print:text-slate-600">
                        Rent Request Status
                      </span>
                      <Badge
                        variant="outline"
                        className="border-sky-400/30 bg-sky-500/10 text-sky-300 print:border-sky-700 print:bg-sky-50 print:text-sky-800"
                      >
                        <BadgeCheck className="mr-1 h-3 w-3" />
                        {payment?.rentalRequest?.rentRequestStatus || "N/A"}
                      </Badge>
                    </div>

                    <Separator className="bg-white/10 print:bg-slate-200" />

                    <div className="space-y-2 text-xs">
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <span className="text-slate-400 print:text-slate-600">
                          Property ID
                        </span>
                        <code className="truncate font-mono text-slate-200 print:text-slate-900">
                          {payment?.rentalRequest?.propertyId || "N/A"}
                        </code>
                      </div>
                      <div className="flex min-w-0 items-center justify-between gap-2">
                        <span className="text-slate-400 print:text-slate-600">
                          Rental Request ID
                        </span>
                        <code className="truncate font-mono text-slate-200 print:text-slate-900">
                          {payment?.rentalRequestId || "N/A"}
                        </code>
                      </div>
                    </div>

                    {payment?.rentalRequest?.propertyId && (
                      <>
                        <Separator className="bg-white/10 print:hidden" />
                        <Link
                          href={`/dashboard/properties/${payment.rentalRequest.propertyId}`}
                          className="print:hidden"
                        >
                          <Button
                            variant="outline"
                            size="sm"
                            className="w-full justify-between border-sky-500/30 bg-sky-500/10 text-xs text-sky-200 hover:bg-sky-500/20 hover:text-white"
                          >
                            <span>View Connected Property</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Button>
                        </Link>
                      </>
                    )}
                  </div>
                </TabsContent>

                {/* TAB 3: SECURITY & AUDIT */}
                <TabsContent value="security" className="space-y-4 print:block">
                  <div className="space-y-3 text-xs">
                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 print:border-slate-200 print:bg-slate-50">
                      <span className="text-slate-400 print:text-slate-600">
                        Customer (Tenant) ID
                      </span>
                      <div className="mt-1 flex min-w-0 items-center justify-between gap-2">
                        <code className="truncate font-mono text-slate-200 print:text-slate-900">
                          {payment?.customerId || "N/A"}
                        </code>
                        {payment?.customerId && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0 text-slate-300 hover:bg-white/10 hover:text-white print:hidden"
                            onClick={() =>
                              handleCopy(payment.customerId, "cid")
                            }
                          >
                            {copiedKey === "cid" ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>

                    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3 print:border-slate-200 print:bg-slate-50">
                      <span className="text-slate-400 print:text-slate-600">
                        Landlord ID
                      </span>
                      <div className="mt-1 flex min-w-0 items-center justify-between gap-2">
                        <code className="truncate font-mono text-slate-200 print:text-slate-900">
                          {payment?.rentalRequest?.landLordId || "N/A"}
                        </code>
                        {payment?.rentalRequest?.landLordId && (
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0 text-slate-300 hover:bg-white/10 hover:text-white print:hidden"
                            onClick={() =>
                              handleCopy(
                                payment.rentalRequest.landLordId,
                                "lid"
                              )
                            }
                          >
                            {copiedKey === "lid" ? (
                              <Check className="h-3 w-3 text-emerald-400" />
                            ) : (
                              <Copy className="h-3 w-3" />
                            )}
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-3.5 text-xs text-slate-300 print:border-slate-300 print:bg-slate-50 print:text-slate-800">
                    <ShieldCheck className="h-5 w-5 shrink-0 text-emerald-400 print:text-slate-700" />
                    <span>
                      Payment securely processed via Stripe PCI-DSS
                      infrastructure. Transaction state is immutable.
                    </span>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>
      </div>
    </TooltipProvider>
  )
}
