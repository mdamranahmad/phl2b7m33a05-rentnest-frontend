"use client"

import React, { useState, useEffect } from "react"
import {
  Building2,
  MapPin,
  DollarSign,
  Plus,
  X,
  Sparkles,
  Upload,
  Image as ImageIcon,
  CheckCircle2,
} from "lucide-react"

// shadcn components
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
  category: string
  isAvailable: string | boolean
  thumbnail?: string
  amenities: string[]
  images: string[]
}

interface AddOrEditPropertyCardProps {
  propertyData?: PropertyData | null
  onSuccess?: (payload: PropertyData) => void
  onCancel?: () => void
}

export default function LandlordAddPropertyCard({
  propertyData,
  onSuccess,
  onCancel,
}: AddOrEditPropertyCardProps) {
  const isEditMode = Boolean(propertyData)

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    location: "",
    price: "" as string | number,
    category: "HOUSE",
    isAvailable: true,
  })

  const [availableAmenities, setAvailableAmenities] = useState<string[]>(
    INITIAL_COMMON_AMENITIES
  )
  const [newAmenityInput, setNewAmenityInput] = useState("")
  const [amenities, setAmenities] = useState<string[]>([])

  const [images, setImages] = useState<string[]>([])
  const [newImageUrl, setNewImageUrl] = useState("")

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
      setAvailableAmenities((prev) =>
        Array.from(new Set([...prev, ...existingAmenities]))
      )
      setImages(propertyData.images || [])
    } else {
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

  const handleToggleAmenity = (item: string) => {
    if (amenities.includes(item)) {
      setAmenities(amenities.filter((a) => a !== item))
    } else {
      setAmenities([...amenities, item])
    }
  }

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

  const handleAddImage = () => {
    if (newImageUrl.trim()) {
      setImages([...images, newImageUrl.trim()])
      setNewImageUrl("")
    }
  }

  const handleRemoveImage = (index: number) => {
    setImages(images.filter((_, i) => i !== index))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    const payload: PropertyData = {
      ...(propertyData?.id ? { id: propertyData.id } : {}),
      title: formData.title,
      description: formData.description,
      location: formData.location,
      price: Number(formData.price) || 0,
      category: formData.category,
      isAvailable: formData.isAvailable ? "Available" : "Unavailable",
      amenities,
      thumbnail: images[0] || "",
      images,
    }

    if (onSuccess) {
      onSuccess(payload)
    } else {
      alert(
        `Property ${
          isEditMode ? "updated" : "created"
        } successfully!`
      )
    }
  }

  return (
    <Card className="relative mx-auto w-full max-w-4xl space-y-6 overflow-hidden rounded-3xl border border-white/30 border-t-white/60 bg-slate-900/40 p-6 shadow-[0_20px_50px_rgba(0,0,0,0.5)] backdrop-blur-2xl backdrop-saturate-200 dark:bg-slate-950/40">
      {/* Specular Highlight Overlay for Realistic Glass Refraction */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-transparent" />

      <CardHeader className="relative z-10 border-b border-white/20 pb-5 px-0 pt-0">
        <div className="flex items-center gap-3.5">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/30 bg-white/10 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <CardTitle className="text-2xl font-bold text-white drop-shadow-md">
              {isEditMode ? "Edit Property" : "Add New Property"}
            </CardTitle>
            <CardDescription className="text-sm text-slate-200/90">
              {isEditMode
                ? "Update your property details, amenities, and media links."
                : "List a new property unit for prospective tenants on RentNest."}
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <form onSubmit={handleSubmit} className="relative z-10 space-y-6">
        <CardContent className="space-y-6 px-0 py-0">
          {/* Main Form Fields */}
          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            {/* Title */}
            <div className="space-y-1.5 md:col-span-8">
              <Label
                htmlFor="title"
                className="text-sm font-semibold text-slate-100 drop-shadow-md"
              >
                Property Title <span className="text-rose-400">*</span>
              </Label>
              <Input
                id="title"
                value={formData.title}
                onChange={(e) =>
                  setFormData({ ...formData, title: e.target.value })
                }
                placeholder="e.g. Modern Lakefront Apartment"
                className="h-11 rounded-xl border-white/30 border-t-white/40 bg-black/30 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all placeholder:text-slate-300/70 focus-visible:border-white/60 focus-visible:ring-2 focus-visible:ring-white/40"
                required
              />
            </div>

            {/* Category */}
            <div className="space-y-1.5 md:col-span-4">
              <Label className="text-sm font-semibold text-slate-100 drop-shadow-md">
                Category
              </Label>
              <Select
                value={formData.category}
                onValueChange={(val) =>
                  setFormData({ ...formData, category: val ?? "HOUSE" })
                }
              >
                <SelectTrigger className="h-11 rounded-xl border-white/30 border-t-white/40 bg-black/30 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all focus:border-white/60 focus:ring-2 focus:ring-white/40">
                  <SelectValue placeholder="Select Category" />
                </SelectTrigger>
                <SelectContent className="border-white/30 bg-slate-900/90 text-white backdrop-blur-2xl">
                  <SelectItem value="HOUSE">House</SelectItem>
                  <SelectItem value="APARTMENT">Apartment</SelectItem>
                  <SelectItem value="STUDIO">Studio</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Location */}
            <div className="space-y-1.5 md:col-span-8">
              <Label
                htmlFor="location"
                className="text-sm font-semibold text-slate-100 drop-shadow-md"
              >
                Location / Address <span className="text-rose-400">*</span>
              </Label>
              <div className="relative">
                <MapPin className="absolute top-3.5 left-3.5 h-4 w-4 text-slate-300" />
                <Input
                  id="location"
                  value={formData.location}
                  onChange={(e) =>
                    setFormData({ ...formData, location: e.target.value })
                  }
                  placeholder="e.g. Gulshan-2, Dhaka"
                  className="h-11 rounded-xl border-white/30 border-t-white/40 bg-black/30 pl-10 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all placeholder:text-slate-300/70 focus-visible:border-white/60 focus-visible:ring-2 focus-visible:ring-white/40"
                  required
                />
              </div>
            </div>

            {/* Price */}
            <div className="space-y-1.5 md:col-span-4">
              <Label
                htmlFor="price"
                className="text-sm font-semibold text-slate-100 drop-shadow-md"
              >
                Monthly Rent ($) <span className="text-rose-400">*</span>
              </Label>
              <div className="relative">
                <DollarSign className="absolute top-3.5 left-3.5 h-4 w-4 text-slate-300" />
                <Input
                  id="price"
                  type="number"
                  value={formData.price}
                  onChange={(e) =>
                    setFormData({ ...formData, price: e.target.value })
                  }
                  placeholder="e.g. 220"
                  className="h-11 [appearance:textfield] rounded-xl border-white/30 border-t-white/40 bg-black/30 pl-10 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all placeholder:text-slate-300/70 focus-visible:border-white/60 focus-visible:ring-2 focus-visible:ring-white/40 [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                  required
                />
              </div>
            </div>

            {/* Description */}
            <div className="space-y-1.5 md:col-span-12">
              <Label
                htmlFor="description"
                className="text-sm font-semibold text-slate-100 drop-shadow-md"
              >
                Description
              </Label>
              <Textarea
                id="description"
                rows={3}
                value={formData.description}
                onChange={(e) =>
                  setFormData({ ...formData, description: e.target.value })
                }
                placeholder="Describe view, room specs, floor plans..."
                className="resize-none rounded-xl border-white/30 border-t-white/40 bg-black/30 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all placeholder:text-slate-300/70 focus-visible:border-white/60 focus-visible:ring-2 focus-visible:ring-white/40"
              />
            </div>
          </div>

          {/* Amenities Glass Box */}
          <div className="space-y-3 rounded-2xl border border-white/20 border-t-white/35 bg-black/25 p-4 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div className="flex items-center gap-2">
                <Sparkles className="h-4 w-4 text-slate-200" />
                <Label className="text-sm font-semibold text-slate-100 drop-shadow-md">
                  Amenities & Features
                </Label>
              </div>

              <div className="flex items-center gap-2">
                <Input
                  value={newAmenityInput}
                  onChange={(e) => setNewAmenityInput(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault()
                      handleAddCustomAmenity()
                    }
                  }}
                  placeholder="Add custom amenity..."
                  className="h-9 w-48 rounded-xl border-white/30 bg-black/30 text-xs text-white placeholder:text-slate-300/70 focus-visible:border-white/50"
                />
                <Button
                  type="button"
                  size="sm"
                  onClick={handleAddCustomAmenity}
                  className="h-9 rounded-xl border border-white/40 border-t-white/60 bg-white/15 px-3 text-xs text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md hover:bg-white/25"
                >
                  <Plus className="mr-1 h-3.5 w-3.5" /> Add
                </Button>
              </div>
            </div>

            {/* Badges */}
            <div className="flex flex-wrap gap-2 pt-1">
              {availableAmenities.map((item) => {
                const isSelected = amenities.includes(item)
                return (
                  <Badge
                    key={item}
                    variant="outline"
                    onClick={() => handleToggleAmenity(item)}
                    className={`cursor-pointer rounded-xl px-3 py-1.5 text-xs font-medium transition-all backdrop-blur-md sm:text-sm ${
                      isSelected
                        ? "border-white/60 bg-white/25 text-white shadow-[0_2px_8px_rgba(255,255,255,0.2)]"
                        : "border-white/20 bg-black/30 text-slate-300 hover:border-white/40 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    {isSelected && (
                      <CheckCircle2 className="mr-1.5 inline h-4 w-4 text-white" />
                    )}
                    {item}
                  </Badge>
                )
              })}
            </div>
          </div>

          {/* Media Links */}
          <div className="space-y-3">
            <Label className="text-sm font-semibold text-slate-100 drop-shadow-md">
              Property Images (URLs)
            </Label>

            <div className="flex gap-2">
              <div className="relative flex-1">
                <ImageIcon className="absolute top-3.5 left-3.5 h-4 w-4 text-slate-300" />
                <Input
                  value={newImageUrl}
                  onChange={(e) => setNewImageUrl(e.target.value)}
                  placeholder="https://images.unsplash.com/photo-..."
                  className="h-11 rounded-xl border-white/30 border-t-white/40 bg-black/30 pl-10 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.4)] backdrop-blur-md transition-all placeholder:text-slate-300/70 focus-visible:border-white/60"
                />
              </div>
              <Button
                type="button"
                onClick={handleAddImage}
                className="h-11 rounded-xl border border-white/40 border-t-white/60 bg-white/15 px-4 text-sm font-medium text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.4)] backdrop-blur-md hover:bg-white/25"
              >
                <Plus className="mr-1.5 h-4 w-4" /> Add Image
              </Button>
            </div>

            {images.length > 0 && (
              <div className="grid grid-cols-2 gap-3 pt-1 sm:grid-cols-4 md:grid-cols-6">
                {images.map((url, idx) => (
                  <div
                    key={idx}
                    className="group relative h-24 overflow-hidden rounded-xl border border-white/30 bg-black/40 shadow-md backdrop-blur-md"
                  >
                    <img
                      src={url}
                      alt={`Preview ${idx}`}
                      className="h-full w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => handleRemoveImage(idx)}
                      className="absolute top-1.5 right-1.5 rounded-full bg-slate-950/80 p-1 text-slate-300 opacity-0 transition-opacity group-hover:opacity-100 hover:text-rose-400"
                    >
                      <X className="h-4 w-4" />
                    </button>
                    {idx === 0 && (
                      <span className="absolute bottom-1.5 left-1.5 rounded bg-white/90 px-1.5 py-0.5 text-[10px] font-bold text-slate-950">
                        Thumbnail
                      </span>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Availability Switch Box */}
          <div className="flex items-center justify-between rounded-2xl border border-white/20 border-t-white/35 bg-black/25 p-4 shadow-[inset_0_1px_3px_rgba(0,0,0,0.5)] backdrop-blur-md">
            <div className="space-y-0.5">
              <Label className="text-sm font-semibold text-white drop-shadow-md">
                Listing Availability
              </Label>
              <p className="text-xs text-slate-300/80">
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
                onCheckedChange={(checked) =>
                  setFormData({ ...formData, isAvailable: checked })
                }
              />
            </div>
          </div>
        </CardContent>

        {/* Footer */}
        <CardFooter className="flex items-center justify-end gap-3 border-t border-white/20 px-0 pt-5 pb-0">
          <Button
            type="button"
            variant="ghost"
            onClick={onCancel || (() => {})}
            className="h-11 rounded-xl px-5 text-sm font-semibold text-slate-300 hover:bg-white/10 hover:text-white"
          >
            Cancel
          </Button>
          <Button
            type="submit"
            className="h-11 rounded-xl border border-white/80 bg-white/90 px-6 text-sm font-semibold text-slate-950 shadow-[0_4px_20px_rgba(255,255,255,0.25)] transition-all hover:bg-white hover:shadow-[0_4px_25px_rgba(255,255,255,0.4)] active:scale-[0.99]"
          >
            <Upload className="mr-2 h-4 w-4" />
            {isEditMode ? "Update Property" : "Save Property"}
          </Button>
        </CardFooter>
      </form>
    </Card>
  )
}