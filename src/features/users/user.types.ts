export type Role = "ADMIN" | "TEACHER"

export interface User {
  id: number
  clerkUserId: string
  fullName: string
  email: string
  role: Role
  permissions: string[]
  createdAt: string
}
