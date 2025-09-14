// src/pages/Login.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Login() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    setError('')
    setLoading(true)
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('ht_users') || '[]')
      const user = users.find(u => u.email === form.email && u.password === form.password)
      if (!user) {
        setError('Invalid email or password.')
        setLoading(false)
        return
      }
      // store a simple token and redirect
      localStorage.setItem('ht_token', JSON.stringify({ id: user.id, name: user.name, email: user.email }))
      setLoading(false)
      navigate('/dashboard')
    }, 600)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-emerald-800 mb-3">Sign in</h2>
        <p className="text-sm text-gray-500 mb-4">Welcome back — sign in to your account.</p>

        {error && <div className="bg-red-50 text-red-700 p-2 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" className="w-full border rounded-lg px-3 py-2" />
          <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="w-full border rounded-lg px-3 py-2" />
          <button type="submit" disabled={loading} className="w-full bg-emerald-700 text-white py-2 rounded-lg shadow">
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="text-sm text-gray-500 mt-4">
          New here? <Link to="/register" className="text-emerald-700 hover:underline">Create an account</Link>
        </div>
      </div>
    </div>
  )
}
