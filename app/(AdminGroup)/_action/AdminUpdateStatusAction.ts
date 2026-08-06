"use server"

import { UserStatus } from "@/lib/types"
import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"

export const adminUpdateUserStatusAction = async (
  id: string,
  status: UserStatus
) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const payload = { status: status }
  const res = await fetch(`${process.env.BACKEND_URL}/api/admin/users/${id}`, {
    method: "PATCH",
    headers: {
      Cookie: `accessToken=${accessToken}`,
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
    cache: "no-store",
  })

  const result = await res.json()

  if (res.ok) {
    revalidatePath("/admin/users")
  }

  return result
}
