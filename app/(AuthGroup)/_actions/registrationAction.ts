"use server"
import { RegistrationState } from "@/lib/types"

export const registrationAction = async (
  previousState: RegistrationState,
  formData: FormData
) => {
  const name = formData.get("name")
  const email = formData.get("email")
  const password = formData.get("password")
  const age = Number(formData.get("age"))
  const role = formData.get("role")
  const contactNo = formData.get("contactNo") ? formData.get("contactNo") : null
  const profilePhoto = formData.get("profilePhoto")
    ? formData.get("profilePhoto")
    : null

  const payload = { name, email, password, age, role, contactNo, profilePhoto }

  const res = await fetch(`${process.env.BACKEND_URL}/api/auth/register`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
    },
    body: JSON.stringify(payload),
  })

  const result = await res.json()

  return result
}
