import { cookies } from "next/headers"

export const getNewAccessToken = async () => {
  const cookieStore = cookies()

  const refreshToken = (await cookieStore).get("refreshToken")?.value

  if (!refreshToken) {
    return {
      success: false,
      message: "Refresh Token Not Found!",
    }
  }

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/auth/refresh_login`,
    {
      method: "POST",
      headers: {
        cookie: `refreshToken: ${refreshToken}`,
      },

      cache: "no-cache",
    }
  )

  const result = await res.json()
  return result
}
