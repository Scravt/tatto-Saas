export type UserRole = "admin" | "artist"

export interface User {
  id: string
  name: string
  email: string
  role: UserRole
  avatar?: string
  createdAt: Date
}

export interface Artist extends User {
  role: "artist"
  specialties: string[]
  hourlyRate: number
  isActive: boolean
  bio?: string
}

export interface Admin extends User {
  role: "admin"
  permissions: string[]
}

export interface Appointment {
  id: string
  clientName: string
  clientEmail: string
  clientPhone: string
  artistId: string
  date: Date
  duration: number // in minutes
  service: string
  price: number
  status: "scheduled" | "completed" | "cancelled" | "in-progress"
  notes?: string
  createdAt: Date
}

export interface Design {
  id: string
  title: string
  description: string
  imageUrl: string
  artistId: string
  clientName?: string
  tags: string[]
  createdAt: Date
  isPublic: boolean
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string, role?: UserRole) => Promise<boolean>
  logout: () => void
  isLoading: boolean
}
