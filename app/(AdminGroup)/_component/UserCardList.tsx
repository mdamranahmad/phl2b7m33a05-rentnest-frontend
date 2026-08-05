import { IUserData } from "@/lib/types"
import { Home, User } from "lucide-react"
import UserCard from "./UserCard"

export const UserCardList = ({ userList }: { userList: IUserData[] }) => {
  if (userList.length > 0) {
    return (
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {userList.map((user) => {
          return <UserCard user={user} key={user.id} />
        })}
      </div>
    )
  }

  return (
    <div className="flex flex-col items-center justify-center rounded-2xl border border-white/10 bg-slate-900/40 py-16 text-center backdrop-blur-xl">
      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-400">
        <User className="h-6 w-6" />
      </div>
      <h3 className="mt-4 text-base font-semibold text-white">
        No properties found
      </h3>
      <p className="mt-1 text-xs text-slate-400">
        Try adjusting your search filter or clear your criteria.
      </p>
      {/* <button
        onClick={() => {
          setSearchTerm("")
          setStatusFilter("ALL")
          setCategoryFilter("ALL")
        }}
        className="mt-4 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
      > */}
      <button
        onClick={() => {}}
        className="mt-4 rounded-xl bg-emerald-500 px-4 py-2 text-xs font-semibold text-slate-950 hover:bg-emerald-400"
      >
        Clear Filters
      </button>
    </div>
  )
}

