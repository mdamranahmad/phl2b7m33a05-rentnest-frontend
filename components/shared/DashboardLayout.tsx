// components/dashboard/DashboardLayout.tsx
"use client";

import React, { useState } from "react";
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
} from "lucide-react";
import { IUserProfile, Role } from "@/lib/types";

interface SidebarItem {
  label: string;
  icon: React.ElementType;
  href: string;
  badge?: string;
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
    { label: "Tenant Applications", icon: KeyRound, href: "/landlord/requests", badge: "3" },
    { label: "Payouts", icon: CreditCard, href: "/landlord/payouts" },
    { label: "Settings", icon: Settings, href: "/landlord/settings" },
  ],
  TENANT: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/tenant" },
    { label: "My Applications", icon: FileText, href: "/tenant/requests" },
    { label: "Active Lease", icon: KeyRound, href: "/tenant/lease" },
    { label: "Payments", icon: CreditCard, href: "/tenant/payments" },
    { label: "Settings", icon: Settings, href: "/tenant/settings" },
  ],
};

const ROLE_BADGE_STYLES: Record<Role, string> = {
  ADMIN: "bg-purple-500/15 text-purple-300 border-purple-500/30",
  LANDLORD: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  TENANT: "bg-sky-500/15 text-sky-300 border-sky-500/30",
};

export const DashboardLayout = ({
  user,
  children,
  activeTab = "Overview",
}: {
  user: IUserProfile;
  children: React.ReactNode;
  activeTab?: string;
}) => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navItems = SIDEBAR_NAV[user.role];

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex">
      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-slate-900/60 backdrop-blur-xl border-r border-white/10 flex flex-col transition-transform duration-300 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        }`}
      >
        {/* Brand */}
        <div className="h-16 px-6 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 rounded-lg bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center text-emerald-400 font-bold">
              R
            </div>
            <span className="font-semibold text-lg tracking-tight text-white">
              Rent<span className="text-emerald-400">Flow</span>
            </span>
          </div>
          <button
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-slate-400 hover:text-white"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-4 space-y-1 overflow-y-auto">
          <div className="px-3 py-2 text-[10px] font-semibold text-slate-500 uppercase tracking-wider">
            {user.role} Menu
          </div>
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = item.label.toLowerCase() === activeTab.toLowerCase();
            return (
              <a
                key={item.label}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-sm font-medium transition-all ${
                  isActive
                    ? "bg-white/10 text-white border border-white/10 shadow-sm"
                    : "text-slate-400 hover:bg-white/5 hover:text-slate-200"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? "text-emerald-400" : "text-slate-400"}`} />
                  <span>{item.label}</span>
                </div>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {item.badge}
                  </span>
                )}
              </a>
            );
          })}
        </nav>

        {/* User Card */}
        <div className="p-4 border-t border-white/10">
          <div className="p-3 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3 overflow-hidden">
              <div className="h-9 w-9 rounded-full bg-slate-800 border border-white/20 flex items-center justify-center font-bold text-white shrink-0">
                {user.name.charAt(0)}
              </div>
              <div className="truncate">
                <p className="text-xs font-semibold text-white truncate">{user.name}</p>
                <span
                  className={`inline-block mt-0.5 px-1.5 py-0.2 text-[9px] font-medium rounded border ${
                    ROLE_BADGE_STYLES[user.role]
                  }`}
                >
                  {user.role}
                </span>
              </div>
            </div>
            <button className="text-slate-400 hover:text-rose-400 transition-colors p-1.5 rounded-lg hover:bg-white/5">
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 border-b border-white/10 bg-slate-900/40 backdrop-blur-xl px-4 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-semibold text-white capitalize">
              {activeTab}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <button className="relative p-2 rounded-xl border border-white/10 bg-white/5 text-slate-300 hover:text-white transition-colors">
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-emerald-400 ring-2 ring-slate-950" />
            </button>

            {user.role === "LANDLORD" && (
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-semibold transition-all shadow-lg shadow-emerald-500/20">
                <Plus className="w-4 h-4" />
                <span>Add Property</span>
              </button>
            )}
            {user.role === "TENANT" && (
              <button className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-semibold transition-all shadow-lg shadow-sky-500/20">
                <span>Explore Rentals</span>
              </button>
            )}
          </div>
        </header>

        {/* View Content */}
        <main className="flex-1 p-4 lg:p-8 space-y-6 max-w-7xl mx-auto w-full">
          {children}
        </main>
      </div>
    </div>
  );
};