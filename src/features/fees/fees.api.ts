import { useApiFetch } from "@/libs/useApiFetch"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { type Fee } from "./fee.types"

const baseUrl = "http://localhost:3001/fees"

export const useGetFeesTabledData = ({
  page,
  limit,
  debouncedSearch: search,
  sort,
  order,
}: {
  page: number
  limit: number
  debouncedSearch: string
  sort: keyof Fee
  order: "asc" | "desc"
}) => {

  page = search.length > 0 ? 1 : page

  return useQuery({
    queryKey: ["fees", page, limit, search, sort, order],
    queryFn: async () => {

      const res = await fetch(
        `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`
      )

      if (!res.ok) throw new Error("Failed")

      const feeData = await res.json()

      return {
        feeData,
        total: Number(res.headers.get("X-Total-Count")),
      }
    },
    placeholderData: (prev) => prev,
  })
}

export const useGetFeeById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["fees", id],
    queryFn: () => apiFetch(`${baseUrl}/${id}`, { method: "GET" }),
    enabled: !!id,
  })
}

export const useCreateFee = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: Omit<Fee, "id">) =>
      apiFetch(baseUrl, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  })
}

export const useUpdateFee = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, feeData }: { id: number; feeData: Fee }) =>
      apiFetch(`${baseUrl}/${id}`, {
        method: "PUT",
        body: JSON.stringify(feeData),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  })
}

export const useDeleteFee = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch(`${baseUrl}/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["fees"] }),
  })
}