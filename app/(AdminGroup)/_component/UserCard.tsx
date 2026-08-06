"use client"

// import { IUserData, Role, UserStatus } from "@/lib/types"
// import {
//   Building2,
//   Calendar,
//   ExternalLink,
//   Mail,
//   MapPin,
//   MoreVertical,
//   Phone,
//   ShieldAlert,
//   ShieldCheck,
//   User,
// } from "lucide-react"
// import Link from "next/link"

// const ROLE_STYLES: Record<string, string> = {
//   ADMIN: "bg-purple-500/15 text-purple-300 border-purple-500/30",
//   LANDLORD: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
//   TENANT: "bg-sky-500/15 text-sky-300 border-sky-500/30",
// }

// const STATUS_STYLES: Record<
//   UserStatus,
//   { label: string; style: string; icon: React.ElementType }
// > = {
//   ACTIVE: {
//     label: "Active",
//     style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
//     icon: ShieldCheck,
//   },
//   BANNED: {
//     label: "Blocked",
//     style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
//     icon: ShieldAlert,
//   },
// }

// export const UserCard = ({ user }: { user: IUserData }) => {
//   const statusConfig = STATUS_STYLES[user.status] || STATUS_STYLES.ACTIVE
//   const StatusIcon = statusConfig.icon
//   const initial = user.name ? user.name.charAt(0).toUpperCase() : "U"
//   const propertyCount = user.properties?.length || 0

//   return (
//     <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5">
//       {/* Card Header & Profile Info */}
//       <div className="space-y-4">
//         {/* Top Badges & Options */}
//         <div className="flex items-center justify-between">
//           <div className="flex items-center gap-2">
//             {/* Role Badge */}
//             <span
//               className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${ROLE_STYLES[user.role]}`}
//             >
//               {user.role}
//             </span>

//             {/* Account Status Badge */}
//             <span
//               className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusConfig.style}`}
//             >
//               <StatusIcon className="h-3 w-3" />
//               {statusConfig.label}
//             </span>
//           </div>

//           {/* Action Menu Trigger */}
//           <button
//             type="button"
//             className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
//           >
//             <MoreVertical className="h-4 w-4" />
//           </button>
//         </div>

//         {/* User Identity Header */}
//         <div className="flex items-start gap-3.5">
//           {/* Avatar or Initial Fallback */}
//           <div className="relative isolate h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-slate-800">
//             {user.profilePhoto ? (
//               <img
//                 src={user.profilePhoto}
//                 alt={user.name}
//                 className="h-full w-full transform-gpu object-cover transition-transform duration-500 group-hover:scale-105"
//               />
//             ) : (
//               <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-slate-800 to-slate-900 text-lg font-extrabold text-white">
//                 {initial}
//               </div>
//             )}
//           </div>

//           {/* Name & Primary Email */}
//           <div className="min-w-0 flex-1">
//             <h3 className="truncate text-base font-semibold text-white transition-colors group-hover:text-emerald-400">
//               {user.name}
//             </h3>
//             <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-400">
//               <Mail className="h-3.5 w-3.5 shrink-0 text-slate-500" />
//               <span className="truncate">{user.email}</span>
//             </p>
//           </div>
//         </div>

//         {/* Contact & Meta Details Grid */}
//         <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-white/5 p-3 text-xs text-slate-300">
//           {/* Phone Number */}
//           <div className="flex items-center gap-2">
//             <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
//             <span className="truncate">
//               {user.contactNo ? user.contactNo : "No Contact"}
//             </span>
//           </div>

//           {/* Age */}
//           <div className="flex items-center gap-2">
//             <User className="h-3.5 w-3.5 shrink-0 text-sky-400" />
//             <span>{user.age ? `${user.age} yrs old` : "Age N/A"}</span>
//           </div>

