import { useState } from "react"
import DataTable from "@/components/ui/DataTable"
import { feesColumns } from "./fees.columnsDef"
import { useGetFeesTabledData } from "./fees.api"
import { useDebounce } from "@/hooks/useDebounce"
import type { Fee } from "./fee.types"
import AddFeeModal from "./AddFeeModal"
import { PermissionGate } from "@/auth/PermissionGate"

const FeesTable = () => {

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [search, setSearch] = useState("")
  const [sort] = useState<keyof Fee>("studentId")
  const [order, setOrder] = useState<"asc" | "desc">("asc")

  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading } = useGetFeesTabledData({
    page,
    limit,
    debouncedSearch,
    sort,
    order,
  })

  const totalPages = Math.ceil((data?.total as number) / limit)

  return (
    <>
      <h2>Fees</h2>

      {/* Search + Add */}
      <div className="mb-3 d-flex justify-content-between align-items-center">

        <input
          type="search"
          value={search}
          placeholder="Search Student"
          className="form-control w-50"
          onChange={(e) => setSearch(e.target.value)}
        />

        <PermissionGate permission="FEE:CREATE">
          <AddFeeModal />
        </PermissionGate>

      </div>

      {/* Loader */}
      {isLoading && (
        <div className="d-flex h-100 justify-content-center align-items-center">
          <div className="spinner-border text-primary"></div>
        </div>
      )}

      {/* Table */}
      {!isLoading && data && (
        <DataTable
          columns={feesColumns}
          data={data.feeData as Fee[]}
        />
      )}

      {/* Pagination */}
      <div className="d-flex justify-content-center align-items-center gap-3 mt-3">

        <button
          onClick={() => setPage(page - 1)}
          disabled={page === 1}
          className="btn btn-sm btn-dark"
        >
          Previous
        </button>

        <div>
          Page {page} of {totalPages}
        </div>

        <button
          onClick={() => setPage(page + 1)}
          disabled={page === totalPages}
          className="btn btn-sm btn-dark"
        >
          Next
        </button>

      </div>

      {/* Limit + Sort */}
      <div className="row mt-4">

        <div className="col-4">

          <select
            className="form-select"
            value={limit}
            onChange={(e) => setLimit(Number(e.target.value))}
          >
            <option value="5">5</option>
            <option value="10">10</option>
            <option value="20">20</option>
            <option value="50">50</option>
          </select>

        </div>

        <div className="col-4">

          <select
            className="form-select"
            value={order}
            onChange={(e) =>
              setOrder(e.target.value as "asc" | "desc")
            }
          >
            <option value="asc">Asc</option>
            <option value="desc">Desc</option>
          </select>

        </div>

      </div>
    </>
  )
}

export default FeesTable