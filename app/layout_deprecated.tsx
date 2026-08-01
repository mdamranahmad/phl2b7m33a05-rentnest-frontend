import { Geist, Geist_Mono, Inter } from "next/font/google"

import "./globals.css"
import { ThemeProvider } from "@/components/theme-provider"
import { cn } from "@/lib/utils"
// import { Navbar } from "@/components/shared/navBar"

const inter = Inter({ subsets: ["latin"], variable: "--font-sans" })

const fontMono = Geist_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(
        "antialiased",
        fontMono.variable,
        "font-sans",
        inter.variable
      )}
    >
      <body>
        {/* <Navbar
          userRole='admin'
          userName="testusrName"
          isAuthenticated={false}
          // onLogout={() => console.log("user logout")}
        /> */}
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  )
}
