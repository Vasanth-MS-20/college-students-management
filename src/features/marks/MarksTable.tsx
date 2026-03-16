import { useState } from "react"
import { useDebounce } from "@/hooks/useDebounce"
import DataTable from "@/components/ui/DataTable"
import { marksColumns } from "./marks.columnsDef"
import { useGetMarksTabledData } from "./marks.api"
import type { Mark } from "./mark.types"
import AddMarkModal from "./AddMarkModal"
import { PermissionGate } from "@/auth/PermissionGate"

const MarksTable = () => {

  const [page, setPage] = useState(1)
  const [limit, setLimit] = useState(5)
  const [search, setSearch] = useState("")
  const [sort] = useState<keyof Mark>("id")
  const [order, setOrder] = useState<"asc" | "desc">("asc")

  const debouncedSearch = useDebounce(search, 500)

  const { data, isLoading } = useGetMarksTabledData({
    page,
    limit,
    debouncedSearch,
    sort,
    order,
  })

  const totalPages = Math.ceil((data?.total as number) / limit)

  return (
    <>
      <h2>Marks</h2>

      <div className="d-flex justify-content-between mb-3">
        <input
          type="search"
          className="form-control w-50"
          placeholder="Search subject..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <PermissionGate permission="MARKS:CREATE">
          <AddMarkModal />
        </PermissionGate>
      </div>

            {isLoading && <div className="d-flex h-100 justify-content-center align-items-center gap-3">
              <div className="spinner-border text-primary" role="status">
                <span className="visually-hidden">Loading...</span>
              </div>
            </div>}
      
            {(!isLoading && marksColumns && data) && <DataTable columns={marksColumns} data={data?.marksData as Mark[]} />}
            <div className="d-flex justify-content-center align-items-center gap-3">
              <button onClick={()=> setPage(page - 1)} disabled={page === 1} className="btn btn-sm btn-dark">Previous</button>
              <div>Page {page} of {totalPages}</div>
              <button onClick={()=> setPage(page + 1)} disabled={page === totalPages} className="btn btn-sm btn-dark">Next</button>
            </div>
      
            <div className="row mt-4">
              <div className="col-4 pe-1">
                  <select name="" id="" className="form-select" onChange={(e)=> setLimit(Number(e.target.value))}>
                    <option value="2">2</option>
                    <option value="5">5</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                    <option value="40">40</option>
                    <option value="50">50</option>
                  </select>
              </div>
              <div className="col-4 px-2">
                  <select name="" id="" className="form-select" value={order} onChange={(e)=> setOrder(e.target.value as "asc" | "desc")}>
                    <option value="asc">Asc</option>
                    <option value="desc">Desc</option>
                  </select>
              </div>
              <div className="col-4 ps-1">
                  {/* {sort.map()} */}
              </div>
            </div>
    </>
  )
}

export default MarksTable