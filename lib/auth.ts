// lib/auth.ts
import { getUserProfileAction } from "@/app/(AuthGroup)/_actions/getUserProfileAction"
import { cache } from "react"

export const getCachedUserProfile = cache(async () => {
  return await getUserProfileAction()
})
