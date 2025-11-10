import { useForm } from 'react-hook-form'
import api from '../../lib/axios'
import { useNavigate } from 'react-router-dom'

export default function SellerAddProperty() {
  const { register, handleSubmit, reset } = useForm({ defaultValues: { type: 'apartment' } })
  const navigate = useNavigate()

  async function onSubmit(values) {
    const payload = { ...values, price: Number(values.price) || 0, amenities: {} }
    await api.post('/api/properties', payload)
    reset()
    alert('Property submitted for approval')
    navigate('/seller/dashboard')
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="max-w-lg space-y-3">
      <h2 className="text-xl font-semibold">Add Property</h2>
      <input className="border rounded px-3 py-2 w-full" placeholder="Title" {...register('title', { required: true })} />
      <select className="border rounded px-3 py-2 w-full" {...register('type', { required: true })}>
        <option value="apartment">Apartment</option>
        <option value="house">House</option>
        <option value="commercial">Commercial</option>
      </select>
      <input className="border rounded px-3 py-2 w-full" placeholder="Location" {...register('location', { required: true })} />
      <input className="border rounded px-3 py-2 w-full" type="number" placeholder="Price" {...register('price', { required: true })} />
      <textarea className="border rounded px-3 py-2 w-full" placeholder="Description" {...register('description', { required: true })} />
      <button className="bg-blue-600 text-white px-4 py-2 rounded" type="submit">Submit</button>
    </form>
  )
}
