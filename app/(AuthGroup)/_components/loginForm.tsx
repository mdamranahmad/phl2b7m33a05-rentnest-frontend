"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"

const LoginForm = () => {
  return (
    <form className="mx-auto max-w-md space-y-4">
  <Card className="p-6 space-y-5 border border-white/25 border-t-white/40 bg-slate-950/20 dark:bg-white/10 backdrop-blur-xl shadow-2xl rounded-2xl">
    
    {/* Email Field */}
    <div className="space-y-1.5">
      <Input
        name="email"
        type="email"
        placeholder="Enter Your Email"
        required
        className="h-11 border-white/25 bg-black/20 text-white placeholder:text-slate-300/80 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:border-white/40 shadow-inner rounded-xl transition-all"
      />
    </div>

    {/* Password Field */}
    <div className="space-y-1.5">
      <Input
        name="password"
        type="password"
        placeholder="Enter Your Password"
        required
        className="h-11 border-white/25 bg-black/20 text-white placeholder:text-slate-300/80 focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:border-white/40 shadow-inner rounded-xl transition-all"
      />
    </div>

    {/* Submit Button */}
    <Button
      type="submit"
      className="w-full h-11 font-semibold text-sm bg-white text-slate-950 hover:bg-slate-100 shadow-xl border border-white rounded-xl transition-all active:scale-[0.99]"
    >
      Login
    </Button>
    
  </Card>
</form>
  )
}

export default LoginForm
