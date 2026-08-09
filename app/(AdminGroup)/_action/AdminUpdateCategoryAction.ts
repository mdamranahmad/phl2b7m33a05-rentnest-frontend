"use server"

import { ICategory } from "@/lib/types"
import { revalidatePath } from "next/cache"
import { cookies } from "next/headers"

export const AdminUpdateCategoryAction = async (payload: ICategory) => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/categories/add`, {
    method: "PUT",
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    // cache: "force-cache",
    cache: "no-cache",
    // next: { revalidate: 60 * 60 * 24, tags: ["admin-users"] },
  })

  const result = await res.json()

  if (res.ok) {
    revalidatePath("/")
  }

  return result
}
