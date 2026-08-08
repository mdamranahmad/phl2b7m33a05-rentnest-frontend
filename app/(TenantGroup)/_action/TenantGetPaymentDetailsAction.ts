"use server"

import { cookies } from "next/headers"

export const TenantGetPaymentDetailsAction = async (id: string) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/payment/${id}`, {
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    // cache: "force-cache",
    // next: { revalidate: 60 * 60 * 24 },
    cache: "no-cache",
  })

  const result = await res.json()

  return result
}
