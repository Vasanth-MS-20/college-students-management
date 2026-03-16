import { z } from "zod"

export const addMarkSchema = z.object({
  studentId: z.number(),
  subject: z.string().min(2),
  marksObtained: z.number().min(0),
  maxMarks: z.number().min(1),
  semester: z.number().min(1),
})

export type AddMarkSchema = z.infer<typeof addMarkSchema>