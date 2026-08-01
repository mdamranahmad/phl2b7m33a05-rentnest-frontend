"use client"

import { useState } from "react"
import Link from "next/link"
import {
  Menu,
  X,
  Home,
  LogOut,
  Settings,
  BarChart3,
  Bell,
  User,
} from "lucide-react"
import { Button } from "@/components/ui/button"

type UserRole = "tenant" | "landlord" | "admin" | null

interface NavbarProps {
  userRole?: UserRole
  userName?: string
  isAuthenticated?: boolean
  onLogout?: () => void
}

export function Navbar({
  userRole = null,
  userName,
  isAuthenticated = false,
  onLogout,
}: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen)

  const getNavLinks = () => {
    const commonLinks = [{ href: "/", label: "Home", icon: Home }]

    if (!isAuthenticated) {
      return commonLinks
    }

    if (userRole === "tenant") {
      return [
        ...commonLinks,
        { href: "/browse", label: "Browse Properties", icon: Home },
        { href: "/requests", label: "My Requests", icon: Bell },
        { href: "/profile", label: "Profile", icon: User },
      ]
    }

    if (userRole === "landlord") {
      return [
        ...commonLinks,
        { href: "/properties", label: "My Properties", icon: Home },
        { href: "/requests", label: "Rental Requests", icon: Bell },
        { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
        { href: "/profile", label: "Profile", icon: User },
      ]
    }

    if (userRole === "admin") {
      return [
        ...commonLinks,
        { href: "/moderation", label: "Moderation", icon: BarChart3 },
        { href: "/users", label: "Users", icon: User },
        { href: "/reports", label: "Reports", icon: Bell },
        { href: "/settings", label: "Settings", icon: Settings },
      ]
    }

    return commonLinks
  }

  const navLinks = getNavLinks()

  return (
    <nav className="sticky top-0 z-50 border-b border-white/20 border-t-white/30 bg-slate-950/20 dark:bg-black/30 backdrop-blur-xl shadow-lg transition-all">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 font-bold group">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-white/30 bg-primary/80 text-white shadow-inner backdrop-blur-md transition-transform group-hover:scale-105">
              <Home className="h-5 w-5 text-white drop-shadow-xs" />
            </div>
            <span className="hidden text-xl font-extrabold tracking-tight text-white drop-shadow-md sm:inline">
              RentNest
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1.5 md:flex">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium text-slate-100 drop-shadow-xs transition-all hover:bg-white/15 hover:text-white hover:shadow-xs"
                >
                  <Icon className="h-4 w-4 text-white" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <>
                <div className="hidden items-center gap-3 sm:flex">
                  <div className="flex flex-col text-right text-sm">
                    <span className="font-semibold text-white drop-shadow-xs">
                      {userName || "User"}
                    </span>
                    <span className="text-xs text-slate-200 capitalize font-medium drop-shadow-xs">
                      {userRole || "Guest"}
                    </span>
                  </div>
                  <div className="h-9 w-9 rounded-full border border-white/30 bg-white/20 p-0.5 shadow-inner backdrop-blur-md flex items-center justify-center text-white font-bold text-xs">
                    {(userName || "U").charAt(0).toUpperCase()}
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogout}
                  className="hidden gap-2 sm:flex border border-white/20 bg-white/10 text-white hover:bg-white/20 backdrop-blur-md"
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
                    className="text-white hover:bg-white/15 hover:text-white font-medium"
                  >
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button
                    size="sm"
                    className="font-semibold bg-white text-slate-950 hover:bg-slate-100 shadow-md border border-white"
                  >
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-lg p-2 text-white border border-white/20 bg-white/10 transition-colors hover:bg-white/20 md:hidden backdrop-blur-md"
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
            >
              {isMenuOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation Dropdown */}
        {isMenuOpen && (
          <div className="border-t border-white/25 border-t-white-40 bg-slate-950/30 dark:bg-white/10 backdrop-blur-2xl rounded-2xl p-3 md:hidden shadow-2xl space-y-1 mt-2">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-white transition-colors hover:bg-white/15"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <Icon className="h-4 w-4 text-white" />
                  <span>{link.label}</span>
                </Link>
              )
            })}

            {isAuthenticated ? (
              <>
                <hr className="my-2 border-white/15" />
                <div className="flex items-center gap-3 px-3 py-2">
                  <div className="h-8 w-8 rounded-full border border-white/30 bg-white/20 flex items-center justify-center text-white text-xs font-bold">
                    {(userName || "U").charAt(0).toUpperCase()}
                  </div>
                  <div className="flex flex-col">
                    <span className="text-sm font-semibold text-white">
                      {userName || "User"}
                    </span>
                    <span className="text-xs text-slate-300 capitalize">
                      {userRole || "Guest"}
                    </span>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => {
                    onLogout?.()
                    setIsMenuOpen(false)
                  }}
                  className="w-full justify-start gap-2 text-white hover:bg-white/15 mt-1"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </>
            ) : (
              <>
                <hr className="my-2 border-white/15" />
                <div className="flex flex-col gap-2 pt-1">
                  <Link href="/login" onClick={() => setIsMenuOpen(false)}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-center text-white hover:bg-white/15 border border-white/20"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup" onClick={() => setIsMenuOpen(false)}>
                    <Button size="sm" className="w-full justify-center bg-white text-slate-950 hover:bg-slate-100 font-semibold">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}