import React from 'react'
import PublicLayout from '../../layouts/PublicLayout'

export default function Profile(){
  return (
    <PublicLayout>
      <div className="max-w-3xl mx-auto">
        <h1 className="text-2xl font-semibold mb-4">My Profile</h1>
        <div className="card">
          <p className="text-gray-700">Profile details and KYC documents go here.</p>
        </div>
      </div>
    </PublicLayout>
  )
}
