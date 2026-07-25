import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger'
}

export default function Button({ variant = 'primary', className = '', ...props }: ButtonProps) {
  const base = 'px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2'
  const variants: Record<string, string> = {
    primary: 'bg-primary text-white hover:bg-blue-600 focus:ring-primary',
    secondary: 'bg-white text-primary border border-gray-200 hover:bg-gray-50 focus:ring-primary',
    ghost: 'bg-transparent text-primary hover:bg-gray-50',
    danger: 'bg-red-600 text-white hover:bg-red-700'
  }

  return <button className={`${base} ${variants[variant]} ${className}`} {...props} />
}
