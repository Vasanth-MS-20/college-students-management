import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addMarkSchema, type AddMarkSchema } from "./addMark.schema"
import { useCreateMark } from "./marks.api"
import { useEffect } from "react"

type Props = {
  onSuccess?: () => void
  hideErrors?: boolean
}

const AddMarkForm = ({ onSuccess, hideErrors }: Props) => {

  const { mutate: createMark, isPending } = useCreateMark()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<AddMarkSchema>({
    resolver: zodResolver(addMarkSchema),
  })

  const onSubmit = (data: AddMarkSchema) => {
    createMark(data, {
      onSuccess: () => {
        onSuccess?.()
      },
    })
  }

  useEffect(() => {
    if (hideErrors || !hideErrors) {
      reset()
    }
  }, [hideErrors, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      {/* studentId */}
      <div className="mb-3">
        <label className="form-label">Student ID</label>
        <input
          type="number"
          className="form-control"
          {...register("studentId", { valueAsNumber: true })}
        />
        {errors.studentId && <small className="text-danger">{errors.studentId.message}</small>}
      </div>

      {/* subject */}
      <div className="mb-3">
        <label className="form-label">Subject</label>
        <input
          type="text"
          className="form-control"
          {...register("subject")}
        />
        {errors.subject && <small className="text-danger">{errors.subject.message}</small>}
      </div>

      {/* marksObtained */}
      <div className="mb-3">
        <label className="form-label">Marks Obtained</label>
        <input
          type="number"
          className="form-control"
          {...register("marksObtained", { valueAsNumber: true })}
        />
        {errors.marksObtained && <small className="text-danger">{errors.marksObtained.message}</small>}
      </div>

      {/* maxMarks */}
      <div className="mb-3">
        <label className="form-label">Max Marks</label>
        <input
          type="number"
          className="form-control"
          {...register("maxMarks", { valueAsNumber: true })}
        />
        {errors.maxMarks && <small className="text-danger">{errors.maxMarks.message}</small>}
      </div>

      {/* semester */}
      <div className="mb-3">
        <label className="form-label">Semester</label>
        <input
          type="number"
          className="form-control"
          {...register("semester", { valueAsNumber: true })}
        />
        {errors.semester && <small className="text-danger">{errors.semester.message}</small>}
      </div>

      <button
        type="submit"
        className="btn btn-primary w-100"
        disabled={isPending}
      >
        Add Mark
      </button>

    </form>
  )
}

export default AddMarkForm