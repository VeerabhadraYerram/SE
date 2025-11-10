import { useEffect, useState } from 'react'
import api from '../../lib/axios'
import { useAuthStore } from '../../store/authStore'

export default function BuyerInquiries() {
  const [inquiries, setInquiries] = useState([])
  const { user } = useAuthStore()
  
  useEffect(() => {
    if (user?.id) {
      load()
    }
  }, [user])

  async function load() {
    try {
      // Get all inquiries for the buyer
      const { data } = await api.get('/api/inquiries/buyer')
      setInquiries(data)
    } catch (e) {
      console.error('Failed to load inquiries:', e)
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold mb-2">Your Inquiries</h2>
      <div className="space-y-3">
        {inquiries.length === 0 && <div className="text-gray-600">No inquiries yet.</div>}
        {inquiries.map(inq => (
          <div key={inq.id} className="bg-white p-4 rounded shadow">
            <div className="font-medium">{inq.property_title || 'Property Inquiry'}</div>
            <div className="text-sm text-gray-500 mt-1">{inq.message}</div>
            {inq.response && (
              <div className="mt-2 p-2 bg-green-50 rounded">
                <div className="text-sm font-semibold">Response:</div>
                <div className="text-sm">{inq.response}</div>
              </div>
            )}
            <div className="mt-2">
              <span className={`text-sm px-2 py-1 rounded ${inq.status === 'closed' ? 'bg-gray-200' : 'bg-yellow-100'}`}>
                {inq.status || 'open'}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
