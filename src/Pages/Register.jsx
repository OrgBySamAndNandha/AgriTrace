// src/pages/Register.jsx
import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ name: '', email: '', password: '' })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  function validate() {
    if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
      return 'Please fill all fields'
    }
    if (form.password.length < 6) return 'Password must be at least 6 characters'
    // simple email check
    if (!/\S+@\S+\.\S+/.test(form.email)) return 'Enter a valid email'
    return ''
  }

  function handleSubmit(e) {
    e.preventDefault()
    const v = validate()
    if (v) { setError(v); return }
    setError('')
    setLoading(true)

    // mock register: save to localStorage
    setTimeout(() => {
      const users = JSON.parse(localStorage.getItem('ht_users') || '[]')
      if (users.find(u => u.email === form.email)) {
        setError('Email already registered. Please login.')
        setLoading(false)
        return
      }
      users.push({ id: Date.now(), name: form.name, email: form.email, password: form.password })
      localStorage.setItem('ht_users', JSON.stringify(users))
      setLoading(false)
      // redirect to dashboard
      navigate('/dashboard')
    }, 800)
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-emerald-50 px-6 py-12">
      <div className="max-w-md w-full bg-white rounded-xl shadow-lg p-6">
        <h2 className="text-2xl font-semibold text-emerald-800 mb-3">Create an account</h2>
        <p className="text-sm text-gray-500 mb-4">Register to start using HerbTrack — it’s free.</p>

        {error && <div className="bg-red-50 text-red-700 p-2 rounded mb-4">{error}</div>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <input name="name" value={form.name} onChange={handleChange} placeholder="Full name" className="w-full border rounded-lg px-3 py-2" />
          <input name="email" value={form.email} onChange={handleChange} placeholder="Email address" className="w-full border rounded-lg px-3 py-2" />
          <input name="password" value={form.password} onChange={handleChange} placeholder="Password" type="password" className="w-full border rounded-lg px-3 py-2" />
          <button type="submit" disabled={loading} className="w-full bg-emerald-700 text-white py-2 rounded-lg shadow">
            {loading ? 'Creating...' : 'Create account'}
          </button>
        </form>

        <div className="text-sm text-gray-500 mt-4">
          Already have an account? <Link to="/login" className="text-emerald-700 hover:underline">Sign in</Link>
        </div>
      </div>
    </div>
  )
}
