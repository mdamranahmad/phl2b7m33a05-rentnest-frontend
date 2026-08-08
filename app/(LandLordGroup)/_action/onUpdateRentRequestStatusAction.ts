"use server"

import { cookies } from "next/headers"
import { revalidatePath, revalidateTag } from "next/cache"

export const onUpdateRentRequestStatusAction = async (
  requestId: string,
  payload: any
) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(
    `${process.env.BACKEND_URL}/api/landlord/requests/${requestId}`,
    {
      method: "PATCH",
      headers: {
        Cookie: `accessToken=${accessToken}`,
        "content-type": "application/json",
      },
      next: { tags: ["properties", "rent-requests"] },
      body: JSON.stringify(payload),
    }
  )

  const result = await res.json()

  if (res.ok) {
    revalidatePath(`/landlord/requests/${requestId}`)
    revalidatePath(`/landlord/requests`)
  }

  return result
}
