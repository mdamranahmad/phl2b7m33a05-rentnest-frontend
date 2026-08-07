import { GetRentalRequestDetailsAction } from "@/app/(TenantGroup)/_action/GetRentalRequestDetailsAction"
import { TenantRentRequestDetails } from "@/app/(TenantGroup)/_component/TenantRentRequestDetails"

export default async function TenantRentRequestDetailsPage(id: string) {
  const response = await GetRentalRequestDetailsAction(id)
  const requests = response?.data || []
  //   const metadata = response?.metadata || {
  //     page: 1,
  //     limit: requests.length,
  //     total: requests.length,
  //     totalPage: 1,
  //   }

  // Fetch data directly on the server page

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <TenantRentRequestDetails request={requests} />
    </div>
  )
}
