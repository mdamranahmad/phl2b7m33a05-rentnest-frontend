// components/dashboard/DashboardHeader.tsx
import { IUserProfile } from "@/lib/types"
import { Badge } from "@/components/ui/badge"

export const DashboardHeader = ({ user }: { user: IUserProfile }) => {
  const roleColors: Record<IUserProfile["role"], string> = {
    ADMIN: "bg-purple-500/20 text-purple-300 border-purple-500/30",
    LANDLORD: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
    TENANT: "bg-sky-500/20 text-sky-300 border-sky-500/30",
  }

  return (
    <div className="flex flex-col justify-between gap-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl md:flex-row md:items-center">
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-full border border-white/20 bg-slate-800 text-xl font-bold text-white">
          {user.profilePhoto ? (
            <img
              src={user.profilePhoto}
              alt={user.name}
              className="h-full w-full object-cover"
            />
          ) : (
            user.name.charAt(0).toUpperCase()
          )}
        </div>
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-bold text-white">{user.name}</h1>
            <Badge className={roleColors[user.role]}>{user.role}</Badge>
          </div>
          <p className="text-sm text-slate-400">{user.email}</p>
        </div>
      </div>
      <div className="space-y-1 text-xs text-slate-400">
        <p>
          <span className="text-slate-500">Contact:</span>{" "}
          {user.contactNo || "N/A"}
        </p>
        <p>
          <span className="text-slate-500">Status:</span>{" "}
          <span className="font-medium text-emerald-400">{user.status}</span>
        </p>
      </div>
    </div>
  )
}
