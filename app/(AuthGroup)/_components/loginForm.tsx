"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { loginAction } from "../_actions/authAction"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const LoginForm = () => {
  const [state, action, pending] = useActionState(loginAction, false)

  useEffect(() => {
    if (!state) return
    if (state.success) {
      toast.success(state.message || "Login Successful")
    }
    if (!state.success) {
      toast.error("Invalid Credentials! Login Failed.")
    }
  }, [state])

  return (
    <form action={action} className="mx-auto max-w-md space-y-4">
      <Card className="space-y-5 rounded-2xl border border-white/25 border-t-white/40 bg-slate-950/20 p-6 shadow-2xl backdrop-blur-xl dark:bg-white/10">
        {/* Email Field */}
        <div className="space-y-1.5">
          <Input
            name="email"
            type="email"
            placeholder="Enter Your Email"
            required
            className="h-11 rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40"
          />
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <Input
            name="password"
            type="password"
            placeholder="Enter Your Password"
            required
            className="h-11 rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40"
          />
        </div>

        {/* Submit Button */}
        <Button
          type="submit"
          className="h-11 w-full rounded-xl border border-white bg-white text-sm font-semibold text-slate-950 shadow-xl transition-all hover:bg-slate-100 active:scale-[0.99]"
        >
          {pending ? "Submitting..." : "Login"}
        </Button>
      </Card>
    </form>
  )
}

export default LoginForm
