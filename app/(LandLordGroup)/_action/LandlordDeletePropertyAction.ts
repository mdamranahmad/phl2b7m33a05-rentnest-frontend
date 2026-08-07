"use server"

import { cookies } from "next/headers"
import { revalidatePath } from "next/cache"

export const landlordDeletePropertyAction = async (id: string) => {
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
      method: "DELETE",
      headers: {
        Cookie: `accessToken=${accessToken}`,
      },
    }
  )

  const result = await res.json()

  if (res.ok) {
    revalidatePath("/landlord/properties")
  }

  return result
}
