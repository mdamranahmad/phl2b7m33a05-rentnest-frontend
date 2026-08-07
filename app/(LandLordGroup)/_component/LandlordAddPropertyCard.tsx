"use client"

import React, { useState, useEffect, useTransition } from "react"
import {
  Building2,
  MapPin,
  DollarSign,
  Plus,
  X,
  Sparkles,
  ImageIcon,
  CheckCircle2,
  Loader2,
  Upload,
} from "lucide-react"

// Shadcn UI components
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { landlordAddPropertyAction } from "../_action/LandlordAddPropertyAction"
import { LandlordUpdatePropertyAction } from "../_action/LandlordUpdatePropertyAction"
import { toast } from "sonner"
import { useRouter } from "next/navigation"
import { IProperty, TPropertyCategoryType } from "@/lib/types"

const INITIAL_COMMON_AMENITIES = [
  "WiFi",
  "Air Conditioning",
  "Swimming Pool",
  "Gym",
  "24/7 Security",
  "Parking",
  "Elevator",
  "Generator Back-up",
]

export interface PropertyData {
  id?: string
  title: string
  description: string
  location: string
  price: number
  category: TPropertyCategoryType | unknown
  isAvailable: string | boolean
  thumbnail?: string
  amenities: string[]
  images: string[]
}

interface AddOrEditPropertyCardProps {
  propertyData?: IProperty | null
  onSuccess?: (payload: PropertyData) => void
  onCancel?: () => void
}

