"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  User,
  Edit,
  Star,
} from "lucide-react"

// Types matching your backend response
interface TenantRequest {
  id: string
  rentRequestStatus: "PENDING" | "APPROVED" | "REJECTED"
  propertyId: string
  tenantId: string
  landLordId: string
  createdAt: string
  updatedAt: string
}

interface UserProfile {
  id: string
  name: string
  email: string
  age: number | null
  contactNo: string | null
  profilePhoto: string | null
  role: string
  status: "ACTIVE" | "BLOCKED"
  createdAt: string
  updatedAt: string
  properties: any[]
  landLordRequests: any[]
  tenantRequests: TenantRequest[]
  reviews: any[]
}

export default function TenantProfilePage({
  user = sampleUserData,
}: {
  user?: UserProfile
}) {
  // Helper to extract initials for Avatar fallback
  const initials = user.name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()

  const formattedJoinDate = new Date(user.createdAt).toLocaleDateString(
    "en-US",
    { month: "long", year: "numeric" }
  )

  return (
    <div className="min-h-screen w-full bg-slate-950 p-4 text-slate-50 md:p-8 selection:bg-emerald-500/30">
      <div className="mx-auto max-w-5xl space-y-8">
        
        {/* TOP PROFILE HEADER CARD */}
        <section className="relative overflow-hidden rounded-2xl border border-white/20 bg-slate-900/40 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-emerald-500/10 to-transparent blur-xl" />

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-start">
              {/* Profile Image / Fallback */}
              <div className="relative">
                <Avatar className="h-24 w-24 border-2 border-emerald-500/40 shadow-xl sm:h-28 sm:w-28">
                  <AvatarImage src={user.profilePhoto || undefined} alt={user.name} />
                  <AvatarFallback className="bg-slate-800 text-2xl font-bold text-emerald-400">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span className="absolute bottom-1 right-1 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-500" title="Active" />
              </div>

              {/* Basic Info */}
              <div className="space-y-1.5 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {user.name}
                  </h1>
                  <Badge variant="outline" className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
                    <ShieldCheck className="mr-1 h-3.5 w-3.5" />
                    {user.role}
                  </Badge>
                </div>

                <p className="flex items-center justify-center gap-1.5 text-sm font-medium text-slate-400 sm:justify-start">
                  <Mail className="h-4 w-4 text-slate-500" />
                  {user.email}
                </p>

                <p className="flex items-center justify-center gap-1.5 text-xs text-slate-400 sm:justify-start">
                  <Calendar className="h-3.5 w-3.5 text-slate-500" />
                  Member since {formattedJoinDate}
                </p>
              </div>
            </div>

            {/* Actions */}
            <div className="flex w-full sm:w-auto">
              <Button className="w-full border border-white/20 bg-slate-800/80 font-semibold text-white shadow-lg backdrop-blur-md hover:bg-slate-700/80 sm:w-auto">
                <Edit className="mr-2 h-4 w-4 text-emerald-400" />
                Edit Profile
              </Button>
            </div>
          </div>
        </section>

        {/* MAIN BODY GRID */}
        <div className="grid gap-8 md:grid-cols-3">
          
          {/* LEFT SIDEBAR: Personal Information */}
          <Card className="border-white/10 bg-slate-900/30 text-slate-50 backdrop-blur-md">
            <CardHeader className="border-b border-white/10 pb-4">
              <CardTitle className="text-lg font-semibold text-white">
                Personal Details
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-6 text-sm">
              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2 text-slate-400">
                  <User className="h-4 w-4 text-slate-500" /> Age
                </span>
                <span className="font-medium text-slate-200">
                  {user.age ? `${user.age} yrs` : "Not specified"}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2 text-slate-400">
                  <Phone className="h-4 w-4 text-slate-500" /> Contact No
                </span>
                <span className="font-medium text-slate-200">
                  {user.contactNo ?? "Not provided"}
                </span>
              </div>

              <div className="flex items-center justify-between border-b border-white/5 pb-3">
                <span className="flex items-center gap-2 text-slate-400">
                  <ShieldCheck className="h-4 w-4 text-slate-500" /> Account Status
                </span>
                <Badge
                  className={
                    user.status === "ACTIVE"
                      ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                      : "bg-red-500/20 text-red-400 border-red-500/30"
                  }
                >
                  {user.status}
                </Badge>
              </div>
            </CardContent>
          </Card>

          {/* RIGHT MAIN CONTENT: Activity Tabs */}
          <div className="md:col-span-2">
            <Tabs defaultValue="requests" className="w-full">
              <TabsList className="grid w-full grid-cols-2 border border-white/10 bg-slate-900/50 text-slate-400 backdrop-blur-md">
                <TabsTrigger value="requests" className="data-[state=active]:bg-slate-800 data-[state=active]:text-emerald-400">
                  Rental Requests ({user.tenantRequests.length})
                </TabsTrigger>
                <TabsTrigger value="reviews" className="data-[state=active]:bg-slate-800 data-[state=active]:text-emerald-400">
                  Reviews ({user.reviews.length})
                </TabsTrigger>
              </TabsList>

              {/* RENTAL REQUESTS TAB */}
              <TabsContent value="requests" className="mt-4 space-y-4">
                {user.tenantRequests.length === 0 ? (
                  <Card className="border-white/10 bg-slate-900/20 text-center text-slate-400 backdrop-blur-md">
                    <CardContent className="py-8">
                      <Home className="mx-auto h-10 w-10 text-slate-600 mb-2" />
                      <p>No rental requests submitted yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  user.tenantRequests.map((req) => (
                    <Card key={req.id} className="border-white/15 bg-slate-900/40 backdrop-blur-md">
                      <CardContent className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5">
                        <div className="space-y-1">
                          <div className="flex items-center gap-2">
                            <Home className="h-4 w-4 text-emerald-400" />
                            <span className="font-semibold text-white">
                              Property ID: {req.propertyId.substring(0, 8)}...
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 flex items-center gap-1">
                            <Clock className="h-3 w-3" /> Submitted on{" "}
                            {new Date(req.createdAt).toLocaleDateString()}
                          </p>
                        </div>

                        <div className="flex items-center gap-3">
                          <Badge
                            className={
                              req.rentRequestStatus === "APPROVED"
                                ? "bg-emerald-500/20 text-emerald-400 border-emerald-500/30"
                                : req.rentRequestStatus === "PENDING"
                                ? "bg-amber-500/20 text-amber-400 border-amber-500/30"
                                : "bg-red-500/20 text-red-400 border-red-500/30"
                            }
                          >
                            <CheckCircle2 className="mr-1 h-3 w-3" />
                            {req.rentRequestStatus}
                          </Badge>
                          <Button size="sm" variant="outline" className="border-white/20 bg-slate-800 text-xs">
                            View Details
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))
                )}
              </TabsContent>

              {/* REVIEWS TAB */}
              <TabsContent value="reviews" className="mt-4">
                {user.reviews.length === 0 ? (
                  <Card className="border-white/10 bg-slate-900/20 text-center text-slate-400 backdrop-blur-md">
                    <CardContent className="py-8">
                      <Star className="mx-auto h-10 w-10 text-slate-600 mb-2" />
                      <p>No reviews posted yet.</p>
                    </CardContent>
                  </Card>
                ) : (
                  <div>{/* Map reviews here */}</div>
                )}
              </TabsContent>
            </Tabs>
          </div>

        </div>
      </div>
    </div>
  )
}

// Sample Fallback Data matching your JSON
const sampleUserData: UserProfile = {
  id: "fc0ede25-81bd-4921-8dd7-5efb0f67459a",
  name: "TestTenant02",
  email: "testtenant02@email.com",
  age: 40,
  contactNo: null,
  profilePhoto: null,
  role: "TENANT",
  status: "ACTIVE",
  createdAt: "2026-07-31T12:47:04.365Z",
  updatedAt: "2026-07-31T12:47:04.365Z",
  properties: [],
  landLordRequests: [],
  tenantRequests: [
    {
      id: "402e6c9b-fdd3-40ac-b74f-c08d52fb84bd",
      rentRequestStatus: "APPROVED",
      propertyId: "e663aeeb-edfa-453c-966b-c010f64b96c9",
      tenantId: "fc0ede25-81bd-4921-8dd7-5efb0f67459a",
      landLordId: "15d90408-0a82-4540-9a91-0ea0c632b47e",
      createdAt: "2026-07-31T13:14:11.502Z",
      updatedAt: "2026-07-31T14:09:13.773Z",
    },
  ],
  reviews: [],
}