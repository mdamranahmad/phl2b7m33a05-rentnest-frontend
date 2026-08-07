import { TenantGetRentalRequestsAction } from "@/app/(TenantGroup)/_action/TenantGetRentalRequestsAction"
import TenantGetRentalRequestsList from "@/app/(TenantGroup)/_component/TenantGetRentalRequestsList"
import RentalRequestCardSkeleton from "@/components/shared/RentRequestCardSkeleton"
import { Suspense } from "react"

export default async function GetRentalRequestsForTenantPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const RentalRequestsFetcher = async () => {
    const response = await TenantGetRentalRequestsAction({ query })
    const requests = response?.data.RentalRequests || []
    const metadata = response?.data.metadata || {
      page: 1,
      limit: requests.length,
      total: requests.length,
      totalPage: 1,
    }
    return (
      <TenantGetRentalRequestsList
        initialQuery={query}
        requests={requests}
        metadata={metadata}
      />
    )
  }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<RentalRequestCardSkeleton count={3} />}>
        <RentalRequestsFetcher />
      </Suspense>
    </div>
  )
}
