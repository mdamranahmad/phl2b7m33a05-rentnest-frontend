import { Suspense } from "react"
import PropertySkeletonList from "../../_component/PropertySkeleton"
import { adminGetAllUsersAction } from "../../_action/GetUsersAction"
import AdminGetUsersList from "../../_component/AdminGetUsersList"

export default async function AdminGetRentalRequestPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = (await searchParams) || {}

  const UsersFetcher = async () => {
    const response = await adminGetAllUsersAction({ query })
    const users = response?.data.users || []
    const metadata = response?.data.meta || {
      page: 1,
      limit: users.length,
      total: users.length,
      totalPage: 1,
    }
    return (
      <AdminGetUsersList
        initialQuery={query}
        users={users}
        metadata={metadata}
      />
    )
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <UsersFetcher />
      </Suspense>
    </div>
  )
}
