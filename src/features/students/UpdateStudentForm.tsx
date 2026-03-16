import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { updateStudentSchema } from "./updateStudent.schema"
import type { Student } from "./student.types"
import { useUpdateStudent } from "./students.api"

type Props = {
  student: Student
  closeModal: () => void
}

const UpdateStudentForm = ({ student, closeModal }: Props) => {

  const { mutate, isPending } = useUpdateStudent()

  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm({
    resolver: zodResolver(updateStudentSchema),
    defaultValues: student
  })

  const onSubmit = (data: updateStudentSchema) => {

    mutate(
      {
        id: student.id,
        data
      },
      {
        onSuccess: () => closeModal()
      }
    )
  }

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
        className="btn btn-warning w-100"
        disabled={isPending}
      >
        Update Student
      </button>

    </form>
  )
}

export default UpdateStudentForm