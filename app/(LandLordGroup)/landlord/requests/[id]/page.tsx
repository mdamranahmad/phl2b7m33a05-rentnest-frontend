import LandlordRequestDetails from "@/app/(LandLordGroup)/_component/LandlordRequestDetails"
import { GetRentalRequestDetailsAction } from "@/app/(TenantGroup)/_action/GetRentalRequestDetailsAction"

interface PageProps {
  params: Promise<{
    id: string
  }>
}

export default async function LandlordRequestDetailsPage({
  params,
}: PageProps) {
  // Await the route params in Next.js 15+
  const { id } = await params

  // Fetch request details using the unpacked string ID
  const response = await GetRentalRequestDetailsAction(id)

  // Single detail endpoint returns an object, not an array
  const requestDetails = response?.data

  if (!requestDetails) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 p-4 text-slate-100">
        <p className="text-sm font-medium text-rose-400">
          Rental request details could not be found.
        </p>
      </div>
    )
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <LandlordRequestDetails request={requestDetails} />
    </div>
  )
}
