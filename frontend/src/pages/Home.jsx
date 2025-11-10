import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../lib/axios'
import PropertyCard from '../components/PropertyCard'

export default function Home() {
  const [list, setList] = useState([])
  const [q, setQ] = useState({ location: '', type: '', price: '' })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const navigate = useNavigate()

  async function fetchList() {
    setLoading(true)
    setError('')
    try {
      const params = {}
      if (q.location) params.location = q.location
      if (q.type) params.type = q.type
      if (q.price) params.maxPrice = q.price
      console.log('Fetching properties with params:', params)
      const { data } = await api.get('/api/properties', { params })
      console.log('Received properties:', data)
      setList(data)
    } catch (err) {
      console.error('Error fetching properties:', err)
      setError(err.response?.data?.error || 'Failed to fetch properties')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchList() }, [])

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
        <input className="border rounded px-3 py-2" placeholder="Location" value={q.location} onChange={e=>setQ({...q, location:e.target.value})} />
        <select className="border rounded px-3 py-2" value={q.type} onChange={e=>setQ({...q, type:e.target.value})}>
          <option value="">All Types</option>
          <option value="apartment">Apartment</option>
          <option value="house">House</option>
          <option value="commercial">Commercial</option>
        </select>
        <input className="border rounded px-3 py-2" type="number" placeholder="Max Price" value={q.price} onChange={e=>setQ({...q, price:e.target.value})} />
        <button 
          className="bg-blue-600 text-white rounded px-4 disabled:opacity-50" 
          onClick={fetchList}
          disabled={loading}
        >
          {loading ? 'Searching...' : 'Search'}
        </button>
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {loading && <div className="text-gray-600">Loading properties...</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map(p => (
          <PropertyCard key={p.id} property={p} onClick={()=>navigate(`/property/${p.id}`)} />
        ))}
      </div>
      {!loading && list.length === 0 && <div className="text-gray-600">No properties found</div>}
    </div>
  )
}
