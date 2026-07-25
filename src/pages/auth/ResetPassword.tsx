import React from 'react'
import PublicLayout from '../../layouts/PublicLayout'
import Input from '../../components/Input'
import Button from '../../components/Button'

export default function ResetPassword(){
  return (
    <PublicLayout>
      <div className="max-w-md mx-auto">
        <h1 className="text-2xl font-semibold mb-4">Reset Password</h1>
        <div className="card space-y-4">
          <Input label="New Password" type="password" />
          <Input label="Confirm Password" type="password" />
          <Button>Reset Password</Button>
        </div>
      </div>
    </PublicLayout>
  )
}
