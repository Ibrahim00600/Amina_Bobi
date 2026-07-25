import React from 'react'
import PublicLayout from '../../layouts/PublicLayout'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function ForgotPassword(){
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Forgot Password</h1>
        <div className="card space-y-4">
          <Input label="Email" type="email" />
          <Button>Send Reset Link</Button>
        </div>
      </div>
    </PublicLayout>
  )
}
