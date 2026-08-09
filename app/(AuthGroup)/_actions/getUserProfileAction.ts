"use server"
import { cookies } from "next/headers"

export const getUserProfileAction = async () => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User not logged in!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    // cache: "no-cache",
    // next: {
    //   revalidate: 0,
    //   tags: ["my-profile"],
    // },

    cache: "no-store",
    // Will have to have a look on this process
    // cache: "force-cache",
    // next: {
    //   revalidate: 60 * 60 * 24,
    //   tags: ["my-profile"],
    // },
  })

  if (!res.ok) {
    return { success: false, message: "Failed to fetch profile data" }
  }

  const result = await res.json()

  return result
}
