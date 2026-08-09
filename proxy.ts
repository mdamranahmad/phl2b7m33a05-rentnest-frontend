import { NextRequest, NextResponse } from "next/server"
import { jwtUtils } from "./app/services/jwt"
import { JwtPayload } from "jsonwebtoken"
import { getNewAccessToken } from "./app/services/newAccessToken"

const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/register"]

// Define role-specific route prefixes and default dashboards
const ROLE_DASHBOARDS: Record<string, string> = {
  ADMIN: "/admin/admin-dashboard",
  LANDLORD: "/landlord/landlord-dashboard",
  TENANT: "/dashboard",
}

const ROLE_ROUTES: Record<string, string[]> = {
  ADMIN: ["/admin", "/categories"],
  LANDLORD: ["/landlord"],
  TENANT: ["/rentals", "/payment", "/reviews", "/properties"],
}

export const proxy = async (request: NextRequest) => {
  const pathName = request.nextUrl.pathname

  // 1. Skip Chrome devtools / system files
  if (pathName.startsWith("/.well-known")) {
    return NextResponse.next()
  }

  let response = NextResponse.next({
    request: {
      headers: request.headers,
    },
  })

  let accessToken = request.cookies.get("accessToken")?.value || null
  const refreshToken = request.cookies.get("refreshToken")?.value || null

  let decodedAccessToken = accessToken
    ? jwtUtils.tokenVerification(
        accessToken,
        process.env.JWT_SECRET_KEY as string
      )
    : null

  const decodedRefreshToken = refreshToken
    ? jwtUtils.tokenVerification(
        refreshToken,
        process.env.JWT_REFRESH_SECRET_KEY as string
      )
    : null

  // 2. Token Refresh Logic
  if (!decodedAccessToken?.success && decodedRefreshToken?.success) {
    const result = await getNewAccessToken()

    if (result.success) {
      const newAccessToken = result.data.accessToken
      accessToken = newAccessToken

      decodedAccessToken = jwtUtils.tokenVerification(
        newAccessToken,
        process.env.JWT_SECRET_KEY as string
      )

      // Set cookie on response object so headers reach the browser
      response.cookies.set("accessToken", newAccessToken, {
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        sameSite: "lax",
        path: "/",
      })
    }
  }

  const isTokenValid = Boolean(decodedAccessToken?.success)

  // Clear cookie if token is present but invalid/expired
  if (!isTokenValid && accessToken) {
    accessToken = null
    response.cookies.delete("accessToken")
  }

  const userRole =
    isTokenValid && decodedAccessToken?.data
      ? (decodedAccessToken.data as JwtPayload).role
      : null

  // 3. Redirect authenticated users away from public auth pages
  if (isTokenValid && PUBLIC_ROUTES.includes(pathName)) {
    let redirectUrl = ROLE_DASHBOARDS[userRole] || "/dashboard"

    const redirectResponse = NextResponse.redirect(
      new URL(redirectUrl, request.url)
    )
    if (accessToken) {
      redirectResponse.cookies.set("accessToken", accessToken, {
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        sameSite: "lax",
        path: "/",
      })
    }
    return redirectResponse
  }

  // 4. Redirect unauthenticated users attempting protected routes
  if (!isTokenValid && !PUBLIC_ROUTES.includes(pathName)) {
    const loginRedirect = NextResponse.redirect(
      new URL("/auth/login", request.url)
    )
    loginRedirect.cookies.delete("accessToken")
    return loginRedirect
  }

  // 5. Role-Based Access Control (RBAC) Protection
  if (isTokenValid && userRole) {
    // Check if current path belongs to any restricted role group
    const isProtectedArea = Object.values(ROLE_ROUTES)
      .flat()
      .some((prefix) => pathName.startsWith(prefix))

    if (isProtectedArea) {
      const allowedPrefixes = ROLE_ROUTES[userRole] || []
      const hasAccess = allowedPrefixes.some((prefix) =>
        pathName.startsWith(prefix)
      )

      // If user role does not have permission for this path, redirect to their proper dashboard
      if (!hasAccess) {
        const fallbackDashboard = ROLE_DASHBOARDS[userRole] || "/auth/login"
        const roleRedirect = NextResponse.redirect(
          new URL(fallbackDashboard, request.url)
        )
        if (accessToken) {
          roleRedirect.cookies.set("accessToken", accessToken, {
            httpOnly: true,
            maxAge: 60 * 60 * 24,
            sameSite: "lax",
            path: "/",
          })
        }
        return roleRedirect
      }
    }
  }

  return response
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
