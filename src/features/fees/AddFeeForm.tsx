import { useForm, useFieldArray } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import  { addFeeSchema, type AddFeeSchema } from "./fees.schema"
import { useCreateFee } from "./fees.api"
import { useEffect } from "react"

type Props = {
  onSuccess?: () => void
  hideErrors?: boolean
}

const AddFeeForm = ({ onSuccess, hideErrors }: Props) => {

  const { mutate: createFee, isPending } = useCreateFee()

  const {
    register,
    control,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AddFeeSchema>({
    resolver: zodResolver(addFeeSchema),
    defaultValues: {
      paymentDates: []
    }
  })

  const { fields, append, remove } = useFieldArray({
    control,
    name: "paymentDates"
  })

  const onSubmit = (data: AddFeeSchema) => {
    createFee(data, {
      onSuccess: () => onSuccess?.()
    })
  }

  useEffect(() => {
    if (hideErrors || !hideErrors) {
      reset()
    }
  }, [hideErrors, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {/* student */}
      <div className="mb-3">
        <label>Student ID</label>
        <input
          type="number"
          className="form-control"
          {...register("studentId", { valueAsNumber: true })}
        />
        {errors.studentId && <small className="text-danger">{errors.studentId.message}</small>}
      </div>

      {/* total */}
      <div className="mb-3">
        <label>Total Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("totalAmount", { valueAsNumber: true })}
        />
        {errors.totalAmount && <small className="text-danger">{errors.totalAmount.message}</small>}
      </div>

      {/* paid */}
      <div className="mb-3">
        <label>Paid Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("paidAmount", { valueAsNumber: true })}
        />
        {errors.paidAmount && <small className="text-danger">{errors.paidAmount.message}</small>}
      </div>

      {/* due */}
      <div className="mb-3">
        <label>Due Amount</label>
        <input
          type="number"
          className="form-control"
          {...register("dueAmount", { valueAsNumber: true })}
        />
        {errors.dueAmount && <small className="text-danger">{errors.dueAmount.message}</small>}
      </div>

      {/* status */}
      <div className="mb-3">
        <label>Status</label>
        <select className="form-select" {...register("paymentStatus")}>
          <option value="UNPAID">UNPAID</option>
          <option value="PARTIAL">PARTIAL</option>
          <option value="PAID">PAID</option>
        </select>
        {errors.paymentStatus && <small className="text-danger">{errors.paymentStatus.message}</small>}
      </div>

      <hr />

      <h6>Transactions</h6>

      {fields.map((field, index) => (
        <div key={field.id} className="row mb-2">

          <div className="col">
            <input
              type="number"
              placeholder="Amount"
              className="form-control"
              {...register(`paymentDates.${index}.amount`, { valueAsNumber: true })}
            />
            {errors.paymentDates?.[index]?.amount && <small className="text-danger">{errors.paymentDates[index].amount.message}</small>}
          </div>

          <div className="col">
            <input
              type="date"
              className="form-control"
              {...register(`paymentDates.${index}.date`)}
            />
            {errors.paymentDates?.[index]?.date && <small className="text-danger">{errors.paymentDates[index].date.message}</small>}
          </div>

          <div className="col-2">
            <button
              type="button"
              className="btn btn-close"
              onClick={() => remove(index)}
            >
              
            </button>
          </div>

        </div>
      ))}

      <button
        type="button"
        className="btn btn-secondary mb-3"
        onClick={() => append({ amount: 0, date: "" })}
      >
        Add Transaction
      </button>

      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={isPending}
      >
        Add Fee
      </button>

    </form>
  )
}

export default AddFeeForm