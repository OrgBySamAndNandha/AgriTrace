// src/App.jsx
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'

// Components (use lowercase folders to avoid case-sensitivity issues)
import Hero from './components/Hero'
import Features from './components/Features'
import FeaturesGrid from './Components/FeaturesGrid'
import HowItWorks from './Components/HowItWorks'
import HerbsDatabase from './Components/HerbsDatabase'

// Pages
import Register from './Pages/Register'
import Login from './Pages/Login'
import Dashboard from './Pages/Dashboard'
import Traceability from './Pages/Traceability' // add this file under src/pages/

export default function App() {
  return (
    <Router>
      <Routes>
        {/* Landing / main page */}
        <Route
          path="/"
          element={
            <div className="min-h-screen bg-gray-50 text-gray-900 antialiased">
              {/* Hero Section */}
              <Hero />

              {/* Main features */}
              <main className="max-w-6xl mx-auto py-20 px-6 md:px-12">
                <Features />
              </main>

              {/* Supply chain transparency grid */}
              <FeaturesGrid />

              {/* How it works */}
              <HowItWorks />

              {/* Footer */}
              <footer className="bg-white border-t mt-16">
                <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-600">
                  © {new Date().getFullYear()} Herb Track — React + Tailwind + GSAP
                </div>
              </footer>
            </div>
          }
        />

        {/* Auth pages */}
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />

        {/* Dashboard (after login) */}
        <Route path="/dashboard" element={<Dashboard />} />

        {/* Herbs Database page */}
        <Route path="/herbs" element={<HerbsDatabase />} />

        {/* Traceability page */}
        <Route path="/traceability" element={<Traceability />} />

        {/* Redirects / 404 */}
        <Route path="/home" element={<Navigate to="/" replace />} />
        <Route path="*" element={<div className="min-h-screen flex items-center justify-center">404 — Page not found</div>} />
      </Routes>
    </Router>
  )
}