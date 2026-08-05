"use server"

import { cookies } from "next/headers"

const adminGetAllPropertiesAction = async () => {
  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(`${process.env.BACKEND_URL}/api/admin/properties`, {
    headers: {
      Cookie: `accessToken=${accessToken}`,
    },
    cache: "force-cache",
    next: { revalidate: 60 * 60 * 24, tags: ["admin-properties"] },
  })

  const result = await res.json();

  return result
}

export default adminGetAllPropertiesAction
