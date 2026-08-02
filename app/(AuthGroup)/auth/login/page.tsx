import Image from "next/image"
import LoginForm from "../../_components/loginForm"
import {motion} from "framer-motion"
import HeroImage from '@/public/HeroImage.jpg'

const LoginPage = () => {
  return (
    <div className="flex min-h-screen items-center justify-center ">
        {/**Background Image Start */}
        <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* <Image
          src={HeroImage}
          alt="RentNest Landing Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85 dark:opacity-60 brightness-95"
        /> */}
          <Image
            src={HeroImage}
            alt="RentNest Landing Background"
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-95"
          />
        {/* Soft vignette overlay so the hero image shines through */}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/90" />
      </div>
        {/**Background Image End */}
        {/**Login Form Start */}
      <div className="border border-white/25 border-t-white/50 z-10 rounded-50 w-full max-w-md space-y-6 rounded-lg p-8 shadow-lg bg-slate-950/15 backdrop-blur-md  dark:bg-white/10">
        <div className="space-y-2 text-center">
          <h1 className="text-3xl font-bold text-slate-200 drop-shadow-md">Welcome Back</h1>
          <p className="text-slate-300">
            Enter your credentials to access your account
          </p>
        </div>
        <LoginForm />
      </div>
    </div>
  )
}

export default LoginPage
