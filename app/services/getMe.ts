"use server"
/**
 * ERROR IF DECLARED NOT AS USE SERVER
 * You're importing a module that depends on "next/headers" into a React Client Component module. This API is only available in Server Components but one of its parents is marked with "use client", so this module is also a Client Component.
 */

import { getValidAccessToken } from "@/app/services/getValidAccessToken"
import { cookies } from "next/headers"

export const getMe = async () => {
  // const isLoggedIn = await getValidAccessToken()     // commented for test purpose

  const cookieStore = await cookies() // will be commented
  const accessToken = cookieStore.get("accessToken")?.value // will be commented

  if (!accessToken) {
    // will be commented
    return {
      success: false,
      message: "User not logged in",
    }
  }

  // if (!isLoggedIn.success && !isLoggedIn.data) {   // commented for test purpose
  //   return {
  //     success: false,
  //     message: isLoggedIn.message,
  //   }
  // }

  const res = await fetch(`${process.env.BACKEND_URL}/api/auth/me`, {
    headers: {
      Authorization: accessToken,
    },
    cache: "force-cache",
    next: { revalidate: 60 * 60 * 24, tags: ["my-profile"] },
  })

  const result = await res.json()

  console.log("result: ", result)

  return result
}
