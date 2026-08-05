"use client"
import { useRef, useState } from "react"
import {
  Search,
  Filter,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  User,
} from "lucide-react"
import { IUserData, IUserProfiles } from "@/lib/types"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import { UserCardList } from "./UserCardList"

export default function AdminGetUsersList({
  initialData,
}: {
  initialData: IUserProfiles
}) {
  const { meta, users } = initialData?.data

  // Filters & Search state
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("ALL")
  const [roleFilter, setRoleFilter] = useState<string>("ALL")
  const [page, setPage] = useState<number>(1)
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

  const updatePageParams = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())
    params.set("page", newPage.toString())

    router.push(`${pathName}?${params.toString()}`, { scroll: false })
  }

  const handleNextPage = () => {
    if (meta && page < meta.totalPage) {
      const nextPage = page + 1
      setPage((prev) => prev + 1)
      updatePageParams(nextPage)
    }
  }

  const handlePrevPage = () => {
    if (page > 1) {
      const prevPage = page - 1
      setPage((prev) => prev - 1)
      updatePageParams(prevPage)
    }
  }

  // Filter properties logic
  const filteredProperties = users.filter((user: IUserData) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.contactNo.includes(searchTerm.toLowerCase())

    const matchesStatus =
      statusFilter === "ALL" ? true : user.status === statusFilter

    const matchesRole =
      roleFilter === "ALL"
        ? true
        : user.role.toUpperCase() === roleFilter.toUpperCase()

    return matchesSearch && matchesStatus && matchesRole
  })

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header Section */}
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-400">
                <Sparkles className="h-3.5 w-3.5" /> Registered Users
              </span>
            </div>
            <h1 className="mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Explore User Profiles
            </h1>
            <p className="mt-1 text-sm text-slate-400">
              Browse by active status, role.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="rounded-xl border border-white/10 bg-slate-900/60 px-4 py-2 text-xs font-medium backdrop-blur-xl">
              Showing{" "}
              <span className="font-bold text-white">
                {filteredProperties.length}
              </span>{" "}
              of <span className="font-bold text-white">{meta.total}</span>{" "}
              users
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
              placeholder="Search for name, email, contact no..."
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
                <option value="ACTIVE" className="bg-slate-900 text-slate-200">
                  Active
                </option>
                <option value="BANNED" className="bg-slate-900 text-slate-200">
                  Banned
                </option>
              </select>
            </div>

            {/* Role Filter */}
            <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-slate-950/60 px-3 py-1.5">
              <User className="h-4 w-4 text-slate-400" />
              <select
                value={roleFilter}
                onChange={(e) => setRoleFilter(e.target.value)}
                className="bg-transparent text-xs font-medium text-slate-200 focus:outline-none"
              >
                <option value="ALL" className="bg-slate-900 text-slate-200">
                  All Roles
                </option>
                <option value="ADMIN" className="bg-slate-900 text-slate-200">
                  Admin
                </option>
                <option
                  value="LANDLORD"
                  className="bg-slate-900 text-slate-200"
                >
                  Landlord
                </option>
                <option value="TENANT" className="bg-slate-900 text-slate-200">
                  Tenant
                </option>
              </select>
            </div>
          </div>
        </div>

        {/* Property Grid */}
        <UserCardList userList={users} />

        {/* Pagination Bar */}
        {meta.totalPage > 1 && (
          <div className="flex items-center justify-between border-t border-white/10 pt-4">
            <p className="text-xs text-slate-400">
              Page <span className="font-semibold text-white">{meta.page}</span>{" "}
              of{" "}
              <span className="font-semibold text-white">{meta.totalPage}</span>
            </p>
            <div className="flex items-center gap-2">
              <button
                disabled={meta.page <= 1}
                onClick={handlePrevPage}
                className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Previous
              </button>
              <button
                disabled={meta.page >= meta.totalPage}
                className="flex items-center gap-1 rounded-xl border border-white/10 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-300 hover:bg-white/10 disabled:opacity-50 disabled:hover:bg-white/5"
                onClick={handleNextPage}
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
