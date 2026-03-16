const API = "http://localhost:3001"

export const fetchDashboardData = async () => {
  const [students, fees, marks, documents] = await Promise.all([
    fetch(`${API}/students`).then(res => res.json()),
    fetch(`${API}/fees`).then(res => res.json()),
    fetch(`${API}/marks`).then(res => res.json()),
    fetch(`${API}/documents`).then(res => res.json())
  ])

  return { students, fees, marks, documents }
}