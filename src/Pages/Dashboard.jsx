// src/pages/Dashboard.jsx
import React from 'react'
import { useNavigate } from 'react-router-dom'

export default function Dashboard() {
  const navigate = useNavigate()
  const token = JSON.parse(localStorage.getItem('ht_token') || 'null')

  function handleLogout() {
    localStorage.removeItem('ht_token')
    navigate('/')
  }

  if (!token) {
    // not logged in — redirect to login
    navigate('/login')
    return null
  }

  return (
    <div className="min-h-screen bg-emerald-50 p-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow p-6">
        <div className="flex justify-between items-start">
          <div>
            <h1 className="text-2xl font-bold text-emerald-800">Welcome, {token.name}</h1>
            <p className="text-sm text-gray-600">This is a demo dashboard. Hook this up to your real backend later.</p>
          </div>
          <div>
            <button onClick={handleLogout} className="px-4 py-2 bg-rose-600 text-white rounded-md">Sign out</button>
          </div>
        </div>

        <div className="mt-6">
          <p className="text-gray-700">Quick links:</p>
          <ul className="list-disc ml-6 mt-2 text-emerald-700">
            <li><button onClick={() => navigate('/herbs')} className="underline">Open Herbs Database</button></li>
            <li>QR Scanner (coming)</li>
            <li>Profile / Settings (coming)</li>
          </ul>
        </div>
      </div>
    </div>
  )
}
