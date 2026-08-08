import { GetRentalRequestDetailsAction } from "@/app/(TenantGroup)/_action/GetRentalRequestDetailsAction"
import { TenantRentRequestDetails } from "@/app/(TenantGroup)/_component/TenantRentRequestDetails"

export default async function TenantRentRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // 1. Unwrap the dynamic route params
  const { id } = await params

  // 2. Fetch the rental request details
  const response = await GetRentalRequestDetailsAction(id)
  const request = response?.data

  // 3. Handle missing data gracefully
  if (!request) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        Rental request not found.
      </div>
    )
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <TenantRentRequestDetails
        request={request}
        // Pass your server action handlers here if you want action buttons to render:
        // onDeleteAction={deleteRentalRequestAction}
        // onPaymentAction={initiatePaymentAction}
        // onUpdateStatusAction={updateRentalStatusAction}
      />
    </div>
  )
}
