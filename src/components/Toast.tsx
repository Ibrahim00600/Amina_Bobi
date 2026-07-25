import React from 'react'

export default function Toast({ message }: { message: string }){
  if(!message) return null
  return (
    <div className="fixed top-6 right-6 bg-white border p-3 rounded shadow-md">{message}</div>
  )
}
