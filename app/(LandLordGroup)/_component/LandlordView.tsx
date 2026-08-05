// components/dashboard/LandlordView.tsx
import React from "react";
import { Building2, DollarSign, KeyRound, Clock, Plus, MapPin } from "lucide-react";
import { AvailabilityBadge, RequestStatusBadge } from "@/components/shared/StatusBadge";

export const LandlordView = () => {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Active Listings", val: "12", change: "2 Pending", icon: Building2 },
          { label: "Monthly Rent Revenue", val: "$18,400", change: "96% Occupancy", icon: DollarSign },
          { label: "Pending Applications", val: "5", change: "Requires action", icon: KeyRound },
          { label: "Average Response", val: "1.2 hrs", change: "Top 5% Landlord", icon: Clock },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl space-y-3"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{item.label}</span>
                <Icon className="w-4 h-4 text-emerald-400" />
              </div>
              <p className="text-2xl font-bold text-white">{item.val}</p>
              <p className="text-xs text-emerald-300">{item.change}</p>
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Managed Properties */}
        <div className="lg:col-span-2 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold text-white">Your Properties</h2>
            <button className="text-xs text-emerald-400 hover:underline">Manage All</button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              {
                title: "Skyline Luxury Apartment",
                price: "$2,400/mo",
                loc: "Downtown, Metro",
                status: "RENTED",
              },
              {
                title: "Modern Studio Loft",
                price: "$1,350/mo",
                loc: "Westside Hub",
                status: "Available",
              },
            ].map((prop, idx) => (
              <div key={idx} className="p-4 rounded-xl border border-white/10 bg-white/5 space-y-3">
                <div className="flex justify-between items-start gap-2">
                  <h3 className="font-medium text-white text-sm">{prop.title}</h3>
                  <span className="text-xs font-semibold text-emerald-400">{prop.price}</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400">
                  <MapPin className="w-3.5 h-3.5 text-slate-500" />
                  <span>{prop.loc}</span>
                </div>
                <div className="flex items-center justify-between pt-2 border-t border-white/5">
                  <AvailabilityBadge status={prop.status as any} />
                  <button className="text-xs text-slate-300 hover:text-white">Edit</button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Applications Stack */}
        <div className="rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 space-y-4">
          <h2 className="text-base font-semibold text-white">Incoming Requests</h2>

          <div className="space-y-3">
            {[
              { applicant: "Michael Chen", prop: "Modern Studio Loft", status: "PENDING" },
              { applicant: "Sarah Miller", prop: "Skyline Luxury", status: "PAYMENT_PENDING" },
            ].map((req, idx) => (
              <div key={idx} className="p-3.5 rounded-xl border border-white/10 bg-white/5 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-white">{req.applicant}</span>
                  <RequestStatusBadge status={req.status as any} />
                </div>
                <p className="text-xs text-slate-400">{req.prop}</p>
                <div className="flex gap-2 pt-2">
                  <button className="flex-1 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-medium">
                    Approve
                  </button>
                  <button className="flex-1 py-1 rounded-lg bg-white/5 text-slate-300 border border-white/10 text-xs font-medium">
                    Decline
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};