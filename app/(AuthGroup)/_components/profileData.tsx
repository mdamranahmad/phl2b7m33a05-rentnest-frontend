"use client"

import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  CheckCircle2,
  Clock,
  Home,
  Mail,
  Phone,
  ShieldCheck,
  User,
  Edit,
  Star,
  FileText,
  MessageSquare,
} from "lucide-react"
import { IUserData } from "@/lib/types"
import Link from "next/link"

export const ProfileData = ({ user }: { user: IUserData }) => {
  const [activeTab, setActiveTab] = useState("requests")

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n) => n[0])
        .join("")
        .toUpperCase()
    : "U"

  const formattedJoinDate = user?.createdAt
    ? new Date(user.createdAt).toLocaleDateString("en-US", {
        month: "long",
        year: "numeric",
      })
    : "N/A"

  return (
    <div className="min-h-screen w-full bg-slate-950 p-4 text-slate-50 selection:bg-emerald-500/30 md:p-8">
      <div className="mx-auto max-w-6xl space-y-6">
        {/* HEADER SECTION */}
        <section className="relative overflow-hidden rounded-2xl border border-white/10 bg-slate-900/50 p-6 shadow-xl backdrop-blur-xl sm:p-8">
          <div className="pointer-events-none absolute -inset-x-20 -top-20 h-40 bg-linear-to-b from-emerald-500/10 to-transparent blur-2xl" />

          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center">
              <div className="relative">
                <Avatar className="h-20 w-20 border-2 border-emerald-500/40 shadow-2xl sm:h-24 sm:w-24">
                  <AvatarImage
                    src={user?.profilePhoto || undefined}
                    alt={user?.name}
                  />
                  <AvatarFallback className="bg-slate-800 text-2xl font-bold text-emerald-400">
                    {initials}
                  </AvatarFallback>
                </Avatar>
                <span
                  className="absolute right-0 bottom-0 h-4 w-4 rounded-full border-2 border-slate-950 bg-emerald-500"
                  title="Active"
                />
              </div>

              <div className="space-y-1.5 text-center sm:text-left">
                <div className="flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                  <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    {user?.name}
                  </h1>
                  <Badge
                    variant="outline"
                    className="border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
                  >
                    <ShieldCheck className="mr-1 h-3.5 w-3.5" />
                    {user?.role}
                  </Badge>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-4 text-xs font-medium text-slate-400 sm:justify-start">
                  <p className="flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5 text-slate-500" />
                    {user?.email}
                  </p>
                  <p className="flex items-center gap-1.5">
                    <Calendar className="h-3.5 w-3.5 text-slate-500" />
                    Member since {formattedJoinDate}
                  </p>
                </div>
              </div>
            </div>

            <Button className="w-full border border-white/10 bg-slate-800/80 font-medium text-white shadow-md backdrop-blur-md hover:bg-slate-700/80 sm:w-auto">
              <Edit className="mr-2 h-4 w-4 text-emerald-400" />
              Edit Profile
            </Button>
          </div>
        </section>

        {/* DASHBOARD BODY GRID */}
        <Tabs
          defaultValue="requests"
          value={activeTab}
          onValueChange={setActiveTab}
          className="grid gap-6 md:grid-cols-4"
        >
          {/* LEFT COLUMN: Profile Info & Navigation */}
          <div className="space-y-6 md:col-span-1">
            {/* TAB NAVIGATION PANEL */}
            <Card className="border-white/10 bg-slate-900/40 backdrop-blur-xl">
              <CardHeader className="pt-4 pb-3">
                <CardTitle className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Navigation
                </CardTitle>
              </CardHeader>
              <CardContent className="p-2 pt-0">
                <TabsList className="flex h-auto w-full flex-col gap-1 bg-transparent p-0">
                  <TabsTrigger
                    value="requests"
                    className="w-full justify-start gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition-all data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400"
                  >
                    <FileText className="h-4 w-4" />
                    <span>Rental Requests</span>
                    <Badge
                      variant="secondary"
                      className="ml-auto bg-slate-800 text-slate-300"
                    >
                      {user?.tenantRequests?.length ?? 0}
                    </Badge>
                  </TabsTrigger>

                  <TabsTrigger
                    value="reviews"
                    className="w-full justify-start gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-slate-400 transition-all data-[state=active]:bg-emerald-500/10 data-[state=active]:text-emerald-400"
                  >
                    <MessageSquare className="h-4 w-4" />
                    <span>Reviews</span>
                    <Badge
                      variant="secondary"
                      className="ml-auto bg-slate-800 text-slate-300"
                    >
                      {user?.reviews?.length ?? 0}
                    </Badge>
                  </TabsTrigger>
                </TabsList>
              </CardContent>
            </Card>

            {/* PERSONAL DETAILS CARD */}
            <Card className="border-white/10 bg-slate-900/40 text-slate-50 backdrop-blur-xl">
              <CardHeader className="border-b border-white/10 pt-4 pb-3">
                <CardTitle className="text-xs font-semibold tracking-wider text-slate-400 uppercase">
                  Personal Info
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4 pt-4 text-sm">
                <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                  <span className="flex items-center gap-2 text-slate-400">
                    <User className="h-4 w-4 text-slate-500" /> Age
                  </span>
                  <span className="font-medium text-slate-200">
                    {user?.age ? `${user.age} yrs` : "Not specified"}
                  </span>
                </div>

                <div className="flex items-center justify-between border-b border-white/5 pb-2.5">
                  <span className="flex items-center gap-2 text-slate-400">
                    <Phone className="h-4 w-4 text-slate-500" /> Phone
                  </span>
                  <span className="font-medium text-slate-200">
                    {user?.contactNo ?? "Not provided"}
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-2 text-slate-400">
                    <ShieldCheck className="h-4 w-4 text-slate-500" /> Status
                  </span>
                  <Badge
                    className={
                      user?.status === "ACTIVE"
                        ? "border-emerald-500/30 bg-emerald-500/20 text-emerald-400"
                        : "border-red-500/30 bg-red-500/20 text-red-400"
                    }
                  >
                    {user?.status}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* RIGHT COLUMN: Tab Content */}
          <div className="md:col-span-3">
            {/* RENTAL REQUESTS TAB */}
            <TabsContent value="requests" className="mt-0 space-y-4">
              {!user?.tenantRequests || user.tenantRequests.length === 0 ? (
                <Card className="border-white/10 bg-slate-900/30 text-center text-slate-400 backdrop-blur-md">
                  <CardContent className="py-12">
                    <Home className="mx-auto mb-3 h-10 w-10 text-slate-600" />
                    <p className="text-base font-medium text-slate-300">
                      No rental requests found
                    </p>
                    <p className="text-xs text-slate-500">
                      You haven't submitted any property requests yet.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                user.tenantRequests.map((req: any) => (
                  <Card
                    key={req.id}
                    className="border-white/10 bg-slate-900/40 backdrop-blur-md transition-colors hover:border-white/20"
                  >
                    <CardContent className="flex flex-col items-start justify-between gap-4 p-5 sm:flex-row sm:items-center">
                      <div className="space-y-1.5">
                        <div className="flex items-center gap-2">
                          <Home className="h-4 w-4 text-emerald-400" />
                          <span className="font-semibold text-white">
                            Property ID: {req.propertyId.substring(0, 8)}...
                          </span>
                        </div>
                        <p className="flex items-center gap-1.5 text-xs text-slate-400">
                          <Clock className="h-3.5 w-3.5 text-slate-500" />{" "}
                          Submitted on{" "}
                          {new Date(req.createdAt).toLocaleDateString()}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <Badge
                          className={
                            req.rentRequestStatus === "APPROVED"
                              ? "border-emerald-500/30 bg-emerald-500/20 text-emerald-400"
                              : req.rentRequestStatus === "PENDING"
                                ? "border-amber-500/30 bg-amber-500/20 text-amber-400"
                                : "border-red-500/30 bg-red-500/20 text-red-400"
                          }
                        >
                          <CheckCircle2 className="mr-1 h-3 w-3" />
                          {req.rentRequestStatus}
                        </Badge>
                        <Link
                          href={`/rentals/${req.id}`}
                          className={buttonVariants({
                            size: "sm",
                            variant: "outline",
                            className:
                              "border-white/10 bg-slate-800/80 text-xs text-slate-200 hover:bg-slate-700",
                          })}
                        >
                          View Details
                        </Link>
                      </div>
                    </CardContent>
                  </Card>
                ))
              )}
            </TabsContent>

            {/* REVIEWS TAB */}
            <TabsContent value="reviews" className="mt-0">
              {!user?.reviews || user.reviews.length === 0 ? (
                <Card className="border-white/10 bg-slate-900/30 text-center text-slate-400 backdrop-blur-md">
                  <CardContent className="py-12">
                    <Star className="mx-auto mb-3 h-10 w-10 text-slate-600" />
                    <p className="text-base font-medium text-slate-300">
                      No reviews submitted
                    </p>
                    <p className="text-xs text-slate-500">
                      You haven't posted any landlord or property reviews yet.
                    </p>
                  </CardContent>
                </Card>
              ) : (
                <div>{/* Map reviews here */}</div>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}

export default ProfileData
