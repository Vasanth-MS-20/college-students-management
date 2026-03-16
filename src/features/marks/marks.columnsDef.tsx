import { type ColumnDef } from "@tanstack/react-table"
import { type Mark } from "./mark.types"
import UpdateMarkModal from "./UpdateMarkModal"
import DeleteMarkModal from "./DeleteMarkModal"
import { PermissionGate } from "@/auth/PermissionGate"

export const marksColumns: ColumnDef<Mark>[] = [
  {
    accessorKey: "studentId",
    header: "Student ID",
  },
  {
    accessorKey: "subject",
    header: "Subject",
  },
  {
    accessorKey: "marksObtained",
    header: "Marks",
  },
  {
    accessorKey: "maxMarks",
    header: "Max Marks",
  },
  {
    accessorKey: "semester",
    header: "Semester",
  },
  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    cell: ({ row }) => {
      const mark = row.original

      return (
        <div className="d-flex gap-2">
          <PermissionGate permission="MARKS:UPDATE">
            <UpdateMarkModal mark={mark} />
          </PermissionGate>
          <PermissionGate permission="MARKS:DELETE">
            <DeleteMarkModal markId={mark.id} />
          </PermissionGate>
        </div>
      )
    },
  },
]