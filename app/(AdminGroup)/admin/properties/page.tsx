

import { Suspense } from "react"
import adminGetAllPropertiesAction from "../../_action/GetAllPropertiesAction"
import AdminGetPropertiesPage from "../../_component/AdminGetProperties"
import PropertySkeletonList from "../../_component/PropertySkeleton"

export default async function PropertiesPage() {
  

  const PropertyFetcher = async () => {
const propertyData = await adminGetAllPropertiesAction()
return <AdminGetPropertiesPage initialData={propertyData} />
  }

  

  return (
    <div className="min-h-screen scroll-auto bg-slate-950 p-4 font-sans text-slate-100 lg:p-8">
      <Suspense fallback={<PropertySkeletonList count={3}/>}>
      <PropertyFetcher/>
      </Suspense>
    </div>
  )
}
