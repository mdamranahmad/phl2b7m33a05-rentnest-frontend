"use server"

import { revalidatePath, revalidateTag } from "next/cache"
import { cookies } from "next/headers"

export const SubmitRentalRequestAction = async (id: string, payload: any) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/rentals`, {
    method: "POST",
    headers: {
      Cookie: `accessToken=${accessToken}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
    // cache: "no-cache",
  })

  const result = await res.json()
  if (res.ok) {
    // 3. Invalidate cached data for the property list and detail routes
    revalidateTag("properties", "TENANT")
    revalidatePath("/properties")
    revalidatePath(`/properties/${id}`)
  }

  return result
}
