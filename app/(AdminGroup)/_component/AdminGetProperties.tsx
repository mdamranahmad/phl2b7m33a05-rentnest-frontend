"use client"
import { useRef, useState } from "react"
import {
  Building2,
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Sparkles,
} from "lucide-react"
import { IProperty, IPropertyData } from "@/lib/types"
import PropertyCardList from "@/components/shared/PropertyCardList"
import { usePathname, useRouter, useSearchParams } from "next/navigation"

export default function AdminGetPropertiesPage({
  initialData,
}: {
  initialData: IPropertyData
}) {
  const { metadata, properties } = initialData?.data

  // Filters & Search state
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("ALL")
  const [categoryFilter, setCategoryFilter] = useState<string>("ALL")
  const pathName = usePathname()
  const searchParams = useSearchParams()
  const router = useRouter()
  const debouncedReference = useRef<ReturnType<typeof setTimeout> | null>(null)

  const handleSearchChange = (value: string) => {
    if (debouncedReference.current) {
      clearTimeout(debouncedReference.current)
    }

    debouncedReference.current = setTimeout(() => {
      const params = new URLSearchParams()

      if (value) {
        params.set("searchTerm", value)
      } else {
        params.delete("searchTerm")
      }

      router.replace(`${pathName}?${params.toString()}`)
    }, 500)
  }

  // Filter properties logic
  const filteredProperties = properties.filter((item: IProperty) => {
    const matchesSearch =
      item.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.landLord.name.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === "ALL" ? true : item.isAvailable === statusFilter

    const matchesCategory =
      categoryFilter === "ALL"
        ? true
        : item.category.categoryType.toUpperCase() ===
          categoryFilter.toUpperCase()

    return matchesSearch && matchesStatus && matchesCategory
  })

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" /> Direct Listing
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore Properties
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse available housing, apartments, and manage listings
              seamlessly.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-xs font-medium backdrop-blur-xl">
              Showing{" "}
              <span className="font-bold text-white">
                {filteredProperties.length}
              </span>{" "}
              of <span className="font-bold text-white">{metadata.total}</span>{" "}
              properties
            </div>
          </div>
        </div>

        {/* Filter Controls Bar */}
        <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 shadow-xl backdrop-blur-xl md:flex-row md:items-center md:justify-between">
          {/* Search Input */}
          <div className="relative flex-1">
            <Search className="absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search title, location, or landlord..."
              defaultValue={
                searchParams.get("searchTerm")
                  ? searchParams.get("searchTerm")?.toString()
                  : ""
              }
              onChange={(e) => handleSearchChange(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 py-2.5 pr-4 pl-10 text-sm text-white placeholder-slate-500 transition-all focus:border-emerald-500/50 focus:ring-1 focus:ring-emerald-500/50 focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Status Filter */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5">
              <Filter className="h-4 w-4 text-slate-400" />
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
              >
                <option value="ALL" className="bg-slate-900 text-slate-200">
                  All Statuses
                </option>
                <option
                  value="Available"
                  className="bg-slate-900 text-slate-200"
                >
                  Available
                </option>
                <option value="RENTED" className="bg-slate-900 text-slate-200">
                  Rented
                </option>
                <option
                  value="UNAVAILABLE"
                  className="bg-slate-900 text-slate-200"
                >
                  Unavailable
                </option>
              </select>
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5">
              <Building2 className="h-4 w-4 text-slate-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
              >
                <option value="ALL" className="bg-slate-900 text-slate-200">
                  All Types
                </option>
                <option value="HOUSE" className="bg-slate-900 text-slate-200">
                  House
                </option>
                <option
                  value="APARTMENT"
                  className="bg-slate-900 text-slate-200"
                >
                  Apartment
                </option>
                <option
                  value="STUDIO"
                  className="bg-slate-900 text-slate-200"
                >
                  Studio
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Property Grid */}
        <PropertyCardList propertyList={properties} />

        {/* Pagination Bar */}
        {metadata.totalPage > 1 && (
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <p className="text-xs text-slate-400">
              Page{" "}
              <span className="font-semibold text-white">{metadata.page}</span>{" "}
              of{" "}
              <span className="font-semibold text-white">
                {metadata.totalPage}
              </span>
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={metadata.page <= 1}
                className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Previous
              </button>
              <button
                disabled={metadata.page >= metadata.totalPage}
                className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
