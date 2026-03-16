import { useApiFetch } from "@/libs/useApiFetch"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import type { Mark } from "./mark.types"

const baseUrl = "http://localhost:3001/marks"

export const useGetAllMarks = () => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["marks"],
    queryFn: () => apiFetch(baseUrl, { method: "GET" }),
    placeholderData: [],
  })
}

export const useGetMarkById = (id: number) => {
  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["marks", id],
    queryFn: () => apiFetch(`${baseUrl}/${id}`, { method: "GET" }),
    enabled: !!id,
  })
}

export const useGetMarksTabledData = ({
  page,
  limit,
  debouncedSearch: search,
  sort,
  order,
}: {
  page: number
  limit: number
  debouncedSearch: string
  sort: keyof Mark
  order: "asc" | "desc"
}) => {

  page = search.length > 0 ? 1 : page

  return useQuery({
    queryKey: ["marks", page, limit, search, sort, order],
    queryFn: async () => {

      const res = await fetch(
        `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`
      )

      if (!res.ok) throw new Error("Failed")

      const marksData = await res.json()

      return {
        marksData,
        total: Number(res.headers.get("X-Total-Count")),
      }
    },
    placeholderData: (prev) => prev,
  })
}

export const useCreateMark = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: Omit<Mark, "id">) =>
      apiFetch(baseUrl, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marks"] }),
  })
}

export const useUpdateMark = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({ id, markData }: { id: number; markData: Mark }) =>
      apiFetch(`${baseUrl}/${id}`, {
        method: "PUT",
        body: JSON.stringify(markData),
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marks"] }),
  })
}

export const useDeleteMark = () => {
  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      apiFetch(`${baseUrl}/${id}`, {
        method: "DELETE",
      }),
    onSuccess: () => qc.invalidateQueries({ queryKey: ["marks"] }),
  })
}