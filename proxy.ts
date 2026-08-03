import { NextRequest, NextResponse } from "next/server"
import { jwtUtils } from "./app/services/jwt"
import { JwtPayload } from "jsonwebtoken"
import { getNewAccessToken } from "./app/services/newAccessToken"

const PUBLIC_ROUTES = ["/", "/auth/login", "/auth/register"]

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
    let redirectUrl = "/dashboard"

    if (userRole === "ADMIN") {
      redirectUrl = "/admin/admin-dashboard"
    } else if (userRole === "LANDLORD") {
      redirectUrl = "/landlord/landlord-dashboard"
    }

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

  return response
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|icon.svg|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)",
  ],
}
