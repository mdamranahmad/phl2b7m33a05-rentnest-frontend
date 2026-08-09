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
  status: UserStatus
  createdAt: string
  updatedAt: string
  properties?: {
    title: string
    description: string
    location: string
  }[]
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

// types/dashboard.ts

export type Role = "TENANT" | "LANDLORD" | "ADMIN"
export type UserStatus = "ACTIVE" | "BANNED"
export type AvailabilityStatus =
  "Available" | "PENDING" | "WAITING" | "RENTED" | "UNAVAILABLE"
export type RentRequestStatus =
  | "PENDING"
  | "APPROVED"
  | "PAYMENT_PENDING"
  | "REJECTED"
  | "CANCELLED"
  | "RELEASED"
  | "EXPIRED"
  | "TERMINATED"

// export interface IProperty {
//   id: string
//   title: string
//   description: string
//   location: string
//   price: number
//   amenities: string[]
//   thumbnail: string | null
//   images: string[]
//   isAvailable: AvailabilityStatus
//   createdAt: string
//   updatedAt: string
//   categoryId: string
//   landLordId: string
// }

// export interface IRentalRequest {
//   id: string
//   rentRequestStatus: RentRequestStatus
//   propertyId: string
//   tenantId: string
//   landLordId: string
//   createdAt: string
//   updatedAt: string
//   property?: IProperty
// }

export interface IReview {
  id: string
  rating: number
  comment: string | null
  propertyId: string
  reviewerId: string
  createdAt: string
}

export interface IUserProfile {
  id: string
  name: string
  email: string
  age: number | null
  contactNo: string | null
  profilePhoto: string | null
  role: Role
  status: UserStatus
  createdAt: string
  updatedAt: string
  properties: IProperty[]
  landLordRequests: IRentalRequest[]
  tenantRequests: IRentalRequest[]
  reviews: IReview[]
}

export type TPropertyCategoryType = {
  categoryType: TPropertyCategory
}

type TLandlord = {
  name: string
}

export interface IProperty {
  id: string
  title: string
  description: string
  location: string
  price: number
  amenities: string[]
  thumbnail: string | null
  images: string[]
  isAvailable: AvailabilityStatus
  createdAt: string
  updatedAt: string
  categoryId: string
  landLordId: string
  category: TPropertyCategoryType
  landLord: TLandlord
  _count: {
    rentalRequests: number
    reviews: number
  }
  rentalRequests: string[]
  reviews: string[]
}

export interface IMetadata {
  page: number
  limit: number
  total: number
  totalPage: number
}

export interface IPropertyData {
  success: boolean
  statusCode: number
  message: string
  data: { metadata: IMetadata; properties: IProperty[] }
}

export interface IUserProfiles {
  success: boolean
  statusCode: number
  message: string
  data: { meta: IMetadata; users: IUserData[] }
}

export interface IRentalRequest {
  id: string
  rentRequestStatus: RentRequestStatus
  propertyId: string
  tenantId: string
  landLordId: string
  createdAt: string
  updatedAt: string
  property: {
    title: string
    description: string
    location: string
  }
  landLord: {
    name: string
    profilePhoto?: string | null
  }
  tenant: {
    name: string
    profilePhoto?: string | null
  }
}

export type TPropertyCategory = "HOUSE" | "APARTMENT" | "STUDIO"

export interface IPayment {
  id: string
  transactionId: string
  amount: string
  method: string
  provider: string
  status: string
  paidAt: string
  createdAt: string
  updatedAt: string
  rentalRequestId: string
  customerId: string
}

// export interface IPaymentDetailsPayload {
//   success: boolean
//   statusCode: number
//   message: string
//   data: {
//     id: string
//     transactionId: string
//     amount: string
//     method: string
//     provider: string
//     status: "COMPLETED" | "PENDING" | "FAILED" | "REFUNDED" | string
//     paidAt: string
//     createdAt: string
//     updatedAt: string
//     rentalRequestId: string
//     customerId: string
//     rentalRequest: {
//       id: string
//       rentRequestStatus: string
//       propertyId: string
//       tenantId: string
//       landLordId: string
//       createdAt: string
//       updatedAt: string
//     }
//   }
// }

export interface IPaymentDetails {
  id: string
  transactionId: string
  amount: string
  method: string
  provider: string
  status: string
  paidAt: string
  createdAt: string
  updatedAt: string
  rentalRequestId: string
  customerId: string
  rentalRequest: {
    id: string
    rentRequestStatus: string
    propertyId: string
    tenantId: string
    landLordId: string
    createdAt: string
    updatedAt: string
  }
}

export interface IReview {
  id: string
  rating: number
  comment: string | null
  propertyId: string
  reviewerId: string
  createdAt: string
  updatedAt: string
  // Optional relations if expanded by your backend
  reviewer?: {
    name?: string
    avatar?: string
  }
}

export interface ICategory {
  categoryType: string
}
