import React from 'react'
import { Line } from 'react-chartjs-2'
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from 'chart.js'
ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

export default function ChartCard(){
  const data = {
    labels: ['Jan','Feb','Mar','Apr','May','Jun'],
    datasets: [
      { label: 'Repayments', data: [12000,15000,10000,17000,20000,22000], borderColor: '#0B6EF6', backgroundColor: 'rgba(11,110,246,0.08)', fill: true },
    ]
  }

  return (
    <div className="card">
      <h4 className="text-sm text-gray-500">Monthly Repayments</h4>
      <div className="mt-2">
        <Line data={data} />
      </div>
    </div>
  )
}
