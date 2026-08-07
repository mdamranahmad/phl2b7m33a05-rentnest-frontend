"use client"

import React, { useState } from "react"
import {
  Building2,
  KeyRound,
  LayoutDashboard,
  Bell,
  LogOut,
  Menu,
  X,
  Plus,
} from "lucide-react"
import { Role } from "@/lib/types"
import { useUser } from "@/components/provider/UserProvider"
import Link from "next/link"
import { usePathname } from "next/navigation"

// [CHANGED 1/4]: Import Dialog components & your AddPropertyCard
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog"
import LandlordAddPropertyCard from "./_component/LandlordAddPropertyCard"

interface SidebarItem {
  label: string
  icon: React.ElementType
  href: string
  badge?: string
}

const SIDEBAR_NAV: SidebarItem[] = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/landlord/landlord-dashboard",
  },
  { label: "Properties", icon: Building2, href: "/landlord/properties" },
  { label: "Rental Requests", icon: KeyRound, href: "/landlord/requests" },
]

const ROLE_BADGE_STYLES: Record<Role, string> = {
  ADMIN: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  LANDLORD: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  TENANT: "bg-sky-500/15 text-sky-300 border-sky-500/30",
}

export const DashboardLayout = ({
  children,
}: {
  children: React.ReactNode
  activeTab?: string
}) => {
  const user = useUser()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [activeTab, setActiveTab] = useState("Overview")

  // [CHANGED 2/4]: Add state to control modal visibility
  const [isAddPropertyOpen, setIsAddPropertyOpen] = useState(false)

  const pathName = usePathname()
  const navItems = SIDEBAR_NAV

  const userRole = user?.role
  const userName = user?.name || "Guest"
  const userInitial = userName.charAt(0).toUpperCase()
  const badgeStyle =
    userRole && ROLE_BADGE_STYLES[userRole]
      ? ROLE_BADGE_STYLES[userRole]
      : "bg-slate-500/15 text-slate-300 border-slate-500/30"

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-slate-950 text-slate-100">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-sm lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-white/10 bg-slate-900/60 backdrop-blur-xl transition-transform duration-300 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-emerald-500/40 bg-emerald-500/20 font-bold text-emerald-400">
              R
            </div>
            <span className="text-lg font-semibold tracking-tight text-white">
              Rent<span className="text-emerald-400">Flow</span>
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="text-slate-400 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1 overflow-y-auto p-4">
          <div className="px-3 py-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            {userRole ? `${userRole} Menu` : "Menu"}
          </div>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = pathName === item.href
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "border border-white/10 bg-white/10 text-white shadow-sm"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
                onClick={() => setActiveTab(item.label)}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${isActive ? "text-emerald-400" : "text-slate-400"}`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="rounded-full border border-emerald-500/30 bg-emerald-500/20 px-2 py-0.5 text-[10px] font-semibold text-emerald-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}
        </nav>

        {/* User Card */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-slate-800 font-bold text-white">
                {userInitial}
              </div>
              <div className="truncate">
                <p className="truncate text-xs font-semibold text-white">
                  {userName}
                </p>
                <span
                  className={`mt-0.5 inline-block rounded border px-1.5 py-0.5 text-[9px] font-medium ${badgeStyle}`}
                >
                  {userRole || "GUEST"}
                </span>
              </div>
            </div>
            <button className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-rose-400">
              <LogOut className="h-4 w-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Header */}
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/10 bg-slate-900/40 px-4 backdrop-blur-xl lg:px-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 hover:text-white lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-lg font-semibold text-white capitalize">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:text-white">
              <Bell className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </button>

            {userRole === "LANDLORD" && (
              /* [CHANGED 3/4]: Added onClick event handler to trigger open state */
              <button
                onClick={() => setIsAddPropertyOpen(true)}
                className="flex cursor-pointer items-center gap-2 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400"
              >
                <Plus className="h-4 w-4" />
                <span>Add Property</span>
              </button>
            )}
            {userRole === "TENANT" && (
              <button className="flex items-center gap-2 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400">
                <span>Explore Rentals</span>
              </button>
            )}
          </div>
        </header>

        {/* View Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 overflow-y-auto p-4 [-ms-overflow-style:none] lg:p-8 [&::-webkit-scrollbar]:hidden">
          {children}
        </main>
      </div>

      {/* [CHANGED 4/4]: Render Modal Overlay on top of whatever current page is active */}
      <Dialog open={isAddPropertyOpen} onOpenChange={setIsAddPropertyOpen}>
        <DialogContent className="max-h-[90vh] w-full max-w-6xl! scrollbar-none overflow-y-auto border border-white/20 border-t-white/40 bg-slate-950/40 p-6 text-slate-100 shadow-[0_25px_60px_rgba(0,0,0,0.7)] backdrop-blur-2xl backdrop-saturate-150 [-ms-overflow-style:none] sm:rounded-3xl sm:p-8 [&::-webkit-scrollbar]:hidden [&>button]:rounded-xl [&>button]:border [&>button]:border-white/20 [&>button]:bg-white/10 [&>button]:text-white [&>button]:opacity-80 [&>button]:backdrop-blur-md [&>button]:transition-all [&>button]:hover:bg-white/20 [&>button]:hover:text-white [&>button]:hover:opacity-100 [&>button]:focus:ring-2 [&>button]:focus:ring-white/40">
          {/* Inner Specular Refraction Highlight */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-white/10 via-transparent to-transparent sm:rounded-3xl" />

          <DialogHeader className="relative z-10 border-b border-white/15 pb-4">
            <DialogTitle className="flex items-center gap-3 text-2xl font-bold text-white drop-shadow-md">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md">
                <Building2 className="h-6 w-6" />
              </span>
              Add New Property
            </DialogTitle>
            <DialogDescription className="text-sm text-slate-300">
              Fill in the details below to create a new property listing on
              RentFlow.
            </DialogDescription>
          </DialogHeader>

          {/* Form Component Wrapper */}
          <div className="relative z-10 pt-4">
            <LandlordAddPropertyCard
              onSuccess={() => setIsAddPropertyOpen(false)}
              onCancel={() => setIsAddPropertyOpen(false)}
            />
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}

export default DashboardLayout
