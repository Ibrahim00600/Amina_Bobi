import React from 'react'
import { Link } from 'react-router-dom'
import PublicLayout from '../layouts/PublicLayout'
import Input from '../components/Input'
import Button from '../components/Button'

export default function Login(){
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Customer Login</h1>
        <div className="card space-y-4">
          <Input label="Email" type="email" />
          <Input label="Password" type="password" />
          <div className="flex items-center justify-between">
            <Button>Login</Button>
            <Link to="/forgot-password" className="text-sm text-primary">Forgot password?</Link>
          </div>
          <p className="text-sm text-gray-600">Don't have an account? <Link to="/register" className="text-primary">Register</Link></p>
        </div>
      </div>
    </PublicLayout>
  )
}
