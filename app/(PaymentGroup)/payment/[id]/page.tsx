import { TenantGetPaymentDetailsAction } from "@/app/(TenantGroup)/_action/TenantGetPaymentDetailsAction"
import TenantPaymentDetails from "@/app/(TenantGroup)/_component/TenantPaymentDetailsCard"

export default async function TenantRentRequestDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  // 1. Unwrap the dynamic route params
  const { id } = await params

  // 2. Fetch the rental request details
  const response = await TenantGetPaymentDetailsAction(id)
  const payment = response?.data

  // 3. Handle missing data gracefully
  if (!payment) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-slate-400">
        Payment Details not found.
      </div>
    )
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <TenantPaymentDetails payment={payment} />
    </div>
  )
}
