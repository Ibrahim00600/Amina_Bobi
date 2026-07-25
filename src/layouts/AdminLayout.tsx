import React from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import TopNav from '../components/TopNav'

export default function AdminLayout(){
  return (
    <div className="app-layout">
      <Sidebar />
      <div className="flex-1">
        <TopNav />
        <main className="main-content">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
