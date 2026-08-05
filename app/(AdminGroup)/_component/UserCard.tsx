// import React from "react"
// import {
//   Building2,
//   Calendar,
//   Mail,
//   MapPin,
//   Phone,
//   ShieldAlert,
//   ShieldCheck,
//   User,
//   MoreVertical,
//   ExternalLink,
// } from "lucide-react"
// import Link from "next/link"

import { IUserData, Role, UserStatus } from "@/lib/types"
import {
  Building2,
  Calendar,
  ExternalLink,
  Mail,
  MapPin,
  MoreVertical,
  Phone,
  ShieldAlert,
  ShieldCheck,
  User,
} from "lucide-react"
import Link from "next/link"

// // Define user types based on your schema
// export type UserRole = "ADMIN" | "LANDLORD" | "TENANT"
// export type UserStatus = "ACTIVE" | "BLOCKED" | "PENDING"

// export interface IUserProperty {
//   title: string
//   description: string
//   location: string
// }

// export interface IUser {
//   id: string
//   name: string
//   email: string
//   age?: number | null
//   contactNo?: string | null
//   profilePhoto?: string | null
//   role: UserRole
//   status: UserStatus
//   createdAt: string
//   updatedAt: string
//   properties?: IUserProperty[]
// }

const ROLE_STYLES: Record<string, string> = {
  ADMIN: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  LANDLORD: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  TENANT: "bg-sky-500/15 text-sky-300 border-sky-500/30",
}

// // Access safely with a fallback:
// const style =
//   ROLE_STYLES[user.role] ?? "bg-slate-500/15 text-slate-300 border-slate-500/30"

const STATUS_STYLES: Record<
  UserStatus,
  { label: string; style: string; icon: React.ElementType }
> = {
  ACTIVE: {
    label: "Active",
    style: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30",
    icon: ShieldCheck,
  },
  BANNED: {
    label: "Blocked",
    style: "bg-rose-500/15 text-rose-400 border-rose-500/30",
    icon: ShieldAlert,
  },
}

export const UserCard = ({ user }: { user: IUserData }) => {
  const statusConfig = STATUS_STYLES[user.status] || STATUS_STYLES.ACTIVE
  const StatusIcon = statusConfig.icon
  const initial = user.name ? user.name.charAt(0).toUpperCase() : "U"
  const propertyCount = user.properties?.length || 0

  return (
    <div className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 bg-slate-900/60 p-5 shadow-xl backdrop-blur-xl transition-all duration-300 hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-2xl hover:shadow-emerald-500/5">
      {/* Card Header & Profile Info */}
      <div className="space-y-4">
        {/* Top Badges & Options */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            {/* Role Badge */}
            <span
              className={`rounded-full border px-2.5 py-0.5 text-[10px] font-semibold tracking-wider ${ROLE_STYLES[user.role]}`}
            >
              {user.role}
            </span>

            {/* Account Status Badge */}
            <span
              className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-semibold ${statusConfig.style}`}
            >
              <StatusIcon className="h-3 w-3" />
              {statusConfig.label}
            </span>
          </div>

          {/* Action Menu Trigger */}
          <button
            type="button"
            className="rounded-lg p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-white"
          >
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>

        {/* User Identity Header */}
        <div className="flex items-start gap-3.5">
          {/* Avatar or Initial Fallback */}
          <div className="relative isolate h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-white/20 bg-slate-800">
            {user.profilePhoto ? (
              <img
                src={user.profilePhoto}
                alt={user.name}
                className="h-full w-full transform-gpu object-cover transition-transform duration-500 group-hover:scale-105"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center bg-linear-to-br from-slate-800 to-slate-900 text-lg font-extrabold text-white">
                {initial}
              </div>
            )}
          </div>

          {/* Name & Primary Email */}
          <div className="min-w-0 flex-1">
            <h3 className="truncate text-base font-semibold text-white transition-colors group-hover:text-emerald-400">
              {user.name}
            </h3>
            <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-400">
              <Mail className="h-3.5 w-3.5 shrink-0 text-slate-500" />
              <span className="truncate">{user.email}</span>
            </p>
          </div>
        </div>

        {/* Contact & Meta Details Grid */}
        <div className="grid grid-cols-2 gap-2 rounded-xl border border-white/5 bg-white/5 p-3 text-xs text-slate-300">
          {/* Phone Number */}
          <div className="flex items-center gap-2">
            <Phone className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate">
              {user.contactNo ? user.contactNo : "No Contact"}
            </span>
          </div>

          {/* Age */}
          <div className="flex items-center gap-2">
            <User className="h-3.5 w-3.5 shrink-0 text-sky-400" />
            <span>{user.age ? `${user.age} yrs old` : "Age N/A"}</span>
          </div>

          {/* Member Since */}
          <div className="col-span-2 flex items-center gap-2 border-t border-white/5 pt-1 text-slate-400">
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

        {/* Landlord Specific Section: Owned Properties Summary */}
        {user.role === "LANDLORD" && (
          <div className="space-y-2 pt-1">
            <div className="flex items-center justify-between text-xs font-medium text-slate-400">
              <span className="flex items-center gap-1.5">
                <Building2 className="h-3.5 w-3.5 text-emerald-400" />
                <span>Properties Listed</span>
              </span>
              <span className="rounded-md border border-white/10 bg-white/5 px-2 py-0.5 text-[11px] text-white">
                {propertyCount}
              </span>
            </div>

            {/* Mini Property Item Preview */}
            {/* {user.properties && user.properties.length > 0 ? (
              <div className="rounded-xl border border-white/5 bg-slate-950/60 p-2.5 text-xs">
                <p className="line-clamp-1 font-medium text-slate-200">
                  {user.properties?[0].title}
                </p>
                <p className="mt-0.5 flex items-center gap-1 text-[11px] text-slate-400">
                  <MapPin className="h-3 w-3 shrink-0 text-emerald-400" />
                  <span className="truncate">
                    {user.properties[0].location}
                  </span>
                </p>
              </div>
            ) : (
              <p className="text-[11px] text-slate-500 italic">
                No active property listings
              </p>
            )} */}
          </div>
        )}
      </div>

      {/* Card Footer Actions */}
      <div className="mt-5 flex gap-2 border-t border-white/10 pt-4">
        <Link
          href={`/admin/users/${user.id}`}
          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/5 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-500 hover:text-slate-950"
        >
          <span>View Profile</span>
          <ExternalLink className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  )
}

export default UserCard
