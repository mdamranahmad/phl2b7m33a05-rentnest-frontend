"use client"

import React, { useState, useEffect } from "react"
import {
  KeyRound,
  LayoutDashboard,
  CreditCard,
  FileText,
  LogOut,
  Menu,
  X,
  ShieldCheck,
  MessageSquarePlus,
  Sparkles,
  Calendar,
  Compass,
  BellRing,
  Loader2,
} from "lucide-react"
import Link from "next/link"
import { IUserProfile } from "@/lib/types"
import { TenantGetSubscriptionStatus } from "../_action/TenantGetSubscriptionStatus"

interface SidebarItem {
  label: string
  icon: React.ElementType
  href: string
  badge?: string
}

const SIDEBAR_NAV: SidebarItem[] = [
  { label: "Dashboard", icon: LayoutDashboard, href: "/dashboard" },
  { label: "My Applications", icon: FileText, href: "/rentals" },
  { label: "Active Lease", icon: KeyRound, href: "/tenant/lease" },
  { label: "Payments", icon: CreditCard, href: "/payment" },
  { label: "Reviews", icon: MessageSquarePlus, href: "/reviews" },
]

export interface SubscriptionData {
  status: "ACTIVE" | "INACTIVE" | "EXPIRED" | string
  isSubscribed: boolean
  currentPeriodEnd: string
}

