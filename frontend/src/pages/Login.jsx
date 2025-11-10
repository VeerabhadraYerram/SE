import { useState } from 'react'
import { useForm } from 'react-hook-form'
import api from '../lib/axios'
import { useAuthStore } from '../store/authStore'
import { useNavigate } from 'react-router-dom'

export default function Login() {
  const { register, handleSubmit } = useForm()
  const setAuth = useAuthStore(state => state.setAuth)
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function onSubmit(values) {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.post('/api/auth/login', values)
      setAuth({ token: data.token, user: data.user })
      navigate('/')
    } catch (err) {
      setError(err.response?.data?.error || 'Login failed')
    } finally {
      setLoading(false)
    }
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-3">
      <h1 className="text-xl font-semibold">Login</h1>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      <input className="border rounded px-3 py-2 w-full" placeholder="Email" {...register('email', { required: true })} />
      <input className="border rounded px-3 py-2 w-full" type="password" placeholder="Password" {...register('password', { required: true })} />
      <button 
        className="bg-blue-600 text-white px-4 py-2 rounded disabled:opacity-50" 
        type="submit" 
        disabled={loading}
      >
        {loading ? 'Logging in...' : 'Login'}
      </button>
    </form>
  )
}
