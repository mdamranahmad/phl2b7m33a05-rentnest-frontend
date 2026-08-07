import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import { landlordGetPropertyDetailsAction } from "@/app/(TenantGroup)/_action/LandlordGetPropertyDetailsAction"
import LandlordPropertyDetailsCard from "@/app/(TenantGroup)/_component/LandLordPropertyDetailsCard"
import { Suspense } from "react"

export default async function LandlordPropertyDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params

  const PropertyDetailsFetcher = async () => {
    const response = await landlordGetPropertyDetailsAction(id)
    const property = response?.data || []
    // const metadata = response?.metadata || {
    //   page: 1,
    //   limit: properties.length,
    //   total: properties.length,
    //   totalPage: 1,
    // }
    return <LandlordPropertyDetailsCard property={property} />
  }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <PropertyDetailsFetcher />
      </Suspense>
    </div>
  )
}
