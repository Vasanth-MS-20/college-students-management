import { type ColumnDef } from "@tanstack/react-table";
import { type Student } from "./student.types";
import { BiSort } from "react-icons/bi";
import UpdateStudentModal from "./UpdateStudentModal";
import DeleteStudentModal from "./DeleteStudentModal";
import { PermissionGate } from "@/auth/PermissionGate";

export const studentsColumns: ColumnDef<Student>[] = [
  {
    accessorKey: "name",
    header: ({ column }) => (
      <span
        className="d-flex gap-2 align-items-center"
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Name <BiSort />
      </span>
    ),
  },

  {
    accessorKey: "rollNumber",
    header: "Roll Number",
  },

  {
    accessorKey: "department",
    header: "Department",
  },

  {
    accessorKey: "year",
    header: "Year",
  },

  {
    accessorKey: "email",
    header: "Email",
  },

  {
    id: "actions",
    header: "Actions",
    enableSorting: false,
    cell: ({ row }) => {
      const student = row.original;

      return (
        <div className="d-flex gap-2">
          <PermissionGate permission="STUDENT:UPDATE">
            <UpdateStudentModal student={student} />
          </PermissionGate>
          <PermissionGate permission="STUDENT:DELETE">
            <DeleteStudentModal studentId={student.id} />
          </PermissionGate>
        </div>
      );
    },
  },
];
