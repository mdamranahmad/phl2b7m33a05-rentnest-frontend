"use client"

import { Button, buttonVariants } from "@/components/ui/button"
import Image from "next/image"
import HeroImage from "@/public/HeroImage.jpg"
import { motion } from "framer-motion"
import Link from "next/link"
export default function Home() {
  return (
    <div className="relative min-h-screen selection:bg-primary selection:text-primary-foreground">
      {/* 1. FIXED BACKGROUND LAYER */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        {/* <Image
          src={HeroImage}
          alt="RentNest Landing Background"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-85 dark:opacity-60 brightness-95"
        /> */}
        <motion.div
          initial={{ scale: 1.2, opacity: 20 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
          className="relative h-full w-full"
        >
          <Image
            src={HeroImage}
            alt="RentNest Landing Background"
            fill
            priority
            sizes="100vw"
            className="object-cover brightness-95"
          />
        </motion.div>
        {/* Soft vignette overlay so the hero image shines through */}
        <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/30 to-black/90" />
      </div>

      {/* 2. MAIN CONTENT LAYER */}
      <main className="relative z-10 mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {/* HERO SECTION */}
          <section className="space-y-6 pt-8 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/30 px-4 py-1.5 text-xs font-medium text-white shadow-sm backdrop-blur-md">
              <span className="flex h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              Modern Property Rental Platform
            </div>

            <h1 className="mx-auto max-w-4xl text-5xl leading-tight font-extrabold tracking-tight text-white drop-shadow-lg sm:text-6xl">
              Welcome to{" "}
              <span className="text-primary-foreground underline decoration-primary/50 underline-offset-8">
                RentNest
              </span>
            </h1>

            <p className="mx-auto max-w-2xl text-xl font-medium text-white drop-shadow-md">
              A modern rental property marketplace designed for seamless
              interaction between landlords and tenants.
            </p>
          </section>

          {/* CARD GRID (HIGHLY TRANSPARENT GLASS CARDS) */}
          <div className="grid gap-8 md:grid-cols-3">
            {/* TENANT CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 border-t-white/50 bg-slate-950/15 p-8 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-slate-950/25 dark:bg-white/10 dark:hover:bg-white/15">
              {/* Reflection Sheen */}
              <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-white/20 to-transparent blur-md" />

              <div className="mb-5 inline-flex items-center justify-center rounded-xl border border-white/30 bg-black/40 p-3 shadow-inner backdrop-blur-md">
                <svg
                  className="h-6 w-6 text-white drop-shadow-sm"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 4l4 2m0 0l4-2"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-md">
                For Tenants
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-slate-100 drop-shadow-md sm:text-base">
                Browse beautiful properties, submit rental requests, and manage
                your bookings securely.
              </p>
            </div>

            {/* LANDLORD CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 border-t-white/50 bg-slate-950/15 p-8 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-slate-950/25 dark:bg-white/10 dark:hover:bg-white/15">
              <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-white/20 to-transparent blur-md" />

              <div className="mb-5 inline-flex items-center justify-center rounded-xl border border-white/30 bg-black/40 p-3 shadow-inner backdrop-blur-md">
                <svg
                  className="h-6 w-6 text-white drop-shadow-sm"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-md">
                For Landlords
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-slate-100 drop-shadow-md sm:text-base">
                List your properties, manage availability, and approve rental
                requests from qualified tenants.
              </p>
            </div>

            {/* ADMIN CARD */}
            <div className="group relative overflow-hidden rounded-2xl border border-white/25 border-t-white/50 bg-slate-950/15 p-8 shadow-xl backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/40 hover:bg-slate-950/25 dark:bg-white/10 dark:hover:bg-white/15">
              <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-white/20 to-transparent blur-md" />

              <div className="mb-5 inline-flex items-center justify-center rounded-xl border border-white/30 bg-black/40 p-3 shadow-inner backdrop-blur-md">
                <svg
                  className="h-6 w-6 text-white drop-shadow-sm"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 10V3L4 14h7v7l9-11h-7z"
                  />
                </svg>
              </div>

              <h3 className="text-xl font-bold tracking-tight text-white drop-shadow-md">
                For Admins
              </h3>
              <p className="mt-2 text-sm leading-relaxed font-medium text-slate-100 drop-shadow-md sm:text-base">
                Moderate content, manage users, and keep the platform safe and
                trustworthy.
              </p>
            </div>
          </div>

          {/* CALL TO ACTION BANNER */}
          <section className="relative overflow-hidden rounded-3xl border border-white/25 border-t-white/50 bg-slate-950/20 p-10 text-center shadow-2xl backdrop-blur-md sm:p-14 dark:bg-black/30">
            <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-white/15 to-transparent blur-xl" />

            <h2 className="text-3xl font-bold tracking-tight text-white drop-shadow-md sm:text-4xl">
              Ready to get started?
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-lg font-medium text-slate-100 drop-shadow-md">
              Sign up today and join thousands of users on RentNest
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              {/* Primary Tenant Button */}
              <Link
                href="/auth/register"
                className={buttonVariants({
                  size: "lg",
                  className: "px-8 font-semibold shadow-xl",
                })}
              >
                Sign Up as Tenant
              </Link>

              {/* High Contrast Landlord Button (Solid White Card-Style) */}
              <Link
                href="/auth/register"
                className={buttonVariants({
                  size: "lg",
                  className:
                    "border border-white bg-white px-8 font-semibold text-slate-950 shadow-xl hover:bg-slate-100",
                })}
              >
                Become a Landlord
              </Link>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
