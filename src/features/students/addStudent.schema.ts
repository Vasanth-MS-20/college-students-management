import { z } from "zod"

export const addStudentSchema = z.object({
  name: z.string().min(2, "Name is required"),
  rollNumber: z.string().min(3, "Roll Number is required"),
  department: z.string().min(1, "Department is required"),
  year: z.number().min(1).max(4, "Year is required"),
  email: z.string().email("Invalid email"),
  phone: z.string().min(10, "Phone is required"),
  address: z.string().min(3, "Address is required")
})

export type AddStudentSchema = z.infer<typeof addStudentSchema>