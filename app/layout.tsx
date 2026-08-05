import { Analytics } from "@vercel/analytics/next"
import type { Metadata, Viewport } from "next"
import "./globals.css"
import { Navbar } from "@/components/shared/navbar"
import { Toaster } from "@/components/ui/sonner"
import { getCachedUserProfile } from "@/lib/auth"
import { redirect } from "next/navigation"
import { UserProvider } from "@/components/provider/UserProvider"

export const metadata: Metadata = {
  title: "RentNest - Modern Rental Marketplace",
  description:
    "A modern rental property marketplace for landlords and tenants. Browse listings, manage properties, and complete secure payments.",
  generator: "v0.app",
  icons: {
    icon: [
      {
        url: "/icon-light-32x32.png",
        media: "(prefers-color-scheme: light)",
      },
      {
        url: "/icon-dark-32x32.png",
        media: "(prefers-color-scheme: dark)",
      },
      {
        url: "/icon.svg",
        type: "image/svg+xml",
      },
    ],
    apple: "/apple-icon.png",
  },
}

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "white" },
    { media: "(prefers-color-scheme: dark)", color: "black" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  userScalable: true,
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  const userProfile = await getCachedUserProfile()

  const user = userProfile?.success ? userProfile.data : null

  return (
    <html lang="en" className="bg-background">
      <body className="min-h-screen bg-slate-950/40 font-sans antialiased shadow-xl backdrop-blur-xl backdrop-saturate-150 transition-all">
        {user ? (
          <UserProvider user={userProfile.data}>
            <Navbar />
            <main>{children}</main>
            <Toaster position="top-right" richColors />
            {process.env.NODE_ENV === "production" && <Analytics />}
          </UserProvider>
        ) : (
          <main>{children}</main>
        )}
      </body>
    </html>
  )
}
