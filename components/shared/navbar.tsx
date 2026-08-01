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
    <nav className="sticky top-0 z-50 border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 font-bold">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Home className="h-5 w-5" />
            </div>
            <span className="hidden text-xl sm:inline">RentNest</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-1 md:flex">
            {navLinks.map((link) => {
              const Icon = link.icon
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-accent-foreground"
                >
                  <Icon className="h-4 w-4" />
                  <span>{link.label}</span>
                </Link>
              )
            })}
          </div>

          {/* Right Section */}
          <div className="flex items-center gap-2">
            {isAuthenticated && (
              <>
                <div className="hidden items-center gap-2 sm:flex">
                  <div className="flex flex-col text-right text-sm">
                    <span className="font-medium text-foreground">
                      {userName || "User"}
                    </span>
                    <span className="text-xs text-muted-foreground capitalize">
                      {userRole || "Guest"}
                    </span>
                  </div>
                  <div className="h-8 w-8 rounded-full bg-muted" />
                </div>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onLogout}
                  className="hidden gap-2 sm:flex"
                >
                  <LogOut className="h-4 w-4" />
                  <span>Logout</span>
                </Button>
              </>
            )}

            {!isAuthenticated && (
              <div className="hidden items-center gap-2 sm:flex">
                <Link href="/login">
                  <Button variant="ghost" size="sm">
                    Sign In
                  </Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm">Sign Up</Button>
                </Link>
              </div>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground transition-colors hover:bg-muted md:hidden"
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

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="border-t border-border bg-background pb-4 md:hidden">
            <div className="space-y-1 pt-2">
              {navLinks.map((link) => {
                const Icon = link.icon
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-foreground transition-colors hover:bg-muted hover:text-accent-foreground"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <Icon className="h-4 w-4" />
                    <span>{link.label}</span>
                  </Link>
                )
              })}

              {isAuthenticated && (
                <>
                  <hr className="my-2 border-border" />
                  <div className="flex items-center gap-3 px-3 py-2">
                    <div className="h-8 w-8 rounded-full bg-muted" />
                    <div className="flex flex-col">
                      <span className="text-sm font-medium text-foreground">
                        {userName || "User"}
                      </span>
                      <span className="text-xs text-muted-foreground capitalize">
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
                    className="w-full justify-start gap-2"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Logout</span>
                  </Button>
                </>
              )}

              {!isAuthenticated && (
                <>
                  <hr className="my-2 border-border" />
                  <Link href="/login">
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start"
                    >
                      Sign In
                    </Button>
                  </Link>
                  <Link href="/signup">
                    <Button size="sm" className="w-full justify-start">
                      Sign Up
                    </Button>
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
