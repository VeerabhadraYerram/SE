import { useEffect, useState } from 'react'
import api from '../../lib/axios'

export default function AdminUsers() {
  const [users, setUsers] = useState([])
  useEffect(()=>{ (async()=>{ const { data } = await api.get('/api/admin/users'); setUsers(data) })() },[])
  return (
    <div className="space-y-3">
      <h2 className="text-xl font-semibold">Users</h2>
      <table className="w-full border">
        <thead>
          <tr className="bg-gray-100 text-left">
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Name</th>
            <th className="p-2 border">Email</th>
            <th className="p-2 border">Role</th>
          </tr>
        </thead>
        <tbody>
          {users.map(u => (
            <tr key={u.id}>
              <td className="p-2 border">{u.id}</td>
              <td className="p-2 border">{u.name}</td>
              <td className="p-2 border">{u.email}</td>
              <td className="p-2 border">{u.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
