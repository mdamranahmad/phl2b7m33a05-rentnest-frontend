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

export type LoginState = {
  success: true
  statusCode: number
  message: string
  data: {
    accessToken: string
    refreshToken: string
  }
}
