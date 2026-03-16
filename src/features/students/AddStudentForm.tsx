import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { addStudentSchema, type AddStudentSchema } from "./addStudent.schema"
import { useCreateStudent } from "./students.api"
import { useEffect } from "react"

type Props = {
  closeModal: () => void,
  fixResetOnAdd?: boolean
}

const AddStudentForm = ({ closeModal, fixResetOnAdd }: Props) => {

  const { mutate, isPending } = useCreateStudent()

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<AddStudentSchema>({
    resolver: zodResolver(addStudentSchema)
  })

  const onSubmit = (data: AddStudentSchema) => {
    
    mutate(data,{
      onSuccess: () => {
        closeModal()
      }
    })
  }

  useEffect(() => {
    if (fixResetOnAdd || !fixResetOnAdd) {
      reset()
    }
  }, [fixResetOnAdd, reset])

  return (
    <form onSubmit={handleSubmit(onSubmit)}>

      <div className="mb-2">
        <input
          {...register("name")}
          className="form-control"
          placeholder="Name"
        />
        {errors.name && <small className="text-danger">{errors.name.message}</small>}
      </div>

      <div className="mb-2">
        <input
          {...register("rollNumber")}
          className="form-control"
          placeholder="Roll Number"
        />
        {errors.rollNumber && <small className="text-danger">{errors.rollNumber.message}</small>}
      </div>

      <div className="mb-2">
        <input
          {...register("department")}
          className="form-control"
          placeholder="Department"
        />
        {errors.department && <small className="text-danger">{errors.department.message}</small>}
      </div>

      <div className="mb-2">
        <input
          type="number"
          {...register("year",{valueAsNumber:true})}
          className="form-control"
          placeholder="Year"
        />
        {errors.year && <small className="text-danger">{errors.year.message}</small>}
      </div>

      <div className="mb-2">
        <input
          {...register("email")}
          className="form-control"
          placeholder="Email"
        />
        {errors.email && <small className="text-danger">{errors.email.message}</small>}
      </div>

      <div className="mb-2">
        <input
          {...register("phone")}
          className="form-control"
          placeholder="Phone"
        />
        {errors.phone && <small className="text-danger">{errors.phone.message}</small>}
      </div>

      <div className="mb-3">
        <input
          {...register("address")}
          className="form-control"
          placeholder="Address"
        />
        {errors.address && <small className="text-danger">{errors.address.message}</small>}
      </div>

      <button
        className="btn btn-primary w-100"
        disabled={isPending}
      >
        Create Student
      </button>

    </form>
  )
}

export default AddStudentForm