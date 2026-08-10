// components/dashboard/TenantView.tsx
import React from "react"
import {
  Home,
  FileText,
  CreditCard,
  Clock,
  Calendar,
  CheckCircle2,
} from "lucide-react"
import { RequestStatusBadge } from "@/components/shared/StatusBadge"
import Link from "next/link"

export const TenantView = () => {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            label: "Active Rental",
            val: "Unit 402 - Skyline Loft",
            change: "Lease ends Dec 2026",
            icon: Home,
          },
          {
            label: "Next Payment Due",
            val: "$1,800",
            change: "Due in 5 days",
            icon: CreditCard,
          },
          {
            label: "Submitted Requests",
            val: "2 Applications",
            change: "1 Approved",
            icon: FileText,
          },
        ].map((item, idx) => {
          const Icon = item.icon
          return (
            <div
              key={idx}
              className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{item.label}</span>
                <Icon className="h-4 w-4 text-sky-400" />
              </div>
              <p className="text-xl font-bold text-white">{item.val}</p>
              <p className="text-xs text-sky-300">{item.change}</p>
            </div>
          )
        })}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Active Application Tracker */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl lg:col-span-2">
          <h2 className="text-base font-semibold text-white">
            Application Tracker
          </h2>

          <div className="space-y-4">
            {[
              {
                id: "REQ-019",
                property: "Sunset Apartments #3B",
                landlord: "Urban Real Estate",
                status: "PAYMENT_PENDING",
                date: "Aug 02, 2026",
              },
              {
                id: "REQ-012",
                property: "Greenway Studio",
                landlord: "Sarah Jenkins",
                status: "APPROVED",
                date: "Jul 28, 2026",
              },
            ].map((item) => (
              <div
                key={item.id}
                className="flex flex-col justify-between gap-4 rounded-xl border border-white/10 bg-white/5 p-4 text-xs sm:flex-row sm:items-center"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-white">
                      {item.property}
                    </span>
                    <RequestStatusBadge status={item.status as any} />
                  </div>
                  <p className="text-slate-400">Landlord: {item.landlord}</p>
                  <p className="font-mono text-slate-500">ID: {item.id}</p>
                </div>

                {item.status === "PAYMENT_PENDING" ? (
                  <Link
                    href={`/properties/${item.id}`}
                    className="rounded-xl bg-emerald-500 px-4 py-2 font-semibold text-slate-950 transition-all hover:bg-emerald-400"
                  >
                    View Property Details
                  </Link>
                ) : (
                  <span className="text-right text-slate-400">{item.date}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Payment Portal */}
        <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl">
          <h2 className="text-base font-semibold text-white">Rent Schedule</h2>

          <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">August Rent</span>
              <span className="font-semibold text-white">$1,800.00</span>
            </div>
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Due Date</span>
              <span className="font-medium text-amber-400">Aug 10, 2026</span>
            </div>
            <button className="w-full rounded-xl bg-sky-500 py-2 text-xs font-semibold text-slate-950 transition-all hover:bg-sky-400">
              Pay via Stripe / Card
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
