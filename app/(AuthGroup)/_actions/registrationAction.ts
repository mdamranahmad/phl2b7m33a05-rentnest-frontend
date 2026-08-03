"use server"

import { jwtUtils } from "@/app/services/jwt"
import { RegistrationState } from "@/lib/types"
import { SignOptions } from "jsonwebtoken"
import { cookies } from "next/headers"
import { redirect } from "next/navigation"

export const registrationAction = async (
  previousState: RegistrationState,
  formData: FormData
) => {
  const name = formData.get("name")
  const email = formData.get("email")
  const password = formData.get("password")
  const age = formData.get("age")
  const role = formData.get("role")

  const payload = { name, email, password, age, role }

  const res = await fetch(`${process.env.BACKEND_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const result = await res.json()

  if (result.success) {
    const cookieStore = await cookies()

    const tokenPayload = {
      id: result.data.id,
      name: result.data.name,
      email: result.data.email,
      role: result.data.id,
    }

    const accessToken = jwtUtils.createToken(
      tokenPayload,
      process.env.JWT_SECRET_KEY as string,
      process.env.JWT_SECRET_KEY_EXPIRES_IN as SignOptions
    )

    cookieStore.set("accessToken", result.data.accessToken, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
      sameSite: "lax",
    })

    redirect("/") // redirect to homepage agter successful registration
  }

  return result
}
