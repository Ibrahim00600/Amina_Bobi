import React from 'react'
import KPICard from '../../components/KPICard'
import ChartCard from '../../components/ChartCard'

export default function AdminDashboard(){
  return (
    <div className="max-w-7xl">
      <h1 className="text-2xl font-semibold mb-4">Dashboard</h1>

      <section className="kpi-grid mb-4">
        <KPICard title="Total Customers" value="1,248" delta="+3.2%" />
        <KPICard title="Active Loans" value="312" delta="+1.1%" />
        <KPICard title="Pending Applications" value="24" delta="-0.4%" />
        <KPICard title="Overdue Loans" value="12" delta="+0.5%" />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <ChartCard />
        <div className="card">
          <h4 className="text-sm text-gray-500">Recent Applications</h4>
          <table className="min-w-full mt-2 text-sm">
            <thead>
              <tr className="text-left text-gray-600">
                <th className="py-2">Customer</th>
                <th className="py-2">Product</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Amina K.</td>
                <td className="py-2">Small Business</td>
                <td className="py-2">$1,200</td>
                <td className="py-2">Pending</td>
              </tr>
              <tr>
                <td className="py-2">Bobi L.</td>
                <td className="py-2">Agriculture</td>
                <td className="py-2">$2,500</td>
                <td className="py-2">Approved</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
