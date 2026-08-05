"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import {
  Menu,
  X,
  Home,
  LogOut,
  Settings,
  BarChart3,
  Bell,
  User,
  Search,
  Users,
  ShieldAlert,
  ClipboardList,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { logOut } from "@/app/services/logout"
import { IUser } from "@/lib/types"
import { toast } from "sonner"
import { useUser } from "../provider/UserProvider"

interface NavbarProps {
  user: IUser
}

export function Navbar() {
  const user = useUser()
  const pathname = usePathname()
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const router = useRouter()

  // Derive auth & role status directly from props
  const isAuthenticated = Boolean(user)
  const userData = user
  const userRole = userData?.role

  // Extract Initials for Avatar Fallback
  const initials = userData?.name
    ? userData.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .substring(0, 2)
        .toUpperCase()
    : "U"

  // Close mobile drawer on route navigation
  useEffect(() => {
    setIsMenuOpen(false)
  }, [pathname])

  const handleLogout = async () => {
    await logOut()
    toast.success("User Logged Out Successfully!")
    router.push("/auth/login")
  }

  const getNavLinks = () => {
    const commonLinks = [{ href: "/", label: "Home", icon: Home }]

    if (!isAuthenticated) return commonLinks

    const profileLink = [{ href: "/auth/me", label: "Profile", icon: User }]

    if (userRole === "TENANT") {
      return [
        ...commonLinks,
        ...profileLink,
        { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
        { href: "/browse", label: "Browse Properties", icon: Search },
        { href: "/requests", label: "My Requests", icon: ClipboardList },
      ]
    }

    if (userRole === "LANDLORD") {
      return [
        ...commonLinks,
        ...profileLink,
        {
          href: "/landlord/landlord-dashboard",
          label: "Dashboard",
          icon: BarChart3,
        },
        { href: "/properties", label: "My Properties", icon: Home },
        { href: "/requests", label: "Rental Requests", icon: Bell },
      ]
    }

    if (userRole === "ADMIN") {
      return [
        ...commonLinks,
        ...profileLink,
        { href: "/admin/admin-dashboard", label: "Dashboard", icon: BarChart3 },
        { href: "/moderation", label: "Moderation", icon: ShieldAlert },
        { href: "/users", label: "Users", icon: Users },
        { href: "/reports", label: "Reports", icon: Bell },
        { href: "/settings", label: "Settings", icon: Settings },
      ]
    }

    return commonLinks
  }

  const navLinks = getNavLinks()

  return (
    <nav className="sticky top-0 z-50 border-b border-white/15 bg-slate-950/40 shadow-xl backdrop-blur-xl backdrop-saturate-150 transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Brand Logo */}
          <Link href="/" className="group flex items-center gap-2.5 font-bold">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-emerald-500/80 text-white shadow-inner backdrop-blur-md transition-transform group-hover:scale-105">
              <Home className="h-5 w-5 text-white" />
            </div>
            <span className="hidden text-xl font-extrabold tracking-tight text-white sm:inline">
              Rent<span className="text-emerald-400">Nest</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href

              return (
                <Link
                  key={userRole + link.href}
                  href={link.href}
                  className={`inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition-all ${
                    isActive
                      ? "bg-white/20 font-semibold text-white shadow-xs"
                      : "text-slate-200 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isActive ? "text-emerald-400" : "text-white"}`}
                  />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* User / Auth State */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <Link
                  href="/auth/me"
                  className="hidden items-center gap-3 transition-opacity hover:opacity-90 sm:flex"
                >
                  <div className="flex flex-col text-right text-sm">
                    <span className="font-semibold text-white">
                      {userData?.name || "User"}
                    </span>
                    <span className="text-xs font-medium text-emerald-400 capitalize">
                      {userRole?.toLowerCase() || "Guest"}
                    </span>
                  </div>

                  {/* Shadcn Avatar with Profile Picture support */}
                  <Avatar className="h-9 w-9 border border-emerald-500/40 shadow-inner">
                    <AvatarImage
                      src={userData?.profilePhoto || undefined}
                      alt={userData?.name || "User"}
                    />
                    <AvatarFallback className="bg-slate-800 text-xs font-bold text-emerald-400">
                      {initials}
                    </AvatarFallback>
                  </Avatar>
                </Link>

                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleLogout}
                  className="hidden gap-2 border border-white/20 bg-white/10 text-white hover:bg-white/20 hover:text-red-300 sm:flex"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <div className="hidden items-center gap-2.5 sm:flex">
                <Link href="/auth/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="font-medium text-white hover:bg-white/15"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button
                    size="sm"
                    className="bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="inline-flex items-center justify-center rounded-lg border border-white/20 bg-white/10 p-2 text-white hover:bg-white/20 md:hidden"
              aria-label="Toggle Navigation Menu"
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {isMenuOpen && (
          <div className="mt-2 space-y-1 rounded-2xl border border-white/20 bg-slate-950/90 p-3 shadow-2xl backdrop-blur-2xl md:hidden">
            {navLinks.map((link) => {
              const Icon = link.icon
              const isActive = pathname === link.href

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-white/20 font-semibold text-white"
                      : "text-slate-200 hover:bg-white/15"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 ${isActive ? "text-emerald-400" : "text-white"}`}
                  />
                  <span>{link.label}</span>
                </Link>
              )
            })}

            <hr className="my-2 border-white/15" />

            {isAuthenticated ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={handleLogout}
                className="w-full justify-start gap-2 text-white hover:bg-white/15 hover:text-red-300"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </Button>
            ) : (
              <div className="flex flex-col gap-2 pt-1">
                <Link href="/auth/login">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full justify-center border border-white/20 text-white hover:bg-white/15"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button
                    size="sm"
                    className="w-full justify-center bg-emerald-500 font-semibold text-slate-950 hover:bg-emerald-400"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}
