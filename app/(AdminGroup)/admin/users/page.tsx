import { Suspense } from "react"
import PropertySkeletonList from "../../_component/PropertySkeleton"
import { adminGetAllUsersAction } from "../../_action/GetUsersAction"
import AdminGetUsersList from "../../_component/AdminGetUsersList"

export default async function AdminGetUsersPage({
  searchParams,
}: {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>
}) {
  const query = await searchParams

  const PropertyFetcher = async () => {
    const usersData = await adminGetAllUsersAction({ query })
    console.log(usersData)
    return <AdminGetUsersList initialData={usersData} />
  }

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3} />}>
        <PropertyFetcher />
      </Suspense>
    </div>
  )
}
