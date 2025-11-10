import { useEffect, useState } from 'react'
import api from '../../lib/axios'
import PropertyCard from '../../components/PropertyCard'

export default function SellerDashboard() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  async function load() {
    setLoading(true)
    setError('')
    try {
      const { data } = await api.get('/api/seller/properties')
      setList(data)
    } catch (e) {
      setError(e.response?.data?.error || 'Failed to load listings')
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { load() }, [])

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">Your Listings</h2>
        <button onClick={load} className="px-3 py-1 text-sm bg-gray-100 rounded border">Refresh</button>
      </div>
      {error && <div className="text-red-600 text-sm">{error}</div>}
      {loading && <div className="text-gray-600">Loading...</div>}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {list.map(p => (<PropertyCard key={p.id} property={p} />))}
      </div>
      {!loading && list.length === 0 && <div className="text-gray-600">No listings yet</div>}
    </div>
  )
}
