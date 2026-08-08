"use client"

import { useState } from "react"
import {
  MapPin,
  Wifi,
  Zap,
  Droplets,
  VolumeX,
  CheckCircle2,
  Calendar,
  Sparkles,
  Home,
  ShieldAlert,
  ArrowLeft,
  Share2,
  Heart,
  UserCheck,
  Building,
  Star,
  MessageSquarePlus,
} from "lucide-react"
import Link from "next/link"

// shadcn/ui components
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip"
import { AvailabilityStatus } from "@/lib/types"
import { toast } from "sonner"
import { SubmitRentalRequestAction } from "../_action/SubmitRentalRequestAction"
// import { submitPropertyReviewAction } from "../_action/submitPropertyReviewAction"
import { useRouter } from "next/navigation"
import { SubmitReviewAction } from "../_action/SubmitReviewAction"

export interface Property {
  id: string
  title: string
  description: string
  location: string
  price: number
  amenities: string[]
  thumbnail: string | null
  images: string[]
  isAvailable: AvailabilityStatus
  createdAt: string
  updatedAt: string
  categoryId: string
  landLordId: string
}

const getAmenityIcon = (amenity: string) => {
  const normalized = amenity.toLowerCase()
  if (normalized.includes("wifi"))
    return <Wifi className="h-4 w-4 text-sky-400" />
  if (normalized.includes("electric"))
    return <Zap className="h-4 w-4 text-amber-400" />
  if (normalized.includes("water"))
    return <Droplets className="h-4 w-4 text-blue-400" />
  if (normalized.includes("sound") || normalized.includes("proof"))
    return <VolumeX className="h-4 w-4 text-purple-400" />
  return <CheckCircle2 className="h-4 w-4 text-emerald-400" />
}

