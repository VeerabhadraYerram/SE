import { useEffect, useState } from 'react'
import api from '../../lib/axios'
import { useAuthStore } from '../../store/authStore'
import PropertyCard from '../../components/PropertyCard'
import { useNavigate } from 'react-router-dom'

export default function BuyerDashboard() {
  const { user } = useAuthStore()
  const [recs, setRecs] = useState([])
  const navigate = useNavigate()
  useEffect(() => {
    (async () => {
      const { data } = await api.get(`/api/recommendations/user/${user.id}`)
      setRecs(data.generated || [])
    })()
  }, [user])
  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Recommended Properties</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {recs.map(p => (
          <PropertyCard key={p.id} property={p} onClick={()=>navigate(`/property/${p.id}`)} />
        ))}
      </div>
    </div>
  )
}
