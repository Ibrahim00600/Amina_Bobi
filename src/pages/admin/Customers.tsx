import React from 'react'

const sampleCustomers = [
  {id:1,name:'Amina K',phone:'+254700000001',balance:1200},
  {id:2,name:'Bobi L',phone:' +254700000002',balance:2500}
]

export default function Customers(){
  return (
    <div className="max-w-4xl">
      <h1 className="text-2xl font-semibold mb-4">Customers</h1>
      <div className="card">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="text-left text-gray-600">
              <th className="py-2">Name</th>
              <th className="py-2">Phone</th>
              <th className="py-2">Balance</th>
            </tr>
          </thead>
          <tbody>
            {sampleCustomers.map(c=> (
              <tr key={c.id}>
                <td className="py-2">{c.name}</td>
                <td className="py-2">{c.phone}</td>
                <td className="py-2">${c.balance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