//           {/* Member Since */}
//           <div className="col-span-2 flex items-center gap-2 border-t border-white/5 pt-1 text-slate-400">
//             <Calendar className="h-3.5 w-3.5 shrink-0 text-purple-400" />
//             <span>
//               Joined{" "}
//               {new Date(user.createdAt).toLocaleDateString("en-US", {
//                 month: "short",
//                 day: "numeric",
//                 year: "numeric",
//               })}
//             </span>
//           </div>
//         </div>

//         {/* Landlord Specific Section: Owned Properties Summary */}
//         {user.role === "LANDLORD" && (
//           <div className="space-y-2 pt-1">
//             <div className="flex items-center justify-between text-xs font-medium text-slate-400">
//               <span className="flex items-center gap-1.5">
//                 <Building2 className="h-3.5 w-3.5 text-emerald-400" />
//                 <span>Properties Listed</span>
//               </span>
//               <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white">
//                 {propertyCount}
//               </span>
//             </div>

//             {/* Mini Property Item Preview */}
//             {user.properties && user.properties.length > 0 ? (
//               user.properties.map((p, i) => (
//                 <div
//                   className="rounded-xl border border-white/5 bg-slate-950/60 p-2.5 text-xs"
//                   key={i + p.title}
//                 >
//                   <p className="line-clamp-1 font-medium text-slate-200">
//                     {p.title}
//                   </p>
//                   <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
//                     <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
//                     <span className="truncate">{p.location}</span>
//                   </p>
//                 </div>
//               ))
//             ) : (
//               <p className="text-[11px] text-slate-500 italic">
//                 No active property listings
//               </p>
//             )}
//           </div>
//         )}
//       </div>

//       {/* Card Footer Actions */}
//       <div className="mt-5 flex gap-2 border-t border-white/10 pt-4">
//         <Link
//           href={`/admin/users/${user.id}`}
//           className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 hover:text-slate-950"
//         >
//           <span>Update Status</span>
//           <ExternalLink className="h-3.5 w-3.5" />
//         </Link>
//       </div>
//     </div>
//   )
// }

// export default UserCard

{
  /* User Card by Shadcn Component */
}

import React, { useState } from "react"
import { IUserData, UserStatus } from "@/lib/types"
import {
  Building2,
  Calendar,
  ExternalLink,
  Loader2,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
  User,
} from "lucide-react"

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { adminUpdateUserStatusAction } from "../_action/AdminUpdateStatusAction"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const ROLE_STYLES: Record<string, string> = {
  ADMIN: "bg-purple-500/20 text-purple-300 border-purple-500/30",
  LANDLORD: "bg-emerald-500/20 text-emerald-300 border-emerald-500/30",
  TENANT: "bg-sky-500/20 text-sky-300 border-sky-500/30",
}

const STATUS_STYLES: Record<
  UserStatus,
  { label: string; style: string; icon: React.ElementType }
> = {
  ACTIVE: {
    label: "Active",
    style: "bg-emerald-500/20 text-emerald-400 border-emerald-500/30",
    icon: ShieldCheck,
  },
  BANNED: {
    label: "Blocked",
    style: "bg-rose-500/20 text-rose-400 border-rose-500/30",
    icon: ShieldAlert,
  },
}

