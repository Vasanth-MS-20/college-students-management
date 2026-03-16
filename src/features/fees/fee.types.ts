export type PaymentDate = {
  amount: number
  date: string
}

export type Fee = {
  id: number
  studentId: number
  totalAmount: number
  paidAmount: number
  dueAmount: number
  paymentStatus: "PAID" | "PARTIAL" | "UNPAID"
  paymentDates: PaymentDate[]
}