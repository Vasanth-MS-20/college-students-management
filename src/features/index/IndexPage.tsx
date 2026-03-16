/* eslint-disable @typescript-eslint/no-explicit-any */

import { useEffect, useState } from "react"
import { fetchDashboardData } from "./index.service"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts"

const COLORS = ["#198754", "#dc3545"]

export default function Dashboard() {

  const [data, setData] = useState<any>(null)

  useEffect(() => {
    fetchDashboardData().then(res => {

      const totalStudents = res.students.length

      const totalFeesCollected = res.fees.reduce(
        (sum: number, f: any) => sum + f.paidAmount, 0
      )

      const totalFeesPending = res.fees.reduce(
        (sum: number, f: any) => sum + f.dueAmount, 0
      )

      const pendingDocuments = res.documents.length

      const avgMarks =
        res.marks.reduce(
          (sum: number, m: any) => sum + m.marksObtained,
          0
        ) / res.marks.length

      const avgMarksByDept = [
        {
          department: "CSE",
          averageMarks: avgMarks
        }
      ]

      const activities = [
        "Student Rahul added",
        "Fee payment updated",
        "Semester 4 marks uploaded"
      ]

      setData({
        totalStudents,
        totalFeesCollected,
        totalFeesPending,
        pendingDocuments,
        avgMarksByDept,
        activities
      })
    })
  }, [])

  if (!data) return <p>Loading...</p>

  const feeChartData = [
    { name: "Collected", value: data.totalFeesCollected },
    { name: "Pending", value: data.totalFeesPending }
  ]

  return (

    <div className="container mt-4">

      <h3 className="mb-4">Dashboard</h3>

      {/* Metrics Cards */}

      <div className="row mb-4">

        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <h6>Total Students</h6>
              <h4>{data.totalStudents}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <h6>Fees Collected</h6>
              <h4>₹{data.totalFeesCollected}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <h6>Fees Pending</h6>
              <h4>₹{data.totalFeesPending}</h4>
            </div>
          </div>
        </div>

        <div className="col-md-3">
          <div className="card text-center shadow-sm">
            <div className="card-body">
              <h6>Documents</h6>
              <h4>{data.pendingDocuments}</h4>
            </div>
          </div>
        </div>

      </div>


      {/* Charts */}

      <div className="row mb-4">

        {/* Fees Chart */}

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">

              <h5 className="card-title mb-3">
                Fees Overview
              </h5>

              <PieChart width={350} height={250}>
                <Pie
                  data={feeChartData}
                  dataKey="value"
                  outerRadius={80}
                >
                  {feeChartData.map((_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>

            </div>
          </div>
        </div>


        {/* Marks Chart */}

        <div className="col-md-6">
          <div className="card shadow-sm">
            <div className="card-body">

              <h5 className="card-title mb-3">
                Average Marks by Department
              </h5>

              <BarChart
                width={400}
                height={250}
                data={data.avgMarksByDept}
              >
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="averageMarks" fill="#0d6efd" />
              </BarChart>

            </div>
          </div>
        </div>

      </div>


      {/* Recent Activities */}

      <div className="row">

        <div className="col-md-12">

          <div className="card shadow-sm">

            <div className="card-body">

              <h5 className="card-title mb-3">
                Recent Activities
              </h5>

              <ul className="list-group">

                {data.activities.map((act: string, i: number) => (
                  <li
                    key={i}
                    className="list-group-item"
                  >
                    {act}
                  </li>
                ))}

              </ul>

            </div>

          </div>

        </div>

      </div>

    </div>

  )
}