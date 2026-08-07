"use server"

import { cookies } from "next/headers"
import { PropertyData } from "../_component/LandlordAddPropertyCard"
import { revalidatePath } from "next/cache"

export const LandlordUpdatePropertyAction = async (
  propertyId: string,
  payload: PropertyData
) => {
  if (!propertyId) {
    return {
      success: false,
      message: "Property ID is missing!",
    }
  }

  const cookieStore = await cookies()
  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  // Ensure `id` is excluded from the body payload to prevent Prisma primary key conflict
  const { id: _, ...cleanPayload } = payload as unknown as Record<
    string,
    unknown
  >

  const res = await fetch(
    `${process.env.BACKEND_URL}/api/landlord/properties/${propertyId}`,
    {
      method: "PUT",
      headers: {
        Cookie: `accessToken=${accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(cleanPayload),
    }
  )

  const result = await res.json()

  if (res.ok) {
    revalidatePath("/landlord/properties")
  }

  return result
}
