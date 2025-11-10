import { useForm } from 'react-hook-form'
import api from '../lib/axios'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const { register, handleSubmit } = useForm({ defaultValues: { role: 'buyer' }})
  const navigate = useNavigate()

  async function onSubmit(values) {
    await api.post('/api/auth/register', values)
    navigate('/login')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-md mx-auto space-y-3">
      <h1 className="text-xl font-semibold">Register</h1>
      <input className="border rounded px-3 py-2 w-full" placeholder="Name" {...register('name')} />
      <input className="border rounded px-3 py-2 w-full" placeholder="Email" {...register('email')} />
      <input className="border rounded px-3 py-2 w-full" placeholder="Contact" {...register('contact')} />
      <input className="border rounded px-3 py-2 w-full" type="password" placeholder="Password" {...register('password')} />
      <select className="border rounded px-3 py-2 w-full" {...register('role')}>
        <option value="buyer">Buyer</option>
        <option value="seller">Seller</option>
      </select>
      <button className="bg-green-600 text-white px-4 py-2 rounded" type="submit">Create Account</button>
    </form>
  )
}
