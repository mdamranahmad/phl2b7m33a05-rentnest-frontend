import { redirect } from "next/navigation"
import { IUserData } from "@/lib/types"
import { ProfileData } from "../../_components/profileData"
import { getCachedUserProfile } from "@/lib/auth"

const ProfilePage = async () => {
  const userProfile = await getCachedUserProfile()

  if (!userProfile?.success || !userProfile?.data) {
    redirect("/auth/login")
  }

  return <ProfileData user={userProfile.data as IUserData} />
}

export default ProfilePage
