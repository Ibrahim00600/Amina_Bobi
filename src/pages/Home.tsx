import React from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-semibold">MicroFund — Demo</h1>
        <p className="text-muted mt-2">Responsive admin dashboard demo integrated into the Amina_Bobi repo.</p>
      </header>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card">
          <h2 className="text-xl font-medium">Admin Dashboard</h2>
          <p className="mt-2 text-sm text-gray-600">Contains KPI cards, charts and recent activity.</p>
          <div className="mt-4">
            <Link to="/admin" className="inline-block bg-primary text-white px-4 py-2 rounded">Open Admin</Link>
          </div>
        </div>

        <div className="card">
          <h2 className="text-xl font-medium">Random Joke Generator</h2>
          <p className="mt-2 text-sm text-gray-600">A simple demo that fetches jokes from JokeAPI.</p>
          <div className="mt-4">
            <Link to="/joke" className="inline-block bg-primary text-white px-4 py-2 rounded">Open Joke Demo</Link>
          </div>
        </div>
      </section>

      <footer className="mt-8 text-sm text-gray-500">Ready to deploy to Vercel. Use the repository import in Vercel to deploy.</footer>
    </div>
  )
}
