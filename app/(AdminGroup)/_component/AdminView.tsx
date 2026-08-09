"use client"

import { useState, useEffect } from "react"
import {
  Users,
  Building2,
  CreditCard,
  ShieldCheck,
  ArrowUpRight,
  Plus,
  Pencil,
  Trash2,
  FolderTree,
  Loader2,
  Check,
  X,
} from "lucide-react"
import { RequestStatusBadge } from "../../../components/shared/StatusBadge"
import { AdminGetCategoriesAction } from "../_action/AdminGetCategoriesAction"
import { AdminAddCategoryAction } from "../_action/AdminAddCategoryAction"

// Example types — adjust according to your project's type definitions
export interface Category {
  id: string
  categoryType: string
  count?: number
}

// Example Server Actions placeholder imports:
// import {
//   getCategories,
//   createCategory,
//   updateCategory,
//   deleteCategory,
// } from "@/app/actions/categoryActions";

export const AdminView = () => {
  const [categories, setCategories] = useState<Category[]>([])
  const [loading, setLoading] = useState<boolean>(true)
  const [isAdding, setIsAdding] = useState<boolean>(false)
  const [newCategoryName, setNewCategoryName] = useState<string>("")
  const [editingId, setEditingId] = useState<string | null>(null)
  const [editCategoryName, setEditCategoryName] = useState<string>("")
  const [actionLoading, setActionLoading] = useState<string | null>(null)

  // Fetch Categories on Mount
  useEffect(() => {
    fetchCategories()
  }, [])

  const fetchCategories = async () => {
    try {
      setLoading(true)
      // Replace with your actual fetch server action
      const res = await AdminGetCategoriesAction()
      if (res.success) setCategories(res.data)

      // Demo fallback data
      // setCategories([
      //   { id: "cat-1", name: "Apartments", count: 142 },
      //   { id: "cat-2", name: "Single Family Houses", count: 98 },
      //   { id: "cat-3", name: "Studio Apartments", count: 64 },
      //   { id: "cat-4", name: "Luxury Villas", count: 26 },
      //   { id: "cat-5", name: "Commercial Spaces", count: 52 },
      // ]);
    } catch (error) {
      console.error("Failed to load categories:", error)
    } finally {
      setLoading(false)
    }
  }

  // Handle Add Category
  const handleAddCategory = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newCategoryName.trim()) return

    try {
      setActionLoading("add")
      // Replace with server action call:
      const res = await AdminAddCategoryAction({
        categoryType: newCategoryName,
      })

      if (res.success) fetchCategories()

      // Optimistic UI update
      setCategories((prev) => [
        ...prev,
        { id: `cat-${Date.now()}`, categoryType: newCategoryName, count: 0 },
      ])
      setNewCategoryName("")
      setIsAdding(false)
    } catch (error) {
      console.error("Error creating category:", error)
    } finally {
      setActionLoading(null)
    }
  }

  // Handle Edit Category
  const handleUpdateCategory = async (id: string) => {
    if (!editCategoryName.trim()) return

    try {
      setActionLoading(id)
      // Replace with server action call:
      // const res = await updateCategory(id, { name: editCategoryName });
      // if (res.success) fetchCategories();

      setCategories((prev) =>
        prev.map((c) => (c.id === id ? { ...c, name: editCategoryName } : c))
      )
      setEditingId(null)
      setEditCategoryName("")
    } catch (error) {
      console.error("Error updating category:", error)
    } finally {
      setActionLoading(null)
    }
  }

  // Handle Delete Category
  const handleDeleteCategory = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category?")) return

    try {
      setActionLoading(id)
      // Replace with server action call:
      // const res = await deleteCategory(id);
      // if (res.success) fetchCategories();

      setCategories((prev) => prev.filter((c) => c.id !== id))
    } catch (error) {
      console.error("Error deleting category:", error)
    } finally {
      setActionLoading(null)
    }
  }

  return (
    <div className="space-y-6">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            label: "Total Platform Users",
            val: "1,248",
            change: "+12% mo/mo",
            icon: Users,
          },
          {
            label: "Listed Properties",
            val: "382",
            change: "+8 this week",
            icon: Building2,
          },
          {
            label: "Gross Lease Volume",
            val: "$142,500",
            change: "+18% vs last mo",
            icon: CreditCard,
          },
          {
            label: "System Health",
            val: "99.9%",
            change: "All services operational",
            icon: ShieldCheck,
          },
        ].map((item, idx) => {
          const Icon = item.icon
          return (
            <div
              key={idx}
              className="space-y-3 rounded-2xl border border-white/10 bg-slate-900/40 p-5 backdrop-blur-xl"
            >
              <div className="flex items-center justify-between text-slate-400">
                <span className="text-xs font-medium">{item.label}</span>
                <Icon className="h-4 w-4 text-purple-400" />
              </div>
              <p className="text-2xl font-bold text-white">{item.val}</p>
              <p className="flex items-center gap-1 text-xs text-purple-300">
                <ArrowUpRight className="h-3 w-3" />
                {item.change}
              </p>
            </div>
          )
        })}
      </div>

      {/* Property Categories Management Card */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div className="flex items-center gap-2.5">
            <div className="rounded-xl border border-purple-500/30 bg-purple-500/10 p-2 text-purple-400">
              <FolderTree className="h-4 w-4" />
            </div>
            <div>
              <h2 className="text-base font-semibold text-white">
                Property Categories
              </h2>
              <p className="text-xs text-slate-400">
                Manage property classifications across the platform
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsAdding(!isAdding)}
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-purple-600 px-3 py-1.5 text-xs font-medium text-white shadow-lg shadow-purple-600/20 transition-colors hover:bg-purple-500"
          >
            {isAdding ? (
              <X className="h-3.5 w-3.5" />
            ) : (
              <Plus className="h-3.5 w-3.5" />
            )}
            <span>{isAdding ? "Cancel" : "Add Category"}</span>
          </button>
        </div>

        {/* Add New Category Input Form */}
        {isAdding && (
          <form
            onSubmit={handleAddCategory}
            className="flex items-center gap-2 rounded-xl border border-purple-500/30 bg-purple-500/5 p-3 transition-all"
          >
            <input
              type="text"
              placeholder="Enter category name (e.g. Townhouses)"
              value={newCategoryName}
              onChange={(e) => setNewCategoryName(e.target.value)}
              className="flex-1 rounded-lg border border-white/10 bg-slate-950/60 px-3 py-1.5 text-xs text-white placeholder-slate-500 focus:border-purple-500 focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              disabled={actionLoading === "add" || !newCategoryName.trim()}
              className="flex items-center gap-1.5 rounded-lg bg-purple-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-purple-500 disabled:opacity-50"
            >
              {actionLoading === "add" ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Plus className="h-3.5 w-3.5" />
              )}
              <span>Save</span>
            </button>
          </form>
        )}

        {/* Categories List */}
        {loading ? (
          <div className="flex items-center justify-center gap-2 py-8 text-xs text-slate-400">
            <Loader2 className="h-4 w-4 animate-spin text-purple-400" />
            <span>Loading categories...</span>
          </div>
        ) : categories.length === 0 ? (
          <div className="py-8 text-center text-xs text-slate-500">
            No property categories found. Click "Add Category" to create one.
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2 lg:grid-cols-3">
            {categories.map((cat) => (
              <div
                key={cat.id}
                className="group flex items-center justify-between rounded-xl border border-white/5 bg-white/5 p-3 transition-colors hover:border-white/10"
              >
                {editingId === cat.id ? (
                  <div className="flex w-full items-center gap-1.5">
                    <input
                      type="text"
                      value={editCategoryName}
                      onChange={(e) => setEditCategoryName(e.target.value)}
                      className="flex-1 rounded-md border border-purple-500/50 bg-slate-950/80 px-2 py-1 text-xs text-white focus:outline-none"
                      autoFocus
                    />
                    <button
                      onClick={() => handleUpdateCategory(cat.id)}
                      disabled={actionLoading === cat.id}
                      className="rounded bg-emerald-500/20 p-1 text-emerald-400 hover:bg-emerald-500/30"
                      title="Save"
                    >
                      {actionLoading === cat.id ? (
                        <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      ) : (
                        <Check className="h-3.5 w-3.5" />
                      )}
                    </button>
                    <button
                      onClick={() => setEditingId(null)}
                      className="rounded bg-rose-500/20 p-1 text-rose-400 hover:bg-rose-500/30"
                      title="Cancel"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 truncate">
                      <span className="truncate text-xs font-medium text-white">
                        {cat.categoryType}
                      </span>
                      {cat.count !== undefined && (
                        <span className="rounded-full border border-purple-500/30 bg-purple-500/10 px-2 py-0.5 text-[10px] font-semibold text-purple-300">
                          {cat.count} listings
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 opacity-80 transition-opacity group-hover:opacity-100">
                      <button
                        onClick={() => {
                          setEditingId(cat.id)
                          setEditCategoryName(cat.categoryType)
                        }}
                        disabled={actionLoading === cat.id}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-purple-300"
                        title="Edit category"
                      >
                        <Pencil className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleDeleteCategory(cat.id)}
                        disabled={actionLoading === cat.id}
                        className="rounded p-1 text-slate-400 transition-colors hover:bg-white/10 hover:text-rose-400"
                        title="Delete category"
                      >
                        {actionLoading === cat.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" />
                        )}
                      </button>
                    </div>
                  </>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Admin Control Table */}
      <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/40 p-6 backdrop-blur-xl">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-base font-semibold text-white">
              System Activity Log
            </h2>
            <p className="text-xs text-slate-400">
              Global rental operations and user status audits
            </p>
          </div>
          <button className="text-xs text-purple-400 hover:underline">
            View Full Logs
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="border-b border-white/10 bg-white/5 text-[10px] tracking-wider text-slate-400 uppercase">
              <tr>
                <th className="px-4 py-3">Request ID</th>
                <th className="px-4 py-3">Tenant</th>
                <th className="px-4 py-3">Landlord</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {[
                {
                  id: "req-9041",
                  tenant: "Michael Chen",
                  landlord: "Sarah Jenkins",
                  status: "APPROVED",
                },
                {
                  id: "req-9042",
                  tenant: "David Miller",
                  landlord: "Green Real Estate",
                  status: "PAYMENT_PENDING",
                },
                {
                  id: "req-9043",
                  tenant: "Elena Rostova",
                  landlord: "Urban Stays LLC",
                  status: "PENDING",
                },
              ].map((row) => (
                <tr key={row.id} className="transition-colors hover:bg-white/5">
                  <td className="px-4 py-3 font-mono text-slate-400">
                    {row.id}
                  </td>
                  <td className="px-4 py-3 font-medium text-white">
                    {row.tenant}
                  </td>
                  <td className="px-4 py-3">{row.landlord}</td>
                  <td className="px-4 py-3">
                    <RequestStatusBadge status={row.status as any} />
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-slate-300 hover:bg-white/10">
                      Audit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
