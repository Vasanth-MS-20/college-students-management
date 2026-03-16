import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateFeeSchema, type UpdateFeeSchema, updateFeeAsTeacherSchema, type UpdateFeeAsTeacherSchema } from "./fees.schema"
import { useUpdateFee } from "./fees.api"
import { type Fee } from "./fee.types"
import { useSelector } from "react-redux"
import type { RootState } from "@/app/store"

type Props = {
  fee: Fee
  onSuccess?: () => void
}

const UpdateFeeForm = ({ fee, onSuccess }: Props) => {

  const { mutate: updateFee } = useUpdateFee()
  const user = useSelector((state: RootState) => state.auth.user)

  const {
    register,
    control,
    handleSubmit
  } = useForm<UpdateFeeSchema | UpdateFeeAsTeacherSchema>({
    resolver: zodResolver(user?.role === "TEACHER" ? updateFeeAsTeacherSchema : updateFeeSchema),
    defaultValues: fee
  })

  const { fields } = useFieldArray({
    control,
    name: "paymentDates"
  })

const onSubmit = (data: UpdateFeeSchema | UpdateFeeAsTeacherSchema) => {

  if (user?.role === "ADMIN") {

    const adminData = data as UpdateFeeSchema

    updateFee({
      id: fee.id,
      feeData: { ...adminData, id: fee.id }
    }, {
      onSuccess: () => onSuccess?.()
    })

  } else if (user?.role === "TEACHER") {

    const teacherData = data as UpdateFeeAsTeacherSchema

    updateFee({
      id: fee.id,
      feeData: {
        id: fee.id,
        studentId: fee.studentId,
        totalAmount: fee.totalAmount,
        paidAmount: fee.paidAmount,
        dueAmount: fee.dueAmount,
        paymentStatus: teacherData.paymentStatus,
        paymentDates: fee.paymentDates,
      }
    })

  }
}

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {user?.role === "ADMIN" && <div className="mb-3">
        <label>Total Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("totalAmount", { valueAsNumber: true })}
        />
      </div>}

      {user?.role === "ADMIN" && <div className="mb-3">
        <label>Paid Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("paidAmount", { valueAsNumber: true })}
        />
      </div>}

      {user?.role === "ADMIN" && <div className="mb-3">
        <label>Due Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("dueAmount", { valueAsNumber: true })}
        />
      </div>}

      <div className="mb-3">
        <label>Status</label>
        <select className="form-select" {...register("paymentStatus")}>
          <option value="UNPAID">UNPAID</option>
          <option value="PARTIAL">PARTIAL</option>
          <option value="PAID">PAID</option>
        </select>
      </div>

      <hr />

      <h6>Transaction History</h6>

      {fields.map((field) => (

        <div key={field.id} className="card p-2 mb-2 d-flex flex-row justify-content-between">

          <span>
            ₹ {field.amount}
          </span>

          <span>
            {field.date}
          </span>

        </div>

      ))}

      <button
        type="submit"
        className="btn btn-primary w-100"
      >
        Update Fee
      </button>

    </form>
  )
}

export default UpdateFeeForm