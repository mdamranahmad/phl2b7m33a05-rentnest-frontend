"use client"

import { useRef } from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { IRentalRequest, IMetadata, IPayment } from "@/lib/types"
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Filter,
  Search,
  Sparkles,
} from "lucide-react"
import RentalRequestCard from "@/components/shared/RentalRequestCard"
import TenantPaymentCard from "./TenantPaymentCard"

interface TenantPaymentHistoryListProps {
  initialQuery: Record<string, string | string[] | undefined>
  payments: IPayment[]
  metadata: IMetadata
}

export default function TenantPaymentHistoryList({
  initialQuery,
  payments,
  metadata,
}: TenantPaymentHistoryListProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  // URL-driven filter handlers
  const updateUrlParams = (key: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString())
    if (value && value !== "ALL") {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    // Reset to page 1 on filter change
    // params.set("page", "1")
    router.replace(`${pathname}?${params.toString()}`)
  }

  const handleSearchChange = (value: string) => {
    if (debounceRef.current) clearTimeout(debounceRef.current)

    debounceRef.current = setTimeout(() => {
      updateUrlParams("searchTerm", value)
    }, 400)
  }

  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", newPage.toString())
    router.replace(`${pathname}?${params.toString()}`)
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      {/* Header Section */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
              <Sparkles className="h-3.5 w-3.5" /> Payment History
            </span>
          </div>
          <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Search Through Payments
          </h1>
          <p className="mt-1 text-sm text-slate-400">
            Browse all payments by status
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-xs font-medium backdrop-blur-xl">
            Showing{" "}
            <span className="font-bold text-white">{payments.length}</span> of{" "}
            <span className="font-bold text-white">{metadata.total}</span>{" "}
            payments
          </div>
        </div>
      </div>

      {/* Filter Controls Bar */}
      <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between">
        {/* Search Input */}
        <div className="relative flex-1">
          <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search title, location, or landlord..."
            defaultValue={(initialQuery.searchTerm as string) || ""}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full rounded-xl border border-white/10 bg-slate-950/60 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-3">
          {/* Status Filter */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5">
            <Filter className="h-4 w-4 text-slate-400" />
            <select
              value={(initialQuery.status as string) || "ALL"}
              onChange={(e) => updateUrlParams("status", e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
            >
              <option value="ALL" className="bg-slate-900 text-slate-200">
                All Statuses
              </option>
              <option value="APPROVED" className="bg-slate-900 text-slate-200">
                Approved
              </option>
              <option value="PENDING" className="bg-slate-900 text-slate-200">
                Pending
              </option>
              <option
                value="PAYMENT_PENDING"
                className="bg-slate-900 text-slate-200"
              >
                Payment Pending
              </option>
              <option value="REJECTED" className="bg-slate-900 text-slate-200">
                Rejected
              </option>
            </select>
          </div>

          {/* Category Filter */}
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5">
            <Building2 className="h-4 w-4 text-slate-400" />
            <select
              value={(initialQuery.category as string) || "ALL"}
              onChange={(e) => updateUrlParams("category", e.target.value)}
              className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
            >
              <option value="ALL" className="bg-slate-900 text-slate-200">
                All Types
              </option>
              <option value="HOUSE" className="bg-slate-900 text-slate-200">
                House
              </option>
              <option value="APARTMENT" className="bg-slate-900 text-slate-200">
                Apartment
              </option>
              <option value="STUDIO" className="bg-slate-900 text-slate-200">
                Studio
              </option>
            </select>
          </div>
        </div>
      </div>

      {/* Property Cards Grid */}
      {!payments.length ? (
        <div className="rounded-2xl border border-white/10 bg-slate-900/60 p-8 text-center text-slate-400">
          No rental requests found matching your query.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {payments.map((payment) => (
            <TenantPaymentCard payment={payment} key={payment.id} />
          ))}
        </div>
      )}

      {/* Pagination Bar */}
      {metadata.totalPage > 1 && (
        <div className="flex items-center justify-between border-t border-white/10 pt-4">
          <p className="text-xs text-slate-400">
            Page{" "}
            <span className="font-semibold text-white">{metadata.page}</span> of{" "}
            <span className="font-semibold text-white">
              {metadata.totalPage}
            </span>
          </p>
          <div className="flex items-center gap-2">
            <button
              disabled={metadata.page <= 1}
              onClick={() => handlePageChange(metadata.page - 1)}
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
            >
              <ChevronLeft className="h-3.5 w-3.5" /> Previous
            </button>
            <button
              disabled={metadata.page >= metadata.totalPage}
              onClick={() => handlePageChange(metadata.page + 1)}
              className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
            >
              Next <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
