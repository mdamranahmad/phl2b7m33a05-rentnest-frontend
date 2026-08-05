import { Suspense } from "react"
import AdminGetPropertiesPage from "../../_component/AdminGetProperties"
import PropertySkeletonList from "../../_component/PropertySkeleton"
import { adminGetAllPropertiesAction } from "../../_action/GetAllPropertiesAction"

export default async function PropertiesPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = await searchParams

  const PropertyFetcher = async () => {
    const propertyData = await adminGetAllPropertiesAction({ query })
    return <AdminGetPropertiesPage initialData={propertyData} />
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <PropertyFetcher />
      </Suspense>
    </div>
  )
}
