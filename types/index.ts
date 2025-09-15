export type UserRole = "USER" | "ORGANIZER" | "ADMIN"
export type UserStatus = "PENDING" | "APPROVED" | "REJECTED" | "SUSPENDED"
export type EventStatus = "DRAFT" | "PUBLISHED" | "CANCELLED" | "COMPLETED"
export type RegistrationStatus = "PENDING" | "CONFIRMED" | "CANCELLED" | "ATTENDED"

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  avatar?: string
  role: UserRole
  status: UserStatus
  college?: string
  department?: string
  year?: string
  createdAt: Date
  updatedAt: Date
  approvedAt?: Date
  approvedBy?: string
  rejectionReason?: string
  suspensionReason?: string
}

export interface Event {
  id: string
  title: string
  description: string
  date: string
  time: string
  venue: string
  category: string
  image: string
  maxCapacity: number
  registeredCount: number
  price: number
  organizerId: string
  organizerName: string
  status: EventStatus
  featured?: boolean
  tags?: string[]
  requirements?: string[]
  createdAt: Date
  updatedAt: Date
}

export interface EventRegistration {
  id: string
  userId: string
  eventId: string
  registeredAt: Date
  status: RegistrationStatus
  qrCode: string
  attendedAt?: Date
  notes?: string
}

export interface AuthState {
  user: User | null
  isAuthenticated: boolean
  isLoading: boolean
}

export interface FormField {
  id: string
  type: "text" | "email" | "tel" | "textarea" | "select" | "checkbox" | "radio"
  label: string
  placeholder?: string
  required?: boolean
  options?: string[]
  validation?: {
    min?: number
    max?: number
    pattern?: string
    message?: string
  }
}

export interface EventForm {
  id: string
  eventId: string
  fields: FormField[]
  createdAt: Date
  updatedAt: Date
}

export interface FormSubmission {
  id: string
  formId: string
  userId: string
  eventId: string
  data: Record<string, any>
  submittedAt: Date
}
