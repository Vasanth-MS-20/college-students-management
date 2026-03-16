import { useQuery } from "@tanstack/react-query"
import { useApiFetch } from "@/libs/useApiFetch"
import { type DocumentOfStudent } from "./documents.types"

const baseUrl = "http://localhost:3001/documents"

export const useGetDocuments = () => {

  const { apiFetch } = useApiFetch()

  return useQuery({
    queryKey: ["documents"],
    queryFn: () => apiFetch<DocumentOfStudent[]>(baseUrl),
    placeholderData: []
  })
}