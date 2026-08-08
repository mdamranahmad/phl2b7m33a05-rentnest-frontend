import PropertySkeletonList from "@/app/(AdminGroup)/_component/PropertySkeleton"
import { TenantGetReviewsAction } from "@/app/(TenantGroup)/_action/TenantGetReviewsAction"
import { TenantPaymentHistoryAction } from "@/app/(TenantGroup)/_action/TenantPaymentHistoryAction"
import TenantReviewList from "@/app/(TenantGroup)/_component/TenantReviewList"
import { Suspense } from "react"

export default async function TenantReviewsPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const ReviewsFetcher = async () => {
    const response = await TenantGetReviewsAction({ query })
    const reviews = response?.data.reviews || []
    console.log("reviews: ", reviews)
    const metadata = response?.data.metadata || {
      page: 1,
      limit: reviews.length,
      total: reviews.length,
      totalPage: 1,
    }
    return (
      <TenantReviewList
        initialQuery={query}
        reviews={reviews}
        metadata={metadata}
      />
    )
  }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <ReviewsFetcher />
      </Suspense>
    </div>
  )
}