export default function LandlordAddPropertyCard({
  propertyData,
  onSuccess,
  onCancel,
}: AddOrEditPropertyCardProps) {
  const isEditMode = Boolean(propertyData)
  const router = useRouter()
  const [isPending, startTransition] = useTransition()

  // Async Execution & Error States
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  // Form Field States (Ensured category & isAvailable exist in default state)
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "" as string | number,
    category: "HOUSE" as TPropertyCategoryType | string,
    isAvailable: true as boolean,
  })

  // Amenities States
  const [availableAmenities, setAvailableAmenities] = useState<string[]>(
    INITIAL_COMMON_AMENITIES
  )
  const [newAmenityInput, setNewAmenityInput] = useState("")
  const [amenities, setAmenities] = useState<string[]>([])

  // Images States
  const [images, setImages] = useState<string[]>([])
  const [newImageUrl, setNewImageUrl] = useState("")

  // Pre-fill form when propertyData is supplied (Edit Mode)
  useEffect(() => {
    if (propertyData) {
      setFormData({
        title: propertyData.title || "",
        description: propertyData.description || "",
        location: propertyData.location || "",
        price: propertyData.price ?? "",
        category: propertyData.category || "HOUSE",
        isAvailable:
          typeof propertyData.isAvailable === "boolean"
            ? propertyData.isAvailable
            : propertyData.isAvailable === "Available",
      })

      const existingAmenities = propertyData.amenities || []
      setAmenities(existingAmenities)

      // Merge existing amenities into available pool so custom ones stay visible
      setAvailableAmenities((prev) =>
        Array.from(new Set([...prev, ...existingAmenities]))
      )

      setImages(propertyData.images || [])
    } else {
      // Reset to empty state for creation
      setFormData({
        title: "",
        description: "",
        location: "",
        price: "",
        category: "HOUSE",
        isAvailable: true,
      })
      setAmenities([])
      setImages([])
      setAvailableAmenities(INITIAL_COMMON_AMENITIES)
    }
  }, [propertyData])

  // Toggle selected amenities
  const handleToggleAmenity = (item: string) => {
    if (amenities.includes(item)) {
      setAmenities(amenities.filter((a) => a !== item))
    } else {
      setAmenities([...amenities, item])
    }
  }

  // Add custom amenity
  const handleAddCustomAmenity = () => {
    const trimmed = newAmenityInput.trim()
    if (!trimmed) return

    if (!availableAmenities.includes(trimmed)) {
      setAvailableAmenities((prev) => [...prev, trimmed])
    }
    if (!amenities.includes(trimmed)) {
      setAmenities((prev) => [...prev, trimmed])
    }
    setNewAmenityInput("")
  }

  // Handle image URL addition
  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages((prev) => [...prev, newImageUrl.trim()])
      setNewImageUrl("")
    }
  }

  // Remove image URL
  const handleRemoveImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  // Async Form Submission Handler
  const handleSubmit = async (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()
    setIsSubmitting(true)
    setErrorMsg(null)

    try {
      let result
      let submissionPayload: PropertyData

      if (isEditMode) {
        const updatePayload = {
          title: formData.title,
          description: formData.description,
          location: formData.location,
          price: Number(formData.price) || 0,
          amenities: amenities,
          thumbnail: images[0] || "",
          images: images,
        }

        submissionPayload = {
          ...updatePayload,
          id: propertyData?.id,
          category: formData.category,
          isAvailable: formData.isAvailable,
        }

        result = await LandlordUpdatePropertyAction(
          propertyData!.id,
          updatePayload as any
        )
      } else {
        const createPayload = {
          title: formData.title,
          description: formData.description,
          location: formData.location,
          price: Number(formData.price) || 0,
          category: formData.category,
          isAvailable: formData.isAvailable ? "Available" : "Unavailable",
          amenities: amenities,
          thumbnail: images[0] || "",
          images: images,
        }

        submissionPayload = createPayload

        result = await landlordAddPropertyAction(createPayload as any)
      }

      if (result?.success) {
        if (onSuccess) {
          onSuccess(submissionPayload)
        }

        startTransition(() => {
          router.refresh()
        })

        toast.success(
          result.message ||
            (isEditMode
              ? "Property updated successfully!"
              : "Property added successfully!")
        )
        
      } else {
        const errorText =
          result?.message || "Failed to save property to database."
        setErrorMsg(errorText)
        toast.error(errorText)
      }
    } catch (err: unknown) {
      console.error("Failed to save property:", err)
      const message =
        err instanceof Error
          ? err.message
          : "An unexpected error occurred while saving to the database."
      setErrorMsg(message)
      toast.error(message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <Card className="scrollbar-width:none mx-auto w-full max-w-5xl border-white/10 bg-slate-900/80 text-slate-100 shadow-2xl backdrop-blur-xl [ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
      <CardHeader className="border-b border-white/10 pb-5">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-400">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-white">
              {isEditMode ? "Edit Property" : "Add New Property"}
            </CardTitle>
            <CardDescription className="text-sm text-slate-400">
              {isEditMode
                ? "Update your property details, amenities, and media links."
                : "List a new property unit for prospective tenants on RentNest."}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit}>
        <CardContent className="space-y-6 pt-6">
          {/* Error Alert Banner */}
          {errorMsg && (
            <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm font-medium text-rose-300">
              {errorMsg}
            </div>
          )}

          {/* Main Form Fields Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Title (8 Cols) */}
            <div className="space-y-2 md:col-span-8">
              <Label
                htmlFor="title"
                className="text-sm font-semibold text-slate-200"
              >
                Property Title <span className="text-rose-400">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                disabled={isSubmitting}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g. Modern Lakefront Apartment"
                className="h-10 border-white/10 bg-white/5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500"
                required
              />
            </div>

            {/* Category (4 Cols) */}
            <div className="space-y-2 md:col-span-4">
              <Label className="text-sm font-semibold text-slate-200">
                Category{" "}
                {isEditMode && (
                  <span className="text-xs font-normal text-slate-400">
                    (Immutable)
                  </span>
                )}
              </Label>
              <Select
                value={formData.category as string}
                disabled={isSubmitting || isEditMode}
                onValueChange={(val) =>
                  setFormData({ ...formData, category: val ?? "HOUSE" })
                }
              >
                <SelectTrigger className="h-10 border-white/10 bg-white/5 text-sm text-white">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="border-white/10 bg-slate-900 text-slate-200">
                  <SelectItem value="HOUSE">House</SelectItem>
                  <SelectItem value="APARTMENT">Apartment</SelectItem>
                  <SelectItem value="STUDIO">Studio</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location (8 Cols) */}
            <div className="space-y-2 md:col-span-8">
              <Label
                htmlFor="location"
                className="text-sm font-semibold text-slate-200"
              >
                Location / Address <span className="text-rose-400">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute top-3 left-3 h-4 w-4 text-emerald-400" />
                <Input
                  id="location"
                  value={formData.location}
                  disabled={isSubmitting}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="e.g. Gulshan-2, Dhaka"
                  className="h-10 border-white/10 bg-white/5 pl-9 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Price (4 Cols) */}
            <div className="space-y-2 md:col-span-4">
              <Label
                htmlFor="price"
                className="text-sm font-semibold text-slate-200"
              >
                Monthly Rent ($) <span className="text-rose-400">*</span>
              </Label>
              <div className="relative">
                <DollarSign className="absolute top-3 left-3 h-4 w-4 text-slate-400" />
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  disabled={isSubmitting}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="e.g. 220"
                  className="h-10 border-white/10 bg-white/5 pl-9 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500"
                  required
                />
              </div>
            </div>

            {/* Description (Full Width) */}
            <div className="space-y-2 md:col-span-12">
              <Label
                htmlFor="description"
                className="text-sm font-semibold text-slate-200"
              >
                Description
              </Label>
              <Textarea
                id="description"
                rows={3}
                value={formData.description}
                disabled={isSubmitting}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe view, room specs, floor plans..."
                className="resize-none border-white/10 bg-white/5 text-sm text-white placeholder:text-slate-500 focus:border-emerald-500"
              />
            </div>
          </div>

          {/* Amenities Selector Section */}
          <div className="space-y-3 rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-emerald-400" />
                <Label className="text-sm font-semibold text-slate-200">
                  Amenities & Features
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <Input
                  value={newAmenityInput}
                  disabled={isSubmitting}
                  onChange={(e) => setNewAmenityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddCustomAmenity()
                    }
                  }}
                  placeholder="Add custom amenity..."
                  className="h-8 w-48 border-white/10 bg-white/5 text-xs text-white placeholder:text-slate-500"
                />
                <Button
                  type="button"
                  size="sm"
                  disabled={isSubmitting}
                  onClick={handleAddCustomAmenity}
                  className="h-8 border border-emerald-500/30 bg-emerald-500/20 px-3 text-xs text-emerald-300 hover:bg-emerald-500/30"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" /> Add
                </Button>
              </div>
            </div>

            {/* Amenity Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {availableAmenities.map((item) => {
                const isSelected = amenities.includes(item)
                return (
                  <Badge
                    key={item}
                    variant="outline"
                    onClick={() => !isSubmitting && handleToggleAmenity(item)}
                    className={`cursor-pointer px-3 py-1.5 text-xs font-medium transition-all sm:text-sm ${
                      isSelected
                        ? "border-emerald-500/50 bg-emerald-500/20 text-emerald-300"
                        : "border-white/10 bg-white/5 text-slate-400 hover:bg-white/10 hover:text-slate-200"
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle2 className="mr-1.5 inline h-4 w-4 text-emerald-400" />
                    )}
                    {item}
                  </Badge>
                )
              })}
            </div>
          </div>

          {/* Media Links Management */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-200">
              Property Images (URLs)
            </Label>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <ImageIcon className="absolute top-3 left-3 h-4 w-4 text-slate-500" />
                <Input
                  value={newImageUrl}
                  disabled={isSubmitting}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="h-10 border-white/10 bg-white/5 pl-9 text-sm text-white placeholder:text-slate-500"
                />
              </div>
              <Button
                type="button"
                disabled={isSubmitting}
                onClick={handleAddImage}
                variant="outline"
                className="h-10 border-white/10 bg-white/5 px-4 text-sm text-slate-200 hover:bg-white/10"
              >
                <Plus className="mr-1.5 h-4 w-4" /> Add Image
              </Button>
            </div>

            {/* Image Preview Grid */}
            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4 md:grid-cols-6">
                {images.map((url, idx) => (
                  <div
                    key={idx}
                    className="group relative h-24 overflow-hidden rounded-xl border border-white/10 bg-slate-800"
                  >
                    <img
                      src={url}
                      alt={`Preview ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      disabled={isSubmitting}
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1.5 right-1.5 rounded-full bg-slate-950/80 p-1 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-rose-400"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-emerald-500/90 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                        Thumbnail
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Availability Toggle */}
          <div className="flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-4">
            <div className="space-y-0.5">
              <Label className="text-sm font-semibold text-white">
                Listing Availability{" "}
                {isEditMode && (
                  <span className="text-xs font-normal text-slate-400">
                    (Immutable)
                  </span>
                )}
              </Label>
              <p className="text-xs text-slate-400">
                Should this property immediately show up as Available to
                tenants?
              </p>
            </div>
            <div className="flex items-center gap-3">
              <span
                className={`text-sm font-semibold ${
                  formData.isAvailable ? "text-emerald-400" : "text-rose-400"
                }`}
              >
                {formData.isAvailable ? "Available" : "Unavailable"}
              </span>
              <Switch
                checked={formData.isAvailable}
                disabled={isSubmitting || isEditMode}
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isAvailable: checked })
                }
              />
            </div>
          </div>
        </CardContent>

        {/* Action Footer */}
        <CardFooter className="flex items-center justify-end gap-3 border-t border-white/10 pt-5 pb-6">
          <Button
            type="button"
            variant="ghost"
            disabled={isSubmitting}
            onClick={onCancel || (() => {})}
            className="px-5 text-sm text-slate-300 hover:bg-white/5 hover:text-white"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="bg-emerald-500 px-6 text-sm font-bold text-slate-950 shadow-lg shadow-emerald-500/20 hover:bg-emerald-400 disabled:opacity-50"
          >
            {isSubmitting || isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Upload className="mr-2 h-4 w-4" />
                {isEditMode ? "Update Property" : "Save Property"}
              </>
            )}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}
