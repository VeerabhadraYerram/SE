import { useEffect, useState } from 'react'
import api from '../../lib/axios'

export default function AdminProperties() {
  const [list, setList] = useState([])
  const [loading, setLoading] = useState(false)
  
  async function load(){ 
    setLoading(true)
    try {
      const { data } = await api.get('/api/admin/properties')
      setList(data)
    } catch (e) {
      console.error('Error loading properties:', e)
    } finally {
      setLoading(false)
    }
  }
  useEffect(()=>{ load() },[])

  async function approve(id){ 
    await api.put(`/api/admin/approve-property/${id}`)
    load() 
  }
  
  async function reject(id){ 
    await api.put(`/api/admin/reject-property/${id}`)
    load() 
  }

  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">All Properties (Pending Approval)</h2>
      {loading && <div className="text-gray-600">Loading...</div>}
      {list.length === 0 && !loading && <div className="text-gray-600">No properties found</div>}
      {list.map(p => (
        <div key={p.id} className="bg-white p-4 rounded shadow flex items-center justify-between">
          <div>
            <div className="font-medium">{p.title}</div>
            <div className="text-sm text-gray-500">{p.type} • {p.location} • ${Number(p.price).toLocaleString()} • <span className={`font-semibold ${p.status === 'pending' ? 'text-orange-600' : p.status === 'approved' ? 'text-green-600' : 'text-red-600'}`}>{p.status}</span></div>
          </div>
          <div className="flex gap-2">
            {p.status !== 'approved' && <button onClick={()=>approve(p.id)} className="px-3 py-1 text-sm bg-green-600 text-white rounded">Approve</button>}
            {p.status !== 'rejected' && p.status !== 'sold' && <button onClick={()=>reject(p.id)} className="px-3 py-1 text-sm bg-red-600 text-white rounded">Reject</button>}
          </div>
        </div>
      ))}
    </div>
  )
}