export default function PropertyDetailsCard({
  property,
}: {
  property: Property
}) {
  const [isSaved, setIsSaved] = useState(false)
  const [loading, setLoading] = useState(false)

  // Review Dialog State
  const [isReviewOpen, setIsReviewOpen] = useState(false)
  const [rating, setRating] = useState<number>(5)
  const [hoverRating, setHoverRating] = useState<number>(0)
  const [comment, setComment] = useState("")
  const [isSubmittingReview, setIsSubmittingReview] = useState(false)

  const router = useRouter()

  const galleryImages =
    property.images && property.images.length > 0
      ? property.images
      : property.thumbnail
        ? [property.thumbnail]
        : []

  const isAvailable = property.isAvailable === "Available"
  const formattedDate = new Date(property.updatedAt).toLocaleDateString(
    "en-US",
    {
      month: "short",
      day: "numeric",
      year: "numeric",
    }
  )

  const handleSubmitRentalRequest = async () => {
    if (!property?.id) return
    try {
      setLoading(true)
      const payload = { propertyId: property.id }
      const result = await SubmitRentalRequestAction(property.id, payload)

      if (result.success) {
        router.refresh()
        toast.success(result.message)
      }
    } catch (error) {
      console.error("Failed to submit rental request for property:", error)
    } finally {
      setLoading(false)
    }
  }

  const handleReviewSubmit = async (e: React.SubmitEvent) => {
    e.preventDefault()
    if (!comment.trim()) {
      toast.error("Please enter a review comment")
      return
    }

    try {
      setIsSubmittingReview(true)

      const payload = {
        propertyId: property.id,
        rating,
        comment,
      }

      const result = await SubmitReviewAction(payload)

      if (result.success) {
        toast.success(result.message)
        setIsReviewOpen(false)
        setComment("")
        setRating(5)
        router.refresh()
      } else {
        toast.error("Failed to submit review")
      }
    } catch (error) {
      console.error("Error submitting review:", error)
      toast.error("An error occurred while submitting your review")
    } finally {
      setIsSubmittingReview(false)
    }
  }

  return (
    <TooltipProvider>
      <div className="min-h-screen bg-slate-950 p-4 text-slate-100 lg:p-8">
        <div className="mx-auto max-w-6xl space-y-8">
          {/* Top Bar Navigation */}
          <div className="flex items-center justify-between">
            <Link
              href="/properties"
              className="inline-flex items-center rounded-md border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-200 hover:bg-white/10"
            >
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Properties
            </Link>

            <div className="flex items-center gap-2">
              <Tooltip>
                <TooltipTrigger
                  onClick={() => setIsSaved(!isSaved)}
                  className={`inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 text-xs font-medium transition-colors ${
                    isSaved
                      ? "border-rose-500/30 bg-rose-500/20 text-rose-400 hover:bg-rose-500/30"
                      : "bg-white/5 text-slate-300 hover:bg-white/10 hover:text-white"
                  }`}
                >
                  <Heart
                    className={`h-4 w-4 ${isSaved ? "fill-rose-400" : ""}`}
                  />
                </TooltipTrigger>
                <TooltipContent>
                  <p>{isSaved ? "Saved to favorites" : "Save property"}</p>
                </TooltipContent>
              </Tooltip>

              <Tooltip>
                <TooltipTrigger className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-white/10 bg-white/5 text-xs font-medium text-slate-300 transition-colors hover:bg-white/10 hover:text-white">
                  <Share2 className="h-4 w-4" />
                </TooltipTrigger>
                <TooltipContent>
                  <p>Share Property</p>
                </TooltipContent>
              </Tooltip>
            </div>
          </div>

          {/* Hero Gallery Section */}
          <Card className="relative overflow-hidden border-white/10 bg-slate-900/50 backdrop-blur-xl">
            {galleryImages.length > 0 ? (
              <div className="grid h-95 grid-cols-1 gap-2 md:grid-cols-3">
                <div className="relative h-full md:col-span-2">
                  <img
                    src={galleryImages[0]}
                    alt={property.title}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="hidden grid-rows-2 gap-2 md:grid">
                  {galleryImages.slice(1, 3).map((img, idx) => (
                    <img
                      key={idx}
                      src={img}
                      alt={`${property.title} preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  ))}
                </div>
              </div>
            ) : (
              <div className="flex h-80 flex-col items-center justify-center gap-3 bg-gradient-to-b from-slate-900 to-slate-950 p-6 text-center">
                <Avatar className="h-16 w-16 border border-white/10 bg-white/5">
                  <AvatarFallback className="bg-transparent text-slate-500">
                    <Home className="h-8 w-8" />
                  </AvatarFallback>
                </Avatar>
                <div>
                  <p className="text-sm font-medium text-slate-300">
                    No Images Uploaded
                  </p>
                  <p className="text-xs text-slate-500">
                    The landlord hasn't added photo assets yet.
                  </p>
                </div>
              </div>
            )}

            {/* Availability Badge */}
            <div className="absolute top-4 left-4">
              <Badge
                variant="outline"
                className={`flex items-center gap-1.5 px-3 py-1 backdrop-blur-md ${
                  isAvailable
                    ? "border-emerald-500/30 bg-emerald-500/20 text-emerald-300"
                    : "border-rose-500/30 bg-rose-500/20 text-rose-300"
                }`}
              >
                <span
                  className={`h-1.5 w-1.5 rounded-full ${
                    isAvailable ? "animate-pulse bg-emerald-400" : "bg-rose-400"
                  }`}
                />
                {isAvailable ? "Available Now" : "Currently Unavailable"}
              </Badge>
            </div>
          </Card>

          {/* Grid Layout Details */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            {/* Left Main Information */}
            <div className="space-y-6 lg:col-span-2">
              <div>
                <Badge
                  variant="secondary"
                  className="mb-2 gap-1 border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                >
                  <Building className="h-3 w-3" />
                  ID: {property.id.slice(0, 8)}
                </Badge>
                <h1 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                  {property.title}
                </h1>
                <div className="mt-2.5 flex items-center gap-2 text-sm text-slate-400">
                  <MapPin className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{property.location}</span>
                </div>
              </div>

              {/* Price Display */}
              <Card className="border-white/10 bg-white/5">
                <CardContent className="flex items-baseline justify-between p-6">
                  <div>
                    <span className="text-xs font-medium tracking-wider text-slate-400 uppercase">
                      Rental Price
                    </span>
                    <div className="mt-1 flex items-baseline gap-1">
                      <span className="text-3xl font-extrabold text-white">
                        ${property.price}
                      </span>
                      <span className="text-sm font-normal text-slate-400">
                        / month
                      </span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400">Last updated</span>
                    <p className="mt-1 flex items-center gap-1.5 text-xs font-medium text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-slate-500" />
                      {formattedDate}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Description Card */}
              <Card className="border-white/10 bg-slate-900/40 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-base text-white">
                    About this Property
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {property.description ||
                      "No description provided for this property."}
                  </p>
                </CardContent>
              </Card>

              {/* Amenities Card */}
              <Card className="border-white/10 bg-slate-900/40 backdrop-blur-xl">
                <CardHeader className="flex-row items-center gap-2 space-y-0">
                  <Sparkles className="h-4 w-4 text-emerald-400" />
                  <CardTitle className="text-base text-white">
                    Amenities & Features
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {property.amenities.length > 0 ? (
                    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                      {property.amenities.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 rounded-xl border border-white/5 bg-white/5 px-3.5 py-3 text-xs font-medium text-slate-200"
                        >
                          {getAmenityIcon(item)}
                          <span>{item}</span>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500">
                      No amenities listed.
                    </p>
                  )}
                </CardContent>
              </Card>
            </div>

            {/* Right Action Sidebar */}
            <div className="space-y-6">
              <Card className="border-white/10 bg-slate-900/60 backdrop-blur-xl">
                <CardHeader>
                  <CardTitle className="text-base text-white">
                    Rental Actions
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {!isAvailable && (
                    <div className="flex items-start gap-3 rounded-xl border border-rose-500/20 bg-rose-500/10 p-3.5 text-xs text-rose-300">
                      <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-rose-400" />
                      <span>
                        This property is currently <strong>Unavailable</strong>{" "}
                        for new tenant requests.
                      </span>
                    </div>
                  )}

                  <Button
                    disabled={!isAvailable || loading}
                    onClick={handleSubmitRentalRequest}
                    className={`w-full text-xs font-bold ${
                      isAvailable
                        ? "bg-emerald-500 text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400"
                        : "bg-slate-800 text-slate-500"
                    }`}
                  >
                    {loading
                      ? "Submitting..."
                      : isAvailable
                        ? "Submit Rental Request"
                        : "Property Unavailable"}
                  </Button>

                  {/* Leave a Review Modal Trigger */}
                  <Dialog open={isReviewOpen} onOpenChange={setIsReviewOpen}>
                    <DialogTrigger className="inline-flex h-9 w-full items-center justify-center rounded-md border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-slate-200 transition-colors hover:bg-white/10 hover:text-white focus:outline-none">
                      <MessageSquarePlus className="mr-2 h-4 w-4 text-amber-400" />
                      Leave a Review
                    </DialogTrigger>

                    <DialogContent className="border-white/10 bg-slate-900 text-slate-100 sm:max-w-md [&>button]:rounded-xl [&>button]:border [&>button]:border-white/20 [&>button]:bg-white/10 [&>button]:text-white [&>button]:opacity-80 [&>button]:backdrop-blur-md [&>button]:transition-all [&>button]:hover:bg-white/20 [&>button]:hover:text-white [&>button]:hover:opacity-100 [&>button]:focus:ring-2 [&>button]:focus:ring-white/40">
                      <form onSubmit={handleReviewSubmit}>
                        <DialogHeader>
                          <DialogTitle className="text-lg text-white">
                            Write a Review
                          </DialogTitle>
                          <DialogDescription className="text-xs text-slate-400">
                            Share your feedback for &ldquo;{property.title}
                            &rdquo;.
                          </DialogDescription>
                        </DialogHeader>

                        <div className="my-6 space-y-4">
                          {/* Interactive Star Rating */}
                          <div className="space-y-2">
                            <Label className="text-xs text-slate-300">
                              Rating
                            </Label>
                            <div className="flex items-center gap-1">
                              {[1, 2, 3, 4, 5].map((star) => (
                                <button
                                  type="button"
                                  key={star}
                                  onClick={() => setRating(star)}
                                  onMouseEnter={() => setHoverRating(star)}
                                  onMouseLeave={() => setHoverRating(0)}
                                  className="p-1 focus:outline-none"
                                >
                                  <Star
                                    className={`h-6 w-6 transition-colors ${
                                      star <= (hoverRating || rating)
                                        ? "fill-amber-400 text-amber-400"
                                        : "text-slate-600"
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Comment Field */}
                          <div className="space-y-2">
                            <Label
                              htmlFor="review-comment"
                              className="text-xs text-slate-300"
                            >
                              Your Review
                            </Label>
                            <Textarea
                              id="review-comment"
                              rows={4}
                              placeholder="Write your thoughts about the property..."
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              className="border-white/10 bg-slate-950 text-slate-200 placeholder:text-slate-500 focus-visible:ring-emerald-500"
                            />
                          </div>
                        </div>

                        <DialogFooter className="gap-2 sm:gap-0">
                          <Button
                            type="button"
                            variant="ghost"
                            onClick={() => setIsReviewOpen(false)}
                            className="text-xs text-slate-400 hover:bg-white/5 hover:text-white"
                          >
                            Cancel
                          </Button>
                          <Button
                            type="submit"
                            disabled={isSubmittingReview}
                            className="bg-emerald-500 text-xs font-bold text-slate-950 hover:bg-emerald-400"
                          >
                            {isSubmittingReview
                              ? "Submitting..."
                              : "Submit Review"}
                          </Button>
                        </DialogFooter>
                      </form>
                    </DialogContent>
                  </Dialog>

                  <Separator className="my-4 bg-white/10" />

                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Landlord ID</span>
                      <span className="font-mono text-slate-200">
                        {property.landLordId
                          ? property.landLordId?.slice(0, 8)
                          : ""}
                        ...
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="text-slate-400">Category ID</span>
                      <span className="font-mono text-slate-200">
                        {property.categoryId
                          ? property.categoryId.slice(0, 8)
                          : ""}
                        ...
                      </span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Landlord Trust Banner */}
              <Card className="border-white/10 bg-white/5">
                <CardContent className="flex items-center gap-3 p-4">
                  <Avatar className="h-10 w-10 border border-emerald-500/20 bg-emerald-500/10 text-emerald-400">
                    <AvatarFallback className="bg-transparent">
                      <UserCheck className="h-5 w-5" />
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Verified Landlord Property
                    </p>
                    <p className="text-[11px] text-slate-400">
                      Managed and listed securely through RentFlow platform.
                    </p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  )
}
