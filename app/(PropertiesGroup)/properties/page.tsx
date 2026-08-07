import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import LandlordPropertiesList from "@/app/(LandLordGroup)/_component/LandlordPropertyList"
import { TenantGetPropertiesAction } from "@/app/(TenantGroup)/_action/TenantGetPropertiesAction"
import TenantPropertiesList from "@/app/(TenantGroup)/_component/TenantPropertyList"
import { Suspense } from "react"

export default async function TenantGetAllPropertiesPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const PropertyFetcher = async () => {
    const response = await TenantGetPropertiesAction({ query })
    const properties = response?.data.properties || []
    const metadata = response?.data.metadata || {
      page: 1,
      limit: properties.length,
      total: properties.length,
      totalPage: 1,
    }
    return (
      <TenantPropertiesList
        initialQuery={query}
        properties={properties}
        metadata={metadata}
      />
    )
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <PropertyFetcher />
      </Suspense>
    </div>
  )
}
