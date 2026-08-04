"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { useActionState, useEffect } from "react"
import { toast } from "sonner"
import { registrationAction } from "../_actions/registrationAction"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Label } from "@/components/ui/label"
import { useRouter } from "next/navigation"

const RegistrationForm = () => {
  const [state, action, pending] = useActionState(registrationAction, false)
  const router = useRouter()

  useEffect(() => {
    if (!state) return

    if (state.success) {
      toast.success(state.message || "Registration Successful")
      router.push("/auth/login")
    }
    if (!state.success) {
      toast.error("Invalid Input! Registration Failed.")
    }
  }, [state])

  return (
    <form action={action} className="mx-auto max-w-md space-y-4">
      <Card className="space-y-5 rounded-2xl border border-white/25 border-t-white/40 bg-slate-950/20 p-6 shadow-2xl backdrop-blur-xl dark:bg-white/10">
        {/* Name Field */}
        <div className="space-y-1.5">
          <Input
            name="name"
            type="text"
            placeholder="Enter Your Name"
            required
            className="h-11 rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40"
          />
        </div>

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

        {/* Age Field */}
        <div className="space-y-1.5">
          <Input
            name="age"
            type="number"
            placeholder="Enter Your Age"
            required
            className="h-11 [appearance:textfield] rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          />
        </div>
        {/* Contact No Field */}
        <div className="space-y-1.5">
          <Input
            name="contactNo"
            type="tel"
            placeholder="Enter Your contact Number"
            className="h-11 rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40"
          />
        </div>
        {/* Profile Photo Field */}
        <div className="space-y-1.5">
          <Input
            name="profilePhoto"
            type="url"
            placeholder="Provide Profile Photo Link"
            className="h-11 rounded-xl border-white/25 bg-black/20 text-white shadow-inner transition-all placeholder:text-slate-300/80 focus-visible:border-white/40 focus-visible:ring-2 focus-visible:ring-white/40"
          />
        </div>

        {/* Role Field */}
        <RadioGroup
          name="role"
          defaultValue="TENANT"
          className="w-fit"
          required
        >
          <div className="flex items-center gap-3 text-slate-200 drop-shadow-md">
            <RadioGroupItem value="TENANT" id="r1" />
            <Label htmlFor="r1">Tenant</Label>
          </div>
          <div className="flex items-center gap-3 text-slate-200 drop-shadow-md">
            <RadioGroupItem value="LANDLORD" id="r2" />
            <Label htmlFor="r2">Landlord</Label>
          </div>
        </RadioGroup>

        {/* Submit Button */}
        <Button
          type="submit"
          className="h-11 w-full rounded-xl border border-white bg-white text-sm font-semibold text-slate-950 shadow-xl transition-all hover:bg-slate-100 active:scale-[0.99]"
        >
          {pending ? "Submitting..." : "Submit"}
        </Button>
      </Card>
    </form>
  )
}

export default RegistrationForm
