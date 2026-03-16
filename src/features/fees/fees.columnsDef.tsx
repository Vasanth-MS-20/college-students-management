import { type ColumnDef } from "@tanstack/react-table"
import { type Fee } from "./fee.types"
import ViewFeeModal from "./ViewFeeModal"
import UpdateFeeModal from "./UpdateFeeModal"
import DeleteFeeModal from "./DeleteFeeModal"
import { PermissionGate } from "@/auth/PermissionGate"

export const feesColumns: ColumnDef<Fee>[] = [

  {
    accessorKey: "studentId",
    header: "Student",
  },

  {
    accessorKey: "totalAmount",
    header: "Total Fee",
  },

  {
    accessorKey: "paidAmount",
    header: "Paid",
  },

  {
    accessorKey: "dueAmount",
    header: "Due",
  },

  {
    accessorKey: "paymentStatus",
    header: "Status",
  },

  {
    id: "actions",
    header: "Action",
    enableSorting: false,

    cell: ({ row }) => {

      const fee = row.original

      return (
        <div className="d-flex gap-2">

          <PermissionGate permission="FEE:READ">
            <ViewFeeModal fee={fee} />
          </PermissionGate>

          <PermissionGate permission="FEE:UPDATE">
            <UpdateFeeModal fee={fee} />
          </PermissionGate>

          <PermissionGate permission="FEE:DELETE">
            <DeleteFeeModal feeId={fee.id} /> 
          </PermissionGate>

        </div>
      )
    },
  },
]