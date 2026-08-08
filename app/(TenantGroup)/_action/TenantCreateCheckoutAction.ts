"use server"

import { revalidatePath, revalidateTag } from "next/cache"
import { cookies } from "next/headers"

export const TenantCreateCheckoutAction = async (payload: any) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/payment/checkout`, {
    method: "POST",
    headers: {
      Cookie: `accessToken=${accessToken}`,
      "content-type": "application/json",
    },
    next: { tags: ["properties"] },
    body: JSON.stringify(payload),
    cache: "no-store",
    // cache: "no-cache",
  })

  const result = await res.json()
  if (res.ok) {
    // 3. Invalidate cached data for the property list and detail routes
    revalidatePath("/properties")
  }

  return result
}
