import React from 'react'

export default function TopNav(){
  return (
    <header className="bg-white border-b p-4 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <button className="md:hidden p-2">☰</button>
        <div className="text-lg font-semibold">Admin</div>
      </div>

      <div className="flex items-center gap-3">
        <input placeholder="Search..." className="border rounded px-2 py-1 hidden sm:block" />
        <div className="w-8 h-8 rounded-full bg-gray-200" />
      </div>
    </header>
  )
}
