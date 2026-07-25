import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import AdminDashboard from './pages/admin/Dashboard'
import Customers from './pages/admin/Customers'
import JokePage from './pages/Joke'
import AdminLayout from './layouts/AdminLayout'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/joke" element={<JokePage />} />

      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="customers" element={<Customers />} />
      </Route>

      <Route path="*" element={<Home />} />
    </Routes>
  )
}
