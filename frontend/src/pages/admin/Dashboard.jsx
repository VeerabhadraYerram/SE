import { useEffect, useState } from 'react'
import api from '../../lib/axios'

export default function AdminDashboard() {
  const [stats, setStats] = useState(null)
  useEffect(()=>{ (async()=>{ const { data } = await api.get('/api/admin/reports'); setStats(data) })() },[])
  if (!stats) return <div>Loading...</div>
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Users</div><div className="text-2xl font-semibold">{stats.users}</div></div>
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Properties</div><div className="text-2xl font-semibold">{stats.properties}</div></div>
      <div className="bg-white p-4 rounded shadow"><div className="text-sm text-gray-500">Inquiries</div><div className="text-2xl font-semibold">{stats.inquiries}</div></div>
    </div>
  )
}
