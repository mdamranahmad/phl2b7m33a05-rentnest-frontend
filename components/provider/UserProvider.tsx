// components/providers/UserProvider.tsx
"use client"

import { IUserProfile } from "@/lib/types"
import { createContext, useContext } from "react"

// Allow context to be IUserProfile or null
const UserContext = createContext<IUserProfile | null>(null)

export function UserProvider({
  user,
  children,
}: {
  user: IUserProfile | null // 👈 FIX 1: Allow null when logged out
  children: React.ReactNode
}) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export const useUser = () => {
  const context = useContext(UserContext)
  // 👈 FIX 2: Do NOT throw an error when context is null (logged out state).
  // Only throw if used outside the Provider component tree.
  return context
}