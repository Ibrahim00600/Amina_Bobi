import React from 'react'

export default function Badge({ children, color = 'green' }: { children: React.ReactNode; color?: string }) {
  const bg = color === 'green' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-700'
  return <span className={`px-2 py-1 rounded-full text-xs font-semibold ${bg}`}>{children}</span>
}
