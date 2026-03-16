import { useGetDocuments } from "./documents.api";
import { documentsColumns } from "./documents.columnsDef";
import DataTable from "@/components/ui/DataTable";

const DocumentsTable = () => {
  const { data, isLoading, isFetching, isPending } = useGetDocuments()

const groupedStudents = Object.values(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  (data ?? []).reduce((acc: any, doc: any) => {

    if (!acc[doc.studentId]) {
      acc[doc.studentId] = {
        studentId: doc.studentId,
        studentName: doc.content.studentName,
        bonafide: null,
        tc: null,
        marksheet: null
      }
    }

    if (doc.documentType === "BONAFIDE") {
      acc[doc.studentId].bonafide = doc
    }

    if (doc.documentType === "TRANSFER_CERTIFICATE") {
      acc[doc.studentId].tc = doc
    }

    if (doc.documentType === "MARKSHEET") {
      acc[doc.studentId].marksheet = doc
    }

    return acc

  }, {})
)

  return (
    <>
      <h2>Students Documents</h2>

      {isLoading && <div>Loading...</div>}
      {isPending && <div>Pending...</div>}
      {isFetching && <div className="text-center h5 my-4">Fetching Data. Please Wait...</div>}

      {(data && !isLoading && !isPending && !isFetching) && <DataTable columns={documentsColumns} data={groupedStudents} />}
    </>
  );
};

export default DocumentsTable;
