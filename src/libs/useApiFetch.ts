import { useAuth } from '@clerk/react'

export const useApiFetch = () => {
  const { getToken } = useAuth()

  const apiFetch = async <T>(
    url: string,
    options?: RequestInit     
  ): Promise<T> => {
    const token = await getToken()

    const controller = new AbortController()

    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      credentials: 'include',
      headers: {
        'Content-Type': 'application/json',
        Authorization: token ? `Bearer ${token}` : '',
      }
    })

    if (!res.ok) {
      throw new Error('API Error')
    }

    return res.json()
  }

  return { apiFetch }
}

