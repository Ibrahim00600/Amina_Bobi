import React from 'react'
import PublicLayout from '../../layouts/PublicLayout'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function Register(){
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Register</h1>
        <div className="card space-y-4">
          <Input label="Full name" />
          <Input label="Email" type="email" />
          <Input label="Phone" />
          <Input label="Password" type="password" />
          <Button>Register</Button>
        </div>
      </div>
    </PublicLayout>
  )
}
