"use server"

import { cookies } from "next/headers"
import { PropertyData } from "../_component/LandlordAddPropertyCard"
import { revalidatePath } from "next/cache"

export const landlordAddPropertyAction = async (payload: PropertyData) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(
    `${process.env.BACKEND_URL}/api/landlord/properties`,
    {
      method: "POST",
      headers: {
        Cookie: `accessToken=${accessToken}`,
        "content-type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "force-cache",
      next: { revalidate: 60 * 60 * 24, tags: ["landlord-properties"] },
    }
  )

  const result = await res.json()

  if (res.ok) {
    revalidatePath("/landlord/properties")
  }

  return result
}
