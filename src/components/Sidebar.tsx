import React from 'react'

export default function Sidebar(){
  return (
    <aside className="w-64 bg-white border-r min-h-screen p-4 hidden md:block">
      <div className="mb-6 text-2xl font-bold text-primary">MicroFund</div>
      <nav className="space-y-2">
        <a href="/admin" className="block py-2 px-3 rounded hover:bg-gray-50">Dashboard</a>
        <a href="/admin/customers" className="block py-2 px-3 rounded hover:bg-gray-50">Customers</a>
        <a href="/joke" className="block py-2 px-3 rounded hover:bg-gray-50">Joke Demo</a>
      </nav>
    </aside>
  )
}
