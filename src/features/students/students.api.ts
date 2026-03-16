import { useApiFetch } from "@/libs/useApiFetch"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import type { Student } from "./student.types"

const baseUrl = "http://localhost:3001/students"

export const useGetAllStudents = () => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["students"],
    queryFn: async () => apiFetch<Student[]>(baseUrl),
    placeholderData: []
  })
}

export const useGetStudentById = (id: number) => {
  const { apiFetch } = useApiFetch()
  return useQuery({
    queryKey: ["students", id],
    queryFn: async () => apiFetch(`${baseUrl}/${id}`),
    enabled: !!id
  })
}

export const useGetStudentsTableData = ({
  page,
  limit,
  debouncedSearch: search,
  sort,
  order
}: {
  page: number
  limit: number
  debouncedSearch: string
  sort: keyof Student
  order: "asc" | "desc"
}) => {

  page = search.length > 0 ? 1 : page

  return useQuery({
    queryKey: ["students", page, limit, search, sort, order],
    queryFn: async () => {

      const res = await fetch(
        `${baseUrl}?_page=${page}&_limit=${limit}&q=${search}&_sort=${sort}&_order=${order}`,
        { method: "GET" }
      )

      if (!res.ok) throw new Error("Failed")

      const studentData = await res.json()

      return {
        studentData,
        total: Number(res.headers.get("X-Total-Count"))
      }
    },
    placeholderData: (prev) => prev
  })
}

export const useCreateStudent = () => {

  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (data: Omit<Student,"id">) =>
      apiFetch(baseUrl,{
        method:"POST",
        body:JSON.stringify(data)
      }),
    onSuccess: () =>
      qc.invalidateQueries({queryKey:["students"]})
  })
}

export const useUpdateStudent = () => {

  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: ({id,data}:{id:number,data:Student}) =>
      apiFetch(`${baseUrl}/${id}`,{
        method:"PUT",
        body:JSON.stringify(data)
      }),
    onSuccess: () =>
      qc.invalidateQueries({queryKey:["students"]})
  })
}

export const useDeleteStudent = () => {

  const { apiFetch } = useApiFetch()
  const qc = useQueryClient()

  return useMutation({
    mutationFn: (id:number) =>
      apiFetch(`${baseUrl}/${id}`,{
        method:"DELETE"
      }),
    onSuccess: () =>
      qc.invalidateQueries({queryKey:["students"]})
  })
}