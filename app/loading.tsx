import { Loader2, Home } from "lucide-react"

export default function GlobalLoading() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-slate-950 p-4 text-slate-50 selection:bg-emerald-500/30">
      {/* Background Subtle Gradient Glow */}
      <div className="pointer-events-none absolute h-72 w-72 rounded-full bg-emerald-500/10 blur-3xl" />

      {/* Center Container */}
      <div className="relative flex flex-col items-center gap-6 rounded-2xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl backdrop-blur-xl">
        {/* Brand Icon or Logo Wrapper */}
        <div className="relative flex h-16 w-16 items-center justify-center rounded-2xl border border-emerald-500/30 bg-slate-800/80 shadow-inner">
          <Home className="h-8 w-8 text-emerald-400" />

          {/* Pulsing ring effect */}
          <span className="absolute inset-0 -z-10 animate-ping rounded-2xl bg-emerald-500/20" />
        </div>

        {/* Spinner & Message */}
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 font-semibold text-white">
            <Loader2 className="h-5 w-5 animate-spin text-emerald-400" />
            <span>Loading experience...</span>
          </div>
          <p className="text-xs text-slate-400">
            Please wait while we gather your data.
          </p>
        </div>

        {/* Skeleton Progress Bar Accent */}
        <div className="h-1 w-32 overflow-hidden rounded-full bg-slate-800">
          <div className="h-full w-full animate-pulse bg-linear-to-r from-emerald-500 to-teal-400" />
        </div>
      </div>
    </div>
  )
}
