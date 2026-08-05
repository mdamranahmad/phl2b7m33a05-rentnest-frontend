import { redirect } from "next/navigation"
import { IUserProfile } from "@/lib/types"
import { getUserProfileAction } from "../../_actions/getUserProfileAction"
import { DynamicDashboard } from "../../_components/D_DynamicDashboard"

const DynamicDashboardPage = async () => {
  const userProfile = await getUserProfileAction()

  if (!userProfile?.success || !userProfile?.data) {
    redirect("/auth/login")
  }

  return <DynamicDashboard profile={userProfile.data as IUserProfile} />
}

export default DynamicDashboardPage
