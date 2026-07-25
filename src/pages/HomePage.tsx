import React from 'react'
import PublicLayout from '../layouts/PublicLayout'

export default function HomePage(){
  return (
    <PublicLayout>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-4xl font-bold">MicroFund</h1>
          <p className="mt-4 text-gray-700">A modern microfinance loan management system for community lenders.</p>
        </div>
        <div className="card">
          <h3 className="text-lg font-semibold">Get started</h3>
          <p className="mt-2 text-sm text-gray-600">Register as a customer or staff to begin.</p>
        </div>
      </section>
    </PublicLayout>
  )
}
