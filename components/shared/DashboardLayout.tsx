// components/dashboard/DashboardLayout.tsx
"use client"

import React, { useState } from "react"
import {
  Building2,
  Users,
  KeyRound,
  LayoutDashboard,
  CreditCard,
  FileText,
  Settings,
  Bell,
  LogOut,
  Menu,
  X,
  Plus,
  ShieldAlert,
  MessageSquarePlus,
} from "lucide-react"
import { IUserProfile, Role } from "@/lib/types"

interface SidebarItem {
  label: string
  icon: React.ElementType
  href: string
  badge?: string
}

const SIDEBAR_NAV: Record<Role, SidebarItem[]> = {
  ADMIN: [
    { label: "Overview", icon: LayoutDashboard, href: "/admin" },
    { label: "Properties", icon: Building2, href: "/admin/properties" },
    { label: "Users & Roles", icon: Users, href: "/admin/users", badge: "New" },
    { label: "Rental Requests", icon: KeyRound, href: "/admin/requests" },
    { label: "Transactions", icon: CreditCard, href: "/admin/transactions" },
    { label: "Settings", icon: Settings, href: "/admin/settings" },
  ],
  LANDLORD: [
    { label: "Overview", icon: LayoutDashboard, href: "/landlord" },
    { label: "My Listings", icon: Building2, href: "/landlord/properties" },
    {
      label: "Tenant Applications",
      icon: KeyRound,
      href: "/landlord/requests",
      badge: "3",
    },
    { label: "Payouts", icon: CreditCard, href: "/landlord/payouts" },
    { label: "Settings", icon: Settings, href: "/landlord/settings" },
  ],
  TENANT: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/tenant" },
    { label: "My Applications", icon: FileText, href: "/rentals" },
    { label: "Active Lease", icon: KeyRound, href: "/tenant/lease" },
    { label: "Payments", icon: CreditCard, href: "/payment" },
    { label: "Reviews", icon: MessageSquarePlus, href: "/reviews" },
  ],
}

const ROLE_BADGE_STYLES: Record<Role, string> = {
  ADMIN: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  LANDLORD: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  TENANT: "bg-sky-500/15 text-sky-300 border-sky-500/30",
}

export const DashboardLayout = ({
  user,
  children,
  activeTab = "Overview",
}: {
  user: IUserProfile
  children: React.ReactNode
  activeTab?: string
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const navItems = SIDEBAR_NAV[user.role]

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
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
            {user.role} Menu
          </div>
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive =
              item.label.toLowerCase() === activeTab.toLowerCase()
            return (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "border border-white/10 bg-white/10 text-white shadow-sm"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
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
              </a>
            )
          })}
        </nav>

        {/* User Card */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/20 bg-slate-800 font-bold text-white">
                {user.name.charAt(0)}
              </div>
              <div className="truncate">
                <p className="truncate text-xs font-semibold text-white">
                  {user.name}
                </p>
                <span
                  className={`py-0.2 mt-0.5 inline-block rounded border px-1.5 text-[9px] font-medium ${
                    ROLE_BADGE_STYLES[user.role]
                  }`}
                >
                  {user.role}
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

            {user.role === "LANDLORD" && (
              <button className="flex items-center gap-2 rounded-xl bg-emerald-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-emerald-500/20 transition-all hover:bg-emerald-400">
                <Plus className="h-4 w-4" />
                <span>Add Property</span>
              </button>
            )}
            {user.role === "TENANT" && (
              <button className="flex items-center gap-2 rounded-xl bg-sky-500 px-3 py-1.5 text-xs font-semibold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400">
                <span>Explore Rentals</span>
              </button>
            )}
          </div>
        </header>

        {/* View Content */}
        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 p-4 lg:p-8">
          {children}
        </main>
      </div>
    </div>
  )
}
