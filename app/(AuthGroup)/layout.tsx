import React from "react"

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <div className="min-h-svh w-full border-white/20 bg-slate-950 text-slate-50">
      <span className="font-semibold text-emerald-400">AuthLayout</span>
      {children}
    </div>
  )
}

export default AuthLayout
