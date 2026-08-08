"use server"

import { revalidatePath, revalidateTag } from "next/cache"
import { cookies } from "next/headers"

export type TReviewPayload = {
  propertyId: string
  rating: number
  comment: string
}

export const SubmitReviewAction = async (payload: TReviewPayload) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/reviews`, {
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
    revalidatePath("/properties")
    revalidatePath(`/properties/${payload.propertyId}`)
  }

  return result
}
