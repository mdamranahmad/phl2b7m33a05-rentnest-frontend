'use client'

import { Button } from '@/components/ui/button'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">

      <main className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-12">
          <section className="text-center">
            <h1 className="text-5xl font-bold tracking-tight text-foreground">Welcome to RentNest</h1>
            <p className="mt-4 text-xl text-muted-foreground">
              A modern rental property marketplace for landlords and tenants
            </p>
          </section>

          <div className="grid gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-block rounded-lg bg-primary/10 p-3">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-3m0 0l7-4 7 4M5 9v10a1 1 0 001 1h12a1 1 0 001-1V9m-9 4l4 2m0 0l4-2" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground">For Tenants</h3>
              <p className="mt-2 text-muted-foreground">
                Browse beautiful properties, submit rental requests, and manage your bookings securely.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-block rounded-lg bg-primary/10 p-3">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground">For Landlords</h3>
              <p className="mt-2 text-muted-foreground">
                List your properties, manage availability, and approve rental requests from qualified tenants.
              </p>
            </div>

            <div className="rounded-lg border border-border bg-card p-8">
              <div className="mb-4 inline-block rounded-lg bg-primary/10 p-3">
                <svg
                  className="h-6 w-6 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-foreground">For Admins</h3>
              <p className="mt-2 text-muted-foreground">
                Moderate content, manage users, and keep the platform safe and trustworthy.
              </p>
            </div>
          </div>

          <section className="rounded-lg border border-border bg-gradient-to-br from-primary/5 to-transparent p-12 text-center">
            <h2 className="text-3xl font-bold text-foreground">Ready to get started?</h2>
            <p className="mt-4 text-muted-foreground">
              Sign up today and join thousands of users on RentNest
            </p>
            <div className="mt-6 flex gap-4 justify-center">
              <Button size="lg">Sign Up as Tenant</Button>
              <Button variant="outline" size="lg">Become a Landlord</Button>
            </div>
          </section>
        </div>
      </main>
    </div>
  )
}
