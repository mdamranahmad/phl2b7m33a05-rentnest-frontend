import { IProperty } from "@/lib/types"
import PropertyCard from "./PropertyCard"
import { Home } from "lucide-react"

const PropertyCardList = ({ propertyList }: { propertyList: IProperty[] }) => {
  if (propertyList.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {propertyList.map((property) => {
          return <PropertyCard property={property} key={property.id} />
        })}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/40 py-16 text-center backdrop-blur-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400">
        <Home className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-white">
        No properties found
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Try adjusting your search filter or clear your criteria.
      </p>
      {/* <button
        onClick={() => {
          setSearchTerm("")
          setStatusFilter("ALL")
          setCategoryFilter("ALL")
        }}
        className="mt-4 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
      > */}
      <button
        onClick={() => {}}
        className="mt-4 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Clear Filters
      </button>
    </div>
  )
}

export default PropertyCardList
