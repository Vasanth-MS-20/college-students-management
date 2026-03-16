import { type ColumnDef } from "@tanstack/react-table";
import { PDFDownloadLink } from "@react-pdf/renderer";
import BonafidePdf from "./BonafidePdf";
import TcPdf from "./TcPdf";
import MarksheetPdf from "./MarksheetPdf";
import { PermissionGate } from "@/auth/PermissionGate";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export const documentsColumns: ColumnDef<any>[] = [
  {
    accessorKey: "studentId",
    header: "Student Id",
  },

  {
    accessorKey: "studentName",
    header: ({ column }) => (
      <span
        style={{ cursor: "pointer" }}
        onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
      >
        Student Name
      </span>
    ),
  },

  {
    id: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const s = row.original;

      return (
        <div className="d-flex gap-2">
          {s.bonafide && (
            <PermissionGate permission="DOCUMENT:READ">
              <PDFDownloadLink
                document={<BonafidePdf data={s.bonafide} />}
                fileName="bonafide.pdf"
                className="btn btn-sm btn-primary"
              >
                Bonafide
              </PDFDownloadLink>
            </PermissionGate>
          )}

          {s.tc && (
            <PermissionGate permission="DOCUMENT:READ">
              <PDFDownloadLink
                document={<TcPdf data={s.tc} />}
                fileName="tc.pdf"
                className="btn btn-sm btn-warning"
              >
                TC
              </PDFDownloadLink>
            </PermissionGate>
          )}

          {s.marksheet && (
            <PermissionGate permission="DOCUMENT:READ">
              <PDFDownloadLink
                document={<MarksheetPdf data={s.marksheet} />}
                fileName="marksheet.pdf"
                className="btn btn-sm btn-success"
              >
                Marksheet
              </PDFDownloadLink>
            </PermissionGate>
          )}
        </div>
      );
    },
  },
];
