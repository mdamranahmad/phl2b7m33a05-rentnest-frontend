// app/dashboard/page.tsx

import { getUserProfileAction } from "@/app/(AuthGroup)/_actions/getUserProfileAction"
import { DashboardLayout } from "@/components/shared/DashboardLayout"
import { redirect } from "next/navigation"
import { TenantView } from "../_component/TenantView"
import { TenantDashboardLayout } from "../_component/TenantDashboardLayout"

export default async function TenantDashboardPage() {
  const userProfile = await getUserProfileAction()

  if (!userProfile?.success || !userProfile?.data) {
    redirect("/auth/login")
  }

  return (
    <div className="relative">
      {/* Role Switcher Demo Bar */}
      {/* <div className="bg-slate-900 border-b border-white/10 py-2 px-4 flex items-center justify-center gap-3 text-xs text-slate-400">
        <span>Preview Mode Role:</span>
        {(["ADMIN", "LANDLORD", "TENANT"] as Role[]).map((r) => (
          <button
            key={r}
            onClick={() => setActiveRole(r)}
            className={`px-2.5 py-1 rounded-lg border font-medium transition-all ${
              activeRole === r
                ? "bg-white/10 text-white border-white/20"
                : "border-transparent text-slate-500 hover:text-slate-300"
            }`}
          >
            {r}
          </button>
        ))}
      </div> */}

      {/* Dashboard View Component */}
      <TenantDashboardLayout user={userProfile.data} activeTab="Overview">
        {userProfile.data.role === "TENANT" && <TenantView />}
      </TenantDashboardLayout>
    </div>
  )
}
