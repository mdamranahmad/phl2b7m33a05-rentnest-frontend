"use server"

import { cookies } from "next/headers"

export const landlordGetAllPropertiesAction = async ({
  query,
}: {
  query?: { [key: string]: string | string[] | undefined }
}) => {
  const params = new URLSearchParams()

  if (query && query.searchTerm) {
    params.set("searchTerm", query.searchTerm as string)
  }

  const cookieStore = await cookies()

  const accessToken = cookieStore.get("accessToken")?.value || null

  if (!accessToken) {
    return {
      success: false,
      message: "User Not Logged In!",
    }
  }

  const res = await fetch(
    `${process.env.BACKEND_URL}/api/landlord/properties?${params.toString()}`,
    {
      headers: {
        Cookie: `accessToken=${accessToken}`,
      },
      cache: "no-store"
      // cache: "force-cache",
      // next: { revalidate: 60 * 60 * 24, tags: ["landlord-properties"] },
    }
  )

  const result = await res.json()

  return result
}
