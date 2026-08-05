// components/dashboard/TenantView.tsx
import React from "react";
import { Home, FileText, CreditCard, Clock, Calendar, CheckCircle2 } from "lucide-react";
import { RequestStatusBadge } from "@/components/shared/StatusBadge";

export const TenantView = () => {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {[
          { label: "Active Rental", val: "Unit 402 - Skyline Loft", change: "Lease ends Dec 2026", icon: Home },
          { label: "Next Payment Due", val: "$1,800", change: "Due in 5 days", icon: CreditCard },
          { label: "Submitted Requests", val: "2 Applications", change: "1 Approved", icon: FileText },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl space-y-3"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{item.label}</span>
                <Icon className="w-4 h-4 text-sky-400" />
              </div>
              <p className="text-xl font-bold text-white">{item.val}</p>
              <p className="text-xs text-sky-300">{item.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Active Application Tracker */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Application Tracker</h2>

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
                className="p-4 rounded-xl border border-white/10 bg-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-white text-sm">{item.property}</span>
                    <RequestStatusBadge status={item.status as any} />
                  </div>
                  <p className="text-slate-400">Landlord: {item.landlord}</p>
                  <p className="text-slate-500 font-mono">ID: {item.id}</p>
                </div>

                {item.status === "PAYMENT_PENDING" ? (
                  <button className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-semibold transition-all">
                    Complete Deposit
                  </button>
                ) : (
                  <span className="text-slate-400 text-right">{item.date}</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Quick Payment Portal */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Rent Schedule</h2>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10 space-y-3">
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">August Rent</span>
              <span className="text-white font-semibold">$1,800.00</span>
            </div>
            <div className="flex justify-between items-center text-xs">
              <span className="text-slate-400">Due Date</span>
              <span className="text-amber-400 font-medium">Aug 10, 2026</span>
            </div>
            <button className="w-full py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-all">
              Pay via Stripe / Card
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};