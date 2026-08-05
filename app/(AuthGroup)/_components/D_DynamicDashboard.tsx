// components/dashboard/DynamicDashboard.tsx
import { IUserProfile } from "@/lib/types"
import { DashboardHeader } from "./D_DashboardHeader"
import { PropertyList } from "./D_PropertyList"
import { RequestList } from "./D_RequestList"
import { Card, CardContent } from "@/components/ui/card"

export const DynamicDashboard = ({ profile }: { profile: IUserProfile }) => {
  const { role, properties, landLordRequests, tenantRequests } = profile

  return (
    <div className="mx-auto max-w-7xl space-y-6 p-4 md:p-6">
      {/* Universal Header */}
      <DashboardHeader user={profile} />

      {/* ADMIN ROLE */}
      {role === "ADMIN" && (
        <div className="space-y-6">
          {/* Admin Overview Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <Card className="border-white/10 bg-slate-900/40 p-4 text-white">
              <p className="text-xs text-slate-400">System Role</p>
              <p className="text-2xl font-bold text-purple-400">
                System Administrator
              </p>
            </Card>
            <Card className="border-white/10 bg-slate-900/40 p-4 text-white">
              <p className="text-xs text-slate-400">Admin Managed Properties</p>
              <p className="text-2xl font-bold">{properties.length}</p>
            </Card>
            <Card className="border-white/10 bg-slate-900/40 p-4 text-white">
              <p className="text-xs text-slate-400">Total Account Activity</p>
              <p className="text-2xl font-bold text-emerald-400">
                {landLordRequests.length + tenantRequests.length} Requests
              </p>
            </Card>
          </div>

          {/* Render property list or request lists if admin has created/managed any */}
          {properties.length > 0 && (
            <PropertyList properties={properties} title="Admin Properties" />
          )}
          {landLordRequests.length > 0 && (
            <RequestList
              requests={landLordRequests}
              title="Incoming Landlord Requests"
            />
          )}
          {tenantRequests.length > 0 && (
            <RequestList
              requests={tenantRequests}
              title="Outgoing Tenant Applications"
            />
          )}
        </div>
      )}

      {/* LANDLORD ROLE */}
      {role === "LANDLORD" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <PropertyList properties={properties} title="My Properties" />
          </div>
          <div className="space-y-6">
            <RequestList
              requests={landLordRequests}
              title="Incoming Requests"
            />
          </div>
        </div>
      )}

      {/* TENANT ROLE */}
      {role === "TENANT" && (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <RequestList
              requests={tenantRequests}
              title="My Rental Applications"
            />
          </div>
          <div className="space-y-6">
            <Card className="border-white/10 bg-slate-950/40 p-5 text-white backdrop-blur-xl">
              <h3 className="mb-3 text-lg font-semibold">Tenant Info</h3>
              <div className="space-y-2 text-sm text-slate-300">
                <p>
                  <span className="text-slate-500">Age:</span>{" "}
                  {profile.age ?? "Not provided"}
                </p>
                <p>
                  <span className="text-slate-500">Contact:</span>{" "}
                  {profile.contactNo ?? "Not provided"}
                </p>
                <p>
                  <span className="text-slate-500">Approved Rentals:</span>{" "}
                  <span className="font-semibold text-emerald-400">
                    {
                      tenantRequests.filter(
                        (r) => r.rentRequestStatus === "APPROVED"
                      ).length
                    }
                  </span>
                </p>
              </div>
            </Card>
          </div>
        </div>
      )}
    </div>
  )
}
