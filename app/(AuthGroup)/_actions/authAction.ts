"use server"

import { LoginState } from "@/lib/types"

export const loginAction = async (
  previousState: LoginState,
  formData: FormData
) => {
  console.log("previousState: ", previousState)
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

  console.log(result)

  return result
}
