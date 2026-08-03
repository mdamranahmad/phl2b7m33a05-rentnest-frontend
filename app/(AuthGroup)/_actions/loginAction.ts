"use server"

import { LoginState } from "@/lib/types"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const loginAction = async (
  previousState: LoginState,
  formData: FormData
) => {
  const email = formData.get("email")
  const password = formData.get("password")

  const payload = { email, password }

  const res = await fetch(`${process.env.BACKEND_URL}/api/auth/login`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const result = await res.json()

  if (result.success) {
    const cookieStore = await cookies()

    cookieStore.set("accessToken", result.data.accessToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    })

    cookieStore.set("refreshToken", result.data.refreshToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 24 * 7,
      sameSite: "lax",
    })

    redirect("/") // redirect to homepage agter successful login
  }

  return result
}
