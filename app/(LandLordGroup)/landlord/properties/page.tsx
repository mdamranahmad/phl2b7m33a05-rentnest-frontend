import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import { Suspense } from "react"
import { landlordGetAllPropertiesAction } from "../../_action/LandlordGetProperties"
import LandlordPropertiesList from "../../_component/LandlordPropertyList"

export default async function LandlordGetAllPropertiesPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const PropertyFetcher = async () => {
    const response = await landlordGetAllPropertiesAction({ query })
    const properties = response?.data || []
    const metadata = response?.metadata || {
      page: 1,
      limit: properties.length,
      total: properties.length,
      totalPage: 1,
    }
    return (
      <LandlordPropertiesList
        initialQuery={query}
        properties={properties}
        metadata={metadata}
      />
    )
  }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <PropertyFetcher />
      </Suspense>
    </div>
  )
}
