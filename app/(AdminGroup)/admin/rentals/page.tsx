import { Suspense } from "react"
import { adminGetAllRentalsAction } from "../../_action/AdminGetRentalsAction"
import PropertySkeletonList from "../../_component/PropertySkeleton"
import AdminRentalRequestFrame from "../../_component/AdminRentalRequestFrame"

export default async function AdminGetRentalRequestPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  // Fetch data directly on the server page
  const response = await adminGetAllRentalsAction({ query })
  const requests = response?.data || []
  const metadata = response?.metadata || {
    page: 1,
    limit: requests.length,
    total: requests.length,
    totalPage: 1,
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <AdminRentalRequestFrame
          initialQuery={query}
          requests={requests}
          metadata={metadata}
        />
      </Suspense>
    </div>
  )
}
