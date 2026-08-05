// components/providers/UserProvider.tsx
"use client"

import { IUserProfile } from "@/lib/types"
import { createContext, useContext } from "react"

const UserContext = createContext<IUserProfile | null>(null)

export function UserProvider({
  user,
  children,
}: {
  user: IUserProfile
  children: React.ReactNode
}) {
  return <UserContext.Provider value={user}>{children}</UserContext.Provider>
}

export const useUser = () => {
  const context = useContext(UserContext)
  if (!context) {
    throw new Error("useUser must be used within a UserProvider")
  }
  return context
}