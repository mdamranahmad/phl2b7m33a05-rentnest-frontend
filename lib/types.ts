export type IUser = {
  success: boolean
  statusCode: number
  message: string
  data: {
    profile: {
      id: string
      name: string
      email: string
      activeStatus: string
      role: string
      createdAt: string
      updatetAt: string
    }
  }
}

export type NavBarProps = {
  user: IUser
}
