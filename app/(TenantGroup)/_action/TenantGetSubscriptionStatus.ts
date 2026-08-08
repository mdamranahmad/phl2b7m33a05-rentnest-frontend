"use server"

import { cookies } from "next/headers"

export const TenantGetSubscriptionStatus = async () => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/payment/status`, {
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    cache: "no-store",
    // cache: "force-cache",
    // next: { revalidate: 60 * 60 * 24, tags: ["properties"] },
  })

  const result = await res.json()

  return result
}
