import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import { Suspense } from "react"
import { LandlordGetRentalRequestsAction } from "../../_action/LandlordGetRentalRequestsAction"
import LandlordGetRentalRequestList from "../../_component/LandlordRentalRequestList"

export default async function LandlordGetRentalRequestPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const RentalsFetcher = async () => {
    const response = await LandlordGetRentalRequestsAction({ query })
    const requests = response?.data || []
    const metadata = response?.metadata || {
      page: 1,
      limit: requests.length,
      total: requests.length,
      totalPage: 1,
    }
    return (
      <LandlordGetRentalRequestList
        initialQuery={query}
        requests={requests}
        metadata={metadata}
      />
    )
  }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <RentalsFetcher />
      </Suspense>
    </div>
  )
}