export const TenantDashboardLayout = ({
  user,
  children,
  activeTab = "Overview",
}: {
  user: IUserProfile
  children: React.ReactNode
  activeTab?: string
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [subscription, setSubscription] = useState<SubscriptionData | null>(
    null
  )
  const [loadingSub, setLoadingSub] = useState<boolean>(true)

  // Fetch subscription info
  useEffect(() => {
    let isMounted = true
    const fetchSubscription = async () => {
      try {
        setLoadingSub(true)
        // Replace with your actual subscription API endpoint
        const response = await TenantGetSubscriptionStatus()
        if (response.success && response.data) {
          const data = response.data
          if (isMounted) setSubscription(data)
        } else {
          // Fallback demo state if endpoint isn't wired yet
          if (isMounted) {
            setSubscription({
              status: "NO Subscription",
              isSubscribed: false,
              currentPeriodEnd: "",
            })
          }
        }
      } catch (err) {
        console.error("Failed to fetch subscription status:", err)
      } finally {
        if (isMounted) setLoadingSub(false)
      }
    }

    fetchSubscription()
    return () => {
      isMounted = false
    }
  }, [])

  const formattedPeriodEnd = subscription?.currentPeriodEnd
    ? new Date(subscription.currentPeriodEnd).toLocaleDateString("en-US", {
        month: "short",
        day: "numeric",
        year: "numeric",
      })
    : null

  return (
    <div className="flex min-h-screen bg-slate-950 font-sans text-slate-100 antialiased">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-md lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-white/10 bg-slate-900/60 backdrop-blur-2xl transition-transform duration-300 lg:static ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="flex h-16 items-center justify-between border-b border-white/10 px-6">
          <Link href="/tenant" className="group flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-sky-500/40 bg-sky-500/20 font-extrabold text-sky-400 shadow-lg shadow-sky-500/10 transition-colors group-hover:bg-sky-500/30">
              R
            </div>
            <div className="flex flex-col">
              <span className="text-lg leading-none font-bold tracking-tight text-white">
                Rent<span className="text-sky-400">Flow</span>
              </span>
              <span className="text-[10px] font-medium tracking-wider text-slate-400 uppercase">
                Tenant Portal
              </span>
            </div>
          </Link>
          <button
            onClick={() => setSidebarOpen(false)}
            className="rounded-lg p-1 text-slate-400 hover:bg-white/5 hover:text-white lg:hidden"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 space-y-1.5 overflow-y-auto p-4">
          <div className="px-3 py-2 text-[10px] font-semibold tracking-wider text-slate-500 uppercase">
            Tenant Navigation
          </div>
          {SIDEBAR_NAV.map((item) => {
            const Icon = item.icon
            const isActive =
              item.label.toLowerCase() === activeTab.toLowerCase()
            return (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-all ${
                  isActive
                    ? "border border-sky-500/30 bg-sky-500/10 text-sky-300 shadow-sm"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`h-4 w-4 ${
                      isActive ? "text-sky-400" : "text-slate-400"
                    }`}
                  />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="rounded-full border border-sky-500/30 bg-sky-500/20 px-2 py-0.5 text-[10px] font-semibold text-sky-300">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}

          {/* Subscription Status Card inside Sidebar */}
          <div className="pt-4">
            <div className="relative overflow-hidden rounded-2xl border border-sky-500/20 bg-gradient-to-b from-sky-950/40 to-slate-900/60 p-4 backdrop-blur-xl">
              <div className="pointer-events-none absolute -top-6 -right-6 h-20 w-20 rounded-full bg-sky-500/10 blur-xl" />

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-sky-400" />
                  <span className="text-xs font-semibold tracking-wide text-white uppercase">
                    Subscription Status
                  </span>
                </div>
                {loadingSub ? (
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-slate-400" />
                ) : subscription?.isSubscribed ? (
                  <span className="inline-flex items-center rounded-full border border-emerald-500/30 bg-emerald-500/15 px-2 py-0.5 text-[10px] font-medium text-emerald-400">
                    {subscription.status}
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full border border-amber-500/30 bg-amber-500/15 px-2 py-0.5 text-[10px] font-medium text-amber-400">
                    INACTIVE
                  </span>
                )}
              </div>

              <div className="mt-3">
                {loadingSub ? (
                  <p className="text-xs text-slate-400">
                    Loading plan status...
                  </p>
                ) : subscription?.isSubscribed ? (
                  <div className="space-y-1.5">
                    <p className="text-xs text-slate-300">
                      Unlimited property applications & landlord priority
                      messaging active.
                    </p>
                    {formattedPeriodEnd && (
                      <div className="flex items-center gap-1.5 pt-1 text-[11px] font-medium text-sky-300/80">
                        <Calendar className="h-3 w-3 text-sky-400" />
                        <span>Renews {formattedPeriodEnd}</span>
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-2">
                    <p className="text-xs text-slate-400">
                      Unlock instant application approvals & zero platform fee
                      messaging.
                    </p>
                    <Link
                      href="/tenant/subscription"
                      className="inline-flex w-full items-center justify-center rounded-lg bg-sky-500 py-1.5 text-xs font-semibold text-slate-950 transition-colors hover:bg-sky-400"
                    >
                      Upgrade Membership
                    </Link>
                  </div>
                )}
              </div>
            </div>
          </div>
        </nav>

        {/* User Footer Card */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center justify-between rounded-2xl border border-white/10 bg-white/5 p-3">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-sky-500/30 bg-sky-500/10 font-bold text-sky-300">
                {user?.name ? user.name.charAt(0).toUpperCase() : "T"}
              </div>
              <div className="truncate">
                <div className="flex items-center gap-1">
                  <p className="truncate text-xs font-semibold text-white">
                    {user?.name || "Tenant"}
                  </p>
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-sky-400" />
                </div>
                <span className="py-0.2 mt-0.5 inline-block rounded border border-sky-500/30 bg-sky-500/10 px-1.5 text-[9px] font-medium text-sky-300">
                  TENANT
                </span>
              </div>
            </div>
            <button
              title="Log out"
              className="rounded-lg p-1.5 text-slate-400 transition-colors hover:bg-white/5 hover:text-rose-400"
            >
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
            <h1 className="text-lg font-bold tracking-tight text-white capitalize">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative rounded-xl border border-white/10 bg-white/5 p-2 text-slate-300 transition-colors hover:text-white">
              <BellRing className="h-4 w-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 animate-pulse rounded-full bg-sky-400 ring-2 ring-slate-950" />
            </button>

            <Link
              href="/properties"
              className="flex items-center gap-2 rounded-xl bg-sky-500 px-3.5 py-2 text-xs font-bold text-slate-950 shadow-lg shadow-sky-500/20 transition-all hover:bg-sky-400"
            >
              <Compass className="h-4 w-4" />
              <span>Explore Properties</span>
            </Link>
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
