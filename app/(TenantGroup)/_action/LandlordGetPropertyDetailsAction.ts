"use server"

import { cookies } from "next/headers"

export const landlordGetPropertyDetailsAction = async (id: string) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(
    `${process.env.BACKEND_URL}/api/landlord/properties/${id}`,
    {
      headers: {
        Cookie: `accessToken=${accessToken}`,
      },
      cache: "force-cache",
      next: { revalidate: 60 * 60 * 24 },
    }
  )

  const result = await res.json()

  return result
}
