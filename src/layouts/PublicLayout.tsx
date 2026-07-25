import React from 'react'
import { Link } from 'react-router-dom'

export default function PublicLayout({ children }: { children: React.ReactNode }){
  return (
    <div>
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto p-4 flex items-center justify-between">
          <Link to="/" className="text-2xl font-bold text-primary">MicroFund</Link>
          <div className="space-x-4 hidden sm:block">
            <Link to="/loan-products" className="text-sm text-gray-700">Loan Products</Link>
            <Link to="/savings-products" className="text-sm text-gray-700">Savings</Link>
            <Link to="/how-it-works" className="text-sm text-gray-700">How it Works</Link>
            <Link to="/faqs" className="text-sm text-gray-700">FAQs</Link>
            <Link to="/contact" className="text-sm text-gray-700">Contact</Link>
            <Link to="/register" className="text-sm text-primary font-medium">Register</Link>
            <Link to="/login" className="text-sm border px-3 py-1 rounded">Login</Link>
          </div>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">{children}</main>

      <footer className="border-t mt-12 p-6 text-center text-sm text-gray-600">© {new Date().getFullYear()} MicroFund</footer>
    </div>
  )
}
