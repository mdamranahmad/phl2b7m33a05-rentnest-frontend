"use server"

import { cookies } from "next/headers"

export const TenantGetCategoriesAction = async () => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/categories`, {
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    // cache: "force-cache",
    cache: "no-cache",
    // next: { revalidate: 60 * 60 * 24, tags: ["admin-users"] },
  })

  const result = await res.json()

  return result
}
