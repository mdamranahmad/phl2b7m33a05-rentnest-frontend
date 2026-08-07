import { GetPropertyDetailsAction } from "@/app/(TenantGroup)/_action/GetPropertyDetailsAction"
import PropertyDetailsCard from "@/app/(TenantGroup)/_component/PropertyDetailsCard"

export default async function PropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const response = await GetPropertyDetailsAction(id)
  
  const property = response?.data || []
console.log("response: ", property)

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <PropertyDetailsCard property={property} />
    </div>
  )
}
