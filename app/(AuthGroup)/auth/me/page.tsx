import { redirect } from "next/navigation"
import { getUserProfile } from "../../_actions/getUserProfile"
import { IUserData } from "@/lib/types"
import { ProfileData } from "../../_components/profileData"

const ProfilePage = async () => {
  const userProfile = await getUserProfile()

  if (!userProfile?.success || !userProfile?.data) {
    redirect("/auth/login")
  }

  return <ProfileData user={userProfile.data as IUserData} />
}

export default ProfilePage
