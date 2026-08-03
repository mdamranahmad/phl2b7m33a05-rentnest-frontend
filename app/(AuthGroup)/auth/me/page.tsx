import { redirect } from "next/navigation"
import { IUserData } from "@/lib/types"
import { ProfileData } from "../../_components/profileData"
import { getUserProfileAction } from "../../_actions/getUserProfileAction"

const ProfilePage = async () => {
  const userProfile = await getUserProfileAction()

  if (!userProfile?.success || !userProfile?.data) {
    redirect("/auth/login")
  }

  return <ProfileData user={userProfile.data as IUserData} />
}

export default ProfilePage
