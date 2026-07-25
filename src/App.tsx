import React from 'react'
import { Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import About from './pages/About'
import LoanProducts from './pages/LoanProducts'
import SavingsProducts from './pages/SavingsProducts'
import HowItWorks from './pages/HowItWorks'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import Login from './pages/auth/Login'
import StaffLogin from './pages/auth/StaffLogin'
import Register from './pages/auth/Register'
import ForgotPassword from './pages/auth/ForgotPassword'
import ResetPassword from './pages/auth/ResetPassword'
import Profile from './pages/Profile'

import AdminLayout from './layouts/AdminLayout'
import AdminDashboard from './pages/admin/Dashboard'
import Customers from './pages/admin/Customers'
import JokePage from './pages/Joke'

export default function App(){
  return (
    <Routes>
      {/* Public site */}
      <Route path="/" element={<HomePage />} />
      <Route path="/about" element={<About />} />
      <Route path="/loan-products" element={<LoanProducts />} />
      <Route path="/savings-products" element={<SavingsProducts />} />
      <Route path="/how-it-works" element={<HowItWorks />} />
      <Route path="/faqs" element={<FAQs />} />
      <Route path="/contact" element={<Contact />} />

      {/* Auth */}
      <Route path="/login" element={<Login />} />
      <Route path="/login/staff" element={<StaffLogin />} />
      <Route path="/register" element={<Register />} />
      <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/reset-password" element={<ResetPassword />} />
      <Route path="/profile" element={<Profile />} />

      {/* Joke demo */}
      <Route path="/joke" element={<JokePage />} />

      {/* Admin nested */}
      <Route path="/admin" element={<AdminLayout />}>
        <Route index element={<AdminDashboard />} />
        <Route path="customers" element={<Customers />} />
      </Route>

      <Route path="*" element={<HomePage />} />
    </Routes>
  )
}
