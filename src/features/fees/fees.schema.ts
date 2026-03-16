import { z } from "zod"

export const paymentSchema = z.object({
  amount: z.number().min(1),
  date: z.string()
})

export const addFeeSchema = z.object({
  studentId: z.number(),
  totalAmount: z.number().min(1),
  paidAmount: z.number().min(0),
  dueAmount: z.number().min(0),
  paymentStatus: z.enum(["PAID", "PARTIAL", "UNPAID"]),
  paymentDates: z.array(paymentSchema)
})

export const updateFeeAsTeacherSchema = z.object({
  paymentStatus: z.enum(["PAID", "PARTIAL", "UNPAID"]),
})

export type UpdateFeeAsTeacherSchema = z.infer<typeof updateFeeAsTeacherSchema>

export type AddFeeSchema = z.infer<typeof addFeeSchema>

export const updateFeeSchema = addFeeSchema
export type UpdateFeeSchema = z.infer<typeof updateFeeSchema>