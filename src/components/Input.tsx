import React from 'react'

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & { label?: string }

export default function Input({ label, ...props }: InputProps) {
  return (
    <label className="flex flex-col text-sm text-gray-700">
      {label && <span className="mb-1">{label}</span>}
      <input {...props} className="p-2 border rounded-md focus:ring-2 focus:ring-primary focus:border-transparent" />
    </label>
  )
}
