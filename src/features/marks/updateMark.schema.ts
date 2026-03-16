import { z } from "zod"

export const updateMarkSchema = z.object({
  studentId: z.number(),
  subject: z.string(),
  marksObtained: z.number(),
  maxMarks: z.number(),
  semester: z.number(),
})

export type UpdateMarkSchema = z.infer<typeof updateMarkSchema>