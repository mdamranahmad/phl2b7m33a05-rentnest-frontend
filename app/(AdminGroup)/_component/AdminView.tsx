// components/dashboard/AdminView.tsx
import { Users, Building2, CreditCard, ShieldCheck, ArrowUpRight } from "lucide-react";
import { RequestStatusBadge } from "../../../components/shared/StatusBadge";

export const AdminView = () => {
  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: "Total Platform Users", val: "1,248", change: "+12% mo/mo", icon: Users },
          { label: "Listed Properties", val: "382", change: "+8 this week", icon: Building2 },
          { label: "Gross Lease Volume", val: "$142,500", change: "+18% vs last mo", icon: CreditCard },
          { label: "System Health", val: "99.9%", change: "All services operational", icon: ShieldCheck },
        ].map((item, idx) => {
          const Icon = item.icon;
          return (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl space-y-3"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{item.label}</span>
                <Icon className="w-4 h-4 text-purple-400" />
              </div>
              <p className="text-2xl font-bold text-white">{item.val}</p>
              <p className="text-xs text-purple-300 flex items-center gap-1">
                <ArrowUpRight className="w-3 h-3" />
                {item.change}
              </p>
            </div>
          );
        })}
      </div>

      {/* Admin Control Table */}
      <div className="rounded-2xl border border-white/10 bg-slate-900/40 backdrop-blur-xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">System Activity Log</h2>
            <p className="text-xs text-slate-400">Global rental operations and user status audits</p>
          </div>
          <button className="text-xs text-purple-400 hover:underline">View Full Logs</button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-white/5 border-b border-white/10 text-slate-400 uppercase text-[10px] tracking-wider">
              <tr>
                <th className="py-3 px-4">Request ID</th>
                <th className="py-3 px-4">Tenant</th>
                <th className="py-3 px-4">Landlord</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                { id: "req-9041", tenant: "Michael Chen", landlord: "Sarah Jenkins", status: "APPROVED" },
                { id: "req-9042", tenant: "David Miller", landlord: "Green Real Estate", status: "PAYMENT_PENDING" },
                { id: "req-9043", tenant: "Elena Rostova", landlord: "Urban Stays LLC", status: "PENDING" },
              ].map((row) => (
                <tr key={row.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 px-4 font-mono text-slate-400">{row.id}</td>
                  <td className="py-3 px-4 font-medium text-white">{row.tenant}</td>
                  <td className="py-3 px-4">{row.landlord}</td>
                  <td className="py-3 px-4">
                    <RequestStatusBadge status={row.status as any} />
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-white/10 text-slate-300 border border-white/10">
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};