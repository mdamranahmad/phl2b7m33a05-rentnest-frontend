import { cookies } from "next/headers"
import { jwtUtils } from "./jwt"
import { getNewAccessToken } from "./newAccessToken"

export const getValidAccessToken = async () => {
  const cookieStore = await cookies()

  let accessToken = cookieStore.get("accessToken")?.value
  let refreshToken = cookieStore.get("refreshToken")?.value

  if (!accessToken && !refreshToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const decodedAccessToken = accessToken
    ? jwtUtils.tokenVerification(
        accessToken,
        process.env.JWT_SECRET_KEY as string
      )
    : null

  if (decodedAccessToken?.success) {
    return {
      success: true,
      data: accessToken,
    }
  }

  const decodedRefreshToken = refreshToken
    ? jwtUtils.tokenVerification(
        refreshToken,
        process.env.JWT_REFRESH_SECRET_KEY as string
      )
    : null

  if (decodedRefreshToken?.success) {
    const result = await getNewAccessToken()

    if (result?.success && result.data) {
      const newAccessToken = result.data

      cookieStore.set("accessToken", newAccessToken, {
        httpOnly: true,
        maxAge: 60 * 60 * 24,
        sameSite: "lax",
      })
      return {
        success: true,
        data: newAccessToken,
      }
    }
  }

  return {
    success: false,
    message: "Session Expired. Please Log In Again.",
    data: null,
  }
}
