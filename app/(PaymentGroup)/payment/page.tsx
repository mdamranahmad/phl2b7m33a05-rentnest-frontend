import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import { TenantPaymentHistoryAction } from "@/app/(TenantGroup)/_action/TenantPaymentHistoryAction"
import TenantPaymentHistoryList from "@/app/(TenantGroup)/_component/TenantPaymentHistoryList"
import { Suspense } from "react"

export default async function TenantPaymentHistoryPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const RentalsFetcher = async () => {
    const response = await TenantPaymentHistoryAction({ query })
    const payments = response?.data || []
    const metadata = response?.metadata || {
      page: 1,
      limit: payments.length,
      total: payments.length,
      totalPage: 1,
    }
    return (
      <TenantPaymentHistoryList
        initialQuery={query}
        payments={payments}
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
