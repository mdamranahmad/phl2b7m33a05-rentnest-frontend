import React from "react"

const AuthLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    // <div className="min-h-svh w-full border-white/20 bg-slate-950 text-slate-50">
    //   <span className="font-semibold text-emerald-400">AuthLayout</span>
    <div className="min-h-screen w-full bg-slate-950 p-4 text-slate-50 md:p-8 selection:bg-emerald-500/30">
      <span>AuthLayout</span>
      {children}
    </div>
  )
}

export default AuthLayout
