import React from 'react'
import PublicLayout from '../../layouts/PublicLayout'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function StaffLogin(){
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Staff Login</h1>
        <div className="card space-y-4">
          <Input label="Staff Email" type="email" />
          <Input label="Password" type="password" />
          <Button>Login as Staff</Button>
        </div>
      </div>
    </PublicLayout>
  )
}