export const StatusUpdateDropdown = ({
  user,
  onStatusChange,
}: {
  user: { id: string; status: UserStatus }
  onStatusChange?: (newStatus: UserStatus) => void
}) => {
  const [loading, setLoading] = useState(false)

  const handleToggleStatus = async () => {
    const nextStatus = user.status === "ACTIVE" ? "BANNED" : "ACTIVE"
    setLoading(true)

    try {
      const updateStatus = await adminUpdateUserStatusAction(
        user.id,
        nextStatus
      )
      if (updateStatus.success && updateStatus.data) {
        toast.success(updateStatus.message)
      }
      if (onStatusChange) {
        onStatusChange(nextStatus)
      }
    } catch (error) {
      console.error("Failed to update status: ", error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        className="w-full focus:outline-none"
        render={
          <Button
            type="button"
            disabled={loading}
            className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500 hover:text-slate-950"
          >
            {loading ? (
              <>
                <Loader2 className="h-3.5 w-3.5 shrink-0 animate-spin" />
                <span>Updating...</span>
              </>
            ) : (
              <>
                <span>Update Status</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </>
            )}
          </Button>
        }
      ></DropdownMenuTrigger>

      <DropdownMenuContent
        side="top"
        align="center"
        sideOffset={8}
        className="rounded-50 z-50 min-w-45 border border-white/15 bg-slate-900/90 p-1.5 shadow-2xl backdrop-blur-2xl"
      >
        <DropdownMenuItem
          className="flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-emerald-500 hover:text-slate-950 focus:bg-emerald-500 focus:text-slate-950 focus:outline-none"
          onClick={handleToggleStatus}
        >
          <span>
            {user.status === "ACTIVE" ? "Mark as Banned" : "Mark as Active"}
          </span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

export const UserCard = ({ user }: { user: IUserData }) => {
  const statusConfig = STATUS_STYLES[user.status] || STATUS_STYLES.ACTIVE
  const StatusIcon = statusConfig.icon
  const initial = user.name ? user.name.charAt(0).toUpperCase() : "U"
  const propertyCount = user.properties?.length || 0
  const router = useRouter()

  return (
    <Card className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-slate-900/60 p-0 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/40 hover:bg-slate-900/80 hover:shadow-[0_16px_40px_0_rgba(16,185,129,0.12)]">
      {/* Specular Highlight Rim */}
      <div className="bg-lineaer-to-r pointer-events-none absolute inset-x-0 top-0 h-px from-transparent via-white/30 to-transparent" />

      <CardHeader className="space-y-4 p-6 pb-0">
        {/* Top Badges & Action Menu */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Role Badge */}
            <Badge
              variant="outline"
              className={`rounded-full px-2.5 py-3 text-[12px] font-semibold tracking-wider ${ROLE_STYLES[user.role]}`}
            >
              {user.role}
            </Badge>

            {/* Account Status Badge */}
            <Badge
              variant="outline"
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-3 text-[12px] font-semibold ${statusConfig.style}`}
            >
              <StatusIcon className="h-3 w-3" />
              {statusConfig.label}
            </Badge>
          </div>

          {/* Action Menu with Explicit Contrast Controls */}
          {/* <DropdownMenu>
            <DropdownMenuTrigger className="flex h-8 w-8 items-center justify-center rounded-xl border border-white/10 bg-slate-800/80 text-slate-300 transition-colors hover:border-white/20 hover:bg-slate-700 hover:text-white focus:outline-none">
              <MoreVertical className="h-4 w-4" />
              <span className="sr-only">Open menu</span>
            </DropdownMenuTrigger>
            <DropdownMenuContent
              align="end"
              className="z-50 min-w-[160px] rounded-xl border border-white/15 bg-slate-900 p-1.5 text-slate-100 shadow-2xl backdrop-blur-2xl"
            >
              <DropdownMenuItem className="cursor-pointer rounded-lg p-0 transition-colors focus:bg-emerald-500 focus:text-slate-950 focus:outline-none">
                <Link
                  href={`/admin/users/${user.id}`}
                  className="block w-full px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:text-slate-950"
                >
                  View Profile
                </Link>
              </DropdownMenuItem>
              <DropdownMenuItem className="cursor-pointer rounded-lg p-0 transition-colors focus:bg-emerald-500 focus:text-slate-950 focus:outline-none">
                <Link
                  href={`/admin/users/${user.id}`}
                  className="block w-full px-3 py-2 text-xs font-semibold text-slate-200 transition-colors hover:text-slate-950"
                >
                  Edit Permissions
                </Link>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu> */}
        </div>

        {/* User Identity Header */}
        <div className="flex items-start gap-3.5">
          <Avatar className="rounded-50 h-32 w-32 border border-white/20 bg-slate-800 shadow-[inset_0_1px_1px_0_rgba(255,255,255,0.2)]">
            <AvatarImage
              src={user.profilePhoto || undefined}
              alt={user.name}
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <AvatarFallback className="rounded-50 bg-linear-to-br from-slate-800 to-slate-950 text-lg font-extrabold text-white">
              {initial}
            </AvatarFallback>
          </Avatar>

          <div className="min-w-0 flex-1">
            <h3 className="truncate text-2xl font-semibold text-white transition-colors group-hover:text-emerald-400">
              {user.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-400">
              <Mail className="h-4 w-4 shrink-0 text-slate-500" />
              <span className="truncate">{user.email}</span>
            </p>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-6">
        {/* Contact & Meta Details Grid */}
        <div className="grid grid-cols-2 gap-2 rounded-2xl border border-white/10 bg-slate-950/40 p-3 text-base text-slate-300">
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">
              {user.contactNo ? user.contactNo : "No Contact"}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span>{user.age ? `${user.age} yrs old` : "Age N/A"}</span>
          </div>

          <div className="col-span-2 flex items-center gap-2 border-t border-white/10 pt-1.5 text-slate-400">
            <Calendar className="h-3.5 w-3.5 shrink-0 text-purple-400" />
            <span>
              Joined{" "}
              {new Date(user.createdAt).toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </span>
          </div>
        </div>

        {/* Landlord Properties Preview */}
        {user.role === "LANDLORD" && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-base font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Properties Listed</span>
              </span>
              <Badge
                variant="secondary"
                className="rounded-lg border border-white/10 bg-white/5 px-2 py-0.5 text-[16px] font-normal text-white"
              >
                {propertyCount}
              </Badge>
            </div>

            {user.properties && user.properties.length > 0 ? (
              user.properties.map((p, i) => (
                <div
                  className="rounded-2xl border border-white/10 bg-slate-950/60 p-2.5 text-[14]"
                  key={`${i}-${p.title}`}
                >
                  <p className="line-clamp-1 font-medium text-slate-200">
                    {p.title}
                  </p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                    <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
                    <span className="truncate">{p.location}</span>
                  </p>
                </div>
              ))
            ) : (
              <p className="text-[14px] text-slate-500 italic">
                No active property listings
              </p>
            )}
          </div>
        )}
      </CardContent>

      {/* Card Footer Actions */}
      <CardFooter className="border-t border-white/10 bg-slate-950/40 p-6 pt-4">
        {/* <DropdownMenu>
          <DropdownMenuTrigger className="w-full focus:outline-none">
            <Button
              type="button"
              disabled={loading}
              className="flex h-10 w-full items-center justify-center gap-2 rounded-2xl border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold text-white shadow-[inset_0_1px_0_0_rgba(255,255,255,0.2)] transition-all duration-300 hover:border-emerald-400/50 hover:bg-emerald-500 hover:text-slate-950"
            >
              <span>Update Status</span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </Button>
          </DropdownMenuTrigger>

          <DropdownMenuContent
            side="top"
            align="center"
            sideOffset={8}
            className="rounded-50 z-50 min-w-45 border border-white/15 bg-slate-900/90 p-1.5 shadow-2xl backdrop-blur-2xl"
          >
            <DropdownMenuItem className="flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:bg-emerald-500 hover:text-slate-950 focus:bg-emerald-500 focus:text-slate-950 focus:outline-none">
              <span>
                {user.status === "ACTIVE" ? "Mark as Banned" : "Mark as Active"}
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0" />
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu> */}
        <StatusUpdateDropdown
          user={user}
          onStatusChange={(newStatus) => {
            router.refresh()
          }}
        />
      </CardFooter>
    </Card>
  )
}

export default UserCard
