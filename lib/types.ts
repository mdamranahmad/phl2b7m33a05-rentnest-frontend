export type IUser = {
  success: boolean
  statusCode: number
  message: string
  data: {
    id: string
    name: string
    email: string
    age: number
    contactNo: string
    profilePhoto: string
    role: string
    status: string
    createdAt: string
    updatedAt: string
    properties?: []
    landLordRequests?: []
    tenantRequests?: []
    reviews?: []
  }
}

export type IUserData = {
  id: string
  name: string
  email: string
  age: number
  contactNo: string
  profilePhoto: string
  role: string
  status: string
  createdAt: string
  updatedAt: string
  properties?: []
  landLordRequests?: []
  tenantRequests?: []
  reviews?: []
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

export type tokenPayload = {
  id: string
  name: string
  email: string
  role: string
}

export type RegistrationState = {
  success: boolean
  statusCode: number
  message: string
  data: {
    id: string
    name: string
    email: string
    age: number
    contactNo: string
    profilePhoto: string
    role: string
    status?: string
  }
}

export type RegistrationActionState = {
  success?: boolean
  statusCode?: number
  message?: string
  data?: any
}
