import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateMarkSchema, type UpdateMarkSchema } from "./updateMark.schema"
import { useUpdateMark } from "./marks.api"
import { type Mark } from "./mark.types"
import { useEffect } from "react"

type Props = {
  selectedMark: Mark
  closeModal?: () => void
  hideErrors?: boolean
}

const UpdateMarkForm = ({ selectedMark, closeModal, hideErrors }: Props) => {

  const { mutate: updateMark, isPending } = useUpdateMark()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UpdateMarkSchema>({
    resolver: zodResolver(updateMarkSchema),
    defaultValues: selectedMark,
  })

  const onSubmit = (data: UpdateMarkSchema) => {
    updateMark(
      {
        id: selectedMark.id,
        markData: { ...data, id: selectedMark.id },
      },
      {
        onSuccess: () => {
          closeModal?.()
        },
      }
    )
  }

  useEffect(() => {
    if (hideErrors || !hideErrors) {
      reset()
    }
  }, [hideErrors, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <div className="mb-3">
        <label className="form-label">Student ID</label>
        <input
          type="number"
          className="form-control"
          {...register("studentId", { valueAsNumber: true })}
        />
        {errors.studentId && <small className="text-danger">{errors.studentId.message}</small>}
      </div>

      <div className="mb-3">
        <label className="form-label">Subject</label>
        <input
          type="text"
          className="form-control"
          {...register("subject")}
        />
        {errors.subject && <small className="text-danger">{errors.subject.message}</small>}
      </div>

      <div className="mb-3">
        <label className="form-label">Marks Obtained</label>
        <input
          type="number"
          className="form-control"
          {...register("marksObtained", { valueAsNumber: true })}
        />
        {errors.marksObtained && <small className="text-danger">{errors.marksObtained.message}</small>}
      </div>

      <div className="mb-3">
        <label className="form-label">Max Marks</label>
        <input
          type="number"
          className="form-control"
          {...register("maxMarks", { valueAsNumber: true })}
        />
        {errors.maxMarks && <small className="text-danger">{errors.maxMarks.message}</small>}
      </div>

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
        Update Mark
      </button>

    </form>
  )
}

export default UpdateMarkForm